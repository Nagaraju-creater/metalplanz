import * as fs from "node:fs";
import * as path from "node:path";
import * as zlib from "node:zlib";

interface PwLocator {
  boundingBox: () => Promise<{ x: number; y: number; width: number; height: number } | null>;
}

interface PwPage {
  on: (ev: string, cb: (...args: never[]) => void) => void;
  addInitScript: (fn: () => void) => Promise<void>;
  goto: (url: string, opts: Record<string, unknown>) => Promise<void>;
  waitForSelector: (sel: string, opts: Record<string, unknown>) => Promise<void>;
  waitForFunction: (fn: (arg?: unknown) => boolean, arg?: unknown, opts?: Record<string, unknown>) => Promise<void>;
  waitForTimeout: (ms: number) => Promise<void>;
  setViewportSize: (size: { width: number; height: number }) => Promise<void>;
  evaluate: <T>(fn: (arg?: unknown) => T, arg?: unknown) => Promise<T>;
  locator: (sel: string) => PwLocator;
  screenshot: (opts?: Record<string, unknown>) => Promise<Buffer>;
}

interface PwCdp {
  send: (method: string, params?: Record<string, unknown>) => Promise<{ data?: string }>;
}

interface PwContext {
  newPage: () => Promise<PwPage>;
  newCDPSession: (p: PwPage) => Promise<PwCdp>;
  close: () => Promise<void>;
}

