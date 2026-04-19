"use client";

import type { ReactElement } from "react";
import Link from "next/link";

import { useTranslations } from "@/context/locale-context";
import { SITE } from "@/lib/site-constants";

export const SiteFooter = (): ReactElement => {
  const t = useTranslations();

  return (
    <footer className="border-t border-white/40 bg-slate-950 text-slate-100">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold tracking-tight">{SITE.brand}</p>
          <p className="mt-2 text-sm text-slate-300">{t("footer.tagline")}</p>
          <p className="mt-4 text-sm italic text-slate-400">{t("footer.quote")}</p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">{t("footer.contact")}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li>
              <a
                className="rounded-md underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                href={`mailto:${SITE.email}`}
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                className="rounded-md underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                href={`tel:${SITE.phoneTel}`}
              >
                {SITE.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">{t("footer.location")}</p>
          <p className="mt-3 text-sm text-slate-300">{SITE.location}</p>
          <div className="mt-6 flex flex-col gap-2">
            <Link
              href="#book"
              className="inline-flex w-fit items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              {t("hero.primaryCta")}
            </Link>
            <Link
              href="#services"
              className="inline-flex w-fit items-center justify-center rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              {t("nav.services")}
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {SITE.brand}. {t("footer.rights")}
          </p>
          <p className="max-w-md leading-relaxed">{t("about.snippet.title")}</p>
        </div>
      </div>
    </footer>
  );
};
