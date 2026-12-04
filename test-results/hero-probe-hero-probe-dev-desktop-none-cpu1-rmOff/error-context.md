# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hero-probe.spec.ts >> hero-probe :: dev-desktop-none-cpu1-rmOff
- Location: diagnosis\hero-probe.spec.ts:204:3

# Error details

```
TimeoutError: page.waitForSelector: Timeout 20000ms exceeded.
Call log:
  - waiting for locator('section[aria-label="Hero showcase"]') to be visible
    - waiting for" http://127.0.0.1:3102/" navigation to finish...
    - navigated to "http://127.0.0.1:3102/"
    - waiting for" http://127.0.0.1:3102/" navigation to finish...

```

# Test source

```ts
  315 |         "suspend",
  316 |         "ended",
  317 |         "error",
  318 |         "seeking",
  319 |         "timeupdate",
  320 |       ];
  321 | 
  322 |       function snapVideo(v: HTMLVideoElement, idx: number, eventType: string) {
  323 |         const buffered: Array<[number, number]> = [];
  324 |         try {
  325 |           for (let i = 0; i < v.buffered.length; i++) {
  326 |             buffered.push([Number(v.buffered.start(i).toFixed(3)), Number(v.buffered.end(i).toFixed(3))]);
  327 |           }
  328 |         } catch {}
  329 |         return {
  330 |           tsMs: Math.round(performance.now()),
  331 |           videoIdx: idx,
  332 |           event: eventType,
  333 |           currentSrc: v.currentSrc || v.querySelector("source")?.getAttribute("src") || v.getAttribute("src") || "",
  334 |           currentTime: Number(v.currentTime.toFixed(3)),
  335 |           duration: Number.isFinite(v.duration) ? Number(v.duration.toFixed(3)) : null,
  336 |           readyState: v.readyState,
  337 |           networkState: v.networkState,
  338 |           buffered,
  339 |           paused: v.paused,
  340 |           ended: v.ended,
  341 |           opacity: getComputedStyle(v).opacity,
  342 |         };
  343 |       }
  344 | 
  345 |       const attached = new WeakSet<HTMLVideoElement>();
  346 |       let seq = 0;
  347 | 
  348 |       function attachVideo(v: HTMLVideoElement) {
  349 |         if (attached.has(v)) return;
  350 |         attached.add(v);
  351 |         const idx = seq++;
  352 |         v.dataset.probeId = String(idx);
  353 |         let lastTimeUpdateMs = -1000;
  354 | 
  355 |         for (const evName of VIDEO_EVENTS) {
  356 |           v.addEventListener(evName, () => {
  357 |             const now = performance.now();
  358 |             if (evName === "timeupdate") {
  359 |               if (now - lastTimeUpdateMs < 500) return;
  360 |               lastTimeUpdateMs = now;
  361 |             }
  362 |             win.__heroProbe.events.push(snapVideo(v, idx, evName));
  363 |           });
  364 |         }
  365 |       }
  366 | 
  367 |       // Hook HTMLMediaElement.prototype.play to catch any play() rejection directly
  368 |       const origPlay = HTMLMediaElement.prototype.play;
  369 |       HTMLMediaElement.prototype.play = function (...args: unknown[]) {
  370 |         const ret = origPlay.apply(this, args as []);
  371 |         if (ret && typeof ret.catch === "function") {
  372 |           ret.catch((err: unknown) => {
  373 |             win.__heroProbe.playRejections.push({
  374 |               tsMs: Math.round(performance.now()),
  375 |               name: err instanceof Error ? err.name : String(err),
  376 |               message: err instanceof Error ? err.message : String(err),
  377 |               src: this.currentSrc,
  378 |             });
  379 |           });
  380 |         }
  381 |         return ret;
  382 |       };
  383 | 
  384 |       const scan = () => {
  385 |         document.querySelectorAll("video").forEach((el) => attachVideo(el as HTMLVideoElement));
  386 |       };
  387 | 
  388 |       const obs = new MutationObserver(scan);
  389 |       if (document.documentElement) {
  390 |         obs.observe(document.documentElement, { childList: true, subtree: true });
  391 |       } else {
  392 |         document.addEventListener("DOMContentLoaded", () => {
  393 |           scan();
  394 |           obs.observe(document.documentElement, { childList: true, subtree: true });
  395 |         });
  396 |       }
  397 | 
  398 |       try {
  399 |         new PerformanceObserver((list) => {
  400 |           for (const entry of list.getEntries() as Array<PerformanceEntry & { value?: number; hadRecentInput?: boolean }>) {
  401 |             if (!entry.hadRecentInput && entry.value) win.__heroProbe.cls += entry.value;
  402 |           }
  403 |         }).observe({ type: "layout-shift", buffered: true });
  404 |       } catch {}
  405 |       try {
  406 |         new PerformanceObserver((list) => {
  407 |           const entries = list.getEntries();
  408 |           const last = entries[entries.length - 1];
  409 |           if (last) win.__heroProbe.lcp = Math.round(last.startTime);
  410 |         }).observe({ type: "largest-contentful-paint", buffered: true });
  411 |       } catch {}
  412 |     });
  413 | 
  414 |     await page.goto(sc.baseUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
> 415 |     await page.waitForSelector('section[aria-label="Hero showcase"]', { timeout: 20000 });
      |                ^ TimeoutError: page.waitForSelector: Timeout 20000ms exceeded.
  416 | 
  417 |     const heroBox = await page.locator('section[aria-label="Hero showcase"]').boundingBox();
  418 |     // Crop right/upper clear background area of hero where video shows unobstructed by foreground CTA/headline text
  419 |     const cropBox = heroBox
  420 |       ? isMobile
  421 |         ? {
  422 |             x: Math.round(heroBox.x + heroBox.width * 0.15),
  423 |             y: Math.round(heroBox.y + 84),
  424 |             width: Math.max(80, Math.round(heroBox.width * 0.7)),
  425 |             height: Math.max(80, Math.round(heroBox.height * 0.35)),
  426 |           }
  427 |         : {
  428 |             x: Math.round(heroBox.x + heroBox.width * 0.52),
  429 |             y: Math.round(heroBox.y + 90),
  430 |             width: Math.max(120, Math.round(heroBox.width * 0.44)),
  431 |             height: Math.max(120, Math.round(heroBox.height * 0.65)),
  432 |           }
  433 |       : { x: 100, y: 100, width: 300, height: 200 };
  434 | 
  435 |     interface Sample {
  436 |       tMs: number;
  437 |       slideLabel: string;
  438 |       headline: string;
  439 |       visibilityState: string;
  440 |       dHash: string;
  441 |       hammingVsPrev: number;
  442 |       madVsPrev: number;
  443 |       videos: Array<{
  444 |         probeId: string;
  445 |         src: string;
  446 |         currentTime: number;
  447 |         duration: number | null;
  448 |         readyState: number;
  449 |         networkState: number;
  450 |         paused: boolean;
  451 |         ended: boolean;
  452 |         opacity: string;
  453 |         parentOpacity: string;
  454 |       }>;
  455 |     }
  456 | 
  457 |     const samples: Sample[] = [];
  458 |     let prevGray: Uint8Array | null = null;
  459 |     let prevHash: string | null = null;
  460 |     let stackProbe: Record<string, unknown> | null = null;
  461 |     let didCaptureMidFreeze = false;
  462 |     const startWall = Date.now();
  463 | 
  464 |     while (Date.now() - startWall < PROBE_DURATION_MS) {
  465 |       const tickStart = Date.now();
  466 |       const tMs = tickStart - startWall;
  467 | 
  468 |       const [{ data: b64 }, domState] = await Promise.all([
  469 |         cdp.send("Page.captureScreenshot", {
  470 |           format: "png",
  471 |           fromSurface: true,
  472 |           clip: {
  473 |             x: cropBox.x,
  474 |             y: cropBox.y,
  475 |             width: cropBox.width,
  476 |             height: cropBox.height,
  477 |             scale: 0.25,
  478 |           },
  479 |         }),
  480 |         page.evaluate(() => {
  481 |           const hero = document.querySelector('section[aria-label="Hero showcase"]');
  482 |           const h1 = hero?.querySelector("h1");
  483 |           const labelSpan = hero?.querySelector("span.uppercase");
  484 |           const videos = Array.from(hero?.querySelectorAll("video") || []).map((v) => {
  485 |             const p = v.parentElement;
  486 |             return {
  487 |               probeId: v.dataset.probeId || "",
  488 |               src: v.currentSrc || v.querySelector("source")?.getAttribute("src") || "",
  489 |               currentTime: Number(v.currentTime.toFixed(3)),
  490 |               duration: Number.isFinite(v.duration) ? Number(v.duration.toFixed(3)) : null,
  491 |               readyState: v.readyState,
  492 |               networkState: v.networkState,
  493 |               paused: v.paused,
  494 |               ended: v.ended,
  495 |               opacity: getComputedStyle(v).opacity,
  496 |               parentOpacity: p ? getComputedStyle(p).opacity : "1",
  497 |             };
  498 |           });
  499 |           return {
  500 |             slideLabel: labelSpan?.textContent?.trim() || "",
  501 |             headline: h1?.getAttribute("aria-label") || h1?.textContent?.trim() || "",
  502 |             visibilityState: document.visibilityState,
  503 |             videos,
  504 |           };
  505 |         }),
  506 |       ]);
  507 | 
  508 |       const png = decodePng(Buffer.from(b64, "base64"));
  509 |       const gray = downscaleGray(png, 64, 36);
  510 |       const dHash = computeDHashHex(png);
  511 |       const mad = prevGray ? Number(meanAbsDiff(gray, prevGray).toFixed(3)) : 0;
  512 |       const hamming = prevHash ? hammingHex(dHash, prevHash) : 0;
  513 |       prevGray = gray;
  514 |       prevHash = dHash;
  515 | 
```