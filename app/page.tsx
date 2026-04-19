import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { ReactElement } from "react";

import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { BookingSection } from "@/components/sections/booking-section/booking-section";
import { FaqSection } from "@/components/sections/faq-section/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section/final-cta-section";
import { GallerySection } from "@/components/sections/gallery-section/gallery-section";
import { AboutSection } from "@/components/sections/about-section/about-section";
import { HeroSection } from "@/components/sections/hero-section/hero-section";
import { PricingSection } from "@/components/sections/pricing-section/pricing-section";
import { ProcessSection } from "@/components/sections/process-section/process-section";
import { ServicesSection } from "@/components/sections/services-section/services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section/testimonials-section";

export default function Home(): ReactElement {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <ProcessSection />
        <GallerySection />
        <TestimonialsSection />
        <FaqSection />
        <BookingSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
