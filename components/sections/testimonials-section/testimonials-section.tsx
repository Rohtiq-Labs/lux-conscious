"use client";

import type { ReactElement } from "react";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import type { MessageKey } from "@/data/messages";

const testimonialIds = [1, 2, 3] as const;

export const TestimonialsSection = (): ReactElement => {
  const t = useTranslations();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-b border-white/40 bg-white/55 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("testimonials.kicker")}
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("testimonials.title")}
          </h2>
        </FadeUp>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonialIds.map((id, index) => (
            <FadeUp key={id} delay={index * 0.06}>
              <figure className="h-full rounded-3xl border border-white/70 bg-gradient-to-b from-white/90 to-slate-50/70 p-7 shadow-sm backdrop-blur">
                <blockquote className="text-sm leading-relaxed text-slate-700">
                  “{t(`testimonial.${id}.quote` as MessageKey)}”
                </blockquote>
                <figcaption className="mt-6 text-sm font-semibold text-slate-900">
                  {t(`testimonial.${id}.name` as MessageKey)}
                  <span className="mt-1 block text-xs font-medium text-slate-500">
                    {t(`testimonial.${id}.role` as MessageKey)}
                  </span>
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};
