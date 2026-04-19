"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";

const trustKeys = [
  "hero.trust.insured",
  "hero.trust.eco",
  "hero.trust.vetted",
  "hero.trust.satisfaction",
] as const;

export const HeroSection = (): ReactElement => {
  const t = useTranslations();
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/40"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <video
          className="h-full w-full object-cover opacity-95 [filter:contrast(1.08)_saturate(1.1)]"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/videos/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/5 to-slate-50/10" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -start-32 top-10 h-72 w-72 rounded-full bg-sky-400/25 blur-3xl" />
        <div className="absolute end-0 top-40 h-96 w-96 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute bottom-0 start-1/3 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
        <div>
     

          <FadeUp delay={0.05}>
            <h1
              id="hero-heading"
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              {t("hero.headline")}
            </h1>
          </FadeUp>

          <FadeUp delay={0.1}>
            <p className="mt-5 max-w-xl rounded-2xl border border-white/40 bg-white/45 px-4 py-3 text-pretty text-base leading-relaxed text-slate-900 shadow-sm backdrop-blur-sm [text-shadow:0_1px_0_rgba(255,255,255,0.65)] sm:bg-white/35 sm:px-0 sm:py-0 sm:text-lg sm:backdrop-blur-0">
              {t("hero.subheadline")}
            </p>
          </FadeUp>

          <FadeUp delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 px-7 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(45,212,191,0.35)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              >
                {t("hero.primaryCta")}
              </a>
              <a
                href="#book"
                className="inline-flex items-center justify-center rounded-full border border-slate-200/80 bg-white/70 px-7 py-3 text-sm font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:border-teal-200 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
              >
                {t("hero.secondaryCta")}
              </a>
            </div>
          </FadeUp>

     
        </div>

        <FadeUp delay={0.12}>
          <div className="relative hidden min-[641px]:block">
            {!reduceMotion ? (
              <motion.div
                aria-hidden
                className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-sky-500/15 via-teal-400/10 to-emerald-400/15 blur-2xl"
                animate={{ opacity: [0.55, 0.85, 0.55] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
            ) : null}

            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                {t("about.snippet.title")}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                {t("about.snippet.body")}
              </p>

              <div className="mt-8 rounded-2xl border border-emerald-100/80 bg-gradient-to-br from-emerald-50/80 to-sky-50/60 p-5">
                <p className="text-sm font-semibold text-slate-900">
                  {t("hero.stat")}
                </p>
                <p className="mt-4 text-sm italic leading-relaxed text-slate-700">
                  “{t("hero.quote")}”
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#pricing"
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                >
                  {t("nav.pricing")}
                </a>
                <a
                  href="#services"
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
                >
                  {t("nav.services")}
                </a>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};
