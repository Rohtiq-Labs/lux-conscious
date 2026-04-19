"use client";

import type { ReactElement } from "react";
import Image from "next/image";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";

export const AboutSection = (): ReactElement => {
  const t = useTranslations();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/40 bg-gradient-to-b from-white via-slate-50/60 to-emerald-50/25 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("about.section.kicker")}
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("about.section.title")}
          </h2>
          <p className="mt-3 max-w-2xl text-sm font-semibold text-slate-700">
            {t("about.section.subtitle")}
          </p>
        </FadeUp>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <FadeUp>
            <figure className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 shadow-[0_26px_70px_rgba(15,23,42,0.1)] backdrop-blur-xl">
              <div className="relative aspect-[4/5] w-full bg-slate-100 sm:aspect-[5/6] lg:aspect-[3/4]">
                <Image
                  src="/images/about.jpg"
                  alt={t("about.section.imageAlt")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority={false}
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
              <figcaption className="absolute bottom-4 start-4 end-4 hidden rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur lg:block">
                <p className="text-lg font-semibold leading-tight">
                  {t("about.section.title")}
                </p>
                <p className="mt-1 text-sm font-medium text-white/80">
                  {t("about.section.subtitle")}
                </p>
              </figcaption>
            </figure>
          </FadeUp>

          <div>
            <FadeUp>
              <div className="sr-only" aria-hidden>
                {t("about.section.title")}
              </div>
            </FadeUp>

            <FadeUp delay={0.05}>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full border border-white/60 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
                  {t("hero.trust.eco")}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/60 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
                  {t("hero.trust.insured")}
                </span>
                <span className="inline-flex items-center rounded-full border border-white/60 bg-white/60 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm backdrop-blur">
                  {t("hero.stat")}
                </span>
              </div>
            </FadeUp>

            <div className="mt-6 space-y-4 text-pretty text-base leading-relaxed text-slate-700 sm:text-lg">
              <FadeUp delay={0.08}>
                <p className="rounded-2xl border border-white/60 bg-white/55 p-4 shadow-sm backdrop-blur">
                  {t("about.section.p1")}
                </p>
              </FadeUp>

              <FadeUp delay={0.12}>
                <details className="group rounded-3xl border border-white/70 bg-white/70 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:hidden">
                  <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-emerald-400/20 text-teal-700">
                          +
                        </span>
                        <span>{t("about.section.readMore")}</span>
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition group-open:rotate-45">
                        +
                      </span>
                    </span>
                    <span className="sr-only">{t("about.section.readMoreHint")}</span>
                  </summary>

                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
                    <p>{t("about.section.p2")}</p>
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                    <p>{t("about.section.p3")}</p>
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
                    <p>{t("about.section.p4")}</p>
                  </div>
                </details>
              </FadeUp>

              <div className="hidden sm:block">
                <FadeUp delay={0.12}>
                  <p>{t("about.section.p2")}</p>
                </FadeUp>
                <FadeUp delay={0.16}>
                  <p>{t("about.section.p3")}</p>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <p>{t("about.section.p4")}</p>
                </FadeUp>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

