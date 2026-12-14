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
import { motion } from "framer-motion";
import { ArrowRight, Pause, Play } from "lucide-react";
import { heroSlides, type HeroSlide } from "@/data/heroSlides";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const EXIT_TRANSITION_MS = 200;
const MIN_DWELL_MS = 6000;
const DEFAULT_DURATION_MS = 10000;
const STALL_GRACE_MS = 800;
const POSTER_FADE_MS = 300;
const EASE_CURVE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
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
            initial={{ scaleX: 0.25 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, delay: 0.25, ease: EASE_CURVE }}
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
  const [isExitingText, setIsExitingText] = useState(false);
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
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stallTimersRef = useRef<Record<number, ReturnType<typeof setTimeout> | null>>({});
  const posterHideTimersRef = useRef<Record<number, ReturnType<typeof setTimeout> | null>>({});
  const touchStartXRef = useRef<number | null>(null);
  const dwellElapsedMsRef = useRef(0);
  const lastDwellTickRef = useRef<number | null>(null);

  const activeIdx = prefersReducedMotion || isSlowConnection ? 0 : current;
  const activeSlide: HeroSlide = heroSlides[activeIdx];
  const staticPosterOnly = prefersReducedMotion || isSlowConnection;
  const shouldPlay =
    hasHydrated &&
    !prefersReducedMotion &&
    !isSlowConnection &&
    !userPaused &&
    isTabVisible &&
    isInView;

  const isCurrentBuffering = Boolean(stalledMap[activeIdx]);
  const isCurrentPlayRejected = Boolean(playRejectedMap[activeIdx]);
  const isCurrentVideoActive =
    Boolean(playingMap[activeIdx]) && !isCurrentBuffering && !isCurrentPlayRejected;
  const isTimerPaused =
    !shouldPlay ||
    !isCurrentVideoActive ||
    isCurrentBuffering ||
    isCurrentPlayRejected ||
    isExitingText;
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
        ((nextIdx % heroSlides.length) + heroSlides.length) % heroSlides.length;

      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }

      if (normalized === current) {
        setIsExitingText(false);
        return;
      }

      const commitSlideChange = () => {
        clearStallTimer(current);
        clearPosterHideTimer(normalized);
        dwellElapsedMsRef.current = 0;
        lastDwellTickRef.current = null;

        setIsExitingText(false);
        setCurrent(normalized);
        setTransitionCount((c) => c + 1);
        setPlayingMap((prev) => ({ ...prev, [normalized]: false }));
        setStalledMap((prev) => ({ ...prev, [normalized]: false }));
        setPlayRejectedMap((prev) => ({ ...prev, [normalized]: false }));
        setPosterHiddenMap((prev) => ({ ...prev, [normalized]: false }));

        const targetEl = videoRefs.current[normalized];
        if (targetEl && targetEl.readyState > 0 && targetEl.currentTime > 0) {
          targetEl.currentTime = 0;
        }
      };

      if (prefersReducedMotion) {
        commitSlideChange();
        return;
      }

      // Exit text for 200ms while current slide remains intact, then switch slide index atomically
      setIsExitingText(true);
      exitTimerRef.current = setTimeout(() => {
        exitTimerRef.current = null;
        commitSlideChange();
      }, EXIT_TRANSITION_MS);
    },
    [clearPosterHideTimer, clearStallTimer, current, prefersReducedMotion, staticPosterOnly]
  );

  useEffect(() => {
    const stallTimers = stallTimersRef.current;
    const posterHideTimers = posterHideTimersRef.current;
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      Object.values(stallTimers).forEach((t) => {
        if (t) clearTimeout(t);
      });
      Object.values(posterHideTimers).forEach((t) => {
        if (t) clearTimeout(t);
      });
    };
  }, []);

  // Synchronize muted/playsInline via ref, pause/release inactive videos, and start active playback
  useIsomorphicLayoutEffect(() => {
    if (staticPosterOnly) return;

    const preloadSet = new Set<number>([activeIdx]);
    if (hasFirstPlayed && !isCurrentBuffering) {
      preloadSet.add((activeIdx + 1) % heroSlides.length);
    }

    heroSlides.forEach((_, idx) => {
      const el = videoRefs.current[idx];
      if (!el) return;

      el.muted = true;
      el.defaultMuted = true;
      el.playsInline = true;

      if (!preloadSet.has(idx)) {
        el.pause();
        return;
      }

      if (idx === activeIdx && shouldPlay) {
        if (el.ended) el.currentTime = 0;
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
        if (idx !== activeIdx) {
          el.currentTime = 0;
        }
      }
    });
  }, [
    activeIdx,
    hasFirstPlayed,
    isCurrentBuffering,
    shouldPlay,
    staticPosterOnly,
    clearPosterHideTimer,
  ]);

  // Dwell timer: never advances before max(video duration, 6s), pauses during stalls/pause/hidden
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
      const activeEl = videoRefs.current[activeIdx];
      if (!activeEl || activeEl.paused || activeEl.readyState < 2) {
        return;
      }
      dwellElapsedMsRef.current += now - prevTick;
      const durSec = durationMap[activeIdx];
      const dwellTargetMs = Math.max(
        durSec && Number.isFinite(durSec) && durSec > 0
          ? durSec * 1000
          : DEFAULT_DURATION_MS,
        MIN_DWELL_MS
      );
      if (dwellElapsedMsRef.current >= dwellTargetMs) {
        goToSlide(activeIdx + 1);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [activeIdx, durationMap, goToSlide, isTimerPaused, staticPosterOnly]);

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

  const nextIndex = (activeIdx + 1) % heroSlides.length;
  const visibleVideoIndices = new Set<number>([activeIdx]);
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
            src={heroSlides[0].poster}
            alt={heroSlides[0].headline}
            width={1280}
            height={720}
            priority
            fetchPriority="high"
            sizes="100vw"
            className="hero-media-object w-full h-full object-cover"
            style={{
              ["--hero-obj-pos-desk" as string]: heroSlides[0].objectPosition,
              ["--hero-obj-pos-mob" as string]: heroSlides[0].mobileObjectPosition,
              filter: "brightness(1.1) contrast(1.05) saturate(1.05)",
            }}
          />
        ) : (
          heroSlides.map((slide, idx) => {
            if (!visibleVideoIndices.has(idx)) return null;
            const isActive = idx === activeIdx;
            const showPosterOverlay =
              !playingMap[idx] ||
              Boolean(stalledMap[idx]) ||
              Boolean(playRejectedMap[idx]);
            const keepPosterMounted = showPosterOverlay || !posterHiddenMap[idx];

            return (
              <div
                key={slide.id}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: isActive ? 2 : 0,
                  opacity: isActive ? 1 : 0,
                  pointerEvents: "none",
                }}
              >
                <video
                  ref={(node) => {
                    videoRefs.current[idx] = node;
                  }}
                  poster={slide.poster}
                  loop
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
                    if (idx === activeIdx && shouldPlay && e.currentTarget.paused) {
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
                    const v = e.currentTarget;
                    if (
                      idx === activeIdx &&
                      !v.paused &&
                      v.readyState >= 2 &&
                      v.currentTime > 0.05 &&
                      (stalledMap[idx] || !playingMap[idx])
                    ) {
                      markSlidePlaying(idx);
                    }
                  }}
                  onWaiting={() => {
                    if (idx === activeIdx && shouldPlay) {
                      scheduleStallFallback(idx);
                    }
                  }}
                  onStalled={() => {
                    if (idx === activeIdx && shouldPlay) {
                      scheduleStallFallback(idx);
                    }
                  }}
                  onError={() => {
                    if (idx === activeIdx) {
                      clearStallTimer(idx);
                      clearPosterHideTimer(idx);
                      setPosterHiddenMap((prev) => ({ ...prev, [idx]: false }));
                      setStalledMap((prev) => ({ ...prev, [idx]: true }));
                    }
                  }}
                  className="hero-video hero-media-object absolute inset-0 w-full h-full object-cover"
                  style={{
                    zIndex: 1,
                    ["--hero-obj-pos-desk" as string]: slide.objectPosition,
                    ["--hero-obj-pos-mob" as string]: slide.mobileObjectPosition,
                    filter: "brightness(1.1) contrast(1.05) saturate(1.05)",
                    opacity: 1,
                  }}
                >
                  {slide.webmSrc && (
                    <source src={slide.webmSrc} type="video/webm" />
                  )}
                  <source src={slide.video} type="video/mp4" />
                </video>
                {/* Exact frame-0 poster above video until `playing` fires; 300ms fade-out then removed */}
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
                      width={1280}
                      height={720}
                      priority={idx === 0}
                      fetchPriority={idx === 0 ? "high" : undefined}
                      sizes="100vw"
                      className="hero-media-object w-full h-full object-cover"
                      style={{
                        ["--hero-obj-pos-desk" as string]: slide.objectPosition,
                        ["--hero-obj-pos-mob" as string]: slide.mobileObjectPosition,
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
        <div aria-hidden="true" className="hero-scrim hx-hero-scrim-hide-wm absolute inset-0 z-10" />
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

      {/* Foreground Copy, Actions & Slide Indicator */}
      <div
        className="relative z-20 h-full flex flex-col justify-end lg:justify-center !px-5 lg:!pl-24 lg:!pr-12 xl:!pb-28"
        style={{
          paddingTop: "80px",
          paddingBottom: "max(32px, env(safe-area-inset-bottom))",
        }}
      >
        <div
          className="hero-content-shell w-full max-w-[780px] lg:pt-8"
          style={{
            transform: isExitingText ? "translate3d(0, -6px, 0)" : "translate3d(0, 0, 0)",
            transition: `transform ${EXIT_TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
        >
          {isInitialSsrPass ? (
            <div key="ssr-initial">
              {/* Eyebrow */}
              <div
                className="hero-eyebrow-row flex items-center"
                style={{ gap: "10px" }}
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
                  data-hero-eyebrow
                  className="md:uppercase max-md:normal-case font-mono font-bold text-[#ffb36b] max-md:text-[#ffc68a] max-md:tracking-[0.01em] md:tracking-[0.14em]"
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.2,
                  }}
                >
                  {activeSlide.eyebrow}
                </span>
              </div>

              {/* SSR-visible Selectable Headline (always opacity 1, transform only) */}
              <h1
                aria-label={activeSlide.headline}
                className="hero-headline-h1 text-white max-md:!text-[36px] max-md:leading-[1.1] max-md:!font-extrabold max-md:!tracking-[-0.03em] md:leading-[1.08]"
                style={{
                  fontSize: "clamp(1.95rem, 4.8vw, 4.1rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  textShadow: "0 1px 12px rgba(10, 14, 26, 0.45)",
                }}
              >
                {activeSlide.headlineLines.map((line, idx) => (
                  <span
                    key={line}
                    aria-hidden="true"
                    className={`block ${cssLineClass(idx)}`}
                    style={{ paddingBottom: "4px" }}
                  >
                    {renderHeadlineLineWithAccent(
                      line,
                      activeSlide.accentPhrase,
                      true
                    )}
                    {idx < activeSlide.headlineLines.length - 1 ? " " : ""}
                  </span>
                ))}
              </h1>

              {/* Supporting Copy */}
              <p
                className="hero-support-p hero-ssr-subtext text-slate-100/95 max-md:text-white font-normal"
                style={{
                  fontSize: "clamp(15px, 1.5vw, 17px)",
                  lineHeight: 1.65,
                  maxWidth: "560px",
                  textShadow: "0 1px 10px rgba(10, 14, 26, 0.4)",
                }}
              >
                {activeSlide.support}
              </p>

              {/* Buttons: 1 Primary + 1 Outline */}
              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center"
                style={{ gap: "12px" }}
              >
                <div className="hero-ssr-btn-0 max-md:w-full">
                  <Link
                    href={activeSlide.primaryCta.href}
                    className="w-full md:w-auto inline-flex items-center justify-center rounded-full font-bold text-white transition-transform duration-200 active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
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
                    <span>{activeSlide.primaryCta.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>

                <div className="hero-ssr-btn-1 max-md:w-full">
                  <Link
                    href={activeSlide.secondaryCta.href}
                    className="w-full md:w-auto inline-flex items-center justify-center rounded-full font-semibold text-white/95 max-md:text-white border border-white/30 max-md:border-white/50 bg-white/[0.08] max-md:bg-white/[0.05] backdrop-blur-md transition-colors duration-200 active:scale-[0.98] max-md:active:bg-white/15 [@media(hover:hover)]:hover:bg-white/15 [@media(hover:hover)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
                    style={{
                      minHeight: "48px",
                      padding: "13px 24px",
                      fontSize: "15px",
                      textDecoration: "none",
                    }}
                  >
                    {activeSlide.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div key={`${activeSlide.id}-${transitionCount}`}>
              {/* Eyebrow: transform-only (no opacity: 0) */}
              <div
                className="hero-eyebrow-row flex items-center"
                style={{ gap: "10px" }}
              >
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scaleX: 0.35 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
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
                  data-hero-eyebrow
                  initial={prefersReducedMotion ? false : { y: 6 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    ease: EASE_CURVE,
                  }}
                  className="md:uppercase max-md:normal-case font-mono font-bold text-[#ffb36b] max-md:text-[#ffc68a] max-md:tracking-[0.01em] md:tracking-[0.14em]"
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.2,
                  }}
                >
                  {activeSlide.eyebrow}
                </motion.span>
              </div>

              {/* Headline Lines: transform-only glide, never opacity: 0, never clipped */}
              <h1
                aria-label={activeSlide.headline}
                className="hero-headline-h1 text-white max-md:!text-[36px] max-md:leading-[1.1] max-md:!font-extrabold max-md:!tracking-[-0.03em] md:leading-[1.08]"
                style={{
                  fontSize: "clamp(1.95rem, 4.8vw, 4.1rem)",
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  textShadow: "0 1px 12px rgba(10, 14, 26, 0.45)",
                }}
              >
                {activeSlide.headlineLines.map((line, idx) => (
                  <motion.span
                    key={line}
                    aria-hidden="true"
                    className="block"
                    style={{ paddingBottom: "4px" }}
                    initial={prefersReducedMotion ? false : { y: 10 }}
                    animate={{ y: 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.45,
                      delay: prefersReducedMotion ? 0 : idx * 0.05,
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
                ))}
              </h1>

              {/* Supporting Copy: transform-only (no opacity: 0) */}
              <motion.p
                initial={prefersReducedMotion ? false : { y: 8 }}
                animate={{ y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : 0.06,
                  ease: EASE_CURVE,
                }}
                className="hero-support-p text-slate-100/95 max-md:text-white font-normal"
                style={{
                  fontSize: "clamp(15px, 1.5vw, 17px)",
                  lineHeight: 1.65,
                  maxWidth: "560px",
                  textShadow: "0 1px 10px rgba(10, 14, 26, 0.4)",
                }}
              >
                {activeSlide.support}
              </motion.p>

              {/* CTAs: transform-only (no opacity: 0) */}
              <div
                className="flex flex-col sm:flex-row items-stretch sm:items-center"
                style={{ gap: "12px" }}
              >
                <motion.div
                  className="max-md:w-full"
                  initial={prefersReducedMotion ? false : { y: 8 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    delay: prefersReducedMotion ? 0 : 0.08,
                    ease: EASE_CURVE,
                  }}
                >
                  <Link
                    href={activeSlide.primaryCta.href}
                    className="w-full md:w-auto inline-flex items-center justify-center rounded-full font-bold text-white transition-transform duration-200 active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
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
                    <span>{activeSlide.primaryCta.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </motion.div>

                <motion.div
                  className="max-md:w-full"
                  initial={prefersReducedMotion ? false : { y: 8 }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    delay: prefersReducedMotion ? 0 : 0.12,
                    ease: EASE_CURVE,
                  }}
                >
                  <Link
                    href={activeSlide.secondaryCta.href}
                    className="w-full md:w-auto inline-flex items-center justify-center rounded-full font-semibold text-white/95 max-md:text-white border border-white/30 max-md:border-white/50 bg-white/[0.08] max-md:bg-white/[0.05] backdrop-blur-md transition-colors duration-200 active:scale-[0.98] max-md:active:bg-white/15 [@media(hover:hover)]:hover:bg-white/15 [@media(hover:hover)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent whitespace-nowrap"
                    style={{
                      minHeight: "48px",
                      padding: "13px 24px",
                      fontSize: "15px",
                      textDecoration: "none",
                    }}
                  >
                    {activeSlide.secondaryCta.label}
                  </Link>
                </motion.div>
              </div>
            </div>
          )}

          {/* Slide Indicator Pills derived from activeIdx (<1280px) */}
          {!staticPosterOnly && (
            <div
              role="tablist"
              aria-label="Hero slides"
              className="flex xl:hidden items-center"
              style={{ gap: "8px", marginTop: "18px" }}
            >
              {heroSlides.map((slide, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1} of ${heroSlides.length}: ${slide.eyebrow}`}
                    onClick={() => goToSlide(idx)}
                    className="hero-tab-btn inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer bg-transparent border-0"
                  >
                    <span
                      className="block rounded-full transition-all duration-300"
                      style={{
                        width: isSelected ? "32px" : "16px",
                        height: "3px",
                        backgroundColor: isSelected
                          ? "#e8720a"
                          : "rgba(255, 255, 255, 0.35)",
                      }}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Desktop 4-Chapter Bottom Switcher (>=1280px) */}
      {!staticPosterOnly && (
        <div className="hidden xl:block">
          <div className="hx-hero-chapter-bar">
            <div
              role="tablist"
              aria-label="Hero capability chapters"
              className="hx-hero-chapter-grid"
            >
              {heroSlides.map((slide, idx) => {
                const isSelected = idx === activeIdx;
                const chapterNum = String(idx + 1).padStart(2, "0");
                return (
                  <button
                    key={`xl-ch-${slide.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => goToSlide(idx)}
                    className="hx-hero-chapter-btn focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <div
                      className="flex items-center justify-between w-full"
                      style={{ gap: 8 }}
                    >
                      <span
                        className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase"
                        style={{ color: isSelected ? "#e8720a" : "#94a3b8" }}
                      >
                        {chapterNum}
                      </span>
                      <span
                        className="block h-[2px] flex-1 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor: isSelected
                            ? "#e8720a"
                            : "rgba(255, 255, 255, 0.14)",
                        }}
                      />
                    </div>
                    <span
                      className="text-[13.5px] font-semibold truncate w-full"
                      style={{ color: isSelected ? "#ffffff" : "#cbd5e1" }}
                    >
                      {slide.eyebrow}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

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
