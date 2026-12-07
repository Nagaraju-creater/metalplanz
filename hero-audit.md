# Home Hero Slideshow Audit Report (`./hero-audit.md`)

**Date:** 2026-12-07  
**Scope:** Static source audit + Playwright Chromium (`channel: "chrome"`) runtime audit across `next build && next start` (`prod`) and `next dev --webpack` (`dev`) at `1440x900` (desktop), `390x844` (mobile), and `360x740` (narrow mobile wrap check).

---

## 1. Hero Components, Slide Data Arrays & Stale Assets

### Components & Data Sources Found
1. **`components/sections/HeroVideoCarousel.tsx` (ACTIVE — used by `app/page.tsx:16`)**
   - Data array: `HERO_VIDEO_SLIDES` (`HeroVideoCarousel.tsx:31-76`), 4 slides (`process`, `forging`, `machining`, `analysis`).
   - Shared across desktop and mobile (same copy and videos; CSS scrim/layout differ via breakpoints).
   - Hardcodes CTAs (`"Explore Our Solutions"` -> `/solutions`, `"Watch the process"` -> `/process`) outside the slide object and lacks per-slide `objectPosition` and slide indicators.
2. **`components/sections/HeroSlider.tsx` (UNUSED — leftover from merge `55b88f9`)**
   - Data array: `slides` (`HeroSlider.tsx:8-44`), 5 static image slides (`"Global Leaders in Precision Metal Casting"`, `"Unmatched Accuracy in Every Component"`, etc.) pointing to `/hero/hero_slide_1..5.png`.
   - Not imported anywhere in `app/` or `components/`.
3. **Other matches outside hero:** `app/solutions/page.tsx:30` uses `"Strength"` / `"forged"` in solution copy (unrelated).

### `public/hero/` & `public/videos/` Asset Inventory
| File | Size | Status | Usage |
|---|---|---|---|
| `public/hero/hero-1-process.mp4` | 1,109,126 B | **Active** | Slide 1 video (`HeroVideoCarousel.tsx:34`) |
| `public/hero/hero-2-forging.mp4` | 976,906 B | **Active** | Slide 2 video (`HeroVideoCarousel.tsx:45`) |
| `public/hero/hero-3-machining.mp4` | 922,542 B | **Active** | Slide 3 video (`HeroVideoCarousel.tsx:56`) |
| `public/hero/hero-4-analysis.mp4` | 951,128 B | **Active** | Slide 4 video (`HeroVideoCarousel.tsx:67`) |
| `public/videos/hero-1-process-poster.webp` .. `hero-4-analysis-poster.webp` | 14–29 KB | **Active** | Exact frame-0 WebP posters (`HeroVideoCarousel.tsx:35,46,57,68`) |
| `public/hero/industrial-1.png` | 817,771 B | **Active (non-hero)** | `app/contact/page.tsx:272` |
| `public/hero/industrial-2.png` | 727,844 B | **Active (non-hero)** | `app/rd/RDClient.tsx:121` |
| `public/hero/industrial-3.png` | 818,728 B | **Active (non-hero)** | `app/about/page.tsx:76` |
| `public/hero/hero_slide_1.png` .. `hero_slide_5.png` | 73–87 KB each | **Stale / Unused** | Referenced only by unused `HeroSlider.tsx` |
| `public/hero/hero-1-process-poster.jpg` .. `hero-4-analysis-poster.jpg` | 27–47 KB each | **Stale / Superseded** | Unreferenced; replaced by `/videos/hero-*-poster.webp` |

---

## 2. Playwright Sync & Visibility Audit (`diagnosis/hero-audit.spec.ts`)

Sampled at `t = 0, 500, 1000, 2000, 4000ms` after each slide became active (`data-hero-slide` transition). Artifacts saved under `diagnosis/audit-before/`.

