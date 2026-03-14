"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/store";
import { Button } from "@/components/ui";
import { formatCurrency } from "@pharmabag/utils";

export function CartDrawer() {
  const { isOpen, close, items, update, remove } = useCart();
  const subtotal = items.reduce((s, i) => s + i.product.mrp * i.quantity, 0);
  const discount = items.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.quantity, 0);
  const total = subtotal - discount;
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50" onClick={close} aria-hidden />
          <motion.aside key="dr" role="dialog" aria-label="Shopping cart" aria-modal
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm z-50 flex flex-col glass border-l border-white/30 dark:border-white/10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="h-5 w-5 text-primary" aria-hidden />
                <span className="font-semibold text-foreground">Your Cart</span>
                {count > 0 && <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{count}</span>}
              </div>
              <button onClick={close} aria-label="Close cart"
                className="h-8 w-8 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-accent/60 transition-colors fr">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 px-4 space-y-2 no-sb">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                    <ShoppingCart className="h-8 w-8 text-muted-foreground/40" />
                  </div>
                  <p className="font-medium text-foreground">Your cart is empty</p>
                  <p className="text-sm text-muted-foreground mt-1">Add medicines to get started</p>
                </div>
              ) : items.map((item) => (
                <div key={item.product.id} className="flex gap-3 p-3 rounded-xl bg-accent/30 hover:bg-accent/50 transition-colors">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 text-2xl" aria-hidden>💊</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate">{item.product.name}</p>
                    <p className="text-[11px] text-muted-foreground">{item.product.manufacturer}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 bg-background/60 rounded-lg p-0.5">
                        <button onClick={() => item.quantity === 1 ? remove(item.product.id) : update(item.product.id, item.quantity - 1)}
                          className="h-5 w-5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors" aria-label="Decrease quantity">
                          {item.quantity === 1 ? <Trash2 className="h-3 w-3 text-red-400" /> : <Minus className="h-3 w-3" />}
                        </button>
                        <span className="text-xs font-bold text-foreground w-5 text-center" aria-live="polite">{item.quantity}</span>
                        <button onClick={() => update(item.product.id, item.quantity + 1)}
                          className="h-5 w-5 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-colors" aria-label="Increase quantity">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-xs font-bold text-foreground">{formatCurrency(item.product.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border/50 p-5 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Subtotal (MRP)</span><span>{formatCurrency(subtotal)}</span></div>
                  <div className="flex justify-between text-green-600 font-medium"><span>B2B Discount</span><span>− {formatCurrency(discount)}</span></div>
                  <div className="flex justify-between font-bold text-base text-foreground pt-1.5 border-t border-border/50"><span>Total</span><span>{formatCurrency(total)}</span></div>
                </div>
                <Link href="/checkout" onClick={close}>
                  <Button className="w-full" rightIcon={<ArrowRight className="h-4 w-4" />}>Proceed to Checkout</Button>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
