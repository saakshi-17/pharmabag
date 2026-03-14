"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Truck, ShieldCheck, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui";
import { BRANDS } from "@pharmabag/utils";

const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const up = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };
const FEATS = [{ icon: Truck, label: "Fastest Delivery", sub: "Next-day across India" }, { icon: ShieldCheck, label: "Controlled Qality", sub: "0 Tolerance 2 Duplicacy" }, { icon: Zap, label: "Only B2B rates", sub: "Genuine wholesale pricing" }];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16" aria-label="Hero">
      {/* Gradient background matching mint→lime→sky in screenshots */}
      <div className="absolute inset-0 bg-hero-radial pointer-events-none" aria-hidden />
      <div className="absolute top-1/4 right-1/3 w-80 h-80 rounded-full bg-green-200/25 blur-3xl pointer-events-none animate-pulse-soft" aria-hidden />
      <div className="absolute bottom-1/4 left-1/5 w-64 h-64 rounded-full bg-sky-200/20 blur-3xl pointer-events-none animate-float" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/70 pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left copy */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-7">
            <motion.div variants={up}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 text-sm font-medium text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                India&apos;s Only Trusted B2B Pharma Platform
              </span>
            </motion.div>

            <motion.div variants={up} className="space-y-3">
              <h1 className="font-semibold text-5xl sm:text-6xl text-foreground leading-[1.06] tracking-tight">
                Buy Medicines<br />
                <span className="text-grad">at Wholesale</span><br />Prices
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                For Wholesaler · Buy at Bulk Retail. Access 50,000+ medicines at genuine B2B rates with fastest delivery.
              </p>
            </motion.div>

            <motion.div variants={up} className="flex flex-wrap gap-3">
              <Link href="/shop"><Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>Start Ordering</Button></Link>
              <Link href="/auth"><Button size="lg" variant="glass">Express Login!</Button></Link>
            </motion.div>

            <motion.div variants={up} className="flex flex-wrap gap-6 pt-1">
              {[["50,000+", "Products"], ["10,000+", "Businesses"], ["₹0", "Signup Cost"]].map(([v, l]) => (
                <div key={l}>
                  <div className="font-semibold text-2xl text-foreground">{v}</div>
                  <div className="text-xs text-muted-foreground">{l}</div>
                </div>
              ))}
            </motion.div>

            {/* Feature pills — visible in Page 3 */}
            <motion.div variants={up} className="flex flex-wrap gap-2">
              {FEATS.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-xs font-medium border border-border/60">
                  <Icon className="h-3.5 w-3.5 text-primary" aria-hidden />{label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right card — Page 2 in design */}
          <motion.div initial={{ opacity: 0, x: 40, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }} className="hidden lg:block">
            <div className="relative">
              <div className="glass-card rounded-3xl p-6 shadow-lg">
                {/* Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
                      <span className="font-bold text-white text-sm">P</span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground">PharmaBag</div>
                      <div className="text-xs text-muted-foreground">Inida&apos;s Only Trusted</div>
                    </div>
                  </div>
                  <span className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">B2B Pharma Platform</span>
                </div>
                {/* Products list */}
                <div className="space-y-2.5 mb-5">
                  {[
                    { name: "Dorzox Eye Drops 5ml", brand: "Sun Pharma", price: "₹89.50", disc: "25%" },
                    { name: "Amoxicillin 500mg (10s)", brand: "Cipla", price: "₹45.00", disc: "31%" },
                    { name: "Vitamin D3 60K (4s)", brand: "Abbott", price: "₹35.00", disc: "36%" },
                  ].map((p) => (
                    <div key={p.name} className="flex items-center gap-3 p-3 rounded-xl bg-accent/40 hover:bg-accent/70 transition-colors cursor-pointer">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-lg" aria-hidden>💊</div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-foreground truncate">{p.name}</div>
                        <div className="text-xs text-muted-foreground">{p.brand}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-xs font-bold text-foreground">{p.price}</div>
                        <div className="text-[10px] text-green-600 font-medium">↓{p.disc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Bottom feature grid */}
                <div className="grid grid-cols-3 gap-2">
                  {FEATS.map(({ icon: Icon, label }) => (
                    <div key={label} className="text-center p-2.5 rounded-xl bg-primary/5">
                      <Icon className="h-4 w-4 text-primary mx-auto mb-1" aria-hidden />
                      <div className="text-[10px] font-semibold text-foreground leading-tight">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Floating testimonial card */}
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-8 glass-card rounded-2xl p-4 shadow-lg w-52">
                <div className="flex gap-0.5 mb-1.5" aria-label="5 stars">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" aria-hidden />)}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">&ldquo;Best B2B pharma platform in India!&rdquo;</p>
                <p className="text-[10px] font-semibold text-foreground mt-1.5">Rajesh Kumar · Wholesaler</p>
              </motion.div>
              {/* Floating brands card */}
              <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -top-5 -right-6 glass-card rounded-2xl p-3.5 shadow-lg w-44">
                <div className="text-[10px] font-semibold text-muted-foreground mb-2">Top Brands</div>
                <div className="flex flex-wrap gap-1">
                  {BRANDS.slice(0, 4).map((b) => (
                    <span key={b} className="text-[9px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-md font-medium">{b}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Brands strip — Page 2 bottom */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-20">
          <p className="text-center text-xs font-medium text-muted-foreground uppercase tracking-widest mb-5">
            Trusted by 10,000+ businesses · Top brands available
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-3">
            {BRANDS.map((b) => <span key={b} className="text-sm font-semibold text-muted-foreground/50 hover:text-foreground transition-colors cursor-default">{b}</span>)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
