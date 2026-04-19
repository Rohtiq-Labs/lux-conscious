"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { FadeUp } from "@/components/ui/fade-up";
import { StaggerChildren } from "@/components/ui/stagger-children";
import { useTranslations } from "@/context/locale-context";
import {
  SERVICE_CARD_KEYS,
  serviceDescriptionKey,
  serviceTitleKey,
} from "@/data/service-catalog";

export const ServicesSection = (): ReactElement => {
  const t = useTranslations();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-white/40 bg-white/40 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("services.kicker")}
          </p>
          <h2
            id="services-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("services.title")}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
            {t("services.intro")}
          </p>
        </FadeUp>

        <StaggerChildren className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SERVICE_CARD_KEYS.map((key) => (
            <motion.article
              key={key}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -8, rotateX: 2, rotateY: -2, scale: 1.01 }
              }
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="group relative h-full overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500/0 via-teal-400/0 to-emerald-400/0 opacity-0 transition group-hover:opacity-100 group-hover:from-sky-500/10 group-hover:via-teal-400/5 group-hover:to-emerald-400/10" />
              <div className="relative">
                <h3 className="text-lg font-semibold text-slate-900">
                  {t(serviceTitleKey(key))}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {t(serviceDescriptionKey(key))}
                </p>
                <a
                  href="#book"
                  className="mt-6 inline-flex items-center text-sm font-semibold text-teal-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  {t("hero.primaryCta")}
                </a>
              </div>
            </motion.article>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
};
