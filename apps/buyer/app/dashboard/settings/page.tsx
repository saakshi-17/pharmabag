"use client";
import { motion } from "framer-motion";
import { User, Building2, MapPin, Shield } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { useAuth } from "@/store";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { user } = useAuth();

  const SECTIONS = [
    { id: "profile", icon: User, title: "Personal Info", fields: [
      { label: "Full Name", val: user?.name ?? "" },
      { label: "Email Address", val: user?.email ?? "" },
      { label: "Phone Number", val: user?.phone ?? "" },
    ]},
    { id: "business", icon: Building2, title: "Business Details", fields: [
      { label: "Business Name", val: user?.businessName ?? "" },
      { label: "Drug License Number", val: user?.licenseNumber ?? "" },
      { label: "GST Number", val: user?.gstNumber ?? "" },
    ]},
    { id: "address", icon: MapPin, title: "Delivery Address", fields: [
      { label: "Street", val: user?.address?.street ?? "" },
      { label: "City", val: user?.address?.city ?? "" },
      { label: "State", val: user?.address?.state ?? "" },
      { label: "PIN Code", val: user?.address?.pincode ?? "" },
    ]},
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-semibold text-2xl text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your account and business details</p>
      </motion.div>

      {SECTIONS.map(({ id, icon: Icon, title, fields }, si) => (
        <motion.div key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: si * 0.1 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center"><Icon className="h-4.5 w-4.5 text-primary" aria-hidden /></div>
            <h2 className="font-semibold text-foreground">{title}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(({ label, val }) => (
              <Input key={label} label={label} defaultValue={val} placeholder={`Enter ${label.toLowerCase()}`} />
            ))}
          </div>
        </motion.div>
      ))}

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="h-9 w-9 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center"><Shield className="h-4.5 w-4.5 text-orange-600" aria-hidden /></div>
          <h2 className="font-semibold text-foreground">Security</h2>
        </div>
        <div className="space-y-3">
          {[
            { title: "Two-Factor Authentication", desc: "Add extra security to your account" },
            { title: "Login Notifications", desc: "Get notified of new logins on your account" },
          ].map(({ title, desc }) => (
            <div key={title} className="flex items-center justify-between p-4 rounded-xl bg-accent/40">
              <div><p className="text-sm font-medium text-foreground">{title}</p><p className="text-xs text-muted-foreground mt-0.5">{desc}</p></div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="flex justify-end gap-3">
        <Button variant="outline">Cancel</Button>
        <Button onClick={() => toast.success("Settings saved!")}>Save Changes</Button>
      </div>
    </div>
  );
}
