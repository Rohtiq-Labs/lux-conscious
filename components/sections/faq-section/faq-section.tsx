"use client";

import type { ReactElement } from "react";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import type { MessageKey } from "@/data/messages";

const faqIndexes = [0, 1, 2, 3, 4, 5] as const;

export const FaqSection = (): ReactElement => {
  const t = useTranslations();

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-white/40 bg-gradient-to-b from-slate-50/80 to-white py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("faq.kicker")}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("faq.title")}
          </h2>
        </FadeUp>

        <div className="mx-auto mt-10 max-w-3xl space-y-4">
          {faqIndexes.map((index, order) => (
            <FadeUp key={index} delay={order * 0.04}>
              <details className="group rounded-3xl border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur transition open:shadow-md">
                <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    <span>{t(`faq.${index}.q` as MessageKey)}</span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {t(`faq.${index}.a` as MessageKey)}
                </p>
              </details>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};
