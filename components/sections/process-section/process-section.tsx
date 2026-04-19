"use client";

import type { ReactElement } from "react";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import type { MessageKey } from "@/data/messages";

const steps = ["step1", "step2", "step3", "step4"] as const;

export const ProcessSection = (): ReactElement => {
  const t = useTranslations();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-white/40 bg-white/50 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("process.kicker")}
          </p>
          <h2
            id="process-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("process.title")}
          </h2>
        </FadeUp>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <FadeUp key={step} delay={index * 0.06}>
              <li className="relative h-full overflow-hidden rounded-3xl border border-white/70 bg-gradient-to-b from-white/90 to-slate-50/70 p-6 shadow-sm backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {t(`process.${step}.title` as MessageKey)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {t(`process.${step}.desc` as MessageKey)}
                </p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
};
