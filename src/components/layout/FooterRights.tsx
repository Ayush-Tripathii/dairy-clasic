"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

const emptySubscribe = () => () => {};

export function FooterRights() {
  const t = useTranslations();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  return <span>{t("footer.rights", { year })}</span>;
}
