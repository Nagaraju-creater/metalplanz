import * as fs from "node:fs";
import * as path from "node:path";
import * as zlib from "node:zlib";

interface PwContextLike {
  tracing: {
    start: (opts: Record<string, unknown>) => Promise<void>;
    stop: (opts: { path: string }) => Promise<void>;
  };
  newPage: () => Promise<PwPageLike>;
  newCDPSession: (page: PwPageLike) => Promise<PwCdpLike>;
  close: () => Promise<void>;
}

interface PwPageLike {
  on: (event: string, cb: (...args: never[]) => void) => void;
  addInitScript: (fn: () => void) => Promise<void>;
  goto: (url: string, opts: Record<string, unknown>) => Promise<void>;
  waitForSelector: (sel: string, opts: Record<string, unknown>) => Promise<void>;
  locator: (sel: string) => { boundingBox: () => Promise<{ x: number; y: number; width: number; height: number } | null> };
  evaluate: <T>(fn: () => T) => Promise<T>;
}

interface PwCdpLike {
  send: (method: string, params?: Record<string, unknown>) => Promise<{ data?: string }>;
  on: (event: string, cb: (...args: never[]) => void) => void;
}

interface PwTestApi {
  describe: { configure: (opts: { mode: string }) => void };
  (title: string, fn: (args: { browser: { newContext: (opts: Record<string, unknown>) => Promise<PwContextLike> } }) => Promise<void>): void;
}
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pw = require(process.env.PW_MODULE_PATH || "playwright/test") as {
  test: PwTestApi;
  expect: (val: unknown) => {
    toBe: (expected: unknown) => void;
    toBeLessThan: (expected: number) => void;
    toBeGreaterThan: (expected: number) => void;
  };
};
const { test, expect } = pw;

interface PngData {
  width: number;
  height: number;
  rgba: Uint8Array;
}

function paethPredictor(a: number, b: number, c: number): number {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePng(buf: Buffer): PngData {
  // Minimal RGBA/RGB PNG decoder using Node built-in zlib
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 8;
  let colorType = 6;
  const idatChunks: Buffer[] = [];

  while (offset + 8 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString("ascii");
    const data = buf.subarray(offset + 8, offset + 8 + length);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === "IDAT") {
      idatChunks.push(data);
    } else if (type === "IEND") {
      break;
    }
    offset += 12 + length;
  }

  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) {
    throw new Error(`Unsupported PNG format: bitDepth=${bitDepth}, colorType=${colorType}`);
  }

  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const out = new Uint8Array(width * height * 4);
  const prevRow = new Uint8Array(stride);
  const curRow = new Uint8Array(stride);

  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    const filter = raw[rowStart];
    for (let x = 0; x < stride; x++) {
      const val = raw[rowStart + 1 + x];
      const a = x >= bpp ? curRow[x - bpp] : 0;
      const b = prevRow[x];
      const c = x >= bpp ? prevRow[x - bpp] : 0;
      let recon = val;
      if (filter === 1) recon = (val + a) & 0xff;
      else if (filter === 2) recon = (val + b) & 0xff;
      else if (filter === 3) recon = (val + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) recon = (val + paethPredictor(a, b, c)) & 0xff;
      curRow[x] = recon;
    }
    for (let x = 0; x < width; x++) {
      const dst = (y * width + x) * 4;
      const src = x * bpp;
      out[dst] = curRow[src];
      out[dst + 1] = curRow[src + 1];
      out[dst + 2] = curRow[src + 2];
      out[dst + 3] = bpp === 4 ? curRow[src + 3] : 255;
    }
    prevRow.set(curRow);
  }
  return { width, height, rgba: out };
}

function downscaleGray(png: PngData, dstW = 64, dstH = 36): Uint8Array {
  const gray = new Uint8Array(dstW * dstH);
  for (let y = 0; y < dstH; y++) {
    const sy = Math.min(png.height - 1, Math.floor(((y + 0.5) * png.height) / dstH));
    for (let x = 0; x < dstW; x++) {
      const sx = Math.min(png.width - 1, Math.floor(((x + 0.5) * png.width) / dstW));
      const idx = (sy * png.width + sx) * 4;
      gray[y * dstW + x] = Math.round(
        0.299 * png.rgba[idx] + 0.587 * png.rgba[idx + 1] + 0.114 * png.rgba[idx + 2]
      );
    }
  }
  return gray;
}

