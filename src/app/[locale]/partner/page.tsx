import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";
import { TOTAL } from "@/lib/catalog";
import { TransitionLink } from "@/components/ui/TransitionLink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("partner");
  return {
    title: t("eyebrow"),
    description: t("body"),
  };
}

/** Copy lives in messages under partnerPage; icons are language-neutral. */
const BENEFIT_ICONS = ["🍨", "🚛", "❄️", "🤝"];

export default async function PartnerPage() {
  const t = await getTranslations();
  const benefits = t.raw("partnerPage.benefits") as { title: string; description: string }[];
  const cities = t.raw("partnerPage.cities") as { name: string; hub: string }[];
  const stats = [
    { value: "30+", label: t("partnerPage.stats.years"), accent: false },
    { value: String(TOTAL), label: t("partnerPage.stats.flavours"), accent: true },
    { value: "1996", label: t("partnerPage.stats.founded"), accent: false },
    { value: "6", label: t("partnerPage.stats.categories"), accent: true },
  ];

  return (
    <div className="bg-surface min-h-screen pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="container-x">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-muted">
          <TransitionLink href="/" className="hover:text-primary transition-colors">
            {t("common.home")}
          </TransitionLink>
          <span>/</span>
          <span className="text-primary">{t("nav.partner")}</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <p className="eyebrow tracking-[0.14em] text-accent-ink font-bold">
              {t("partner.eyebrow")} · {t("partnerPage.eyebrowSuffix")}
            </p>
          </div>
          <h1 className="display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary mt-3">
            {t("partnerPage.title")}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-xl leading-relaxed">
            {t("partner.body")}
          </p>
        </div>

        {/* Key Stats Bar */}
        <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl border border-line/60 bg-white p-6 text-center shadow-xs">
              <span className={`font-display text-3xl sm:text-4xl font-extrabold ${s.accent ? "text-accent" : "text-primary"}`}>
                {s.value}
              </span>
              <p className="mt-1 font-display text-xs font-semibold text-muted uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Benefits Grid */}
        <div className="mb-20">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow">{t("partnerPage.benefitsEyebrow")}</p>
            <h2 className="display text-3xl sm:text-4xl font-extrabold text-primary mt-2">
              {t("partnerPage.benefitsTitle")}
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="flex flex-col justify-between rounded-3xl border border-line/60 bg-white p-7 shadow-xs hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div>
                  <span className="text-3xl mb-4 block">{BENEFIT_ICONS[i]}</span>
                  <h3 className="font-display text-lg font-bold text-primary mb-2.5">{b.title}</h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Coverage */}
        <div className="mb-20 rounded-[2.5rem] border border-line/60 bg-white p-8 sm:p-12 shadow-xs">
          <div className="max-w-2xl mb-8">
            <p className="eyebrow">{t("partnerPage.coverageEyebrow")}</p>
            <h2 className="display text-2xl sm:text-3xl font-extrabold text-primary mt-2">
              {t("partnerPage.coverageTitle")}
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              {t("partnerPage.coverageBody")}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {cities.map((c, i) => (
              <div key={i} className="flex items-center justify-between rounded-2xl border border-line/60 bg-surface-2 p-4 px-6">
                <div>
                  <h4 className="font-display text-base font-bold text-primary">{c.name}</h4>
                  <p className="text-xs text-muted mt-0.5">{c.hub}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t("partnerPage.active")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA Box */}
        <div className="rounded-[2.5rem] bg-primary p-8 sm:p-14 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-accent font-display text-sm font-bold uppercase tracking-wider">
              {t("partnerPage.ctaEyebrow")}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mt-2">
              {t("partnerPage.ctaTitle")}
            </h2>
            <p className="mt-2 text-white/80 max-w-lg text-sm sm:text-base">
              {t("partnerPage.ctaBody")}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <a
              href={site.phones[0].href}
              className="rounded-full bg-accent px-8 py-3.5 font-display text-sm font-bold text-white transition hover:bg-accent/90 shadow-md"
            >
              {t("common.call", { phone: site.phones[0].label })}
            </a>
            <a
              href={site.whatsapp[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-8 py-3.5 font-display text-sm font-bold text-white transition hover:bg-white hover:text-primary"
            >
              {t("common.whatsappUs")}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