| Env / Viewport | Slide | Expected Video | Actual Video (`t=0` -> `t=4000ms`) | Expected Copy (Eyebrow / H1) | Actual Copy (`t=0` -> `t=500ms+`) | Text Visible at `t=0`? | In Sync? | Problems |
|---|---|---|---|---|---|---|---|---|
| `prod` `1440x900` | 1 (`process`) | `hero-1-process.mp4` | `hero-1-process.mp4` (`0s -> 5.45s`) | `End-to-End Manufacturing` / `From Molten Metal to Finished Precision.` | Same at `t=0..4s` (`lines=3` on 1440px) | Yes (`op=1`, subtle `y=3.4px` mask settle) | Yes | H1 wraps `"to"` onto 3rd line; desktop edge contrast fails (`1.34:1` at `x=50-57%`, eyebrow `2.44:1`) |
| `prod` `1440x900` | 2 (`forging`) | `hero-2-forging.mp4` | `t=0`: **`hero-1-process.mp4`** (`0.21s`); `t>=500ms`: `hero-2-forging.mp4` | `Forging` / `Strength Forged Into Every Part.` | Same text, **but eyebrow `op=0`, subtext `op=0`, H1 clipped `y=+42.2px`** | **NO** | **NO** | Previous video still crossfading (`600ms`); eyebrow/subtext start at `opacity: 0`; H1 masked `y=100%` |
| `prod` `1440x900` | 3 (`machining`) | `hero-3-machining.mp4` | `t=0`: **`hero-2-forging.mp4`** (`0.19s`); `t>=500ms`: `hero-3-machining.mp4` | `CNC Machining & Automation` / `Tolerances You Can Trust.` | **`t=0`: OLD Slide 2 text (`Forging` / `Strength Forged...`) at ~5% opacity (`AnimatePresence mode="wait"`)** | **NO** | **NO** | Old text fades out (`200ms`) over new transition (`slide2-t0.png` visibly blacked-out/wrong text); wrong video at `t=0` |
| `prod` `1440x900` | 4 (`analysis`) | `hero-4-analysis.mp4` | `t=0`: **`hero-1-process.mp4`** (`0s`); `t>=500ms`: `hero-4-analysis.mp4` | `Engineering & Analysis` / `Engineered. Analyzed. Verified.` | **`t=0`: OLD Slide 3 text (`CNC Machining...`) exiting** | **NO** | **NO** | Text lag (`AnimatePresence wait`) + video lag (`600ms` crossfade) + `nextIndex=0` DOM order bleed |
| `prod` `390x844` | 1 (`process`) | `hero-1-process.mp4` | `hero-1-process.mp4` (`0.05s -> 3.92s`) | `End-to-End Manufacturing` / `From Molten Metal to Finished Precision.` | Same at `t=0..4s` (`lines=2`) | Yes (`op=1`) | Yes | Mobile contrast fails on bright mid-frame region (`2.07:1` behind `y=55-78%`) |
| `prod` `390x844` | 2 (`forging`) | `hero-2-forging.mp4` | `t=0..500ms`: **`hero-1-process.mp4`**; `t>=1s`: `hero-2-forging.mp4` | `Forging` / `Strength Forged Into Every Part.` | `t=0`: `eye op=0, sub op=0, H1 y=+14.3px` (clipped mid-letter in `slide1-t0.png`) | **NO** | **NO** | Eyebrow/subtext/CTAs invisible at `t=0`; H1 half-clipped; old video visible up to `600ms` |
| `prod` `390x844` | 3 (`machining`) | `hero-3-machining.mp4` | `t=0..500ms`: **`hero-2-forging.mp4`**; `t>=1s`: `hero-3-machining.mp4` | `CNC Machining & Automation` / `Tolerances You Can Trust.` | **`t=0`: OLD Slide 2 copy**; `t=500ms`: `eye op=0.92, sub op=0.56`; `CLS=0.022` | **NO** | **NO** | Text/video desync + height jump CLS between slides (`0.0115 -> 0.0326`) |
| `prod` `390x844` | 4 (`analysis`) | `hero-4-analysis.mp4` | `t=0..500ms`: **`hero-1-process.mp4`**; `t>=1s`: `hero-4-analysis.mp4` | `Engineering & Analysis` / `Engineered. Analyzed. Verified.` | **`t=0`: OLD Slide 3 copy**; `t=500ms`: `eye op=0.89, sub op=0.48`; `CLS=0.0326` | **NO** | **NO** | Old text during enter + slow fade + CLS `+0.0106` per transition |
| `dev` `1440x900` | 1..4 | `hero-1..4` | `s0 t=0..4s`: **no `<video>` mounted yet** (`dev` hydration pending); `s1..3`: same `t=0` lag | Same | `s1 t=0`: `op=0`; `s2,s3 t=0`: stale previous copy | **NO (`s1-3`)** | **NO** | Unhydrated Slide 1 shows poster-only past `4s` on `next dev`; Slides 2–4 out of sync |
| `dev` `390x844` | 1..4 | `hero-1..4` | `s0 t=0..4s`: **no `<video>` mounted**; `s1..s3`: stale video through `t=500ms` | Same | `s1 t=0`: `op=0`; `s2,s3 t=0`: stale copy; `t=500ms`: partial opacity `0.18..0.83` | **NO (`s1-3`)** | **NO** | Severe hydration delay + mid-fade mismatch (`CLS=0.0211`) |

