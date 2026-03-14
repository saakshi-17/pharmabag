// Server Component — no "use client" needed, improves performance
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { FeaturesSection, TestimonialsSection, CTASection } from "@/components/sections";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "PharmaBag — India's Trusted B2B Pharma Platform" };

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
