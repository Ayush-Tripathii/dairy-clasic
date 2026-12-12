"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { site } from "@/lib/site";
import { TOTAL } from "@/lib/catalog";
import { CountUp } from "@/components/motion/CountUp";
import { OutlineFillHeading } from "@/components/motion/OutlineFillHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { TextRollButton } from "@/components/ui/TextRollButton";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppFab";

/** §9 — wholesale pitch with count-up stats, a looping brand video, and the closing CTA. */
export function PartnerContact() {
  const t = useTranslations("partner");
  const root = useRef<HTMLElement>(null);
  const titleLines = t.raw("titleLines") as string[];
  const ctaLines = t.raw("ctaLines") as string[];

  return (
    <section ref={root} aria-labelledby="partner-title" className="bg-white">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-16 py-24 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:py-36">
        {/* Pitch */}
        <div>
          <p className="eyebrow">{t("eyebrow")}</p>
          <SplitReveal id="partner-title" className="mt-4 font-display text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-primary uppercase">
            {titleLines.map((l, i) => (
              <span key={i} className={`block ${i === 1 ? "text-accent" : ""}`}>
                {l}
              </span>
            ))}
          </SplitReveal>
          <Reveal className="mt-8">
            <p data-reveal className="max-w-md text-muted">{t("body")}</p>
            <dl data-reveal className="mt-10 grid grid-cols-[repeat(3,minmax(0,1fr))] gap-4 border-y max-[359px]:grid-cols-2 [&_dd]:[overflow-wrap:anywhere] border-line py-8">
              <div>
                <dt className="sr-only">{t("statDaily")}</dt>
                <dd className="font-display text-[clamp(1.05rem,2.3vw,2.2rem)] leading-none whitespace-nowrap font-extrabold text-primary">
                  <CountUp to={TOTAL} />
                </dd>
                <dd aria-hidden className="mt-2 text-sm leading-snug text-muted">{t("statDaily")}</dd>
              </div>
              <div>
                <dt className="sr-only">{t("statSince")}</dt>
                <dd className="font-display text-[clamp(1.05rem,2.3vw,2.2rem)] leading-none whitespace-nowrap font-extrabold text-primary">
                  <CountUp to={1996} from={1900} pad={4} />
                </dd>
                <dd aria-hidden className="mt-2 text-sm leading-snug text-muted">{t("statSince")}</dd>
              </div>
              <div>
                <dt className="sr-only">{t("statFirst")}</dt>
                <dd className="font-display text-[clamp(1.05rem,2.3vw,2.2rem)] leading-none whitespace-nowrap font-extrabold text-accent-ink">
                  <CountUp to={6} duration={1.2} />
                </dd>
                <dd aria-hidden className="mt-2 text-sm leading-snug text-muted">{t("statFirst")}</dd>
              </div>
            </dl>
            <div data-reveal className="mt-10">
              <TextRollButton href="/partner" label={t("cta")} />
            </div>
          </Reveal>
        </div>

        {/* Video */}
        <figure className="flex justify-center">
          <div className="relative aspect-[9/16] w-full max-w-[340px] overflow-hidden rounded-[2rem] bg-surface shadow-[0_30px_60px_-20px_rgba(59,24,18,0.35)] ring-1 ring-line md:max-w-[380px]">
            <video
              src="/videos/partner-reel.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
              disablePictureInPicture
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </figure>
      </div>

      {/* Closing CTA */}
      <div className="bg-bg py-24 text-center md:py-36">
        <div className="container-x flex flex-col items-center">
          <OutlineFillHeading className="font-display text-[clamp(1.85rem,4.2vw,3.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em] text-primary uppercase" strokeWidth="1.5px">
            {ctaLines.map((l, i) => (
              <span key={i} className="block">
                {l}
              </span>
            ))}
          </OutlineFillHeading>
          <Reveal className="mt-8 flex flex-col items-center gap-8">
            <p data-reveal className="max-w-lg text-muted">{t("ctaSub")}</p>
            <div data-reveal className="flex flex-wrap justify-center gap-3">
              <TextRollButton href="/contact" label={t("contact")} />
              <TextRollButton
                href={site.whatsapp[0].href}
                external
                label={t("whatsapp")}
                variant="outline"
                arrow={false}
                icon={<WhatsAppGlyph className="h-5 w-5" />}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
