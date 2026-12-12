"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { pad2 } from "@/lib/catalog";
import { useIntro } from "@/components/providers/IntroProvider";
import { Odometer } from "@/components/motion/Odometer";
import { TransitionLink } from "@/components/ui/TransitionLink";

export type HeroSlideCopy = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  productLabel: string;
};

type SlideVisual = {
  id: string;
  image: string;
  mobileImage: string;
  bg: string;
  mobileBg: string;
  mobileTitle: [string, string];
  theme: "dark" | "light";
  href: string;
  ctaStyle: "outline-light" | "solid-dark" | "solid-light";
};

const SLIDE_VISUALS: SlideVisual[] = [
  {
    id: "choco-dreams",
    image: "/images/hero/hero-slide-choco-v2.webp",
    mobileImage: "/images/hero/hero-mobile-choco-v2.webp",
    bg: "#251009",
    mobileBg: "#251009",
    mobileTitle: ["Chocolate", "Dreams"],
    theme: "dark",
    href: "/collection/tubs",
    ctaStyle: "outline-light",
  },
  {
    id: "french-vanilla",
    image: "/images/hero/hero-slide-vanilla-v2.webp",
    mobileImage: "/images/hero/hero-mobile-vanilla-v2.webp",
    bg: "#F3ECE1",
    mobileBg: "#F3ECE1",
    mobileTitle: ["French", "Vanilla"],
    theme: "light",
    href: "/collection/tubs",
    ctaStyle: "solid-dark",
  },
  {
    id: "swirls-raspberry",
    image: "/images/hero/hero-slide-berry-v2.webp",
    mobileImage: "/images/hero/hero-mobile-berry-v2.webp",
    bg: "#5B071C",
    mobileBg: "#5B071C",
    mobileTitle: ["Swirls", "Raspberry"],
    theme: "dark",
    href: "/collection/tubs",
    ctaStyle: "solid-light",
  },
  {
    id: "olino-biscuit",
    image: "/images/hero/hero-slide-olino-v2.webp",
    mobileImage: "/images/hero/hero-mobile-olino-v2.webp",
    bg: "#3A1E12",
    mobileBg: "#3A1E12",
    mobileTitle: ["Olino", "Crunch"],
    theme: "dark",
    href: "/collection/biscuit",
    ctaStyle: "solid-light",
  },
  {
    id: "bera-vega",
    image: "/images/hero/hero-slide-bera-v2.webp",
    mobileImage: "/images/hero/hero-mobile-bera-v2.webp",
    bg: "#361C0E",
    mobileBg: "#361C0E",
    mobileTitle: ["Bera", "Vega"],
    theme: "dark",
    href: "/collection/sticks",
    ctaStyle: "outline-light",
  },
  {
    id: "super-bricket",
    image: "/images/hero/hero-slide-bricket-v2.webp",
    mobileImage: "/images/hero/hero-mobile-bricket-v2.webp",
    bg: "#EFE8DA",
    mobileBg: "#EFE8DA",
    mobileTitle: ["Super", "Bricket"],
    theme: "light",
    href: "/collection/biscuit",
    ctaStyle: "solid-dark",
  },
  {
    id: "choco-boom",
    image: "/images/hero/hero-slide-chocoboom-v2.webp",
    mobileImage: "/images/hero/hero-mobile-chocoboom-v2.webp",
    bg: "#46230D",
    mobileBg: "#46230D",
    mobileTitle: ["Choco", "Boom"],
    theme: "dark",
    href: "/collection/cones",
    ctaStyle: "solid-light",
  },
  {
    id: "super-twist",
    image: "/images/hero/hero-slide-supertwist-v2.webp",
    mobileImage: "/images/hero/hero-mobile-supertwist-v2.webp",
    bg: "#E7B2C2",
    mobileBg: "#E7B2C2",
    mobileTitle: ["Super", "Twist"],
    theme: "light",
    href: "/collection/cones",
    ctaStyle: "solid-dark",
  },
];

type Props = {
  slides: HeroSlideCopy[];
  copy: { no: string; pause: string; play: string };
};

