"use client";

import type { ReactElement } from "react";
import Image from "next/image";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import type { MessageKey } from "@/data/messages";
import { galleryPairs } from "@/data/gallery-items";

export const GallerySection = (): ReactElement => {
  const t = useTranslations();

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="border-b border-white/40 bg-gradient-to-b from-emerald-50/30 via-white to-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("gallery.kicker")}
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("gallery.title")}
          </h2>
        </FadeUp>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {galleryPairs.map((pair, index) => (
            <FadeUp key={pair.id} delay={index * 0.06}>
              <div className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-[0_22px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
                <div className="grid gap-0 sm:grid-cols-2">
                  <figure className="relative">
                    <div className="absolute start-3 top-3 z-10 rounded-full bg-slate-950/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {t("gallery.before")}
                    </div>
                    <div className="relative aspect-[4/3] w-full bg-slate-100">
                      <Image
                        src={pair.beforeSrc}
                        alt={t(pair.beforeAltKey as MessageKey)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  </figure>

                  <figure className="relative border-s border-white/60 sm:border-s">
                    <div className="absolute start-3 top-3 z-10 rounded-full bg-emerald-600/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {t("gallery.after")}
                    </div>
                    <div className="relative aspect-[4/3] w-full bg-slate-100">
                      <Image
                        src={pair.afterSrc}
                        alt={t(pair.afterAltKey as MessageKey)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  </figure>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
};