function computeDHashHex(png: PngData): string {
  const g = downscaleGray(png, 9, 8);
  let hi = 0;
  let lo = 0;
  let bitIdx = 0;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const bit = g[y * 9 + x] > g[y * 9 + x + 1] ? 1 : 0;
      if (bitIdx < 32) {
        hi = ((hi << 1) | bit) >>> 0;
      } else {
        lo = ((lo << 1) | bit) >>> 0;
      }
      bitIdx++;
    }
  }
  return hi.toString(16).padStart(8, "0") + lo.toString(16).padStart(8, "0");
}

function popcount32(n: number): number {
  let x = n >>> 0;
  let c = 0;
  while (x !== 0) {
    c += x & 1;
    x >>>= 1;
  }
  return c;
}

function hammingHex(a: string, b: string): number {
  const hi = (parseInt(a.slice(0, 8), 16) ^ parseInt(b.slice(0, 8), 16)) >>> 0;
  const lo = (parseInt(a.slice(8, 16), 16) ^ parseInt(b.slice(8, 16), 16)) >>> 0;
  return popcount32(hi) + popcount32(lo);
}

function meanAbsDiff(a: Uint8Array, b: Uint8Array): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.abs(a[i] - b[i]);
  }
  return sum / a.length;
}

type NetworkPresetName = "no-throttle" | "fast-3g" | "slow-4g";

interface ScenarioSpec {
  id: string;
  serverKind: "prod" | "dev";
  baseUrl: string;
  device: "mobile" | "desktop";
  network: NetworkPresetName;
  cpuRate: number;
  reducedMotion: "reduce" | "no-preference";
}

const NETWORK_PRESETS: Record<
  NetworkPresetName,
  { offline: boolean; latency: number; downloadThroughput: number; uploadThroughput: number }
> = {
  "no-throttle": {
    offline: false,
    latency: 0,
    downloadThroughput: -1,
    uploadThroughput: -1,
  },
  "fast-3g": {
    offline: false,
    latency: 562.5,
    downloadThroughput: Math.round((1.6 * 1024 * 1024) / 8), // ~209 KB/s (1.6 Mbps)
    uploadThroughput: Math.round((750 * 1024) / 8),
  },
  "slow-4g": {
    offline: false,
    latency: 150,
    downloadThroughput: Math.round((400 * 1024) / 8), // ~51 KB/s (400 kbps Slow 4G / Chrome slow preset)
    uploadThroughput: Math.round((400 * 1024) / 8),
  },
};

function buildMatrix(): ScenarioSpec[] {
  const prodUrl = process.env.PROBE_PROD_URL || "http://127.0.0.1:3101";
  const devUrl = process.env.PROBE_DEV_URL || "http://127.0.0.1:3102";
  const filter = process.env.PROBE_FILTER || "";

  const baseList: ScenarioSpec[] = [
    // Production server - Mobile (Pixel 7)
    { id: "prod-mobile-none-cpu1-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "mobile", network: "no-throttle", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "prod-mobile-fast3g-cpu1-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "mobile", network: "fast-3g", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "prod-mobile-slow4g-cpu1-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "mobile", network: "slow-4g", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "prod-mobile-fast3g-cpu4-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "mobile", network: "fast-3g", cpuRate: 4, reducedMotion: "no-preference" },
    { id: "prod-mobile-none-cpu1-rmOn", serverKind: "prod", baseUrl: prodUrl, device: "mobile", network: "no-throttle", cpuRate: 1, reducedMotion: "reduce" },
    // Production server - Desktop (1440x900)
    { id: "prod-desktop-none-cpu1-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "desktop", network: "no-throttle", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "prod-desktop-fast3g-cpu1-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "desktop", network: "fast-3g", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "prod-desktop-slow4g-cpu4-rmOff", serverKind: "prod", baseUrl: prodUrl, device: "desktop", network: "slow-4g", cpuRate: 4, reducedMotion: "no-preference" },
    { id: "prod-desktop-none-cpu1-rmOn", serverKind: "prod", baseUrl: prodUrl, device: "desktop", network: "no-throttle", cpuRate: 1, reducedMotion: "reduce" },
    // Dev server - Mobile & Desktop
    { id: "dev-mobile-none-cpu1-rmOff", serverKind: "dev", baseUrl: devUrl, device: "mobile", network: "no-throttle", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "dev-mobile-fast3g-cpu4-rmOff", serverKind: "dev", baseUrl: devUrl, device: "mobile", network: "fast-3g", cpuRate: 4, reducedMotion: "no-preference" },
    { id: "dev-mobile-slow4g-cpu1-rmOff", serverKind: "dev", baseUrl: devUrl, device: "mobile", network: "slow-4g", cpuRate: 1, reducedMotion: "no-preference" },
    { id: "dev-desktop-none-cpu1-rmOff", serverKind: "dev", baseUrl: devUrl, device: "desktop", network: "no-throttle", cpuRate: 1, reducedMotion: "no-preference" },
  ];

  return filter ? baseList.filter((s) => s.id.includes(filter)) : baseList;
}

