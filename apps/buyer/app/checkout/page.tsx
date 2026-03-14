"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CreditCard, Truck, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button, Input } from "@/components/ui";
import { useCart, useAuth } from "@/store";
import { formatCurrency } from "@pharmabag/utils";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type Step = "address" | "payment" | "confirm";
const STEPS: Step[] = ["address", "payment", "confirm"];

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>("address");
  const [loading, setLoading] = useState(false);
  const { items, clear } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const subtotal = items.reduce((s, i) => s + i.product.mrp * i.quantity, 0);
  const discount = items.reduce((s, i) => s + (i.product.mrp - i.product.price) * i.quantity, 0);
  const total = subtotal - discount;
  const gst = Math.round(total * 0.12);
  const finalTotal = total + gst;

  const placeOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    clear();
    setLoading(false);
    toast.success("Order placed successfully! 🎉");
    router.push("/dashboard/orders");
  };

  const stepIndex = STEPS.indexOf(step);

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-muted/20" id="main" tabIndex={-1}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" aria-hidden />Continue Shopping
          </Link>

          <h1 className="font-semibold text-2xl text-foreground mb-8">Checkout</h1>

          {/* Progress stepper */}
          <div className="flex items-center mb-10" role="list" aria-label="Checkout steps">
            {STEPS.map((s, i) => (
              <div key={s} role="listitem" className="flex items-center">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < stepIndex ? "bg-green-500 text-white" : step === s ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                }`} aria-current={step === s ? "step" : undefined}>
                  {i < stepIndex ? "✓" : i + 1}
                </div>
                <span className={`ml-2 text-sm font-medium capitalize hidden sm:inline ${step === s ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                {i < STEPS.length - 1 && <div className="w-12 sm:w-20 h-px bg-border mx-3" aria-hidden />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form area */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {step === "address" && (
                  <motion.div key="address" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-card rounded-2xl p-6 space-y-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Truck className="h-5 w-5 text-primary" aria-hidden />
                      <h2 className="font-semibold text-foreground">Delivery Address</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input label="Business Name" defaultValue={user?.businessName ?? ""} placeholder="Kumar Medical Agencies" />
                      <Input label="Contact Person" defaultValue={user?.name ?? ""} placeholder="Rajesh Kumar" />
                      <Input label="Phone Number" type="tel" defaultValue={user?.phone ?? ""} placeholder="98765 43210" />
                      <Input label="Drug License No." defaultValue={user?.licenseNumber ?? ""} placeholder="DL-MH-123456" />
                      <div className="sm:col-span-2">
                        <Input label="Street Address" defaultValue={user?.address?.street ?? ""} placeholder="Shop 12, Medicine Market, MG Road" />
                      </div>
                      <Input label="City" defaultValue={user?.address?.city ?? ""} placeholder="Mumbai" />
                      <Input label="State" defaultValue={user?.address?.state ?? ""} placeholder="Maharashtra" />
                      <Input label="PIN Code" defaultValue={user?.address?.pincode ?? ""} placeholder="400001" />
                      <Input label="GST Number" defaultValue={user?.gstNumber ?? ""} placeholder="27AABCU9603R1ZX" />
                    </div>
                    <Button className="w-full mt-2" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={() => setStep("payment")}>
                      Continue to Payment
                    </Button>
                  </motion.div>
                )}

                {step === "payment" && (
                  <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-card rounded-2xl p-6 space-y-5">
                    <div className="flex items-center gap-3 mb-2">
                      <CreditCard className="h-5 w-5 text-primary" aria-hidden />
                      <h2 className="font-semibold text-foreground">Payment Method</h2>
                    </div>
                    <div className="space-y-3" role="group" aria-label="Payment options">
                      {[
                        { id: "upi", label: "UPI Payment", sub: "Pay via UPI ID or QR code", icon: "📱", default: true },
                        { id: "neft", label: "NEFT / RTGS", sub: "Bank transfer for large orders", icon: "🏦", default: false },
                        { id: "credit", label: "Credit Line (30 days)", sub: "For verified B2B accounts only", icon: "💳", default: false },
                      ].map(({ id, label, sub, icon, default: isDefault }) => (
                        <label key={id} className="flex items-center gap-4 p-4 rounded-xl border border-border hover:bg-accent/40 cursor-pointer transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                          <input type="radio" name="payment" value={id} defaultChecked={isDefault} className="accent-primary" />
                          <span className="text-2xl" aria-hidden>{icon}</span>
                          <div>
                            <p className="text-sm font-semibold text-foreground">{label}</p>
                            <p className="text-xs text-muted-foreground">{sub}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setStep("address")} className="flex-1">Back</Button>
                      <Button className="flex-1" rightIcon={<ArrowRight className="h-4 w-4" />} onClick={() => setStep("confirm")}>Review Order</Button>
                    </div>
                  </motion.div>
                )}

                {step === "confirm" && (
                  <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="glass-card rounded-2xl p-6 space-y-5">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck className="h-5 w-5 text-primary" aria-hidden />
                      <h2 className="font-semibold text-foreground">Review & Confirm Order</h2>
                    </div>
                    <div className="space-y-3 max-h-64 overflow-y-auto no-sb">
                      {items.length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-8">Your cart is empty. <Link href="/shop" className="text-primary hover:underline">Browse shop →</Link></p>
                      ) : items.map(item => (
                        <div key={item.product.id} className="flex items-center gap-3 p-3 rounded-xl bg-accent/30">
                          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl flex-shrink-0" aria-hidden>💊</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground truncate">{item.product.name}</p>
                            <p className="text-xs text-muted-foreground">Qty: {item.quantity} × {formatCurrency(item.product.price)}</p>
                          </div>
                          <span className="text-sm font-bold text-foreground">{formatCurrency(item.product.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" onClick={() => setStep("payment")} className="flex-1">Back</Button>
                      <Button className="flex-1" loading={loading} onClick={placeOrder}>
                        Place Order — {formatCurrency(finalTotal)}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Order summary */}
            <div>
              <div className="glass-card rounded-2xl p-5 sticky top-24 space-y-4">
                <h3 className="font-semibold text-foreground">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground"><span>Subtotal (MRP)</span><span>{formatCurrency(subtotal)}</span></div>
                  <div className="flex justify-between text-green-600 font-medium"><span>B2B Discount</span><span>− {formatCurrency(discount)}</span></div>
                  <div className="flex justify-between text-muted-foreground"><span>GST (12%)</span><span>{formatCurrency(gst)}</span></div>
                  <div className="flex justify-between text-green-600 font-medium"><span>Delivery</span><span>FREE</span></div>
                  <div className="flex justify-between font-bold text-base text-foreground pt-2 border-t border-border">
                    <span>Total</span><span>{formatCurrency(finalTotal)}</span>
                  </div>
                </div>
                <div className="pt-2 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-green-500 flex-shrink-0" aria-hidden />
                    Secure checkout · SSL encrypted
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Truck className="h-3.5 w-3.5 text-primary flex-shrink-0" aria-hidden />
                    Expected delivery: 1–2 business days
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
