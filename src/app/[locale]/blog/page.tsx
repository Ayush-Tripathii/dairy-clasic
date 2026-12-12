import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { TransitionLink } from "@/components/ui/TransitionLink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("blog");
  return {
    title: t("title"),
    description: t("eyebrow"),
  };
}

/** Copy lives in messages: blog.items.<slug> (card fields) and blogPage.articles.<slug> (author, body). */
const ARTICLES = [
  { slug: "fresh-milk-process", image: "/images/story/factory.webp" },
  { slug: "chocolate-crunch-secret", image: "/images/scenes/creamica-burst.webp" },
  { slug: "thirty-years-tashkent", image: "/images/story/founder.webp" },
];

export default async function BlogPage() {
  const t = await getTranslations();
  const articles = ARTICLES.map((a) => ({
    ...a,
    title: t(`blog.items.${a.slug}.title`),
    tag: t(`blog.items.${a.slug}.tag`),
    date: t(`blog.items.${a.slug}.date`),
    readTime: t(`blog.items.${a.slug}.readTime`),
    excerpt: t(`blog.items.${a.slug}.excerpt`),
    author: t(`blogPage.articles.${a.slug}.author`),
    content: t.raw(`blogPage.articles.${a.slug}.content`) as string[],
  }));
  const [featured, ...rest] = articles;

  return (
    <div className="bg-surface min-h-screen pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="container-x">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-semibold text-muted">
          <TransitionLink href="/" className="hover:text-primary transition-colors">
            {t("common.home")}
          </TransitionLink>
          <span>/</span>
          <span className="text-primary">{t("nav.blog")}</span>
        </nav>

        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent animate-pulse" />
            <p className="eyebrow tracking-[0.14em] text-accent-ink font-bold">
              {t("blog.eyebrow")}
            </p>
          </div>
          <h1 className="display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary mt-3">
            {t("blog.title")}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-xl leading-relaxed">
            {t("blogPage.intro")}
          </p>
        </div>

        {/* Featured Story */}
        <div id={featured.slug} className="mb-16 scroll-mt-28 rounded-[2.5rem] border border-line/60 bg-white p-6 sm:p-10 shadow-xs hover:shadow-xl transition-all">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface-2">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="rounded-full bg-accent/15 px-3 py-1 font-display text-accent font-bold uppercase tracking-wider">
                  {featured.tag}
                </span>
                <span className="text-muted">{featured.date}</span>
                <span className="text-muted">·</span>
                <span className="text-muted">{featured.readTime}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary mt-4 leading-snug">
                {featured.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="mt-6 border-t border-line/60 pt-6">
                <p className="text-xs font-semibold text-muted">{t("common.author", { author: featured.author })}</p>
                <div className="mt-4 space-y-3 text-sm text-primary/80 leading-relaxed">
                  {featured.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Articles Grid */}
        <div className="grid gap-8 sm:grid-cols-2">
          {rest.map((art) => (
            <article
              key={art.slug}
              id={art.slug}
              className="scroll-mt-28 flex flex-col justify-between rounded-3xl border border-line/60 bg-white p-6 sm:p-8 shadow-xs hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface-2 mb-6">
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    sizes="(min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-3 text-xs font-semibold mb-3">
                  <span className="rounded-full bg-accent/15 px-3 py-0.5 font-display text-accent font-bold uppercase tracking-wider text-[11px]">
                    {art.tag}
                  </span>
                  <span className="text-muted">{art.date}</span>
                  <span className="text-muted">·</span>
                  <span className="text-muted">{art.readTime}</span>
                </div>
                <h3 className="font-display text-xl font-extrabold text-primary leading-snug">
                  {art.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {art.excerpt}
                </p>
                <div className="mt-5 space-y-2.5 text-xs text-primary/80 leading-relaxed border-t border-line/50 pt-4">
                  {art.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-line/50 flex items-center justify-between text-xs text-muted">
                <span>{t("common.byAuthor", { author: art.author })}</span>
                <span className="font-semibold text-accent">{t("common.brandCity")}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