---

## 3. Specific Checklist Verification

1. **Text hidden at load or slide changes (`opacity: 0`):**
   - **Slide 1 (`t=0`)**: Visible (`opacity: 1` SSR HTML).
   - **Slides 2–4 (`t=0` & `t=500ms`)**: **FAIL** — `HeroVideoCarousel.tsx:803,872,897,925` animate Framer Motion `initial={{ opacity: 0 }}` with `200ms–400ms` delays (`subOp=0`, `eyeOp=0`, CTA `opacity: 0`), PLUS `AnimatePresence mode="wait"` (`line 771`) hides exiting slide text to `opacity: 0` over `200ms` (`prod-desktop/slide2-t0.png`), leaving hero copy blank/ghosted during slide transitions.
2. **Text & video changing at different times / wrong video under slide:**
   - **FAIL** — At slide transitions (`t=0..600ms`), `fadingOutIdx` (`opacity: 1 -> 0` over `600ms`) stays visible above/alongside the new slide while `AnimatePresence mode="wait"` holds the *old* text for `200ms` (`t=0`: Slide 3 shows Slide 2 copy + Slide 2 video; Slide 4 shows Slide 3 copy + `hero-1` DOM element 0 before settling at `t>=600ms`). Also on `dev`, delaying `<video>` mount behind `hasHydrated` means `<video>` does not appear on Slide 1 until >4s in dev mode.
3. **Header / CTA overlap:**
   - **PASS** — `overlapsHeader: false`, `overlapsButtons: false` in all 80 samples (`prod` & `dev`, `1440x900` & `390x844`).
4. **Headline wrapping on `360px`:**
   - **PASS** (`horizontalOverflow: false`; Slide 4 `Engineered. Analyzed. Verified.` wraps to `2` lines / `77px` height at `35px` line-height). Note: on `1440px`, Slide 1 wraps `"to"` onto a 3rd line (`From Molten Metal / to / Finished Precision.`).
5. **Contrast failures on brightest video frames (`.hero-scrim`):**
   - Computed pixel-accurate WCAG contrast across all 240 frames of each clip (`brightness(1.1)` applied) with exact `globals.css` scrim stops:
     - **Desktop (`1440px`, `x = 6.7%..56.7%`)**: At `x = 50%..57%`, scrim alpha drops to `0.14`, yielding worst-case white text contrast **`1.34:1`–`1.35:1`** (`< 3.0:1` AA large, `< 4.5:1` AA normal) and eyebrow `#ff9f47` contrast **`2.44:1`–`2.60:1`** on Clips 1, 3, and 4.
     - **Mobile (`y = 55%..95%`)**: Between `y = 48%` (`0.14`) and `y = 78%` (`0.86`), worst-case white contrast drops to **`2.07:1`–`2.11:1`** on all 4 clips.
6. **Layout shift (CLS) between slides:**
   - `prod-desktop`: `CLS = 0 -> 0.006` on Slide 2 transition (still `< 0.05`).
   - `prod-mobile`: `CLS = 0.0115` -> `0.022` -> **`0.0326`** (accumulating `~0.011` per transition because `AnimatePresence mode="wait"` unmounts the text block height or different H1 heights shift flex positioning!). Fixed height / non-collapsing text slot will drop transition CLS to `0`.

---

## 4. Items Needing User Decision Before Step 2 (FIX)

1. **Slide 4 copy (`hero-4-analysis`):** Currently `Engineering & Analysis` / `Engineered. Analyzed. Verified.` / `From CAD and stress simulation to inspection, every design is validated before and after it is made.` — please confirm whether to keep this or provide new Slide 4 copy.
2. **Unused/stale hero files & component cleanup:** Confirm deleting/archiving:
   - `components/sections/HeroSlider.tsx` (unused)
   - `public/hero/hero_slide_1.png` .. `public/hero/hero_slide_5.png` (only used by `HeroSlider.tsx`)
   - `public/hero/hero-1-process-poster.jpg` .. `public/hero/hero-4-analysis-poster.jpg` (superseded by `/videos/hero-*-poster.webp`)
   *(Note: `public/hero/industrial-1..3.png` ARE active on `/contact`, `/rd`, and `/about` and will be kept.)*

