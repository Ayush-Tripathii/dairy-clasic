import { getTranslations } from "next-intl/server";
import { HeroClient, type HeroSlideCopy } from "./HeroClient";

export async function Hero() {
  const t = await getTranslations();
  const slides = t.raw("hero.slides") as HeroSlideCopy[];

  return (
    <HeroClient
      slides={slides}
      copy={{
        no: t("hero.no"),
        pause: t("a11y.pause"),
        play: t("a11y.play"),
      }}
    />
  );
}
