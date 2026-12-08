"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MQ } from "@/lib/motion";
import { productHref, products, type Product } from "@/lib/catalog";
import { TransitionLink } from "@/components/ui/TransitionLink";

const withImages = products.filter((p) => p.image);
const rowA = withImages.filter((_, i) => i % 2 === 0);
const rowB = withImages.filter((_, i) => i % 2 === 1);

type HoveredProduct = {
  product: Product;
  x: number;
  y: number;
};

function Item({
  p,
  hidden,
  onHoverStart,
  onHoverEnd,
}: {
  p: Product;
  hidden?: boolean;
  onHoverStart: (p: Product, el: HTMLElement) => void;
  onHoverEnd: () => void;
}) {
  return (
    <li className="relative flex shrink-0 items-center" aria-hidden={hidden}>
      <TransitionLink
        href={productHref(p)}
        tabIndex={hidden ? -1 : undefined}
        onMouseEnter={(e) => onHoverStart(p, e.currentTarget)}
        onMouseLeave={onHoverEnd}
        onFocus={(e) => onHoverStart(p, e.currentTarget)}
        onBlur={onHoverEnd}
        className="group/item flex items-center gap-4 px-4 py-1.5 md:gap-6 md:px-6"
      >
        <span className="font-display text-[clamp(1.35rem,2.4vw,2.1rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap text-primary uppercase transition-colors duration-300 ease-soft group-hover/item:text-accent group-focus-visible/item:text-accent">
          {p.name}
        </span>
        <span
          data-thumb
          className="relative block size-[clamp(2.2rem,3.8vw,3.2rem)] shrink-0 rounded-full bg-surface transition-transform duration-300 ease-soft group-hover/item:scale-110 group-focus-visible/item:scale-110"
        >
          <Image src={p.image!} alt="" fill sizes="64px" className="object-contain p-1" />
        </span>
      </TransitionLink>
    </li>
  );
}

function Row({
  items,
  dir,
  onHoverStart,
  onHoverEnd,
}: {
  items: Product[];
  dir: 1 | -1;
  onHoverStart: (p: Product, el: HTMLElement) => void;
  onHoverEnd: () => void;
}) {
  return (
    <div data-row data-dir={dir} className="overflow-x-clip motion-reduce:overflow-x-auto">
      <ul data-track className="flex w-max will-change-transform">
        {items.map((p) => (
          <Item key={p.slug} p={p} onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
        ))}
        {/* Seamless loop: an identical, inert copy */}
        {items.map((p) => (
          <Item key={`dup-${p.slug}`} p={p} hidden onHoverStart={onHoverStart} onHoverEnd={onHoverEnd} />
        ))}
      </ul>
    </div>
  );
}

/** §3 — two opposing rows; speed follows scroll velocity, direction flips with scroll direction. */
export function ProductMarquee() {
  const t = useTranslations();
  const root = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<HoveredProduct | null>(null);

  const handleHoverStart = useCallback((product: Product, el: HTMLElement) => {
    if (!window.matchMedia(MQ.finePointer).matches) return;
    const section = root.current;
    if (!section) return;
    const thumb = el.querySelector<HTMLElement>("[data-thumb]") ?? el;
    const thumbRect = thumb.getBoundingClientRect();
    const secRect = section.getBoundingClientRect();
    const circleRadius = 80;
    const rawX = thumbRect.left + thumbRect.width / 2 - secRect.left;
    const clampedX = Math.max(circleRadius + 12, Math.min(secRect.width - circleRadius - 12, rawX));
    const y = thumbRect.top + thumbRect.height / 2 - secRect.top;
    setHovered({ product, x: clampedX, y });
  }, []);

  const handleHoverEnd = useCallback(() => {
    setHovered(null);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const ac = new AbortController();
        const on = { signal: ac.signal };
        const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root.current).map((row) => {
          const track = row.querySelector<HTMLElement>("[data-track]")!;
          const state = { row, track, x: 0, dir: Number(row.dataset.dir), paused: false, half: track.scrollWidth / 2 };
          row.addEventListener(
            "pointerenter",
            (e) => {
              if (e.pointerType === "mouse") state.paused = true;
            },
            on,
          );
          row.addEventListener(
            "pointerleave",
            () => {
              state.paused = false;
              setHovered(null);
            },
            on,
          );
          row.addEventListener("focusin", () => (state.paused = true), on);
          row.addEventListener("focusout", () => (state.paused = false), on);
          return state;
        });

        let scrollDir = 1;
        let boost = 0;
        let active = true;
        const io = new IntersectionObserver(
          (entries) => {
            if (entries[0]) active = entries[0].isIntersecting;
          },
          { rootMargin: "120px" },
        );
        if (root.current) io.observe(root.current);

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            scrollDir = self.direction;
            boost = Math.min(Math.abs(self.getVelocity()) / 250, 10);
          },
          onRefresh: () => rows.forEach((r) => (r.half = r.track.scrollWidth / 2)),
        });

        const tick = (_t: number, dt: number) => {
          if (!active) return;
          boost *= 0.93;
          const step = (0.045 + boost * 0.06) * Math.min(dt, 64); // px per ms
          rows.forEach((r) => {
            if (r.paused) return;
            if (r.half <= 0) r.half = r.track.scrollWidth / 2;
            if (r.half <= 0) return;
            r.x -= step * r.dir * scrollDir;
            r.x = gsap.utils.wrap(-r.half, 0, r.x);
            r.track.style.transform = `translate3d(${r.x}px,0,0)`;
          });
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          io.disconnect();
          st.kill();
          ac.abort();
          rows.forEach((r) => (r.track.style.transform = ""));
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={t("marquee.label")}
      className="relative z-30 flex flex-col gap-4 border-y border-line bg-white py-7 md:gap-5 md:py-10"
    >
      <Row items={rowA} dir={1} onHoverStart={handleHoverStart} onHoverEnd={handleHoverEnd} />
      <Row items={rowB} dir={-1} onHoverStart={handleHoverStart} onHoverEnd={handleHoverEnd} />

      {/* Enlarged Circular Product Image Pop-out in place on Hover */}
      {hovered && (
        <div
          key={hovered.product.slug}
          aria-hidden
          className="marquee-pop pointer-events-none absolute z-50 size-32 sm:size-36 md:size-40 rounded-full border-2 border-white bg-surface shadow-[0_24px_48px_-12px_rgba(59,24,18,0.3)] ring-1 ring-line"
          style={{
            left: hovered.x,
            top: hovered.y,
          }}
        >
          <Image
            src={hovered.product.render ?? hovered.product.image!}
            alt=""
            fill
            sizes="160px"
            className="object-contain p-3 drop-shadow-[0_10px_18px_rgba(59,24,18,0.22)]"
          />
        </div>
      )}
    </section>
  );
}
