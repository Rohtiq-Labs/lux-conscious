import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { Geist, Noto_Nastaliq_Urdu } from "next/font/google";

import { SkipLink } from "@/components/layout/skip-link";
import { LocaleProvider } from "@/context/locale-context";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoUr = Noto_Nastaliq_Urdu({
  variable: "--font-ur",
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lux Conscious | Conscious Cleaning in Austin",
  description:
    "Eco-conscious, fragrance-free residential cleaning and environmental health consulting for sensitive households in Austin, Texas.",
  metadataBase: new URL("https://luxconsciouscleaningservices.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>): ReactElement {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${notoUr.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900">
        <LocaleProvider>
          <SkipLink />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
