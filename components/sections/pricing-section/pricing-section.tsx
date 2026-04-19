"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import type { MessageKey } from "@/data/messages";

type Tier = {
  id: "standard" | "deep" | "moveout" | "consult";
  bullets: readonly MessageKey[];
};

const tiers: Tier[] = [
  {
    id: "standard",
    bullets: ["pricing.standard.b1", "pricing.standard.b2", "pricing.standard.b3"],
  },
  {
    id: "deep",
    bullets: ["pricing.deep.b1", "pricing.deep.b2", "pricing.deep.b3"],
  },
  {
    id: "moveout",
    bullets: ["pricing.moveout.b1", "pricing.moveout.b2", "pricing.moveout.b3"],
  },
  {
    id: "consult",
    bullets: ["pricing.consult.b1", "pricing.consult.b2", "pricing.consult.b3"],
  },
];

export const PricingSection = (): ReactElement => {
  const t = useTranslations();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-white/40 bg-gradient-to-b from-white via-slate-50/70 to-emerald-50/30 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("pricing.kicker")}
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("pricing.title")}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
            {t("pricing.note")}
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-500">
            {t("pricing.disclaimer")}
          </p>
        </FadeUp>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {tiers.map((tier, index) => (
            <FadeUp key={tier.id} delay={index * 0.06}>
              <motion.div
                whileHover={
                  reduceMotion ? undefined : { y: -6, scale: 1.01 }
                }
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="relative h-full overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-7 shadow-[0_22px_60px_rgba(15,23,42,0.1)] backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {t(`pricing.${tier.id}.label` as MessageKey)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {t(`pricing.${tier.id}.sub` as MessageKey)}
                    </p>
                  </div>
                  <p className="text-end text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    {t(`pricing.${tier.id}.price` as MessageKey)}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  {tier.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-teal-400" />
                      <span>{t(bullet)}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#book"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_rgba(45,212,191,0.28)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  {t("pricing.cta")}
                </a>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};