const SCENARIOS = buildMatrix();
const PROBE_DURATION_MS = Number(process.env.PROBE_DURATION_MS || "30000");

test.describe.configure({ mode: "parallel" });

for (const sc of SCENARIOS) {
  test(`hero-probe :: ${sc.id}`, async ({ browser }) => {
    const outDir = path.resolve(process.cwd(), "diagnosis", "runs", sc.id);
    fs.mkdirSync(outDir, { recursive: true });

    const isMobile = sc.device === "mobile";
    const context = await browser.newContext({
      viewport: isMobile ? { width: 412, height: 915 } : { width: 1440, height: 900 },
      hasTouch: isMobile,
      isMobile,
      deviceScaleFactor: isMobile ? 2.6 : 1,
      reducedMotion: sc.reducedMotion,
      recordVideo: { dir: outDir, size: isMobile ? { width: 412, height: 915 } : { width: 720, height: 450 } },
    });

    await context.tracing.start({ screenshots: true, snapshots: false });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);

    if (sc.network !== "no-throttle") {
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions", NETWORK_PRESETS[sc.network]);
    }
    if (sc.cpuRate > 1) {
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: sc.cpuRate });
    }

    const consoleErrors: string[] = [];
    page.on("console", (msg: { type: () => string; text: () => string }) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err: Error) => {
      consoleErrors.push(`pageerror: ${err.message}`);
    });

    interface NetRecord {
      requestId: string;
      url: string;
      status?: number;
      headers?: Record<string, string>;
      startTs: number;
      endTs?: number;
      encodedDataLength?: number;
      canceled?: boolean;
      errorText?: string;
    }
    const netMap = new Map<string, NetRecord>();

    await cdp.send("Network.enable");
    cdp.on("Network.requestWillBeSent", (ev: { requestId: string; request: { url: string }; timestamp: number }) => {
      if (ev.request.url.includes("/hero/") || ev.request.url.includes("/videos/")) {
        netMap.set(ev.requestId, {
          requestId: ev.requestId,
          url: ev.request.url,
          startTs: ev.timestamp,
        });
      }
    });
    cdp.on("Network.responseReceived", (ev: { requestId: string; response: { url: string; status: number; headers: Record<string, string> } }) => {
      const rec = netMap.get(ev.requestId);
      if (rec) {
        rec.status = ev.response.status;
        rec.headers = Object.fromEntries(
          Object.entries(ev.response.headers || {}).map(([k, v]) => [k.toLowerCase(), String(v)])
        );
      }
    });
    cdp.on("Network.loadingFinished", (ev: { requestId: string; timestamp: number; encodedDataLength: number }) => {
      const rec = netMap.get(ev.requestId);
      if (rec) {
        rec.endTs = ev.timestamp;
        rec.encodedDataLength = ev.encodedDataLength;
      }
    });
    cdp.on("Network.loadingFailed", (ev: { requestId: string; timestamp: number; canceled?: boolean; errorText: string }) => {
      const rec = netMap.get(ev.requestId);
      if (rec) {
        rec.endTs = ev.timestamp;
        rec.canceled = Boolean(ev.canceled);
        rec.errorText = ev.errorText;
      }
    });

    // Inject init script BEFORE navigation
    await page.addInitScript(() => {
      const win = window as unknown as {
        __heroProbe: {
          events: Array<Record<string, unknown>>;
          cls: number;
          lcp: number | null;
          t0: number;
          playRejections: Array<Record<string, unknown>>;
        };
      };
      win.__heroProbe = {
        events: [],
        cls: 0,
        lcp: null,
        t0: performance.now(),
        playRejections: [],
      };

      const VIDEO_EVENTS = [
        "loadstart",
        "loadedmetadata",
        "loadeddata",
        "canplay",
        "canplaythrough",
        "playing",
        "pause",
        "waiting",
        "stalled",
        "suspend",
        "ended",
        "error",
        "seeking",
        "timeupdate",
      ];

      function snapVideo(v: HTMLVideoElement, idx: number, eventType: string) {
        const buffered: Array<[number, number]> = [];
        try {
          for (let i = 0; i < v.buffered.length; i++) {
            buffered.push([Number(v.buffered.start(i).toFixed(3)), Number(v.buffered.end(i).toFixed(3))]);
          }
        } catch {}
        return {
          tsMs: Math.round(performance.now()),
          videoIdx: idx,
          event: eventType,
          currentSrc: v.currentSrc || v.querySelector("source")?.getAttribute("src") || v.getAttribute("src") || "",
          currentTime: Number(v.currentTime.toFixed(3)),
          duration: Number.isFinite(v.duration) ? Number(v.duration.toFixed(3)) : null,
          readyState: v.readyState,
          networkState: v.networkState,
          buffered,
          paused: v.paused,
          ended: v.ended,
          opacity: getComputedStyle(v).opacity,
        };
      }

      const winAny = window as unknown as {
        __probeVideoIds: WeakMap<HTMLVideoElement, number>;
        __heroProbe: {
          events: Array<Record<string, unknown>>;
          cls: number;
          lcp: number | null;
          t0: number;
          playRejections: Array<Record<string, unknown>>;
        };
      };
      winAny.__probeVideoIds = new WeakMap<HTMLVideoElement, number>();
      let seq = 0;

      function attachVideo(v: HTMLVideoElement) {
        if (winAny.__probeVideoIds.has(v)) return;
        const idx = seq++;
        winAny.__probeVideoIds.set(v, idx);
        let lastTimeUpdateMs = -1000;

        for (const evName of VIDEO_EVENTS) {
          v.addEventListener(evName, () => {
            const now = performance.now();
            if (evName === "timeupdate") {
              if (now - lastTimeUpdateMs < 500) return;
              lastTimeUpdateMs = now;
            }
            win.__heroProbe.events.push(snapVideo(v, idx, evName));
          });
        }
      }

      // Hook HTMLMediaElement.prototype.play to catch any play() rejection directly
      const origPlay = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function (...args: unknown[]) {
        const ret = origPlay.apply(this, args as []);
        if (ret && typeof ret.catch === "function") {
          ret.catch((err: unknown) => {
            win.__heroProbe.playRejections.push({
              tsMs: Math.round(performance.now()),
              name: err instanceof Error ? err.name : String(err),
              message: err instanceof Error ? err.message : String(err),
              src: this.currentSrc,
            });
          });
        }
        return ret;
      };

      const scan = () => {
        document.querySelectorAll("video").forEach((el) => attachVideo(el as HTMLVideoElement));
      };

      const obs = new MutationObserver(scan);
      if (document.documentElement) {
        obs.observe(document.documentElement, { childList: true, subtree: true });
      } else {
        document.addEventListener("DOMContentLoaded", () => {
          scan();
          obs.observe(document.documentElement, { childList: true, subtree: true });
        });
      }

      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
            if (!entry.hadRecentInput && entry.value) win.__heroProbe.cls += entry.value;
          }
        }).observe({ type: "layout-shift", buffered: true });
      } catch {}
      try {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) win.__heroProbe.lcp = Math.round(last.startTime);
        }).observe({ type: "largest-contentful-paint", buffered: true });
      } catch {}
    });

    await page.goto(sc.baseUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForSelector('section[aria-label="Hero showcase"]', { timeout: 20000 });

    const heroBox = await page.locator('section[aria-label="Hero showcase"]').boundingBox();
    // Crop right/upper clear background area of hero where video shows unobstructed by foreground CTA/headline text
    const cropBox = heroBox
      ? isMobile
        ? {
            x: Math.round(heroBox.x + heroBox.width * 0.15),
            y: Math.round(heroBox.y + 84),
            width: Math.max(80, Math.round(heroBox.width * 0.7)),
            height: Math.max(80, Math.round(heroBox.height * 0.35)),
          }
        : {
            x: Math.round(heroBox.x + heroBox.width * 0.52),
            y: Math.round(heroBox.y + 90),
            width: Math.max(120, Math.round(heroBox.width * 0.44)),
            height: Math.max(120, Math.round(heroBox.height * 0.65)),
          }
      : { x: 100, y: 100, width: 300, height: 200 };

    interface Sample {
      tMs: number;
      slideLabel: string;
      headline: string;
      posterVisible: boolean;
      timerPaused: boolean;
      visibilityState: string;
      dHash: string;
      hammingVsPrev: number;
      madVsPrev: number;
      videos: Array<{
        probeId: string;
        src: string;
        currentTime: number;
        duration: number | null;
        readyState: number;
        networkState: number;
        paused: boolean;
        ended: boolean;
        opacity: string;
        parentOpacity: string;
      }>;
    }

    const samples: Sample[] = [];
    let prevGray: Uint8Array | null = null;
    let prevHash: string | null = null;
    let stackProbe: Record<string, unknown> | null = null;
    let didCaptureMidFreeze = false;
    const startWall = Date.now();

    while (Date.now() - startWall < PROBE_DURATION_MS) {
      const tickStart = Date.now();
      const tMs = tickStart - startWall;

      const [{ data: b64 }, domState] = await Promise.all([
        cdp.send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
          clip: {
            x: cropBox.x,
            y: cropBox.y,
            width: cropBox.width,
            height: cropBox.height,
            scale: 0.25,
          },
        }),
        page.evaluate(() => {
          const hero = document.querySelector('section[aria-label="Hero showcase"]');
          const h1 = hero?.querySelector("h1");
          const labelSpan = hero?.querySelector("span.uppercase");
          const idMap = (window as unknown as { __probeVideoIds?: WeakMap<HTMLVideoElement, number> }).__probeVideoIds;
          const videos = Array.from(hero?.querySelectorAll("video") || []).map((v, domIdx) => {
            const p = v.parentElement;
            const mappedId = idMap?.get(v);
            return {
              probeId: mappedId !== undefined ? String(mappedId) : String(domIdx),
              src: v.currentSrc || v.querySelector("source")?.getAttribute("src") || "",
              currentTime: Number(v.currentTime.toFixed(3)),
              duration: Number.isFinite(v.duration) ? Number(v.duration.toFixed(3)) : null,
              readyState: v.readyState,
              networkState: v.networkState,
              paused: v.paused,
              ended: v.ended,
              opacity: getComputedStyle(v).opacity,
              parentOpacity: p ? getComputedStyle(p).opacity : "1",
            };
          });
          return {
            slideLabel: labelSpan?.textContent?.trim() || "",
            headline: h1?.getAttribute("aria-label") || h1?.textContent?.trim() || "",
            posterVisible: hero?.getAttribute("data-hero-poster-visible") === "true",
            timerPaused: hero?.getAttribute("data-hero-timer-paused") === "true",
            visibilityState: document.visibilityState,
            videos,
          };
        }),
      ]);

      const png = decodePng(Buffer.from(b64, "base64"));
      const gray = downscaleGray(png, 64, 36);
      const dHash = computeDHashHex(png);
      const mad = prevGray ? Number(meanAbsDiff(gray, prevGray).toFixed(3)) : 0;
      const hamming = prevHash ? hammingHex(dHash, prevHash) : 0;
      prevGray = gray;
      prevHash = dHash;

      samples.push({
        tMs,
        slideLabel: domState.slideLabel,
        headline: domState.headline,
        posterVisible: domState.posterVisible,
        timerPaused: domState.timerPaused,
        visibilityState: domState.visibilityState,
        dHash,
        hammingVsPrev: hamming,
        madVsPrev: mad,
        videos: domState.videos,
      });

      // Capture elementsFromPoint + overlay hide test once around ~4.5s (during suspected freeze window)
      if (!didCaptureMidFreeze && tMs >= 4500) {
        didCaptureMidFreeze = true;
        const { data: beforeB64 } = await cdp.send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
        });
        fs.writeFileSync(path.join(outDir, "mid-t4500-before.png"), Buffer.from(beforeB64, "base64"));
        stackProbe = await page.evaluate(() => {
          const hero = document.querySelector('section[aria-label="Hero showcase"]');
          if (!hero) return { error: "no hero" };
          const r = hero.getBoundingClientRect();
          const pts = [
            [r.left + r.width * 0.5, r.top + r.height * 0.5],
            [r.left + r.width * 0.25, r.top + r.height * 0.25],
            [r.left + r.width * 0.75, r.top + r.height * 0.25],
            [r.left + r.width * 0.25, r.top + r.height * 0.75],
            [r.left + r.width * 0.75, r.top + r.height * 0.75],
          ];
          const stacks = pts.map(([x, y]) => {
            const els = document.elementsFromPoint(x, y).slice(0, 8);
            return {
              point: [Math.round(x), Math.round(y)],
              elements: els.map((el) => {
                const st = getComputedStyle(el);
                return {
                  tag: el.tagName,
                  cls: (el as HTMLElement).className?.toString().slice(0, 80) || "",
                  z: st.zIndex,
                  op: st.opacity,
                  bg: st.backgroundColor,
                  hasBgImg: st.backgroundImage !== "none",
                };
              }),
            };
          });
          // Temporarily hide overlay/poster candidates to compare screenshot
          const hidden: Array<{ el: HTMLElement; prev: string }> = [];
          hero.querySelectorAll(".hero-scrim, img, .hero-poster-zoom").forEach((el) => {
            const h = el as HTMLElement;
            hidden.push({ el: h, prev: h.style.display });
            h.style.display = "none";
          });
          return { stacks, hiddenCount: hidden.length };
        });
        const { data: afterB64 } = await cdp.send("Page.captureScreenshot", {
          format: "png",
          fromSurface: true,
        });
        fs.writeFileSync(path.join(outDir, "mid-t4500-no-overlays.png"), Buffer.from(afterB64, "base64"));
        await page.evaluate(() => {
          const hero = document.querySelector('section[aria-label="Hero showcase"]');
          hero?.querySelectorAll(".hero-scrim, img, .hero-poster-zoom").forEach((el) => {
            (el as HTMLElement).style.display = "";
          });
        });
      }

      const elapsed = Date.now() - tickStart;
      if (elapsed < 250) {
        await new Promise((r) => setTimeout(r, 250 - elapsed));
      }
    }

    const probeDump = await page.evaluate(() => {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      return {
        ...(window as unknown as { __heroProbe: Record<string, unknown> }).__heroProbe,
        navTiming: nav
          ? {
              domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
              loadEventMs: Math.round(nav.loadEventEnd),
              domInteractiveMs: Math.round(nav.domInteractive),
            }
          : null,
      };
    });

    // Analyze freeze windows (> 1.0s where visual frame didn't change while slideLabel constant)
    interface FreezeWindow {
      slideLabel: string;
      startMs: number;
      endMs: number;
      durationMs: number;
      posterShownDuringWindow: boolean;
      timerPausedDuringWindow: boolean;
      videoCurrentTimeStart: number | null;
      videoCurrentTimeEnd: number | null;
    }
    const freezeWindows: FreezeWindow[] = [];
    let winStartIdx: number | null = null;

    const pickActiveVideo = (s: Sample) =>
      s.videos.find((v) => v.parentOpacity === "1" && v.opacity !== "0") ||
      s.videos.find((v) => v.parentOpacity === "1") ||
      s.videos[0];

    for (let i = 1; i < samples.length; i++) {
      const prev = samples[i - 1];
      const cur = samples[i];
      const sameSlide = prev.slideLabel === cur.slideLabel;
      const visuallySame = cur.madVsPrev < 0.8 && cur.hammingVsPrev <= 1;
      if (sameSlide && visuallySame) {
        if (winStartIdx === null) winStartIdx = i - 1;
      } else {
        if (winStartIdx !== null) {
          const dur = samples[i - 1].tMs - samples[winStartIdx].tMs;
          if (dur > 1000) {
            const winSlice = samples.slice(winStartIdx, i);
            freezeWindows.push({
              slideLabel: samples[winStartIdx].slideLabel,
              startMs: samples[winStartIdx].tMs,
              endMs: samples[i - 1].tMs,
              durationMs: dur,
              posterShownDuringWindow: winSlice.every((w) => w.posterVisible),
              timerPausedDuringWindow: winSlice.every((w) => w.timerPaused),
              videoCurrentTimeStart: pickActiveVideo(samples[winStartIdx])?.currentTime ?? null,
              videoCurrentTimeEnd: pickActiveVideo(samples[i - 1])?.currentTime ?? null,
            });
          }
          winStartIdx = null;
        }
      }
    }
    if (winStartIdx !== null) {
      const last = samples.length - 1;
      const dur = samples[last].tMs - samples[winStartIdx].tMs;
      if (dur > 1000) {
        const winSlice = samples.slice(winStartIdx, last + 1);
        freezeWindows.push({
          slideLabel: samples[winStartIdx].slideLabel,
          startMs: samples[winStartIdx].tMs,
          endMs: samples[last].tMs,
          durationMs: dur,
          posterShownDuringWindow: winSlice.every((w) => w.posterVisible),
          timerPausedDuringWindow: winSlice.every((w) => w.timerPaused),
          videoCurrentTimeStart: pickActiveVideo(samples[winStartIdx])?.currentTime ?? null,
          videoCurrentTimeEnd: pickActiveVideo(samples[last])?.currentTime ?? null,
        });
      }
    }

    const unexpectedFreezes = freezeWindows.filter(
      (w) => !(w.posterShownDuringWindow && w.timerPausedDuringWindow)
    );

    const typedDump = probeDump as {
      cls?: number;
      lcp?: number | null;
      events?: Array<{ event: string; currentTime: number }>;
    };

    const summary = {
      scenario: sc,
      freezeWindows,
      unexpectedFreezes,
      stackProbe,
      probeDump,
      network: Array.from(netMap.values()),
      consoleErrors,
      samples,
    };
    fs.writeFileSync(path.join(outDir, "result.json"), JSON.stringify(summary, null, 2));
    console.log(
      `[PROBE] ${sc.id}: samples=${samples.length}, freezes=${freezeWindows.length}, unexpected=${unexpectedFreezes.length}, windows=${JSON.stringify(freezeWindows)}`
    );

    await context.tracing.stop({ path: path.join(outDir, "trace.zip") });
    await context.close();

    if (process.env.PROBE_ASSERT === "1") {
      expect(consoleErrors.length).toBe(0);
      expect(typedDump.cls ?? 0).toBeLessThan(0.05);
      expect(unexpectedFreezes.length).toBe(0);
      if (sc.id === "prod-mobile-none-cpu1-rmOff" && typedDump.lcp != null) {
        expect(typedDump.lcp).toBeLessThan(2500);
      }
      if (sc.reducedMotion === "no-preference") {
        const maxCt = Math.max(
          0,
          ...samples.flatMap((s) => s.videos.map((v) => v.currentTime))
        );
        expect(maxCt).toBeGreaterThan(2);
      }
    }
  });
}
