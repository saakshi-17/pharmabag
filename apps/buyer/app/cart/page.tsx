"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui";
import { useCart } from "@/store";
import { formatCurrency } from "@pharmabag/utils";

export default function CartPage() {
  const { items, update, remove, clear } = useCart();
  const subtotal = items.reduce((s, i) => s + i.product.mrp * i.quantity, 0);
  const discount = items.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.quantity, 0);
  const total = subtotal - discount;
  const gst = Math.round(total * 0.12);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen" id="main" tabIndex={-1}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-semibold text-2xl text-foreground">Your Cart</h1>
            {items.length > 0 && (
              <button onClick={clear} className="text-xs text-muted-foreground hover:text-red-500 transition-colors">Clear all</button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="glass-card rounded-2xl p-16 text-center">
              <ShoppingCart className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
              <p className="font-semibold text-foreground text-lg mb-2">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mb-6">Add medicines from our catalogue to get started</p>
              <Link href="/shop"><Button>Browse Shop</Button></Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items */}
              <div className="lg:col-span-2 space-y-3">
                {items.map((item, i) => (
                  <motion.div key={item.product.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    className="glass-card rounded-2xl p-4 flex items-center gap-4">
                    <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center text-3xl flex-shrink-0" aria-hidden>💊</div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">{item.product.manufacturer} · {item.product.packSize}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-sm font-bold text-foreground">{formatCurrency(item.product.price)}</span>
                        <span className="text-xs text-muted-foreground line-through">{formatCurrency(item.product.mrp)}</span>
                        <span className="text-xs text-green-600 font-medium">{item.product.discount}% off</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className="flex items-center gap-2 glass rounded-xl p-1">
                        <button onClick={() => item.quantity === 1 ? remove(item.product.id) : update(item.product.id, item.quantity - 1)}
                          className="h-7 w-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors" aria-label="Decrease quantity">
                          {item.quantity === 1 ? <Trash2 className="h-3.5 w-3.5 text-red-400" /> : <Minus className="h-3.5 w-3.5" />}
                        </button>
                        <span className="text-sm font-bold text-foreground w-6 text-center" aria-live="polite">{item.quantity}</span>
                        <button onClick={() => update(item.product.id, item.quantity + 1)}
                          className="h-7 w-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors" aria-label="Increase quantity">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-foreground min-w-[60px] text-right">{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <div>
                <div className="glass-card rounded-2xl p-5 sticky top-24 space-y-4">
                  <h3 className="font-semibold text-foreground">Order Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-muted-foreground"><span>Subtotal (MRP)</span><span>{formatCurrency(subtotal)}</span></div>
                    <div className="flex justify-between text-green-600 font-medium"><span>B2B Discount</span><span>− {formatCurrency(discount)}</span></div>
                    <div className="flex justify-between text-muted-foreground"><span>GST (12%)</span><span>{formatCurrency(gst)}</span></div>
                    <div className="flex justify-between text-green-600 font-medium"><span>Delivery</span><span>FREE</span></div>
                    <div className="flex justify-between font-bold text-base text-foreground pt-2 border-t border-border">
                      <span>Total</span><span>{formatCurrency(total + gst)}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Link href="/checkout">
                      <Button className="w-full" rightIcon={<ArrowRight className="h-4 w-4" />}>Proceed to Checkout</Button>
                    </Link>
                    <Link href="/shop">
                      <Button variant="ghost" className="w-full text-sm">Continue Shopping</Button>
                    </Link>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                    <span>💰</span>
                    <span>You save {formatCurrency(discount)} vs MRP!</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
