"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface HeroVideoSlide {
  id: string;
  video: string;
  webmSrc?: string;
  poster: string;
  label: string;
  headlineLines: readonly string[];
  headline: string;
  accentPhrase?: string;
  subtext: string;
}

const HERO_VIDEO_SLIDES: readonly HeroVideoSlide[] = [
  {
    id: "process",
    video: "/hero/hero-1-process.mp4",
    poster: "/videos/hero-1-process-poster.webp",
    label: "End-to-End Manufacturing",
    headlineLines: ["From Molten Metal to", "Finished Precision."],
    headline: "From Molten Metal to Finished Precision.",
    accentPhrase: "Finished Precision.",
    subtext:
      "Casting, forging and CNC machining under one roof, delivering components built to exact specification.",
  },
  {
    id: "forging",
    video: "/hero/hero-2-forging.mp4",
    poster: "/videos/hero-2-forging-poster.webp",
    label: "Forging",
    headlineLines: ["Strength Forged Into", "Every Part."],
    headline: "Strength Forged Into Every Part.",
    accentPhrase: "Every Part.",
    subtext:
      "Controlled heat and hydraulic force produce dense, durable components for demanding applications.",
  },
  {
    id: "machining",
    video: "/hero/hero-3-machining.mp4",
    poster: "/videos/hero-3-machining-poster.webp",
    label: "CNC Machining & Automation",
    headlineLines: ["Tolerances You", "Can Trust."],
    headline: "Tolerances You Can Trust.",
    accentPhrase: "Can Trust.",
    subtext:
      "High-precision CNC machining with robotic handling for consistent quality, batch after batch.",
  },
  {
    id: "analysis",
    video: "/hero/hero-4-analysis.mp4",
    poster: "/videos/hero-4-analysis-poster.webp",
    label: "Engineering & Analysis",
    headlineLines: ["Engineered.", "Analyzed. Verified."],
    headline: "Engineered. Analyzed. Verified.",
    accentPhrase: "Verified.",
    subtext:
      "From CAD and stress simulation to inspection, every design is validated before and after it is made.",
  },
];

const CROSSFADE_MS = 600;
const MIN_DWELL_MS = 6000;
const DEFAULT_DURATION_MS = 10000;
const STALL_GRACE_MS = 800;
const POSTER_FADE_MS = 300;
const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function renderHeadlineLineWithAccent(
  line: string,
  accentPhrase: string | undefined,
  animateWithCss: boolean
) {
  if (!accentPhrase || !line.includes(accentPhrase)) {
    return line;
  }
  const idx = line.indexOf(accentPhrase);
  const before = line.slice(0, idx);
  const after = line.slice(idx + accentPhrase.length);

  return (
    <>
      {before}
      <span className="relative inline-block">
        {accentPhrase}
        {animateWithCss ? (
          <span
            aria-hidden="true"
            className="hero-ssr-underline absolute left-0 right-0 -bottom-1 block rounded-full"
            style={{ height: "3px", backgroundColor: "#e8720a" }}
          />
        ) : (
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.92, ease: EASE_CURVE }}
            className="absolute left-0 right-0 -bottom-1 block rounded-full"
            style={{
              height: "3px",
              backgroundColor: "#e8720a",
              transformOrigin: "left center",
            }}
          />
        )}
      </span>
      {after}
    </>
  );
}

const emptySubscribe = () => () => {};

