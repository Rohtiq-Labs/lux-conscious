"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactElement } from "react";
import { useEffect, useState } from "react";

import { useTranslations } from "@/context/locale-context";

const navItems = [
  { href: "#services", key: "nav.services" as const },
  { href: "#pricing", key: "nav.pricing" as const },
  { href: "#process", key: "nav.process" as const },
  { href: "#gallery", key: "nav.gallery" as const },
  { href: "#testimonials", key: "nav.testimonials" as const },
  { href: "#faq", key: "nav.faq" as const },
  { href: "#book", key: "nav.book" as const },
];

export const SiteHeader = (): ReactElement => {
  const t = useTranslations();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/55 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="#top"
          className="group flex items-center rounded-md px-1 py-1 text-sm font-semibold tracking-tight text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
        >
          <span className="relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-white/70 bg-white/70 px-2 py-1 shadow-[0_10px_30px_rgba(45,212,191,0.20)] backdrop-blur">
            <Image
              src="/images/logo.svg"
              alt={t("nav.logoAlt")}
              priority
              width={210}
              height={44}
              className="h-9 w-auto object-contain"
            />
          </span>
          <span className="sr-only">{t("nav.brand")}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white/70 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(45,212,191,0.35)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            {t("nav.quote")}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 px-3 py-2 text-xs font-semibold text-white shadow-[0_12px_30px_rgba(45,212,191,0.35)]"
          >
            {t("nav.quote")}
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/60 bg-white/70 text-slate-900 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">
              {open ? t("nav.menuClose") : t("nav.menuOpen")}
            </span>
            <span aria-hidden className="flex flex-col gap-1">
              <span
                className={`block h-0.5 w-5 rounded-full bg-slate-900 transition ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-slate-900 transition ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-5 rounded-full bg-slate-900 transition ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/40 bg-white/70 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-white/70"
              >
                {t(item.key)}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
};
