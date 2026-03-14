"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Truck, ShieldCheck, Zap, BadgePercent, HeadphonesIcon, PackageCheck, Star, Quote, ArrowRight, Smartphone } from "lucide-react";
import { Button } from "@/components/ui";

const inView = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { delay, duration: 0.5 },
});

/* ─── Features — Page 3 ─── */
const FEATURES = [
  { icon: Truck, title: "Fastest Delivery", desc: "Next-day delivery across major cities. Pan-India coverage with real-time tracking.", color: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" },
  { icon: BadgePercent, title: "Only B2B Rates", desc: "Exclusive wholesale pricing for registered pharma businesses. Genuine trade discounts.", color: "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400" },
  { icon: ShieldCheck, title: "Controlled Quality", desc: "Every product verified. Zero tolerance policy for duplicacy and counterfeits.", color: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400" },
  { icon: Zap, title: "Express Login", desc: "No signup required. Login instantly with phone number and OTP.", color: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400" },
  { icon: PackageCheck, title: "Bulk Ordering", desc: "Order in large quantities with volume-based pricing and guaranteed availability.", color: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400" },
  { icon: HeadphonesIcon, title: "Dedicated Support", desc: "24/7 support for B2B clients. Dedicated account managers for large orders.", color: "bg-pink-50 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400" },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-muted/30" aria-labelledby="features-h">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div {...inView()} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">Why PharmaBag</span>
          <h2 id="features-h" className="font-semibold text-4xl sm:text-5xl text-foreground mb-4">Built for Pharma Businesses</h2>
          <p className="text-muted-foreground leading-relaxed">Everything you need to source medicines efficiently, cost-effectively, and with complete confidence.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" role="list">
          {FEATURES.map((f, i) => (
            <motion.div key={f.title} role="listitem" {...inView(i * 0.07)}>
              <div className="glass-card rounded-2xl p-6 h-full card-lift">
                <div className={`h-11 w-11 rounded-xl ${f.color} flex items-center justify-center mb-5`}><f.icon className="h-5 w-5" aria-hidden /></div>
                <h3 className="font-semibold text-base text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials — Pages 14,15 ─── */
const TESTIMONIALS = [
  { name: "Rajesh Kumar", role: "Wholesale Distributor", co: "Kumar Medical Agencies", text: "PharmaBag has completely transformed how we source medicines. The B2B pricing and zero tolerance to duplicacy gives us complete confidence.", rating: 5, av: "RK" },
  { name: "Priya Sharma", role: "Retail Pharmacist", co: "HealthFirst Pharmacy", text: "The fastest delivery in the industry! We never run out of stock now. The platform is intuitive and customer support is outstanding.", rating: 5, av: "PS" },
  { name: "Dr. Amit Patel", role: "Hospital Procurement", co: "Sunrise Multi-Specialty Hospital", text: "Managing bulk orders used to be a nightmare. PharmaBag's bulk ordering and controlled quality checks make procurement effortless.", rating: 5, av: "AP" },
];

export function TestimonialsSection() {
  return (
    <section className="py-24" aria-labelledby="test-h">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div {...inView()} className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-3 block">Testimonials</span>
          <h2 id="test-h" className="font-semibold text-4xl sm:text-5xl text-foreground mb-4">
            Trusted by 10,000+<br /><span className="text-grad">Pharma Businesses</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={t.name} {...inView(i * 0.1)}>
              <div className="glass-card rounded-2xl p-7 h-full flex flex-col">
                <Quote className="h-8 w-8 text-primary/25 mb-4 flex-shrink-0" aria-hidden />
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">{t.text}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0" aria-hidden>{t.av}</div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role} · {t.co}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5" aria-label={`${t.rating} stars`}>
                    {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" aria-hidden />)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA ─── */
export function CTASection() {
  return (
    <section className="py-24" aria-labelledby="cta-h">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div {...inView()} className="relative overflow-hidden rounded-3xl bg-pharma p-12 text-center">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" aria-hidden />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 blur-xl translate-y-1/2 -translate-x-1/2 pointer-events-none" aria-hidden />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 id="cta-h" className="font-semibold text-4xl sm:text-5xl text-gray-900">Start Ordering in Minutes</h2>
            <p className="text-gray-700 text-lg leading-relaxed">No signup required. Enter your phone number and get instant access to India&apos;s largest B2B pharma marketplace.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/auth">
                <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 shadow-lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Express Login — No Signup
                </Button>
              </Link>
              <Button size="lg" className="bg-white/40 hover:bg-white/60 text-gray-900 border border-white/50" leftIcon={<Smartphone className="h-4 w-4" />}>
                Download App
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