interface PwTestApi {
  (title: string, fn: (args: { browser: { newContext: (opts: Record<string, unknown>) => Promise<PwContext> } }) => Promise<void>): void;
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
const pw = require(process.env.PW_MODULE_PATH || "playwright/test") as {
  test: PwTestApi;
  expect: (v: unknown) => {
    toBe: (expected: unknown) => void;
    toBeLessThan: (expected: number) => void;
    toBeLessThanOrEqual: (expected: number) => void;
    toBeGreaterThan: (expected: number) => void;
    toBeGreaterThanOrEqual: (expected: number) => void;
    toContain: (expected: string) => void;
  };
};
const { test, expect } = pw;

interface PngData {
  width: number;
  height: number;
  channels: number;
  rgba: Uint8Array;
}

function paeth(a: number, b: number, c: number): number {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePng(buf: Buffer): PngData {
  let offset = 8;
  let width = 0;
  let height = 0;
  let colorType = 6;
  const idat: Buffer[] = [];
  while (offset + 8 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString("ascii");
    const data = buf.subarray(offset + 8, offset + 8 + length);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      colorType = data.readUInt8(9);
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") break;
    offset += 12 + length;
  }
  const channels = colorType === 6 ? 4 : colorType === 2 ? 3 : 4;
  const stride = width * channels;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const out = new Uint8Array(width * height * channels);
  const prev = new Uint8Array(stride);
  const cur = new Uint8Array(stride);
  for (let y = 0; y < height; y++) {
    const rs = y * (stride + 1);
    const f = raw[rs];
    for (let x = 0; x < stride; x++) {
      const val = raw[rs + 1 + x];
      const a = x >= channels ? cur[x - channels] : 0;
      const b = prev[x];
      const c = x >= channels ? prev[x - channels] : 0;
      let r = val;
      if (f === 1) r = (val + a) & 0xff;
      else if (f === 2) r = (val + b) & 0xff;
      else if (f === 3) r = (val + ((a + b) >> 1)) & 0xff;
      else if (f === 4) r = (val + paeth(a, b, c)) & 0xff;
      cur[x] = r;
    }
    out.set(cur, y * stride);
    prev.set(cur);
  }
  return { width, height, channels, rgba: out };
}

function relLum(r: number, g: number, b: number): number {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(rgb1: [number, number, number], rgb2: [number, number, number]): number {
  const l1 = relLum(rgb1[0], rgb1[1], rgb1[2]);
  const l2 = relLum(rgb2[0], rgb2[1], rgb2[2]);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function parseRgb(cssColor: string): [number, number, number] {
  const m = cssColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!m) return [255, 255, 255];
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function sampleWorstBgContrast(
  png: PngData,
  box: { x: number; y: number; width: number; height: number } | null,
  fgCssColor: string,
  scaleX: number,
  scaleY: number
): { minContrast: number; avgContrast: number } | null {
  if (!box || box.width <= 0 || box.height <= 0) return null;
  const fg = parseRgb(fgCssColor);
  // Sample clean background strip above box (-6px), avoiding text glyphs, orange dash & underline
  const x0 = Math.max(0, Math.floor(box.x * scaleX));
  const x1 = Math.min(png.width - 1, Math.floor((box.x + box.width) * scaleX));
  const yAbove = Math.max(0, Math.floor((box.y - 6) * scaleY));

  let maxLumBg: [number, number, number] = [0, 0, 0];
  let maxL = -1;
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let count = 0;

  for (let sx = x0; sx <= x1; sx += Math.max(1, Math.floor((x1 - x0) / 16))) {
    const idx = (yAbove * png.width + sx) * png.channels;
    const rgb: [number, number, number] = [png.rgba[idx], png.rgba[idx + 1], png.rgba[idx + 2]];
    const l = relLum(rgb[0], rgb[1], rgb[2]);
    if (l > maxL) {
      maxL = l;
      maxLumBg = rgb;
    }
    sumR += rgb[0];
    sumG += rgb[1];
    sumB += rgb[2];
    count++;
  }

  if (count === 0) return null;
  const avgBg: [number, number, number] = [
    Math.round(sumR / count),
    Math.round(sumG / count),
    Math.round(sumB / count),
  ];
  return {
    minContrast: Number(contrastRatio(fg, maxLumBg).toFixed(2)),
    avgContrast: Number(contrastRatio(fg, avgBg).toFixed(2)),
  };
}

const EXPECTED_SLIDES = [
  {
    idx: 0,
    id: "process",
    expectedVideo: "/hero/hero-1-process.mp4",
    eyebrow: "End-to-End Manufacturing",
    headline: "From Molten Metal to Finished Precision.",
    support: "Casting, forging and CNC machining under one roof, delivering components built to exact specification.",
  },
  {
    idx: 1,
    id: "forging",
    expectedVideo: "/hero/hero-2-forging.mp4",
    eyebrow: "Forging",
    headline: "Strength Forged Into Every Part.",
    support: "Controlled heat and hydraulic force produce dense, durable components for demanding applications.",
  },
  {
    idx: 2,
    id: "machining",
    expectedVideo: "/hero/hero-3-machining.mp4",
    eyebrow: "CNC Machining & Automation",
    headline: "Tolerances You Can Trust.",
    support: "High-precision CNC machining with robotic handling for consistent quality, batch after batch.",
  },
  {
    idx: 3,
    id: "analysis",
    expectedVideo: "/hero/hero-4-analysis.mp4",
    eyebrow: "Engineering & Analysis",
    headline: "Engineered. Analyzed. Verified.",
    support: "From CAD and stress simulation to inspection, every design is validated before and after it is made.",
  },
];

const OUT_SUBDIR = process.env.AUDIT_OUT_DIR || "audit-before";
const SERVERS = [
  { kind: "prod", url: process.env.AUDIT_PROD_URL || "http://127.0.0.1:3101" },
  { kind: "dev", url: process.env.AUDIT_DEV_URL || "http://127.0.0.1:3102" },
].filter((s) => !process.env.AUDIT_SERVER || s.kind === process.env.AUDIT_SERVER);

for (const srv of SERVERS) {
  for (const vpName of ["desktop", "mobile"] as const) {
    test(`hero-audit :: ${srv.kind} :: ${vpName}`, async ({ browser }) => {
      const isMobile = vpName === "mobile";
      const viewport = isMobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
      const context = await browser.newContext({
        viewport,
        hasTouch: isMobile,
        isMobile,
        deviceScaleFactor: isMobile ? 2 : 1,
      });

      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      const consoleErrors: string[] = [];
      const videoResponses: Array<{ url: string; status: number; contentType: string | null; acceptRanges: string | null }> = [];

      page.on("console", (m: { type: () => string; text: () => string }) => {
        if (m.type() === "error") consoleErrors.push(m.text());
      });
      page.on("pageerror", (e: Error) => consoleErrors.push(e.message));
      page.on("response", (res: { url: () => string; status: () => number; headers: () => Record<string, string> }) => {
        const u = res.url();
        if (u.includes("/hero/") || u.includes("/videos/hero-")) {
          const h = res.headers();
          videoResponses.push({
            url: u,
            status: res.status(),
            contentType: h["content-type"] ?? null,
            acceptRanges: h["accept-ranges"] ?? null,
          });
        }
      });

      await page.addInitScript(() => {
        (window as unknown as { __auditCls: number }).__auditCls = 0;
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
              if (!entry.hadRecentInput && entry.value) {
                (window as unknown as { __auditCls: number }).__auditCls += entry.value;
              }
            }
          }).observe({ type: "layout-shift", buffered: true });
        } catch {}
      });

      const outDir = path.resolve(process.cwd(), "diagnosis", OUT_SUBDIR, `${srv.kind}-${vpName}`);
      fs.mkdirSync(outDir, { recursive: true });

      await page.goto(srv.url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForSelector('section[aria-label="Hero showcase"]', { timeout: 25000 });

      const sampleOffsets = [0, 500, 1000, 2000, 4000];
      const records: Array<Record<string, unknown>> = [];

      async function captureSample(expectedSlideIdx: number, offsetMs: number, saveShot: boolean) {
        const [{ data: b64 }, dom] = await Promise.all([
          cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true }),
          page.evaluate(() => {
            const hero = document.querySelector('section[aria-label="Hero showcase"]');
            const header = document.querySelector("header");
            const h1 = hero?.querySelector("h1");
            const eyebrow = hero?.querySelector("[data-hero-eyebrow], span.uppercase");
            const subtext = hero?.querySelector("p");
            const ctas = Array.from(hero?.querySelectorAll("a") || []);
            const videos = Array.from(hero?.querySelectorAll("video") || []).map((v) => {
              const p = v.parentElement;
              return {
                src: v.currentSrc || v.querySelector("source")?.getAttribute("src") || "",
                ct: Number(v.currentTime.toFixed(3)),
                paused: v.paused,
                opacity: getComputedStyle(v).opacity,
                parentOpacity: p ? getComputedStyle(p).opacity : "1",
              };
            });

            const boxOf = (el: Element | null) => {
              if (!el) return null;
              const r = el.getBoundingClientRect();
              return {
                x: Math.round(r.x),
                y: Math.round(r.y),
                width: Math.round(r.width),
                height: Math.round(r.height),
                bottom: Math.round(r.bottom),
                opacity: getComputedStyle(el).opacity,
                color: getComputedStyle(el).color,
                transform: getComputedStyle(el).transform,
                inViewport:
                  r.width > 0 &&
                  r.height > 0 &&
                  r.top >= 0 &&
                  r.left >= 0 &&
                  r.bottom <= window.innerHeight &&
                  r.right <= window.innerWidth,
              };
            };

            const h1TotalLines = h1
              ? Math.max(
                  1,
                  Math.round(
                    h1.getBoundingClientRect().height /
                      (parseFloat(getComputedStyle(h1).lineHeight) || 40)
                  )
                )
              : 0;
            const h1Lines = h1
              ? Array.from(h1.querySelectorAll(":scope > span")).map((sp) => {
                  const rr = sp.getBoundingClientRect();
                  const lh = parseFloat(getComputedStyle(h1).lineHeight) || 40;
                  return {
                    text: sp.textContent?.trim() || "",
                    renderedLines: Math.max(1, Math.round(rr.height / lh)),
                    innerTransform: getComputedStyle(sp).transform,
                  };
                })
              : [];
            const activeTabIdx = Array.from(
              hero?.querySelectorAll('[role="tab"]') || []
            ).findIndex((el) => el.getAttribute("aria-selected") === "true");

            const headerBox = header ? header.getBoundingClientRect() : null;
            const eyebrowBox = eyebrow ? eyebrow.getBoundingClientRect() : null;
            const subBox = subtext ? subtext.getBoundingClientRect() : null;
            const ctaBoxes = ctas.map((a) => a.getBoundingClientRect());

            return {
              slideAttr: hero?.getAttribute("data-hero-slide") || null,
              posterVisibleAttr: hero?.getAttribute("data-hero-poster-visible") || null,
              activeTabIdx,
              eyebrowText: eyebrow?.textContent?.trim() || "",
              h1Text: (h1?.getAttribute("aria-label") || h1?.textContent || "").trim(),
              h1TotalLines,
              h1Lines,
              subtext: subtext?.textContent?.trim() || "",
              ctas: ctas.map((a) => a.textContent?.trim() || ""),
              eyebrowBox: boxOf(eyebrow ?? null),
              h1Box: boxOf(h1 ?? null),
              subBox: boxOf(subtext ?? null),
              ctaBoxes: ctas.map(boxOf),
              headerBottom: headerBox ? Math.round(headerBox.bottom) : 0,
              overlapsHeader: Boolean(headerBox && eyebrowBox && eyebrowBox.top < headerBox.bottom),
              overlapsButtons: Boolean(
                subBox && ctaBoxes[0] && subBox.bottom > ctaBoxes[0].top + 1
              ),
              videos,
              cls: (window as unknown as { __auditCls: number }).__auditCls || 0,
            };
          }),
        ]);

        const buf = Buffer.from(b64 ?? "", "base64");
        if (saveShot) {
          fs.writeFileSync(path.join(outDir, `slide${expectedSlideIdx}-t${offsetMs}.png`), buf);
        }
        const png = decodePng(buf);
        const sx = png.width / viewport.width;
        const sy = png.height / viewport.height;

        const h1Contrast = dom.h1Box
          ? sampleWorstBgContrast(png, dom.h1Box, dom.h1Box.color, sx, sy)
          : null;
        const subContrast = dom.subBox
          ? sampleWorstBgContrast(png, dom.subBox, dom.subBox.color, sx, sy)
          : null;
        const eyebrowContrast = dom.eyebrowBox
          ? sampleWorstBgContrast(png, dom.eyebrowBox, dom.eyebrowBox.color, sx, sy)
          : null;

        const activeVid =
          dom.videos.find((v) => v.parentOpacity === "1") || dom.videos[0] || null;

        records.push({
          expectedSlideIdx,
          offsetMs,
          slideAttr: dom.slideAttr,
          activeTabIdx: dom.activeTabIdx,
          posterVisibleAttr: dom.posterVisibleAttr,
          activeVideoSrc: activeVid?.src || null,
          activeVideoCt: activeVid?.ct ?? null,
          activeVideoPaused: activeVid?.paused ?? null,
          eyebrowText: dom.eyebrowText,
          h1Text: dom.h1Text,
          h1TotalLines: dom.h1TotalLines,
          h1Lines: dom.h1Lines,
          subtext: dom.subtext,
          ctas: dom.ctas,
          eyebrowOp: dom.eyebrowBox?.opacity ?? null,
          h1Op: dom.h1Box?.opacity ?? null,
          subOp: dom.subBox?.opacity ?? null,
          cta0Op: dom.ctaBoxes[0]?.opacity ?? null,
          eyebrowContrast,
          h1Contrast,
          subContrast,
          overlapsHeader: dom.overlapsHeader,
          overlapsButtons: dom.overlapsButtons,
          cls: Number(dom.cls.toFixed(4)),
        });
      }

      // Slide 0 starts right at load
      let lastSlideAttr = await page.evaluate(
        () => document.querySelector('section[aria-label="Hero showcase"]')?.getAttribute("data-hero-slide") || ""
      );

      for (let sIdx = 0; sIdx < EXPECTED_SLIDES.length; sIdx++) {
        if (sIdx > 0) {
          // Wait for natural transition to next slide (up to 15s)
          const targetId = EXPECTED_SLIDES[sIdx].id;
          await page.waitForFunction(
            (tid: unknown) =>
              document.querySelector('section[aria-label="Hero showcase"]')?.getAttribute("data-hero-slide") === String(tid),
            targetId,
            { timeout: 15000 }
          );
          lastSlideAttr = targetId;
        }
        const slideStart = Date.now();
        for (const off of sampleOffsets) {
          const waitNeeded = slideStart + off - Date.now();
          if (waitNeeded > 0) await page.waitForTimeout(waitNeeded);
          await captureSample(sIdx, off, off === 0 || off === 1000 || off === 4000);
        }
      }

      // Also check 360px mobile headline line wrapping when on mobile profile
      let wrap360: Record<string, unknown> | null = null;
      if (isMobile) {
        await page.setViewportSize({ width: 360, height: 740 });
        await page.waitForTimeout(300);
        wrap360 = await page.evaluate(() => {
          const h1 = document.querySelector('section[aria-label="Hero showcase"] h1');
          const r = h1?.getBoundingClientRect();
          const lh = h1 ? parseFloat(getComputedStyle(h1).lineHeight) || 35 : 35;
          return {
            h1Text: h1?.getAttribute("aria-label") || h1?.textContent?.trim(),
            heightPx: r ? Math.round(r.height) : 0,
            lineHeightPx: Math.round(lh),
            estimatedLines: r ? Math.round(r.height / lh) : 0,
            horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
          };
        });
      }

      const outObj = {
        server: srv.kind,
        viewport: vpName,
        lastSlideAttr,
        consoleErrors,
        videoResponses,
        wrap360,
        records,
      };
      fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify(outObj, null, 2));
      console.log(`[AUDIT:${srv.kind}:${vpName}] records=${records.length}, errs=${consoleErrors.length}, videoResponses=${videoResponses.length}, wrap360=${JSON.stringify(wrap360)}`);

      if (process.env.AUDIT_ASSERT === "1") {
        expect(consoleErrors.length).toBe(0);
        expect(videoResponses.length).toBeGreaterThan(0);
        for (const vr of videoResponses) {
          expect(vr.status).toBeLessThan(400);
        }
        const maxCls = Math.max(0, ...records.map((r) => Number(r.cls || 0)));
        expect(maxCls).toBeLessThan(0.05);
        if (vpName === "mobile" && wrap360) {
          expect(Number(wrap360.estimatedLines)).toBeLessThanOrEqual(3);
          expect(Boolean(wrap360.horizontalOverflow)).toBe(false);
        }
        for (const r of records) {
          const exp = EXPECTED_SLIDES[Number(r.expectedSlideIdx)];
          expect(r.slideAttr).toBe(exp.id);
          expect(r.activeTabIdx).toBe(exp.idx);
          expect(String(r.activeVideoSrc || "")).toContain(exp.expectedVideo);
          expect(r.h1Text).toBe(exp.headline);
          expect(String(r.eyebrowText || "").toUpperCase()).toBe(exp.eyebrow.toUpperCase());
          expect(String(r.subtext || "")).toBe(exp.support);
          expect(r.eyebrowOp).toBe("1");
          expect(r.h1Op).toBe("1");
          expect(r.subOp).toBe("1");
          expect(r.cta0Op).toBe("1");
          expect(r.overlapsHeader).toBe(false);
          expect(r.overlapsButtons).toBe(false);
          const eyeC = (r.eyebrowContrast as { minContrast?: number } | null)?.minContrast ?? 0;
          const h1C = (r.h1Contrast as { minContrast?: number } | null)?.minContrast ?? 0;
          const subC = (r.subContrast as { minContrast?: number } | null)?.minContrast ?? 0;
          expect(eyeC).toBeGreaterThanOrEqual(4.5);
          expect(h1C).toBeGreaterThanOrEqual(3.0);
          expect(subC).toBeGreaterThanOrEqual(4.5);
          if (Number(r.offsetMs) === 4000 && (srv.kind === "prod" || Number(r.expectedSlideIdx) > 0)) {
            expect(r.posterVisibleAttr).toBe("false");
            expect(Number(r.activeVideoCt || 0)).toBeGreaterThan(0);
          }
        }
      }

      await context.close();
    });
  }
}
