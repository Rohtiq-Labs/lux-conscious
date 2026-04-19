"use client";

import type { FormEvent, ReactElement } from "react";
import { useMemo, useState } from "react";

import { FadeUp } from "@/components/ui/fade-up";
import { useTranslations } from "@/context/locale-context";
import {
  bookingServiceKeys,
  bookingServiceLabelKey,
  type BookingServiceKey,
} from "@/data/service-catalog";
import { waUrl } from "@/lib/site-constants";

export const BookingSection = (): ReactElement => {
  const t = useTranslations();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<BookingServiceKey | "">("");
  const [date, setDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const minDate = useMemo(() => {
    const value = new Date();
    value.setHours(0, 0, 0, 0);
    return value.toISOString().slice(0, 10);
  }, []);

  const resetStatus = () => {
    setSubmitted(false);
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetStatus();

    if (!name.trim() || !phone.trim() || !service || !date) {
      setError("missing");
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("phone");
      return;
    }

    const serviceLabel = t(bookingServiceLabelKey(service));
    const message = [
      `*${t("booking.title")}*`,
      "",
      `${t("booking.name.label")}: ${name.trim()}`,
      `${t("booking.phone.label")}: ${phone.trim()}`,
      `${t("booking.service.label")}: ${serviceLabel}`,
      `${t("booking.date.label")}: ${date}`,
    ].join("\n");

    window.open(waUrl(message), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="book"
      aria-labelledby="booking-heading"
      className="border-b border-white/40 bg-white/60 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-700">
            {t("booking.kicker")}
          </p>
          <h2
            id="booking-heading"
            className="mt-3 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            {t("booking.title")}
          </h2>
          <p className="mt-4 max-w-3xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
            {t("booking.subtitle")}
          </p>
        </FadeUp>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <FadeUp delay={0.06}>
            <div className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl">
              <div className="border-b border-slate-100/80 bg-gradient-to-r from-sky-50/80 via-white to-emerald-50/70 px-8 py-7">
                <p className="text-sm font-semibold text-slate-900">
                  {t("booking.panel.title")}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-teal-400" />
                    <span>{t("booking.panel.b1")}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-teal-400" />
                    <span>{t("booking.panel.b2")}</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-teal-400" />
                    <span>{t("booking.panel.b3")}</span>
                  </li>
                </ul>
              </div>

              <form className="px-8 py-8" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5">
                  <div>
                    <label
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                      htmlFor="booking-name"
                    >
                      {t("booking.name.label")}
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        resetStatus();
                        setName(event.target.value);
                      }}
                      placeholder={t("booking.name.placeholder")}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-inner outline-none transition focus:border-teal-300 focus:ring-4 focus:ring-teal-100"
                    />
                  </div>

                  <div>
                    <label
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                      htmlFor="booking-phone"
                    >
                      {t("booking.phone.label")}
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(event) => {
                        resetStatus();
                        setPhone(event.target.value);
                      }}
                      placeholder={t("booking.phone.placeholder")}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-inner outline-none transition focus:border-teal-300 focus:ring-4 focus:ring-teal-100"
                    />
                  </div>

                  <div>
                    <label
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                      htmlFor="booking-service"
                    >
                      {t("booking.service.label")}
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={service}
                      onChange={(event) => {
                        resetStatus();
                        setService(event.target.value as BookingServiceKey | "");
                      }}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-inner outline-none transition focus:border-teal-300 focus:ring-4 focus:ring-teal-100"
                    >
                      <option value="">{t("booking.service.placeholder")}</option>
                      {bookingServiceKeys.map((key) => (
                        <option key={key} value={key}>
                          {t(bookingServiceLabelKey(key))}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                      htmlFor="booking-date"
                    >
                      {t("booking.date.label")}
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={minDate}
                      value={date}
                      onChange={(event) => {
                        resetStatus();
                        setDate(event.target.value);
                      }}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-inner outline-none transition focus:border-teal-300 focus:ring-4 focus:ring-teal-100"
                    />
                  </div>
                </div>

                {error === "missing" ? (
                  <p className="mt-4 text-sm font-medium text-rose-600" role="alert">
                    {t("booking.error.missing")}
                  </p>
                ) : null}
                {error === "phone" ? (
                  <p className="mt-4 text-sm font-medium text-rose-600" role="alert">
                    {t("booking.error.phone")}
                  </p>
                ) : null}

                {submitted ? (
                  <p className="mt-6 text-sm font-semibold text-emerald-700" role="status">
                    {t("booking.success")}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 px-4 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(45,212,191,0.32)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
                >
                  {t("booking.submit")}
                </button>

                <p className="mt-4 text-xs leading-relaxed text-slate-500">
                  {t("booking.note")}
                </p>
              </form>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="rounded-[2rem] border border-white/70 bg-gradient-to-b from-slate-900 to-slate-950 p-8 text-slate-100 shadow-[0_30px_80px_rgba(15,23,42,0.35)]">
              <p className="text-sm leading-relaxed text-slate-200">
                {t("ctaFinal.body")}
              </p>
              <div className="mt-8 space-y-3">
                <a
                  href="#book"
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                >
                  {t("hero.primaryCta")}
                </a>
                <a
                  href={waUrl(t("common.discovery"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
                >
                  {t("common.discovery")}
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};
