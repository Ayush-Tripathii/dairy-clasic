import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { TransitionLink } from "@/components/ui/TransitionLink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("faqPage");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

type FaqGroup = { category: string; items: { q: string; a: string }[] };

export default async function FaqsPage() {
  const t = await getTranslations();
  const groups = t.raw("faqPage.groups") as FaqGroup[];

  return (
    <div className="bg-surface min-h-screen pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="container-x max-w-4xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-muted">
          <TransitionLink href="/" className="hover:text-primary transition-colors">
            {t("common.home")}
          </TransitionLink>
          <span>/</span>
          <span className="text-primary">{t("nav.faqs")}</span>
        </nav>

        {/* Header */}
        <div className="mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <p className="eyebrow tracking-[0.14em] text-accent-ink font-bold">
              {t("nav.faqs")} · {t("faqPage.eyebrowSuffix")}
            </p>
          </div>
          <h1 className="display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary mt-3">
            {t("faqPage.title")}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-xl leading-relaxed">
            {t("faqPage.body")}
          </p>
        </div>

        {/* FAQ Groups */}
        <div className="space-y-12">
          {groups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-6">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-primary border-b border-line pb-3">
                {group.category}
              </h2>
              <div className="space-y-4">
                {group.items.map((item, iIdx) => (
                  <details
                    key={iIdx}
                    className="group rounded-3xl border border-line/60 bg-white p-6 shadow-xs transition-all open:shadow-md"
                  >
                    <summary className="flex cursor-pointer items-center justify-between font-display text-base sm:text-lg font-bold text-primary select-none group-open:text-accent">
                      <span>{item.q}</span>
                      <span className="ml-4 flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-2 text-primary group-open:rotate-180 transition-transform">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2.5 4.5L6 8L9.5 4.5" />
                        </svg>
                      </span>
                    </summary>
                    <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed border-t border-line/40 pt-4">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions card */}
        <div className="mt-16 rounded-3xl border border-line/60 bg-white p-8 text-center shadow-xs">
          <h3 className="font-display text-xl font-bold text-primary">{t("faqPage.stillTitle")}</h3>
          <p className="mt-2 text-sm text-muted">{t("faqPage.stillBody")}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <TransitionLink
              href="/contact"
              className="rounded-full bg-primary px-6 py-2.5 font-display text-xs font-bold text-white transition hover:bg-primary/90"
            >
              {t("faqPage.contactUs")}
            </TransitionLink>
            <TransitionLink
              href="/partner"
              className="rounded-full border border-line px-6 py-2.5 font-display text-xs font-bold text-primary transition hover:bg-surface-2"
            >
              {t("faqPage.wholesale")}
            </TransitionLink>
          </div>
        </div>
      </div>
    </div>
  );
}
