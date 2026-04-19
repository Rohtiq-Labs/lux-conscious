"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import {
  SERVICE_CARD_KEYS,
  serviceDescriptionKey,
  serviceTitleKey,
} from "@/data/service-catalog";

export const ServicesSection = (): ReactElement => {
  const t = useTranslations();
  const reduceMotion = useReducedMotion();

  const serviceLeft = SERVICE_CARD_KEYS.slice(0, 3);
  const serviceRight = SERVICE_CARD_KEYS.slice(3);
  const videoCommon = {
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    preload: "metadata" as const,
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden border-b border-white/40 bg-white/40 py-16 sm:py-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -start-36 top-10 h-72 w-72 rounded-full bg-accent/22 blur-3xl" />
        <div className="absolute end-0 top-24 h-96 w-96 rounded-full bg-primary/18 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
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

        <FadeUp delay={0.08}>
          <div className="mt-12 overflow-hidden rounded-[2.25rem] border border-white/70 bg-accent shadow-[0_30px_90px_rgba(15,23,42,0.14)]">
            <div className="grid gap-px bg-white/15 lg:grid-cols-2">
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                transition={{ type: "spring", stiffness: 240, damping: 26 }}
                className="relative order-1 bg-slate-950/10 lg:order-1"
              >
                <div className="relative aspect-[16/10] w-full">
                  <video
                    className="h-full w-full object-cover opacity-95 [filter:saturate(1.06)_contrast(1.06)]"
                    {...videoCommon}
                  >
                    <source src="/videos/work-one.mp4" type="video/mp4" />
                  </video>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/65 via-accent/35 to-transparent lg:bg-gradient-to-t lg:from-slate-950/55 lg:via-slate-950/10 lg:to-transparent" />
                </div>
              </motion.div>

              <div className="order-2 bg-accent px-6 py-7 text-white sm:px-8 lg:order-2">
       

                <div className="mt-7 space-y-5">
                  {serviceLeft.map((key) => (
                    <div key={key} className="group">
                      <p className="text-sm font-semibold">
                        {t(serviceTitleKey(key))}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/80">
                        {t(serviceDescriptionKey(key))}
                      </p>
                      <div className="mt-5 h-px w-full bg-white/15" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="order-4 bg-accent px-6 py-7 text-white sm:px-8 lg:order-3">
                <div className="mt-1 space-y-5">
                  {serviceRight.map((key) => (
                    <div key={key} className="group">
                      <p className="text-sm font-semibold">
                        {t(serviceTitleKey(key))}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-white/80">
                        {t(serviceDescriptionKey(key))}
                      </p>
                      <div className="mt-5 h-px w-full bg-white/15" />
                    </div>
                  ))}
                </div>

                <a
                  href="#book"
                  className="mt-7 inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-semibold text-white shadow-[0_16px_40px_rgba(9,124,63,0.28)] transition hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                >
                  {t("common.discovery")}
                </a>
              </div>

              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.01 }}
                transition={{ type: "spring", stiffness: 240, damping: 26 }}
                className="relative order-3 bg-slate-950/10 lg:order-4"
              >
                <div className="relative aspect-[16/10] w-full">
                  <video
                    className="h-full w-full object-cover opacity-95 [filter:saturate(1.06)_contrast(1.06)]"
                    {...videoCommon}
                  >
                    <source src="/videos/work-two.mp4" type="video/mp4" />
                  </video>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-accent/60 via-accent/25 to-transparent lg:bg-gradient-to-t lg:from-slate-950/55 lg:via-slate-950/10 lg:to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