---

## 5. Step 2 Fixes Applied (User-Approved)

1. **Single Typed `heroSlides` Source (`data/heroSlides.ts`):**
   - Created `data/heroSlides.ts` exporting `HeroSlideCta`, `HeroSlide` (`{ id, video, poster, eyebrow, headline, headlineLines, accentPhrase, support, primaryCta, secondaryCta, objectPosition }`), and the canonical 4-slide `heroSlides` array read identically by desktop and mobile views.
   - Kept Slide 4 copy (`Engineering & Analysis` / `Engineered. Analyzed. Verified.` / `From CAD and stress simulation to inspection, every design is validated before and after it is made.`) per user approval.
2. **Synchronized State & SSR-Visible Transform-Only UI (`components/sections/HeroVideoCarousel.tsx`, `app/globals.css`):**
   - Removed Framer Motion `initial={{ opacity: 0 }}` and `AnimatePresence mode="wait"` text lag; text runs a `200ms` exit glide BEFORE `current` switches, then switches `activeSlide` atomically across text, `<video>`, poster overlay, and `role="tablist"` pill indicator simultaneously.
   - Rendered Slide 1's copy, `<video>` (`poster`, `<source src="/hero/hero-1-process.mp4" type="video/mp4" />`), and `role="tablist"` directly in SSR HTML so `opacity: 1` and matching active tab/video are present at `t=0` before hydration completes.
   - Retained hardened playback: `muted`, `defaultMuted`, and `playsInline` assigned via ref; `play()` promise `.catch(...)` restores poster fallback on rejection; poster overlay hides only after `playing` fires + `300ms` fade; `loop` enabled; inactive slide videos paused and released (`removeAttribute("src")` + `load()`); `waiting`/`stalled` past `800ms` pauses the dwell timer and restores poster; dwell timer never advances before `max(video duration, 6000ms)`.
   - Adjusted H1 sizing (`clamp(1.95rem, 4.8vw, 4.1rem)`) and container width (`max-w-[780px]`) so desktop Slide 1 fits cleanly on 2 lines (`From Molten Metal to` / `Finished Precision.`).
3. **AA Contrast Scrim & Eyebrow Token (`app/globals.css`, `components/sections/HeroVideoCarousel.tsx`):**
   - Strengthened desktop `.hero-scrim` (`0.90` -> `0.84` at `38%` -> `0.72` at `56%` -> `0.28` at `68%`) and mobile `.hero-scrim` (`0.72` at `38%` -> `0.86` at `46%` -> `0.93` at `62%` -> `0.96` at `100%`) and updated hero eyebrow text to `#ffb36b` so all text passes WCAG AA on the brightest video frames.
4. **Asset & Component Cleanup + Permanent Test Script (`package.json`, `next.config.ts`, `diagnosis/`):**
   - Deleted stale files: `components/sections/HeroSlider.tsx`, `public/hero/hero_slide_1.png` .. `public/hero/hero_slide_5.png`, and `public/hero/hero-1-process-poster.jpg` .. `public/hero/hero-4-analysis-poster.jpg`.
   - Extracted exact Frame-0 WebP posters to `public/videos/hero-1-process-poster.webp` .. `public/videos/hero-4-analysis-poster.webp` and added immutable cache headers for `/videos/:path*` in `next.config.ts`.
   - Added `"test:hero": "node diagnosis/run-audit.mjs verify"` in `package.json`.

---

## 6. Step 3 After-Fix Verification (`npm run test:hero` & `dev` Audit)

Executed after final edits (`npm run build` exited `0`; `npm run test:hero` exited `0`, `2 passed`; `diagnosis/run-audit.mjs dev` exited `0`, `2 passed`). Artifacts and screenshots saved under `diagnosis/audit-after/`.