export function HeroClient({ slides, copy }: Props) {
  const { done } = useIntro();
  const root = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [userPaused, setUserPaused] = useState(false);

  const count = SLIDE_VISUALS.length;
  const visual = SLIDE_VISUALS[activeIdx];
  const slideCopy = slides[activeIdx] ?? slides[0];
  const isDark = visual.theme === "dark";

  // Sync header nav contrast with active hero slide
  useEffect(() => {
    document.documentElement.dataset.heroTheme = visual.theme;
    return () => {
      delete document.documentElement.dataset.heroTheme;
    };
  }, [visual.theme]);

  // Auto-advance slides every 4.5 seconds (resets cleanly on manual slide change)
  useEffect(() => {
    if (userPaused) return;
    const timer = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % count);
    }, 4500);
    return () => clearTimeout(timer);
  }, [activeIdx, userPaused, count]);

  // Entrance animation on initial load
  useGSAP(
    () => {
      if (!done) return;
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      mm.add(MQ.reduced, () => {
        gsap.from(q("[data-hero-enter]"), { autoAlpha: 0, duration: 0.35, ease: "none" });
      });

      mm.add(MQ.motion, () => {
        gsap.fromTo(
          q("[data-hero-enter]"),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" },
        );
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [done] },
  );

  // Subtle slide text transition when activeIdx changes
  useGSAP(
    () => {
      if (!done) return;
      const q = gsap.utils.selector(root);
      if (window.matchMedia(MQ.reduced).matches) return;
      gsap.fromTo(
        q("[data-slide-copy]"),
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.06, ease: "power3.out", overwrite: "auto" },
      );
    },
    { scope: root, dependencies: [activeIdx, done] },
  );

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => (prev === 0 ? count - 1 : prev - 1));
  }, [count]);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % count);
  }, [count]);

  const togglePause = useCallback(() => {
    setUserPaused((p) => !p);
  }, []);

  const ctaClass =
    visual.ctaStyle === "outline-light"
      ? "border border-[#FAF0E6]/70 bg-transparent text-[#FAF0E6] hover:bg-[#FAF0E6] hover:text-[#251009]"
      : visual.ctaStyle === "solid-dark"
        ? "bg-[#3B1812] text-[#FAF0E6] hover:bg-[#52231B] shadow-[0_12px_28px_-10px_rgba(59,24,18,0.45)]"
        : "bg-[#F6EBDC] text-[#3B1812] hover:bg-white shadow-[0_12px_28px_-10px_rgba(0,0,0,0.28)]";

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") prevSlide();
        if (e.key === "ArrowRight") nextSlide();
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStart.current = t ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={(e) => {
        if (!touchStart.current) return;
        const t = e.changedTouches[0];
        if (t) {
          const dx = t.clientX - touchStart.current.x;
          const dy = t.clientY - touchStart.current.y;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) nextSlide();
            else prevSlide();
          }
        }
        touchStart.current = null;
      }}
      className="relative flex min-h-[100svh] touch-pan-y flex-col justify-between overflow-hidden pt-[var(--header-h)] transition-colors duration-1000 ease-soft outline-none"
      style={{ backgroundColor: visual.bg }}
    >
      {/* Desktop Studio Background Slides — aspect-matched & alpha-feathered so edges never show */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[3%] xl:right-[5%] bottom-2 hidden h-[calc(100svh-var(--header-h)-18px)] max-w-[82vw] aspect-[16/9] lg:block"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 34%, black 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 34%, black 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 88%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        {SLIDE_VISUALS.map((slide, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-1000 ease-soft ${isCurrent ? "opacity-100 scale-100 z-10" : "opacity-0 scale-[1.03] z-0"
                }`}
            >
              <Image
                src={slide.image}
                alt={slides[idx]?.productLabel ?? ""}
                fill
                priority={idx === 0}
                sizes="82vw"
                className="object-cover object-right"
              />
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Full-Bleed Vertical 9:16 Studio Slides */}
      <div aria-hidden className="pointer-events-none absolute inset-0 lg:hidden">
        {SLIDE_VISUALS.map((slide, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-1000 ease-soft ${isCurrent ? "opacity-100 scale-100 z-10" : "opacity-0 scale-[1.03] z-0"
                }`}
            >
              <Image
                src={slide.mobileImage}
                alt={slides[idx]?.productLabel ?? ""}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-bottom"
              />
              {/* Soft top readability gradient matching mobile concept */}
              <div
                className="absolute inset-x-0 top-0 h-[44%]"
                style={{
                  background: `linear-gradient(180deg, ${slide.mobileBg}D8 0%, ${slide.mobileBg}70 55%, ${slide.mobileBg}00 100%)`,
                }}
              />
              {/* Subtle bottom gradient so centered mobile dots remain crisp */}
              <div
                className="absolute inset-x-0 bottom-0 h-20"
                style={{
                  background:
                    slide.theme === "dark"
                      ? "linear-gradient(0deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0) 100%)"
                      : "linear-gradient(0deg, rgba(243,236,225,0.45) 0%, rgba(243,236,225,0) 100%)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Main Content Container */}
      <div className="container-x relative z-20 flex flex-1 flex-col justify-start pt-4 pb-0 lg:justify-center lg:py-12">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* Left Column: Editorial Headline, Subtitle & CTA */}
          <div data-hero-enter className="max-w-xl max-lg:pt-1">
            {/* Mobile-only 2-line balanced heading */}
            <h1
              data-slide-copy
              className={`lg:hidden font-display text-[clamp(2.55rem,11.5vw,3.35rem)] font-bold leading-[0.96] tracking-[-0.03em] transition-colors duration-500 ${isDark
                ? "!text-[#FFFBF5] drop-shadow-[0_2px_14px_rgba(0,0,0,0.22)]"
                : "!text-[#3B1812]"
                }`}
            >
              <span className="block">{visual.mobileTitle[0]}</span>
              <span className="block">{visual.mobileTitle[1]}</span>
            </h1>

            {/* Desktop heading */}
            <h1
              id="hero-title"
              data-slide-copy
              className={`hidden lg:block font-display text-[clamp(2.15rem,4.5vw,4rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.035em] transition-colors duration-500 ${isDark
                ? "!text-[#FFFBF5] drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)]"
                : "!text-[#682F26]"
                }`}
            >
              {slideCopy.title}
            </h1>

            <p
              data-slide-copy
              className={`hidden lg:block mt-5 max-w-[28rem] font-body text-lg leading-relaxed transition-colors duration-500 ${isDark
                ? "text-[#FFFBF5]/92 drop-shadow-[0_1px_10px_rgba(0,0,0,0.22)]"
                : "text-[#682F26]/85"
                }`}
            >
              {slideCopy.subtitle}
            </p>

            {/* Mobile-only slim outlined pill CTA */}
            <div data-slide-copy className="mt-4 lg:hidden">
              <TransitionLink
                href={visual.href}
                className={`inline-flex min-h-[42px] items-center gap-2.5 rounded-full border px-5 py-2.5 font-display text-xs font-semibold tracking-tight backdrop-blur-xs transition-all duration-300 active:scale-[0.98] ${isDark
                  ? "border-[#FFFBF5]/65 bg-black/15 text-[#FFFBF5] hover:bg-[#FFFBF5] hover:text-[#251009]"
                  : "border-[#3B1812]/55 bg-white/25 text-[#3B1812] hover:bg-[#3B1812] hover:text-[#FAF0E6]"
                  }`}
              >
                <span>Explore Products</span>
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path
                    d="M3 9h11.5M10 4.5 14.5 9 10 13.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </TransitionLink>
            </div>

            {/* Desktop CTA */}
            <div data-slide-copy className="hidden lg:flex mt-9 flex-wrap items-center gap-4">
              <TransitionLink
                href={visual.href}
                className={`inline-flex items-center gap-3 rounded-full px-7 py-3.5 font-display text-base font-semibold tracking-tight transition-all duration-300 ease-soft active:scale-[0.98] ${ctaClass}`}
              >
                <span>{slideCopy.cta}</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <path
                    d="M3 9h11.5M10 4.5 14.5 9 10 13.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slider Controls Bar (centered pill dots on mobile; full controls on desktop) */}
      <div
        data-hero-enter
        className="container-x relative z-30 flex flex-wrap items-center justify-center lg:justify-between gap-4 pb-5 lg:pb-8"
      >
        {/* Slide Number + Active Product Label (Desktop only) */}
        <div className="hidden lg:flex items-center gap-4">
          <div
            className={`tabular flex items-baseline gap-1.5 font-display text-xs sm:text-sm font-semibold transition-colors duration-500 ${isDark ? "text-[#FFFBF5]/90" : "text-[#4A251D]"
              }`}
          >
            <span>{copy.no}</span>
            <Odometer
              value={activeIdx + 1}
              digits={2}
              initial={1}
              className={`font-bold ${isDark ? "text-[#FFFBF5]" : "text-[#3B1812]"}`}
            />
            <span>/ {pad2(count)}</span>
          </div>
          <span
            className={`hidden sm:inline-block h-4 w-px ${isDark ? "bg-[#FFFBF5]/35" : "bg-[#3B1812]/25"
              }`}
            aria-hidden
          />
          <p
            className={`hidden sm:block font-display text-base md:text-lg font-bold tracking-tight transition-colors duration-500 ${isDark ? "text-[#FFFBF5]" : "text-[#3B1812]"
              }`}
          >
            {slideCopy.productLabel}
          </p>
        </div>

        {/* Interactive Slide Dots + Prev / Next / Pause Controls */}
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Mobile Prev Button */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className={`lg:hidden touch-manipulation cursor-pointer grid size-9 place-items-center rounded-full border backdrop-blur-sm transition active:scale-95 ${isDark
              ? "border-[#FAF0E6]/30 bg-black/25 text-[#FAF0E6] hover:bg-black/40"
              : "border-[#3B1812]/25 bg-white/75 text-[#3B1812] hover:bg-white"
              }`}
          >
            <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7.5 9L4.5 6L7.5 3" />
            </svg>
          </button>

          <div className="flex items-center gap-0.5 lg:gap-1.5" role="tablist" aria-label="Hero slides">
            {SLIDE_VISUALS.map((slide, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}: ${slides[idx]?.productLabel ?? ""}`}
                  onClick={() => setActiveIdx(idx)}
                  className="cursor-pointer grid min-h-[40px] min-w-[24px] lg:min-h-0 lg:min-w-0 place-items-center py-2 lg:py-1"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${active
                      ? isDark
                        ? "w-2 lg:w-7 bg-[#FAF0E6]"
                        : "w-2 lg:w-7 bg-[#3B1812]"
                      : isDark
                        ? "w-2 bg-[#FAF0E6]/40 hover:bg-[#FAF0E6]/65"
                        : "w-2 bg-[#3B1812]/30 hover:bg-[#3B1812]/55"
                      }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Mobile Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className={`lg:hidden touch-manipulation cursor-pointer grid size-9 place-items-center rounded-full border backdrop-blur-sm transition active:scale-95 ${isDark
              ? "border-[#FAF0E6]/30 bg-black/25 text-[#FAF0E6] hover:bg-black/40"
              : "border-[#3B1812]/25 bg-white/75 text-[#3B1812] hover:bg-white"
              }`}
          >
            <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4.5 3L7.5 6L4.5 9" />
            </svg>
          </button>

          <div className="hidden lg:flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className={`cursor-pointer grid size-9 place-items-center rounded-full border backdrop-blur-sm transition active:scale-95 ${isDark
                ? "border-[#FAF0E6]/25 bg-black/20 text-[#FAF0E6] hover:bg-black/35"
                : "border-[#3B1812]/20 bg-white/70 text-[#3B1812] hover:bg-white"
                }`}
            >
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7.5 9L4.5 6L7.5 3" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className={`cursor-pointer grid size-9 place-items-center rounded-full border backdrop-blur-sm transition active:scale-95 ${isDark
                ? "border-[#FAF0E6]/25 bg-black/20 text-[#FAF0E6] hover:bg-black/35"
                : "border-[#3B1812]/20 bg-white/70 text-[#3B1812] hover:bg-white"
                }`}
            >
              <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4.5 3L7.5 6L4.5 9" />
              </svg>
            </button>
            <button
              type="button"
              onClick={togglePause}
              aria-label={userPaused ? copy.play : copy.pause}
              className={`cursor-pointer grid size-9 place-items-center rounded-full border backdrop-blur-sm transition active:scale-95 ${isDark
                ? "border-[#FAF0E6]/25 bg-black/20 text-[#FAF0E6] hover:bg-black/35"
                : "border-[#3B1812]/20 bg-white/70 text-[#3B1812] hover:bg-white"
                }`}
            >
              {userPaused ? (
                <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden fill="currentColor">
                  <path d="M2.5 1.5v9L10 6 2.5 1.5Z" />
                </svg>
              ) : (
                <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden fill="currentColor">
                  <rect x="2" y="1.5" width="2.5" height="9" rx="0.75" />
                  <rect x="7.5" y="1.5" width="2.5" height="9" rx="0.75" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
