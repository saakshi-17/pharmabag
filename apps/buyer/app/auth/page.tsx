"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Phone, ArrowRight, RotateCcw, Package, ShieldCheck, Truck, Zap } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/store";
import toast from "react-hot-toast";
import type { Metadata } from "next";

export default function AuthPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { setUser } = useAuth();

  const sendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) { toast.error("Enter valid 10-digit number"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStep("otp");
    toast.success("OTP sent! Use 1 2 3 4 5 6 for demo");
  };

  const verifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpStr = otp.join("");
    if (otpStr.length !== 6) { toast.error("Enter 6-digit OTP"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    if (otpStr !== "123456") { setLoading(false); toast.error("Invalid OTP. Use 123456"); return; }
    setUser({ id: "b1", name: "Rajesh Kumar", email: "rajesh@kumarmedical.com", phone, role: "buyer", isVerified: true, isActive: true, createdAt: new Date().toISOString(), businessName: "Kumar Medical Agencies" });
    setLoading(false);
    toast.success("Welcome back, Rajesh!");
    router.push("/dashboard");
  };

  const handleDigit = (i: number, v: string) => {
    if (!/^\d*$/.test(v)) return;
    const next = [...otp]; next[i] = v; setOtp(next);
    if (v && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel — branding matching Page 7 */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-pharma" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/5 via-transparent to-black/10" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-white/15 blur-3xl" aria-hidden />
        <div className="relative z-10 max-w-md space-y-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Package className="h-7 w-7 text-gray-800" />
            </div>
            <span className="font-semibold text-3xl text-gray-900">Pharma<span className="text-green-700">Bag</span></span>
          </Link>
          <div className="space-y-4">
            <h1 className="font-semibold text-4xl text-gray-900">India&apos;s Only Trusted B2B Pharma Platform</h1>
            <p className="text-gray-700 leading-relaxed">For Wholesaler · Buy at Bulk Retail. Access 50,000+ medicines at genuine B2B rates.</p>
          </div>
          <div className="space-y-3">
            {[{ icon: Truck, text: "Fastest Delivery — Next day across India" }, { icon: Zap, text: "Only B2B Rates — Genuine trade pricing" }, { icon: ShieldCheck, text: "0 Tolerance 2 Duplicacy — Quality assured" }].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 bg-white/30 backdrop-blur-sm rounded-xl px-4 py-3">
                <Icon className="h-5 w-5 text-green-700 flex-shrink-0" aria-hidden />
                <span className="text-sm font-medium text-gray-800">{text}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-xl px-4 py-3 text-xs text-gray-800 font-medium">🏪 App Store</div>
            <div className="flex items-center gap-2 bg-white/30 backdrop-blur-sm rounded-xl px-4 py-3 text-xs text-gray-800 font-medium">▶ Google Play</div>
          </div>
        </div>
      </div>

      {/* Right panel — auth form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} className="w-full max-w-md space-y-8">
            {/* Mobile logo */}
            <div className="lg:hidden text-center">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center"><Package className="h-5 w-5 text-white" /></div>
                <span className="font-semibold text-xl text-foreground">Pharma<span className="text-primary">Bag</span></span>
              </Link>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-primary" aria-hidden />
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">Express Login!</span>
              </div>
              <h2 className="font-semibold text-3xl text-foreground">
                {step === "phone" ? "Enter phone number" : "Verify your OTP"}
              </h2>
              <p className="text-muted-foreground text-sm">
                {step === "phone" ? "No Signup Required. Login with your phone." : `OTP sent to +91 ${phone}. Use 123456 for demo.`}
              </p>
            </div>

            {step === "phone" ? (
              <form onSubmit={sendOTP} className="space-y-5" noValidate>
                <Input label="Phone Number" type="tel" inputMode="numeric" maxLength={10} value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="98765 43210" leftIcon={<Phone className="h-4 w-4" />}
                  hint="Enter your 10-digit mobile number" required autoComplete="tel" />
                <Button type="submit" className="w-full" size="lg" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Get OTP
                </Button>
              </form>
            ) : (
              <form onSubmit={verifyOTP} className="space-y-6" noValidate>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">6-Digit OTP</label>
                  <div className="flex gap-2" role="group" aria-label="OTP digits">
                    {otp.map((d, i) => (
                      <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1} value={d}
                        onChange={(e) => handleDigit(i, e.target.value)}
                        onKeyDown={(e) => e.key === "Backspace" && !d && i > 0 && document.getElementById(`otp-${i - 1}`)?.focus()}
                        aria-label={`OTP digit ${i + 1}`}
                        className="w-full aspect-square max-w-[52px] text-center rounded-xl border border-input bg-background text-lg font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all" />
                    ))}
                  </div>
                </div>
                <Button type="submit" className="w-full" size="lg" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Verify & Login
                </Button>
                <div className="flex items-center justify-between text-sm">
                  <button type="button" onClick={() => setStep("phone")} className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors">
                    <RotateCcw className="h-3.5 w-3.5" />Change number
                  </button>
                  <button type="button" className="text-primary hover:text-primary/80 font-medium transition-colors">Resend OTP</button>
                </div>
              </form>
            )}

            <p className="text-xs text-muted-foreground text-center">
              By continuing you agree to our{" "}
              <Link href="/terms" className="text-primary hover:underline">Terms</Link> and{" "}
              <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
