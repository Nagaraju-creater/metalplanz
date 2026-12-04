# Hero Video Freeze Diagnosis Report

**Date:** 2026-12-04  
**Target:** Home page hero (`components/sections/HeroVideoCarousel.tsx`, `app/page.tsx`, `app/globals.css`)  
**Symptom:** On Slide 1 (*"From Molten Metal to Finished Precision."*), the background frame freezes (~3.3s–8.3s after load on mobile / slow connection via `next dev`) until advancing to Slide 2; Slides 2+ play normally.

---

## PHASE 1A: Static Analysis

### 1. Hero Component & Background Layer Stack (`components/sections/HeroVideoCarousel.tsx`, `app/globals.css`)
Mounted at `app/page.tsx:16` inside `<div id="home" className="scroll-mt-24">`.

| Layer (DOM order) | Selector / Element | Breakpoint | Position | `z-index` | `opacity` | Notes |
|---|---|---|---|---|---|---|
| Section root | `<section aria-label="Hero showcase">` | All | `relative` | `auto` | `1` | `bg-[#0a0e1a]`, `min-h-[560px] h-[min(100svh,760px)] lg:h-screen`, `tabIndex={0}` |
| Backdrop wrapper | `div.absolute.inset-0.z-0.pointer-events-none` | All | `absolute inset-0` | `0` | `1` | Contains per-slide media containers (`visibleVideoIndices`: `current`, `nextIndex`, `fadingOutIdx`) |
| Reduced-motion / 2G branch | `<Image src={HERO_VIDEO_SLIDES[0].poster} fill priority>` | `staticPosterOnly` | `absolute inset-0` | `auto` | `1` | Only rendered after hydration when `prefers-reduced-motion: reduce` or `saveData` / `2g` / `slow-2g` |
| Slide container | `div` (key=`slide.id`) | `!staticPosterOnly` | `absolute inset-0` | Active=`2`, FadingOut=`1`, Next=`0` | Active=`1`, else `0` | `transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)` |
| Poster wrapper | `div.hero-poster-zoom.absolute.inset-0` | `!staticPosterOnly` | `absolute inset-0` | `1` | `1` | CSS animation `heroPosterZoom 8s cubic-bezier(0.22, 1, 0.36, 1) forwards` (`scale(1)` -> `scale(1.04)`) |
| Poster image | `<Image src={slide.poster} fill priority={idx===0}>` | `!staticPosterOnly` | `absolute inset-0` | inherits `1` | `1` | Always opaque behind `<video>`; covers `<video>` whenever `video.opacity === 0` |
| Video element | `<video className="hero-video absolute inset-0 ...">` | `!staticPosterOnly` | `absolute inset-0` | `2` | `playingMap[idx] ? 1 : 0` | `transition: opacity 400ms ease`, CSS filter `brightness(1.1) contrast(1.05) saturate(1.05)` |
| Scrim overlay | `div.hero-scrim.absolute.inset-0.z-10` | Responsive CSS | `absolute inset-0` | `10` | `1` | Desktop: left-weighted gradient (`rgba(10,14,26,0.86)` -> `0%`); `<1024px`: bottom-weighted gradient (`rgba(10,14,26,0.42)` top -> `0` mid -> `0.94` bottom) |
| Left accent line | `div.hidden.lg:block.absolute.z-10` | `>=1024px` | `absolute` (`left:64px`) | `10` | `1` | Decorative 3x120px gradient bar |
| Foreground copy/CTAs | `div.relative.z-20.h-full` | All | `relative` | `20` | `1` | Headline (`h1`), subtext, 2 CTAs (`Explore Our Solutions`, `Watch the process`) |
| Accessibility toggle | `button.hero-pause-btn.sr-only.focus-visible:not-sr-only` | All | `sr-only` (`z-30` focused) | `30` (focus) | `1` | Escape or Space/Enter toggles `userPaused` |

### 2. Autoplay, Attributes & Event Logic (`components/sections/HeroVideoCarousel.tsx`)
- **Attributes rendered on `<video>` (lines 375–425):**
  - `poster={slide.poster}`
  - `autoPlay={isActive && shouldPlay}` (true on Slide 0 in SSR HTML!)
  - `muted` (React omits boolean `muted` in SSR HTML, synced in `useIsomorphicLayoutEffect` lines 243–244: `el.muted = true; el.defaultMuted = true;`)
  - `playsInline`
  - `preload={isActive ? "auto" : idx === nextIndex ? "metadata" : "none"}`
  - **`loop` is NOT present.**
