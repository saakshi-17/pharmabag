"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Plus, Minus, Star } from "lucide-react";
import type { Product } from "@pharmabag/utils";
import { formatCurrency } from "@pharmabag/utils";
import { useCart } from "@/store";
import { Button, Badge } from "@/components/ui";

const EMOJI: Record<string, string> = { "eye-drops": "👁️", capsules: "🔴", tablets: "💊", syrups: "🧪", vitamins: "🌟", default: "💊" };

export function ProductCard({ product: p }: { product: Product }) {
  const { add, update, remove, items } = useCart();
  const item = items.find((i) => i.product.id === p.id);
  const qty = item?.quantity ?? 0;
  const [adding, setAdding] = useState(false);

  const addToCart = async () => {
    setAdding(true);
    add(p);
    await new Promise((r) => setTimeout(r, 500));
    setAdding(false);
  };

  return (
    <motion.article whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="glass-card rounded-2xl overflow-hidden group" aria-label={`${p.name} by ${p.manufacturer}`}>
      <Link href={`/shop/${p.id}`} className="block fr rounded-t-2xl">
        <div className="relative h-44 bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden">
          {p.discount > 0 && <div className="absolute top-3 left-3 z-10"><Badge variant="success">{p.discount}% OFF</Badge></div>}
          {p.isFeatured && (
            <div className="absolute top-3 right-3 z-10">
              <Badge variant="info"><Star className="h-2.5 w-2.5 fill-current" aria-hidden />Featured</Badge>
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-24 w-24 rounded-2xl bg-white/40 flex items-center justify-center shadow-sm">
              <span className="text-5xl" role="img" aria-hidden>{EMOJI[p.category] ?? EMOJI.default}</span>
            </div>
          </div>
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </Link>
      <div className="p-4 space-y-3">
        <div>
          <Link href={`/shop/${p.id}`} className="text-sm font-semibold text-foreground hover:text-primary transition-colors line-clamp-1 fr rounded">{p.name}</Link>
          <p className="text-xs text-muted-foreground mt-0.5">{p.manufacturer} · {p.packSize}</p>
          <p className="text-xs text-muted-foreground/60 font-mono mt-0.5">{p.genericName}</p>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-lg text-foreground">{formatCurrency(p.price)}</span>
              {p.mrp > p.price && <span className="text-xs text-muted-foreground line-through">{formatCurrency(p.mrp)}</span>}
            </div>
            <div className="text-xs text-green-600 font-medium">Save {formatCurrency(p.mrp - p.price)}</div>
          </div>
          <span className={`text-xs font-medium ${p.stock > 100 ? "text-green-600" : p.stock > 0 ? "text-yellow-600" : "text-red-500"}`}>
            {p.stock > 100 ? "In Stock" : p.stock > 0 ? `${p.stock} left` : "Out of Stock"}
          </span>
        </div>
        <div>
          {qty === 0 ? (
            <Button className="w-full" size="sm" loading={adding} onClick={addToCart} disabled={p.stock === 0} leftIcon={<ShoppingCart className="h-3.5 w-3.5" />} aria-label={`Add ${p.name} to cart`}>
              Add to Cart
            </Button>
          ) : (
            <div className="flex items-center justify-between glass rounded-xl p-1">
              <button onClick={() => qty === 1 ? remove(p.id) : update(p.id, qty - 1)}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors" aria-label="Decrease">
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="font-bold text-sm text-foreground" aria-live="polite">{qty}</span>
              <button onClick={() => update(p.id, qty + 1)}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors" aria-label="Increase">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