function subscribeReducedMotion(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getSlowConnectionSnapshot(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  const saveData = Boolean(nav.connection?.saveData);
  const effectiveType = nav.connection?.effectiveType;
  return saveData || effectiveType === "slow-2g" || effectiveType === "2g";
}

export default function HeroVideoCarousel() {
  const hasHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const isSlowConnection = useSyncExternalStore(
    emptySubscribe,
    getSlowConnectionSnapshot,
    () => false
  );
  const [current, setCurrent] = useState(0);
  const [transitionCount, setTransitionCount] = useState(0);
  const [fadingOutIdx, setFadingOutIdx] = useState<number | null>(null);
  const [playingMap, setPlayingMap] = useState<Record<number, boolean>>({});
  const [stalledMap, setStalledMap] = useState<Record<number, boolean>>({});
  const [playRejectedMap, setPlayRejectedMap] = useState<Record<number, boolean>>({});
  const [posterHiddenMap, setPosterHiddenMap] = useState<Record<number, boolean>>({});
  const [durationMap, setDurationMap] = useState<Record<number, number>>({});
  const [hasFirstPlayed, setHasFirstPlayed] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const crossfadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stallTimersRef = useRef<Record<number, ReturnType<typeof setTimeout> | null>>({});
  const posterHideTimersRef = useRef<Record<number, ReturnType<typeof setTimeout> | null>>({});
  const touchStartXRef = useRef<number | null>(null);
  const dwellElapsedMsRef = useRef(0);
  const lastDwellTickRef = useRef<number | null>(null);

  const staticPosterOnly = !hasHydrated || prefersReducedMotion || isSlowConnection;
  const shouldPlay =
    hasHydrated &&
    !prefersReducedMotion &&
    !isSlowConnection &&
    !userPaused &&
    isTabVisible &&
    isInView;

  const isCurrentBuffering = Boolean(stalledMap[current]);
  const isCurrentPlayRejected = Boolean(playRejectedMap[current]);
  const isCurrentVideoActive =
    Boolean(playingMap[current]) && !isCurrentBuffering && !isCurrentPlayRejected;
  const isTimerPaused =
    !shouldPlay || !isCurrentVideoActive || isCurrentBuffering || isCurrentPlayRejected;
  const isActivePosterVisible = staticPosterOnly || !isCurrentVideoActive;

  // Pause video playback when hero scrolls offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause when browser tab is hidden or Escape key is pressed
  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState !== "hidden");
    };
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setUserPaused(true);
      }
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("keydown", onGlobalKeyDown);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("keydown", onGlobalKeyDown);
    };
  }, []);

  const clearStallTimer = useCallback((idx: number) => {
    const t = stallTimersRef.current[idx];
    if (t) {
      clearTimeout(t);
      stallTimersRef.current[idx] = null;
    }
  }, []);

  const clearPosterHideTimer = useCallback((idx: number) => {
    const t = posterHideTimersRef.current[idx];
    if (t) {
      clearTimeout(t);
      posterHideTimersRef.current[idx] = null;
    }
  }, []);

  const markSlidePlaying = useCallback(
    (idx: number) => {
      clearStallTimer(idx);
      setHasFirstPlayed(true);
      setStalledMap((prev) => (prev[idx] ? { ...prev, [idx]: false } : prev));
      setPlayRejectedMap((prev) => (prev[idx] ? { ...prev, [idx]: false } : prev));
      setPlayingMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));

      clearPosterHideTimer(idx);
      posterHideTimersRef.current[idx] = setTimeout(() => {
        setPosterHiddenMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
      }, POSTER_FADE_MS + 20);
    },
    [clearPosterHideTimer, clearStallTimer]
  );

  const scheduleStallFallback = useCallback(
    (idx: number) => {
      if (stallTimersRef.current[idx]) return;
      stallTimersRef.current[idx] = setTimeout(() => {
        stallTimersRef.current[idx] = null;
        clearPosterHideTimer(idx);
        setPosterHiddenMap((prev) => (prev[idx] === false ? prev : { ...prev, [idx]: false }));
        setStalledMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
      }, STALL_GRACE_MS);
    },
    [clearPosterHideTimer]
  );

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (staticPosterOnly) return;
      const normalized =
        ((nextIdx % HERO_VIDEO_SLIDES.length) + HERO_VIDEO_SLIDES.length) %
        HERO_VIDEO_SLIDES.length;
      if (normalized === current) return;

      clearStallTimer(current);
      clearPosterHideTimer(normalized);
      if (crossfadeTimerRef.current) clearTimeout(crossfadeTimerRef.current);

      dwellElapsedMsRef.current = 0;
      lastDwellTickRef.current = null;
      setFadingOutIdx(current);
      setCurrent(normalized);
      setTransitionCount((c) => c + 1);
      setPlayingMap((prev) => ({ ...prev, [normalized]: false }));
      setStalledMap((prev) => ({ ...prev, [normalized]: false }));
      setPlayRejectedMap((prev) => ({ ...prev, [normalized]: false }));
      setPosterHiddenMap((prev) => ({ ...prev, [normalized]: false }));

      const targetEl = videoRefs.current[normalized];
      if (targetEl) {
        targetEl.currentTime = 0;
      }

      crossfadeTimerRef.current = setTimeout(() => {
        setFadingOutIdx(null);
      }, CROSSFADE_MS + 50);
    },
    [clearPosterHideTimer, clearStallTimer, current, staticPosterOnly]
  );

  useEffect(() => {
    const stallTimers = stallTimersRef.current;
    const posterHideTimers = posterHideTimersRef.current;
    return () => {
      if (crossfadeTimerRef.current) clearTimeout(crossfadeTimerRef.current);
      Object.values(stallTimers).forEach((t) => {
        if (t) clearTimeout(t);
      });
      Object.values(posterHideTimers).forEach((t) => {
        if (t) clearTimeout(t);
      });
    };
  }, []);

  // Release network & decoder resources for inactive videos; drive active play/pause
  useIsomorphicLayoutEffect(() => {
    if (staticPosterOnly) return;

    const activeSet = new Set<number>([current]);
    if (fadingOutIdx !== null) activeSet.add(fadingOutIdx);
    if (hasFirstPlayed && !isCurrentBuffering) {
      activeSet.add((current + 1) % HERO_VIDEO_SLIDES.length);
    }

    HERO_VIDEO_SLIDES.forEach((_, idx) => {
      const el = videoRefs.current[idx];
      if (!el) return;

      el.muted = true;
      el.defaultMuted = true;
      el.playsInline = true;

      if (!activeSet.has(idx)) {
        el.pause();
        if (el.getAttribute("src") || el.querySelector("source")) {
          el.removeAttribute("src");
          el.load();
        }
        return;
      }

      if (idx === current && shouldPlay) {
        if (el.ended) el.currentTime = 0;
        // Reconcile state immediately if browser already began playback before effect ran
        if (!el.paused && el.readyState >= 2 && el.currentTime > 0) {
          markSlidePlaying(idx);
        }
        const p = el.play();
        if (p && typeof p.catch === "function") {
          p.catch((err: unknown) => {
            if (err instanceof DOMException && err.name === "AbortError") return;
            clearPosterHideTimer(idx);
            setPosterHiddenMap((prev) => ({ ...prev, [idx]: false }));
            setPlayRejectedMap((prev) => ({ ...prev, [idx]: true }));
          });
        }
      } else {
        el.pause();
        if (idx !== current && idx !== fadingOutIdx) {
          el.currentTime = 0;
        }
      }
    });
  }, [
    current,
    fadingOutIdx,
    hasFirstPlayed,
    isCurrentBuffering,
    shouldPlay,
    staticPosterOnly,
    markSlidePlaying,
    clearPosterHideTimer,
  ]);

  // Accumulate active playing dwell time; pauses cleanly during stalls, hidden tab, offscreen, or pause
  useEffect(() => {
    if (isTimerPaused || staticPosterOnly) {
      lastDwellTickRef.current = null;
      return;
    }

    lastDwellTickRef.current = performance.now();
    const interval = setInterval(() => {
      const now = performance.now();
      const prevTick = lastDwellTickRef.current ?? now;
      lastDwellTickRef.current = now;
      const activeEl = videoRefs.current[current];
      if (!activeEl || activeEl.paused || activeEl.readyState < 2) {
        return;
      }
      dwellElapsedMsRef.current += now - prevTick;
      const durSec = durationMap[current];
      const dwellTargetMs = Math.max(
        durSec && Number.isFinite(durSec) && durSec > 0
          ? durSec * 1000
          : DEFAULT_DURATION_MS,
        MIN_DWELL_MS
      );
      if (dwellElapsedMsRef.current >= dwellTargetMs) {
        goToSlide(current + 1);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [current, durationMap, goToSlide, isTimerPaused, staticPosterOnly]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (staticPosterOnly) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(current - 1);
    } else if (e.key === "Escape") {
      setUserPaused(true);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null || staticPosterOnly) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 45) {
      goToSlide(diff > 0 ? current + 1 : current - 1);
    }
  };

  const nextIndex = (current + 1) % HERO_VIDEO_SLIDES.length;
  const activeSlide = staticPosterOnly
    ? HERO_VIDEO_SLIDES[0]
    : HERO_VIDEO_SLIDES[current];

  const visibleVideoIndices = new Set<number>([current]);
  if (fadingOutIdx !== null) visibleVideoIndices.add(fadingOutIdx);
  if (hasFirstPlayed && !isCurrentBuffering) visibleVideoIndices.add(nextIndex);

  const isInitialSsrPass = transitionCount === 0;
  const cssLineClass = (idx: number) =>
    idx === 0
      ? "hero-ssr-mask-0"
      : idx === 1
        ? "hero-ssr-mask-1"
        : "hero-ssr-mask-2";

  return (
    <section
      ref={sectionRef}
      aria-label="Hero showcase"
      data-hero-slide={activeSlide.id}
      data-hero-poster-visible={isActivePosterVisible ? "true" : "false"}
      data-hero-timer-paused={isTimerPaused ? "true" : "false"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-[#0a0e1a] min-h-[560px] h-[min(100svh,760px)] lg:h-screen focus-visible:outline-none"
      style={{ touchAction: "pan-y" }}
    >
      {/* Video & Poster Layer (z-0) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {staticPosterOnly ? (
          <Image
            src={HERO_VIDEO_SLIDES[0].poster}
            alt={HERO_VIDEO_SLIDES[0].headline}
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
              filter: "brightness(1.1) contrast(1.05) saturate(1.05)",
            }}
          />
        ) : (
          HERO_VIDEO_SLIDES.map((slide, idx) => {
            if (!visibleVideoIndices.has(idx)) return null;
            const isActive = idx === current;
            const isFadingOut = idx === fadingOutIdx;
            const zIndex = isActive ? 2 : isFadingOut ? 1 : 0;
            const showPosterOverlay =
              !playingMap[idx] ||
              Boolean(stalledMap[idx]) ||
              Boolean(playRejectedMap[idx]);
            const keepPosterMounted = showPosterOverlay || !posterHiddenMap[idx];
            const slideDur = durationMap[idx];
            const needsLoop = Boolean(slideDur && slideDur * 1000 < MIN_DWELL_MS);

            return (
              <div
                key={slide.id}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex,
                  opacity: isActive ? 1 : 0,
                  transition: `opacity ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
              >
                <video
                  ref={(node) => {
                    videoRefs.current[idx] = node;
                  }}
                  poster={slide.poster}
                  loop={needsLoop}
                  muted
                  playsInline
                  preload={isActive ? "auto" : "metadata"}
                  controls={false}
                  controlsList="nodownload noplaybackrate nofullscreen"
                  disablePictureInPicture
                  disableRemotePlayback
                  aria-hidden="true"
                  onLoadedMetadata={(e) => {
                    const dur = e.currentTarget.duration;
                    if (Number.isFinite(dur) && dur > 0) {
                      setDurationMap((prev) =>
                        prev[idx] === dur ? prev : { ...prev, [idx]: dur }
                      );
                    }
                  }}
                  onCanPlay={(e) => {
                    if (idx === current && shouldPlay && e.currentTarget.paused) {
                      const p = e.currentTarget.play();
                      if (p && typeof p.catch === "function") {
                        p.catch((err: unknown) => {
                          if (err instanceof DOMException && err.name === "AbortError") {
                            return;
                          }
                          clearPosterHideTimer(idx);
                          setPosterHiddenMap((prev) => ({ ...prev, [idx]: false }));
                          setPlayRejectedMap((prev) => ({ ...prev, [idx]: true }));
                        });
                      }
                    }
                  }}
                  onPlaying={() => {
                    markSlidePlaying(idx);
                  }}
                  onTimeUpdate={(e) => {
                    if (
                      idx === current &&
                      shouldPlay &&
                      !e.currentTarget.paused &&
                      e.currentTarget.currentTime > 0 &&
                      (!playingMap[idx] || stalledMap[idx])
                    ) {
                      markSlidePlaying(idx);
                    }
                  }}
                  onWaiting={() => {
                    if (idx === current && shouldPlay) {
                      scheduleStallFallback(idx);
                    }
                  }}
                  onStalled={() => {
                    if (idx === current && shouldPlay) {
                      scheduleStallFallback(idx);
                    }
                  }}
                  onError={() => {
                    if (idx === current) {
                      clearStallTimer(idx);
                      clearPosterHideTimer(idx);
                      setPosterHiddenMap((prev) => ({ ...prev, [idx]: false }));
                      setStalledMap((prev) => ({ ...prev, [idx]: true }));
                    }
                  }}
                  onEnded={() => {
                    if (idx === current && shouldPlay && !needsLoop) {
                      const durMs = slideDur ? slideDur * 1000 : DEFAULT_DURATION_MS;
                      if (
                        dwellElapsedMsRef.current >= Math.min(MIN_DWELL_MS, durMs) - 300 ||
                        durMs >= MIN_DWELL_MS
                      ) {
                        goToSlide((idx + 1) % HERO_VIDEO_SLIDES.length);
                      }
                    }
                  }}
                  className="hero-video absolute inset-0 w-full h-full object-cover"
                  style={{
                    zIndex: 1,
                    filter: "brightness(1.1) contrast(1.05) saturate(1.05)",
                    opacity: 1,
                  }}
                >
                  {slide.webmSrc && (
                    <source src={slide.webmSrc} type="video/webm" />
                  )}
                  <source src={slide.video} type="video/mp4" />
                </video>
                {/* Exact frame-0 poster above video until playback starts; 300ms fade-out then removed */}
                {keepPosterMounted && (
                  <div
                    className="absolute inset-0"
                    style={{
                      zIndex: 2,
                      opacity: showPosterOverlay ? 1 : 0,
                      transition: `opacity ${POSTER_FADE_MS}ms ease`,
                      pointerEvents: "none",
                    }}
                  >
                    <Image
                      src={slide.poster}
                      alt=""
                      fill
                      priority={idx === 0}
                      sizes="100vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center",
                        filter: "brightness(1.1) contrast(1.05) saturate(1.05)",
                      }}
                    />
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Single Responsive Scrim Overlay */}
        <div aria-hidden="true" className="hero-scrim absolute inset-0 z-10" />
      </div>

      {/* Desktop Left Vertical Accent Line */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute z-10"
        style={{
          left: "64px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "3px",
          height: "120px",
          background:
            "linear-gradient(to bottom, transparent, #e8720a, transparent)",
        }}
      />

      {/* Foreground Copy & Actions */}
      <div
        className="relative z-20 h-full flex flex-col justify-end lg:justify-center !px-5 lg:!pl-24 lg:!pr-12"
        style={{
          paddingTop: "80px",
          paddingBottom: "max(36px, env(safe-area-inset-bottom))",
        }}
      >
        <div className="w-full max-w-[720px] lg:pt-8">
          {isInitialSsrPass ? (
            <div key="ssr-initial">
              {/* Eyebrow */}
              <div
                className="flex items-center"
                style={{ gap: "10px", marginBottom: "14px" }}
              >
                <span
                  aria-hidden="true"
                  className="hero-ssr-line"
                  style={{
                    width: "28px",
                    height: "2px",
                    background: "#e8720a",
                    flexShrink: 0,
                    display: "inline-block",
                  }}
                />
                <span
                  className="uppercase font-mono font-bold text-[#ff9f47]"
                  style={{
                    fontSize: "13px",
                    letterSpacing: "0.14em",
                    lineHeight: 1.2,
                  }}
                >
                  {activeSlide.label}
                </span>
              </div>

              {/* SSR-visible Selectable Headline with Line Masks */}
              <h1
                aria-label={activeSlide.headline}
                className="text-white"
                style={{
                  fontSize: "clamp(2rem, 5.2vw, 4.35rem)",
                  lineHeight: 1.08,
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  marginBottom: "18px",
                  textShadow: "0 1px 12px rgba(10, 14, 26, 0.45)",
                }}
              >
                {activeSlide.headlineLines.map((line, idx) => (
                  <span
                    key={line}
                    aria-hidden="true"
                    className="block overflow-hidden"
                    style={{ paddingBottom: "4px" }}
                  >
                    <span className={`block ${cssLineClass(idx)}`}>
                      {renderHeadlineLineWithAccent(
                        line,
                        activeSlide.accentPhrase,
                        true
                      )}
                      {idx < activeSlide.headlineLines.length - 1 ? " " : ""}
                    </span>
                  </span>
                ))}
              </h1>

              {/* Supporting Copy */}
              <p
                className="hero-ssr-subtext text-slate-100/90 font-normal"
                style={{
                  fontSize: "clamp(15px, 1.5vw, 17px)",
                  lineHeight: 1.65,
                  maxWidth: "560px",
                  marginBottom: "28px",
                  textShadow: "0 1px 10px rgba(10, 14, 26, 0.4)",
                }}
              >
                {activeSlide.subtext}
              </p>

              {/* Buttons: 1 Primary + 1 Outline */}
              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center"
                style={{ gap: "12px" }}
              >
                <div className="hero-ssr-btn-0">
                  <Link
                    href="/solutions"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full font-bold text-white transition-transform duration-200 active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
                    style={{
                      minHeight: "48px",
                      padding: "13px 28px",
                      gap: "8px",
                      fontSize: "15px",
                      letterSpacing: "0.02em",
                      background: "linear-gradient(135deg, #e8720a, #f59332)",
                      boxShadow: "0 8px 28px rgba(232, 114, 10, 0.32)",
                      textDecoration: "none",
                    }}
                  >
                    <span>Explore Our Solutions</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                <div className="hero-ssr-btn-1">
                  <Link
                    href="/process"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full font-semibold text-white/95 border border-white/30 bg-white/[0.08] backdrop-blur-md transition-colors duration-200 active:scale-[0.98] [@media(hover:hover)]:hover:bg-white/15 [@media(hover:hover)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
                    style={{
                      minHeight: "48px",
                      padding: "13px 24px",
                      fontSize: "15px",
                      textDecoration: "none",
                    }}
                  >
                    Watch the process
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSlide.id}-${transitionCount}`}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, transition: { duration: 0.1 } }
                    : { opacity: 0, transition: { duration: 0.2, ease: EASE_CURVE } }
                }
              >
                {/* Eyebrow: line draws left-to-right (500ms) -> label fades in */}
                <div
                  className="flex items-center"
                  style={{ gap: "10px", marginBottom: "14px" }}
                >
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.5,
                      ease: EASE_CURVE,
                    }}
                    style={{
                      width: "28px",
                      height: "2px",
                      background: "#e8720a",
                      flexShrink: 0,
                      display: "inline-block",
                      transformOrigin: "left center",
                    }}
                  />
                  <motion.span
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.05 : 0.35,
                      delay: prefersReducedMotion ? 0 : 0.2,
                      ease: EASE_CURVE,
                    }}
                    className="uppercase font-mono font-bold text-[#ff9f47]"
                    style={{
                      fontSize: "13px",
                      letterSpacing: "0.14em",
                      lineHeight: 1.2,
                    }}
                  >
                    {activeSlide.label}
                  </motion.span>
                </div>

                {/* Masked Headline Lines (800ms, 80ms stagger) */}
                <h1
                  aria-label={activeSlide.headline}
                  className="text-white"
                  style={{
                    fontSize: "clamp(2rem, 5.2vw, 4.35rem)",
                    lineHeight: 1.08,
                    fontWeight: 900,
                    letterSpacing: "-0.02em",
                    marginBottom: "18px",
                    textShadow: "0 1px 12px rgba(10, 14, 26, 0.45)",
                  }}
                >
                  {activeSlide.headlineLines.map((line, idx) => (
                    <span
                      key={line}
                      aria-hidden="true"
                      className="block overflow-hidden"
                      style={{ paddingBottom: "4px" }}
                    >
                      <motion.span
                        className="block"
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { y: "100%" }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { y: "0%" }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0.05 : 0.8,
                          delay: prefersReducedMotion ? 0 : idx * 0.08,
                          ease: EASE_CURVE,
                        }}
                      >
                        {renderHeadlineLineWithAccent(
                          line,
                          activeSlide.accentPhrase,
                          false
                        )}
                        {idx < activeSlide.headlineLines.length - 1 ? " " : ""}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                {/* Supporting Text (y 12->0, 600ms, 250ms delay) */}
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.05 : 0.6,
                    delay: prefersReducedMotion ? 0 : 0.25,
                    ease: EASE_CURVE,
                  }}
                  className="text-slate-100/90 font-normal"
                  style={{
                    fontSize: "clamp(15px, 1.5vw, 17px)",
                    lineHeight: 1.65,
                    maxWidth: "560px",
                    marginBottom: "28px",
                    textShadow: "0 1px 10px rgba(10, 14, 26, 0.4)",
                  }}
                >
                  {activeSlide.subtext}
                </motion.p>

                {/* Staggered Buttons (y 12->0, 80ms apart) */}
                <div
                  className="flex flex-col sm:flex-row items-stretch sm:items-center"
                  style={{ gap: "12px" }}
                >
                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.05 : 0.5,
                      delay: prefersReducedMotion ? 0 : 0.32,
                      ease: EASE_CURVE,
                    }}
                  >
                    <Link
                      href="/solutions"
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-full font-bold text-white transition-transform duration-200 active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
                      style={{
                        minHeight: "48px",
                        padding: "13px 28px",
                        gap: "8px",
                        fontSize: "15px",
                        letterSpacing: "0.02em",
                        background: "linear-gradient(135deg, #e8720a, #f59332)",
                        boxShadow: "0 8px 28px rgba(232, 114, 10, 0.32)",
                        textDecoration: "none",
                      }}
                    >
                      <span>Explore Our Solutions</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </motion.div>

                  <motion.div
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.05 : 0.5,
                      delay: prefersReducedMotion ? 0 : 0.4,
                      ease: EASE_CURVE,
                    }}
                  >
                    <Link
                      href="/process"
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-full font-semibold text-white/95 border border-white/30 bg-white/[0.08] backdrop-blur-md transition-colors duration-200 active:scale-[0.98] [@media(hover:hover)]:hover:bg-white/15 [@media(hover:hover)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
                      style={{
                        minHeight: "48px",
                        padding: "13px 24px",
                        fontSize: "15px",
                        textDecoration: "none",
                      }}
                    >
                      Watch the process
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Visually hidden accessibility Pause/Play toggle revealed only on :focus-visible */}
      {!staticPosterOnly && (
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? "Play background video" : "Pause background video"}
          aria-pressed={userPaused}
          className="hero-pause-btn sr-only focus-visible:not-sr-only"
        >
          {userPaused ? (
            <Play size={14} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause size={14} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      )}
    </section>
  );
}
