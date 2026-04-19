"use client";

import type { ReactElement } from "react";

import { useTranslations } from "@/context/locale-context";

export const SkipLink = (): ReactElement => {
  const t = useTranslations();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-300"
    >
      {t("nav.skip")}
    </a>
  );
};
