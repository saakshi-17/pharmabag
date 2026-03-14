"use client";
import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Plus, Minus, ShieldCheck, Truck, Star, Package } from "lucide-react";
import { PRODUCTS, formatCurrency } from "@pharmabag/utils";
import { useCart } from "@/store";
import { Navbar } from "@/components/layout/navbar";
import { Button, Badge, Skeleton } from "@/components/ui";

const EMOJI: Record<string, string> = { "eye-drops": "👁️", capsules: "🔴", tablets: "💊", syrups: "🧪", vitamins: "🌟", default: "💊" };

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const p = PRODUCTS.find((x) => x.id === id);
  const { add, update, remove, items } = useCart();
  const item = items.find((i) => i.product.id === id);
  const qty = item?.quantity ?? 0;

  if (!p) return (
    <>
      <Navbar />
      <div className="pt-24 flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <p className="text-xl font-semibold text-foreground">Product not found</p>
          <Link href="/shop"><Button>Back to Shop</Button></Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" id="main" tabIndex={-1}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" aria-hidden />Back to Shop
            </Link>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Image panel */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="glass-card rounded-3xl p-10 flex items-center justify-center h-80 relative">
                <div className="h-48 w-48 rounded-2xl bg-primary/10 flex items-center justify-center shadow-sm">
                  <span className="text-8xl" role="img" aria-label={p.name}>{EMOJI[p.category] ?? EMOJI.default}</span>
                </div>
                {p.discount > 0 && <div className="absolute top-4 left-4"><Badge variant="success" size="md">{p.discount}% OFF</Badge></div>}
              </div>
            </motion.div>

            {/* Details */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge>{p.category}</Badge>
                  {p.isFeatured && <Badge variant="info"><Star className="h-3 w-3 fill-current" aria-hidden />Featured</Badge>}
                </div>
                <h1 className="font-semibold text-3xl text-foreground">{p.name}</h1>
                <p className="text-muted-foreground mt-1">{p.genericName}</p>
                <p className="text-sm font-medium mt-0.5">{p.manufacturer}</p>
              </div>

              {/* Pricing card */}
              <div className="glass-card rounded-2xl p-5 space-y-2">
                <div className="flex items-end gap-3">
                  <span className="font-semibold text-4xl text-foreground">{formatCurrency(p.price)}</span>
                  {p.mrp > p.price && <span className="text-muted-foreground line-through pb-1">{formatCurrency(p.mrp)}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="success" size="md">Save {formatCurrency(p.mrp - p.price)}</Badge>
                  <span className="text-xs text-muted-foreground">per {p.packSize}</span>
                </div>
                <p className="text-xs text-muted-foreground">GST {p.gst}% · HSN: {p.hsnCode}</p>
              </div>

              {/* Cart controls */}
              {qty === 0 ? (
                <Button size="lg" className="w-full" onClick={() => add(p)} disabled={p.stock === 0} leftIcon={<ShoppingCart className="h-5 w-5" />}>
                  {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </Button>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 glass rounded-2xl p-2 flex-1">
                    <Button size="icon" variant="ghost" onClick={() => qty === 1 ? remove(p.id) : update(p.id, qty - 1)} aria-label="Decrease"><Minus className="h-4 w-4" /></Button>
                    <span className="font-bold text-xl text-foreground flex-1 text-center" aria-live="polite">{qty}</span>
                    <Button size="icon" variant="ghost" onClick={() => update(p.id, qty + 1)} aria-label="Increase"><Plus className="h-4 w-4" /></Button>
                  </div>
                  <span className="font-bold text-lg text-foreground">{formatCurrency(p.price * qty)}</span>
                </div>
              )}

              {/* Trust signals */}
              <div className="space-y-2.5">
                {[{ icon: Truck, t: "Next-day delivery available" }, { icon: ShieldCheck, t: "Quality verified · Zero duplicacy guarantee" }].map(({ icon: Icon, t }) => (
                  <div key={t} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <Icon className="h-4 w-4 text-primary flex-shrink-0" aria-hidden />{t}
                  </div>
                ))}
              </div>

              {/* Product details */}
              <div className="glass-card rounded-2xl p-5 space-y-2.5">
                <h3 className="font-semibold text-sm text-foreground mb-3">Product Details</h3>
                {[["Composition", p.composition], ["Pack Size", p.packSize], ["Expiry", p.expiryDate], ["Stock", `${p.stock} units`]].map(([l, v]) => (
                  <div key={l} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{l}</span>
                    <span className="font-medium text-foreground">{v}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}