- **Events listened to:**
  - `onCanPlay` (lines 389–400): calls `el.play()` once (`canPlayRetryRef`) if `paused`.
  - `onPlaying` (lines 401–406): sets `hasStartedPlaybackRef.current = true` and `playingMap[idx] = true`.
  - `onEnded` (lines 407–412): advances `goToSlide((idx + 1) % length)`.
  - **`waiting`, `stalled`, `error`, `pause`, `loadeddata`, `timeupdate` are NOT handled.**
- **`play()` handling (lines 247–252):** `el.play()?.catch(() => {})` silently swallows rejections without surfacing fallback state or pausing timers.
- **Timer logic (lines 261–266):**
  - `SLIDE_TIMER_MS = 10000`, fallback timeout `SLIDE_TIMER_MS + 1500` (`11500ms`) only runs when `shouldPlay && !playingMap[current]`.
  - When `playingMap[current]` is `true`, advancement depends exclusively on `<video>` firing `ended`.
  - When `waiting`/`stalled` occurs mid-playback, timers are NOT paused and poster is NOT restored.

### 3. Focus / Scroll Audit
- `Select-String` on `components/sections/HeroVideoCarousel.tsx`, `app/page.tsx`, `app/layout.tsx` matched **0** occurrences of `scrollIntoView`, `.focus(`, `autoFocus`, `scrollTo`, or `scrollBy`.

---

## PHASE 1B: Source Clip Analysis