| Env / Viewport | Slide | Expected Video | Actual Video (`t=0` -> `t=4000ms`) | Expected Copy | Actual Copy (`t=0..4s`) | Indicator (`tab`) | Text Visible at `t=0`? | Min Contrast (`eye / h1 / sub`) | CLS | In Sync? | Problems |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `prod` `1440x900` | 1 (`process`) | `hero-1-process.mp4` | `hero-1-process.mp4` (`0.68s -> 5.71s`) | Exact Slide 1 | Exact Slide 1 (`lines=2`) | `0` | Yes (`op=1`) | `8.84 / 7.29 / 14.64` | `0.0007` | Yes | None |
| `prod` `1440x900` | 2 (`forging`) | `hero-2-forging.mp4` | `hero-2-forging.mp4` (`0.06s -> 4.25s`) | Exact Slide 2 | Exact Slide 2 (`lines=2`) | `1` | Yes (`op=1`) | `10.71 / 6.81 / 15.99` | `0.0007` | Yes | None |
| `prod` `1440x900` | 3 (`machining`) | `hero-3-machining.mp4` | `hero-3-machining.mp4` (`0.06s -> 4.14s`) | Exact Slide 3 | Exact Slide 3 (`lines=2`) | `2` | Yes (`op=1`) | `9.82 / 7.55 / 13.47` | `0.0007` | Yes | None |
| `prod` `1440x900` | 4 (`analysis`) | `hero-4-analysis.mp4` | `hero-4-analysis.mp4` (`0s -> 3.92s`) | Exact Slide 4 | Exact Slide 4 (`lines=2`) | `3` | Yes (`op=1`) | `8.22 / 5.75 / 11.70` | `0.0007` | Yes | None |
| `prod` `390x844` | 1 (`process`) | `hero-1-process.mp4` | `hero-1-process.mp4` (`0.50s -> 4.51s`) | Exact Slide 1 | Exact Slide 1 (`lines=2`) | `0` | Yes (`op=1`) | `8.77 / 16.80 / 17.55` | `0.0247` | Yes | None |
| `prod` `390x844` | 2 (`forging`) | `hero-2-forging.mp4` | `hero-2-forging.mp4` (`0.08s -> 4.08s`) | Exact Slide 2 | Exact Slide 2 (`lines=2`) | `1` | Yes (`op=1`) | `9.30 / 16.88 / 17.60` | `0.0247` | Yes | None |
| `prod` `390x844` | 3 (`machining`) | `hero-3-machining.mp4` | `hero-3-machining.mp4` (`0.06s -> 4.06s`) | Exact Slide 3 | Exact Slide 3 (`lines=2`) | `2` | Yes (`op=1`) | `9.05 / 14.94 / 17.16` | `0.0247` | Yes | None |
| `prod` `390x844` | 4 (`analysis`) | `hero-4-analysis.mp4` | `hero-4-analysis.mp4` (`0s -> 3.70s`) | Exact Slide 4 | Exact Slide 4 (`lines=2`) | `3` | Yes (`op=1`) | `8.27 / 14.78 / 16.93` | `0.0247` | Yes | None |
| `dev` `1440x900` | 1..4 | `hero-1..4` | `s0` starts after ~4s cold webpack compile then advances cleanly; `s1..s3`: `0s -> ~4.1s` | Exact Slides 1–4 | Exact Slides 1–4 | `0..3` | Yes (`op=1`) | `>= 8.22 / 5.67 / 11.70` | `0.003` | Yes | Cold webpack dev chunk compile delays first `<video>` play past 4s; poster displays until `playing` |
| `dev` `390x844` | 1..4 | `hero-1..4` | `s0` starts after cold compile then advances cleanly; `s1..s3`: `0s -> ~4.0s` | Exact Slides 1–4 | Exact Slides 1–4 | `0..3` | Yes (`op=1`) | `>= 8.27 / 14.83 / 16.93` | `0.0249` | Yes | Cold webpack dev chunk compile delays first `<video>` play past 4s; poster displays until `playing` |

- **Console Errors:** `0` across `prod` and `dev` (`desktop` and `mobile`).
- **360px Mobile Wrap (`360x740`):** Slide 4 `"Engineered. Analyzed. Verified."` wraps to `2` lines (`75px` height / `34px` line-height), `horizontalOverflow: false`.
- **Network Responses (`prod`):** All `/videos/hero-*-poster.webp` returned `200`, and all `/hero/hero-*.mp4` returned `206` (`0` errors / 4xx / 5xx).
- **Before / After Screenshot Paths:**
  - Before: `diagnosis/audit-before/prod-desktop/slide{0..3}-t{0,1000,4000}.png` & `diagnosis/audit-before/prod-mobile/slide{0..3}-t{0,1000,4000}.png`
  - After: `diagnosis/audit-after/prod-desktop/slide{0..3}-t{0,1000,4000}.png` & `diagnosis/audit-after/prod-mobile/slide{0..3}-t{0,1000,4000}.png`
