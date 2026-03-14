"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, ArrowRight, Lock, Mail } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { useAdminAuth } from "@/store";
import toast from "react-hot-toast";

export default function AdminAuthPage() {
  const [email, setEmail] = useState("admin@pharmabag.in");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useAdminAuth();
  const router = useRouter();

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error("Enter email and password"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    if (password !== "admin123") { setLoading(false); toast.error("Invalid credentials. Use admin123"); return; }
    setUser({ id: "a1", name: "Admin User", email, phone: "9000000001", role: "admin", isVerified: true, isActive: true, createdAt: new Date().toISOString() });
    setLoading(false);
    toast.success("Welcome, Admin!");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 admin-gradient" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-white/20 blur-3xl" aria-hidden />
        <div className="relative z-10 max-w-md space-y-8">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-2xl bg-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Shield className="h-8 w-8 text-amber-800" />
            </div>
            <div>
              <div className="font-semibold text-3xl text-amber-900">Admin Panel</div>
              <div className="text-amber-700 text-sm">PharmaBag Platform</div>
            </div>
          </div>
          <h1 className="font-semibold text-4xl text-amber-900 leading-tight">Manage the Entire PharmaBag Ecosystem</h1>
          <div className="space-y-3">
            {[
              "Verify sellers and manage approvals",
              "Monitor all platform orders",
              "Detect fraudulent listings",
              "View platform analytics & revenue",
              "Manage 10,000+ buyer accounts",
            ].map(f => (
              <div key={f} className="flex items-center gap-3 bg-white/30 backdrop-blur-sm rounded-xl px-4 py-3">
                <span className="text-amber-600 font-bold">✓</span>
                <span className="text-sm font-medium text-amber-900">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md space-y-8">
          <div className="flex items-center gap-3 lg:hidden justify-center mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-xl text-foreground">Admin Panel</span>
          </div>
          <div>
            <h2 className="font-semibold text-3xl text-foreground">Admin Sign In</h2>
            <p className="text-muted-foreground text-sm mt-1">Use admin@pharmabag.in / admin123 for demo</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            <Input label="Email Address" type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="admin@pharmabag.in" leftIcon={<Mail className="h-4 w-4" />} required autoComplete="email" />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••" leftIcon={<Lock className="h-4 w-4" />} required autoComplete="current-password" />
            <Button type="submit" className="w-full" size="lg" loading={loading} rightIcon={<ArrowRight className="h-4 w-4" />}>
              Sign In to Admin
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
