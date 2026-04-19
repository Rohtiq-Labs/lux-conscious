"use client";

import type { ReactElement } from "react";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import { waUrl } from "@/lib/site-constants";

export const FinalCtaSection = (): ReactElement => {
  const t = useTranslations();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -start-24 top-0 h-80 w-80 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="absolute end-0 bottom-0 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-200">
            {t("ctaFinal.kicker")}
          </p>
          <h2
            id="final-cta-heading"
            className="mt-4 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {t("ctaFinal.title")}
          </h2>
          <p className="mt-5 max-w-3xl text-pretty text-base leading-relaxed text-slate-200 sm:text-lg">
            {t("ctaFinal.body")}
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-semibold text-slate-900 shadow-[0_18px_45px_rgba(255,255,255,0.25)] transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
            >
              {t("ctaFinal.primary")}
            </a>
            <a
              href={waUrl(t("ctaFinal.secondary"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"
            >
              {t("ctaFinal.secondary")}
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