> Note: System PATH lacked standalone `ffmpeg`/`ffprobe` binaries (Playwright's `ffmpeg-win64.exe` is stripped to `mjpeg`/`libvpx_vp8`/`png` only). Stream metadata, exact top-level MP4 box byte offsets (`ftyp`/`moov`/`mdat`/`stss`/`hdlr`/`stsd`), per-frame MAD motion, dB freeze detection, and Laplacian sharpness were measured directly via Python 3.14 + `opencv-python 5.0.0.93` + `numpy 2.4.3` + binary ISO BMFF atom parser.

| Clip | Size | Res / FPS | Duration | Bitrate | Codec / Audio | `moov` before `mdat` (`faststart`) | Keyframes (`stss`) | Poster vs Frame 0 MAD |
|---|---|---|---|---|---|---|---|---|
| `hero-1-process.mp4` | 1,109,126 B (1.06 MB) | 1280x720 / 24 fps | 10.00s (240f) | 887.3 kbps | `avc1` (H.264) / None | **Yes** (`moov` @ 32, `mdat` @ 3784) | **1 / 240** (10s GOP!) | 5.99 (`46,850 B` JPG) |
| `hero-2-forging.mp4` | 976,906 B (0.93 MB) | 1280x720 / 24 fps | 10.00s (240f) | 781.5 kbps | `avc1` (H.264) / None | **Yes** (`moov` @ 32, `mdat` @ 3776) | **1 / 240** (10s GOP!) | 13.64 (`29,627 B` JPG) |
| `hero-3-machining.mp4` | 922,542 B (0.88 MB) | 1280x720 / 24 fps | 10.00s (240f) | 738.0 kbps | `avc1` (H.264) / None | **Yes** (`moov` @ 32, `mdat` @ 3780) | **2 / 240** (~5s GOP) | 10.29 (`35,688 B` JPG) |
| `hero-4-analysis.mp4` | 951,128 B (0.91 MB) | 1280x720 / 24 fps | 10.00s (240f) | 760.9 kbps | `avc1` (H.264) / None | **Yes** (`moov` @ 32, `mdat` @ 3768) | **1 / 240** (10s GOP!) | 4.54 (`27,187 B` JPG) |

### Motion, Freeze & Focus Details (`hero-1-process.mp4` & siblings)
- **Strict freeze (`-60dB`, MAD < 0.255):** `[]` (0 frozen segments in ANY of the 4 clips).
- **Near-static (`-45dB`, MAD < 1.43):** `[]` on Clips 1–3; `0.0–1.46s` on Clip 4 (`hero-4-analysis.mp4`).
- **Low-motion (`-38dB`, MAD < 3.21):** Clip 1 has gentle opening motion `0.0–1.46s` (`s00–01` MAD = `1.182`), then strong continuous motion `s02–s10` (`MAD = 3.92 – 6.53`).
- **Sharpness (Laplacian variance):** Clip 1 `21.70–40.19` across `s00–s10` (shallow-DOF bokeh background with sharp foreground crucible, robot, casting, and CNC milling). Visual inspection of extracted frames (`t=0s, 3s, 5s, 7s`) confirms active, sharp industrial motion throughout.
- **Verdict on clip footage:** **Not static or defective visually.** However, having only **1 keyframe across 10 seconds** (`stss=1`) hampers range recovery/seeking on mobile networks, there is **no WebM source** (`webmSrc` unused), and the JPG posters do **not** match Frame 0 (`MAD = 4.54–13.64`).
- **Clip duration vs dwell:** Clip duration is `10.00s`; slide dwells until `ended` (`10.00s`) or `11.5s` fallback.

---

## PHASE 1C: Runtime Analysis (Chrome 158, Playwright Probe)

Script: `diagnosis/hero-probe.spec.ts` (30s 250ms polling via CDP `Page.captureScreenshot`, media event hooks injected via `addInitScript`, CDP network capture, `recordVideo`, `trace.zip` under `diagnosis/runs/<scenario>/`).

| Scenario | Server | Freeze Detected (start–end, dur) | Video State & Events Around Freeze | Network (`hero-1` / `hero-2`) | Likely Cause |
|---|---|---|---|---|---|
| `prod-mobile-none-cpu1-rmOff` | `next start` | Short-window `<1s` in latest pass; earlier trace captured `0–6.20s (6.20s)` (`ct=3.97s -> 8.13s`, `op=0`) | `playing` @ `3512ms`/`3641ms` before React hydrated -> `v0` stuck at `opacity: 0` when hydration missed `playing` | Both `206` (`Accept-Ranges: bytes`); `hero-2` aborted & retried | Hydration race hides `v0` (`op=0`) behind zooming poster |
| `prod-mobile-fast3g-cpu1-rmOff` | `next start` | Initial wait before playback (`playing` @ `6632ms`), then `waiting` @ `9021–9332ms` (`ct=2.40s`); earlier pass `0–5.14s` + `2.17s` `op=0` | `v0` + `v1` both fetch at `t=0` (`hero-2` aborted `0B` then retried) | `hero-1` `206` (`9142ms`); `hero-2` `206` `CANCELED` + retry | Preload competition (`v1` competes with `v0`) |
| `prod-mobile-fast3g-cpu4-rmOff` | `next start` | **`0–4666ms (4.67s)`** (`ct=0.73s -> 5.00s`) & **`6271–9672ms (3.40s)`** (`ct=6.61s -> 10.0s`) | `playing` @ `7128ms` missed by React; **`v0` played 0->10s at `opacity: 0`** while `hero-poster-zoom` finished its cubic-bezier ease (~3.3s), looking frozen until `ended` @ Slide 2! | `hero-1` `206` (`1.1MB`); `hero-2` `206` `CANCELED` x2 | **Hydration race (`playing` before hydration -> `v0` stuck at `op=0`)** |
| `prod-mobile-slow4g-cpu1-rmOff` | `next start` | **`0–4585ms` (`ct=0->0`)**, **`7395–9046ms (1.65s)` (`ct=1.12->1.27s`)**, **`13060–14364ms (1.30s)` (`ct=2.01->2.01s`)** | Repeated `waiting` stalls (`2.47s–4.95s`); `v0` `opacity=1` freezes last decoded frame on screen; `LCP=15.7s` | `hero-1` `206` (`887kbps` > `400kbps` link); `hero-2` `206` `CANCELED` | **Buffering stalls + bandwidth contention + no `waiting` fallback** |
| `prod-mobile-none-cpu1-rmOn` | `next start` | `0–29758ms (29.76s)` (`ct=null` after unmount) | **SSR rendered `<video autoPlay preload="auto">` anyway**, downloading `1.1MB` & playing `0.305s` before `prefers-reduced-motion` unmounted it! | `hero-1` `206` (`1.1MB`), `hero-2` `206` `CANCELED` x2 | Reduced-motion checked only post-hydration |
| `prod-desktop-none-cpu1-rmOff` | `next start` | **`2898–4820ms (1.92s)`** (`ct=3.82s -> 5.84s`, `op=0`) | `playing` @ `2487ms` -> `v0` played **`0 -> 10s` at `opacity: 0`** (`mid-t4500-no-overlays.png` is solid `#0a0e1a`!); `ended` @ `12494ms` -> Slide 2 `op=1` | `hero-1` `206` (`1.1MB`); `hero-2` `206` `CANCELED` | **Hydration race (`op=0` entire Slide 1)** |
| `prod-desktop-fast3g-cpu1-rmOff` | `next start` | **`0–4727ms (4.73s)`** (`ct=2.16s -> 6.87s`, `op=0`) | `playing` @ `16979ms` -> `v0` played **`0 -> 10s` at `opacity: 0`** until `ended` @ `27043ms` -> Slide 2 `op=1` | `hero-1` `206` (`1.1MB`); `hero-2` `206` `CANCELED` x2 | **Hydration race (`op=0` entire Slide 1)** |
| `prod-desktop-slow4g-cpu4-rmOff` | `next start` | **`807–4666ms (3.86s)` (`ct=0->0`)**, **`10449–11826ms (1.38s)` (`ct=1.60s`)**, **`13080–14333ms (1.25s)` (`ct=2.02s`)** | Repeated `waiting` stalls (`1.3–2.3s`) freezing decoded `<video>` frame on screen | `hero-1` `206`; `hero-2` `206` `CANCELED` | **Buffering stalls + bandwidth contention** |
| `prod-desktop-none-cpu1-rmOn` | `next start` | `0–29819ms (29.82s)` | Same SSR leak: played `0.021s` and downloaded `1.1MB` before `rm` unmounted it | `hero-1` `206` (`1.1MB`) | Reduced-motion checked only post-hydration |
| `dev-mobile-none-cpu1-rmOff` | `next dev` | **`711–4620ms (3.91s)` (`ct=0`)**, **`7166–27392ms (20.23s)` (`ct=1.61s -> 10s -> 0.15s`)** | `playing` @ `9815ms` missed (`op=0` for 10s); **`ended` @ `22056ms` ALSO missed**, leaving Slide 1 stuck until fallback @ `31.6s` | `206` `Accept-Ranges: bytes` | **Dev JS hydration gap misses both `playing` and `ended`!** |
| `dev-mobile-fast3g-cpu4-rmOff` | `next dev` | **`1154–4620ms (3.47s)` (`ct=0`)**, **`6177–29951ms (23.77s)` (`ct=0.03s -> 10s`)** | `playing` @ `13372ms`, `ended` @ `23892ms`, **entire Slide 1 `op=0`** and frozen until end of 30s run! | `206` `Accept-Ranges: bytes` | **Exact user repro: `next dev` + slow net + mobile CPU** |
| `dev-mobile-slow4g-cpu1-rmOff` | `next dev` | **`1259–4754ms` (`ct=0`)**, **`6371–9637ms` (`ct=0`)**, **`9886–29769ms (19.88s)` (`ct=0`)** | Large dev JS + competing `hero-2` prevented `v0` from even starting in 30s | `206` `Accept-Ranges: bytes` | **Dev JS + preload contention + Slow 4G** |

### Overlay Proof (`mid-t4500-before.png` vs `mid-t4500-no-overlays.png`)
In `prod-desktop-none-cpu1-rmOff` at `t=4500ms` (`v0.currentTime === 5.838s`, `paused === false`):
- `mid-t4500-before.png` renders the **opening ladle poster (`hero-1-process-poster.jpg`)** rather than the `5.8s` CNC frame (`hero1_t5s.jpg`).
- Setting `.hero-scrim`, `img`, and `.hero-poster-zoom` to `display: none` (`mid-t4500-no-overlays.png`) yields **solid `#0a0e1a` background** — proving `<video>` (`v0`) was **playing invisibly at `opacity: 0`** underneath the poster because `playingMap[0]` never flipped to `true`.

---

## PHASE 1D: Conclusion

| Hypothesis | Verdict | Evidence |
|---|---|---|
| **(a) Ended / short non-looping clip** | **Contributing in `next dev`** | Clips are 10.00s (normal), no `loop` attr. In `dev-mobile-fast3g-cpu4` & `dev-mobile-none`, late hydration misses `ended` at `10s` -> freezes at `ct=10s`. |
| **(b) Static / blurry footage** | **FALSE** | OpenCV frame diffs: 0 frozen segments at `-60dB`/`-45dB`; `MAD 1.18–6.53`; foreground crisp across `0–10s`. |
| **(c) Cover / overlay hiding video** | **TRUE — PRIMARY ROOT CAUSE** | `v0` starts at `opacity: 0`, only revealed via React `onPlaying` -> `playingMap[0]`. SSR `autoPlay` fires `playing` **before React hydrates**, so `playingMap[0]` stays `false` (`v0.opacity="0"`) while `heroPosterZoom` finishes 92% of its cubic-bezier ease by **~3.3s**, freezing the poster visually until Slide 2 (`~8.3–10s`), where `onPlaying` works normally post-hydration! |
| **(d) Autoplay blocked / `play()` rejected** | **FALSE** | `playRejections: []` across all 12 scenarios. |
| **(e) Buffering stall / no HTTP Range** | **TRUE (slow net buffering) / FALSE (no Range)** | Server sends `206` + `Accept-Ranges: bytes`. On Slow 4G, `v0` stalls in `waiting` (`1.3–4.95s` freezes with frozen decoded frame) exacerbated by `hero-2` (`preload="metadata"`) stealing bandwidth at `t=0`, plus `stss=1` (single keyframe / 10s) and `887kbps` without WebM. |
| **(f) Timer ignoring video state** | **TRUE — CONTRIBUTING** | `fallbackAdvanceRef` (`11.5s`) runs regardless of buffering (`waiting`/`stalled`), and no `waiting`/`stalled` > 800ms handler pauses the slide timer or restores the poster. |
