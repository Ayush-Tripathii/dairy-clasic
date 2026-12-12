import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site } from "@/lib/site";
import { TransitionLink } from "@/components/ui/TransitionLink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("contactPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function ContactPage() {
  const t = await getTranslations();

  return (
    <div className="bg-surface min-h-screen pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="container-x">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-muted">
          <TransitionLink href="/" className="hover:text-primary transition-colors">
            {t("common.home")}
          </TransitionLink>
          <span>/</span>
          <span className="text-primary">{t("nav.contact")}</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <p className="eyebrow tracking-[0.14em] text-accent-ink font-bold">
              {t("nav.contact")} · {t("contactPage.eyebrowSuffix")}
            </p>
          </div>
          <h1 className="display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary mt-3">
            {t("contactPage.title")}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-xl leading-relaxed">
            {t("contactPage.body")}
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {/* Tashkent Office & Factory */}
          <div className="rounded-3xl border border-line/60 bg-white p-8 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-3xl mb-4 block">📍</span>
              <span className="rounded-full bg-surface-2 px-3 py-1 font-display text-xs font-bold text-muted uppercase tracking-wider">
                {t("contactPage.tashkentTag")}
              </span>
              <h2 className="font-display text-2xl font-bold text-primary mt-3">{t("contactPage.tashkent")}</h2>
              <address className="not-italic mt-4 text-sm text-muted leading-relaxed space-y-1">
                <p className="font-semibold text-primary">{site.address.street}</p>
                <p>{t("contactPage.tashkentCity")}</p>
              </address>
              <div className="mt-6 border-t border-line/50 pt-4 space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span className="text-muted">{t("contactPage.direct")}</span>
                  <a href={site.phones[0].href} className="font-bold text-primary hover:text-accent transition-colors">
                    {site.phones[0].label}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-muted">{t("contactPage.wholesale")}</span>
                  <a href={site.phones[1].href} className="font-bold text-primary hover:text-accent transition-colors">
                    {site.phones[1].label}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Samarkand Hub */}
          <div className="rounded-3xl border border-line/60 bg-white p-8 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-3xl mb-4 block">🏢</span>
              <span className="rounded-full bg-surface-2 px-3 py-1 font-display text-xs font-bold text-muted uppercase tracking-wider">
                {t("contactPage.samarkandTag")}
              </span>
              <h2 className="font-display text-2xl font-bold text-primary mt-3">{t("contactPage.samarkand")}</h2>
              <address className="not-italic mt-4 text-sm text-muted leading-relaxed space-y-1">
                <p className="font-semibold text-primary">{t("contactPage.samarkandCenter")}</p>
                <p>{t("contactPage.samarkandRegion")}</p>
              </address>
              <div className="mt-6 border-t border-line/50 pt-4 space-y-2 text-sm">
                <p className="flex items-center gap-2">
                  <span className="text-muted">{t("contactPage.regionalHub")}</span>
                  <a href={site.phones[2].href} className="font-bold text-primary hover:text-accent transition-colors">
                    {site.phones[2].label}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-muted">{t("contactPage.email")}</span>
                  <a href={`mailto:${site.email}`} className="font-bold text-primary hover:text-accent transition-colors">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Working Hours & Direct Messaging */}
          <div className="rounded-3xl border border-line/60 bg-white p-8 shadow-xs flex flex-col justify-between">
            <div>
              <span className="text-3xl mb-4 block">⏰</span>
              <span className="rounded-full bg-surface-2 px-3 py-1 font-display text-xs font-bold text-muted uppercase tracking-wider">
                {t("contactPage.hoursTag")}
              </span>
              <h2 className="font-display text-2xl font-bold text-primary mt-3">{t("contactPage.schedule")}</h2>
              <div className="mt-4 space-y-2 text-sm text-muted">
                <p className="flex items-center justify-between border-b border-line/40 pb-2">
                  <span>{t("contactPage.monFri")}</span>
                  <span className="font-bold text-primary">09:00 – 20:00</span>
                </p>
                <p className="flex items-center justify-between border-b border-line/40 pb-2">
                  <span>{t("contactPage.saturday")}</span>
                  <span className="font-bold text-primary">09:00 – 18:00</span>
                </p>
                <p className="flex items-center justify-between pt-1 text-accent font-semibold">
                  <span>{t("contactPage.sunday")}</span>
                  <span>{t("contactPage.closed")}</span>
                </p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-line/50">
              <a
                href={site.whatsapp[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-display text-sm font-bold text-white transition hover:bg-emerald-700 shadow-sm"
              >
                <span>💬</span>
                <span>{t("contactPage.chat")}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Direct Inquiries Section */}
        <div className="rounded-[2.5rem] bg-primary p-8 sm:p-14 text-white">
          <div className="max-w-2xl">
            <span className="text-accent font-display text-xs font-bold uppercase tracking-wider">
              {t("contactPage.bizEyebrow")}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-2">
              {t("contactPage.bizTitle")}
            </h2>
            <p className="mt-3 text-white/80 text-sm sm:text-base leading-relaxed">
              {t("contactPage.bizBody")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={site.phones[0].href}
                className="rounded-full bg-accent px-8 py-3.5 font-display text-sm font-bold text-white transition hover:bg-accent/90"
              >
                {t("common.call", { phone: site.phones[0].label })}
              </a>
              <TransitionLink
                href="/partner"
                className="rounded-full border border-white/30 px-8 py-3.5 font-display text-sm font-bold text-white transition hover:bg-white hover:text-primary"
              >
                {t("contactPage.portal")}
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
