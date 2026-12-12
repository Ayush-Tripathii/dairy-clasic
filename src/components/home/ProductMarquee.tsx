"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { MQ } from "@/lib/motion";
import { productHref, products, type Product } from "@/lib/catalog";
import { TransitionLink } from "@/components/ui/TransitionLink";

const withImages = products.filter((p) => p.image);
const rowA = withImages.filter((_, i) => i % 2 === 0);
const rowB = withImages.filter((_, i) => i % 2 === 1);

/** Marquee speed in px per second — same for both rows. Lower = slower. */
const MARQUEE_SPEED = 70;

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
  reverse = false,
  onHoverStart,
  onHoverEnd,
}: {
  items: Product[];
  reverse?: boolean;
  onHoverStart: (p: Product, el: HTMLElement) => void;
  onHoverEnd: () => void;
}) {
  return (
    <div
      data-row
      className="overflow-x-clip"
      onMouseLeave={onHoverEnd}
    >
      <ul
        data-track
        className={`marquee-track flex w-max ${reverse ? "marquee-track-reverse" : ""}`}
      >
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

/** §3 — two opposing infinite GPU-composited marquee rows with desktop hover circular preview. */
export function ProductMarquee() {
  const t = useTranslations();
  const root = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<HoveredProduct | null>(null);

  // Each track loops over half its width (items + duplicate), so duration = halfWidth / speed.
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const tracks = Array.from(section.querySelectorAll<HTMLElement>("[data-track]"));
    const apply = () => {
      for (const track of tracks) {
        const half = track.scrollWidth / 2;
        if (half > 0) track.style.setProperty("--marquee-dur", `${(half / MARQUEE_SPEED).toFixed(2)}s`);
      }
    };
    apply();
    const ro = new ResizeObserver(apply);
    tracks.forEach((t) => ro.observe(t));
    return () => ro.disconnect();
  }, []);

  const handleHoverStart = useCallback((product: Product, el: HTMLElement) => {
    if (!window.matchMedia(MQ.finePointer).matches) return;
    const section = root.current;
    if (!section) return;
    const thumb = el.querySelector<HTMLElement>("[data-thumb]") ?? el;
    const thumbRect = thumb.getBoundingClientRect();
    const secRect = section.getBoundingClientRect();
    const circleRadius = 112;
    const rawX = thumbRect.left + thumbRect.width / 2 - secRect.left;
    const clampedX = Math.max(circleRadius + 12, Math.min(secRect.width - circleRadius - 12, rawX));
    const y = thumbRect.top + thumbRect.height / 2 - secRect.top;
    setHovered({ product, x: clampedX, y });
  }, []);

  const handleHoverEnd = useCallback(() => {
    setHovered(null);
  }, []);

  return (
    <section
      ref={root}
      aria-label={t("marquee.label")}
      className="relative z-30 flex flex-col gap-4 border-y border-line bg-white py-7 md:gap-5 md:py-10"
    >
      <Row items={rowA} onHoverStart={handleHoverStart} onHoverEnd={handleHoverEnd} />
      <Row items={rowB} reverse onHoverStart={handleHoverStart} onHoverEnd={handleHoverEnd} />

      {/* Enlarged Circular Product Image Pop-out in place on Hover */}
      {hovered && (
        <div
          key={hovered.product.slug}
          aria-hidden
          className="marquee-pop pointer-events-none absolute z-50 size-40 sm:size-48 md:size-56 rounded-full border-2 border-white bg-surface shadow-[0_24px_48px_-12px_rgba(59,24,18,0.3)] ring-1 ring-line"
          style={{
            left: hovered.x,
            top: hovered.y,
          }}
        >
          <Image
            src={hovered.product.render ?? hovered.product.image!}
            alt=""
            fill
            sizes="224px"
            className="object-contain p-2 drop-shadow-[0_10px_18px_rgba(59,24,18,0.22)]"
          />
        </div>
      )}
    </section>
  );
}
