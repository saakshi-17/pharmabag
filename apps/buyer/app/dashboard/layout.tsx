"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, ShoppingBag, ClipboardList, Settings, LogOut, Package, ChevronLeft, Bell, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store";
import { useState } from "react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: ShoppingBag, label: "Shop", href: "/shop" },
  { icon: ClipboardList, label: "My Orders", href: "/dashboard/orders" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(true);

  const handleLogout = () => { logout(); router.push("/auth"); };

  return (
    <aside className={cn("fixed top-0 left-0 h-full z-40 flex flex-col glass border-r border-white/30 dark:border-white/10 transition-all duration-300", open ? "w-64" : "w-20")} aria-label="Sidebar navigation">
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/20 dark:border-white/10 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0"><Package className="h-4 w-4 text-white" strokeWidth={2.5} /></div>
          <AnimatePresence>{open && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-semibold text-base text-foreground whitespace-nowrap">Pharma<span className="text-primary">Bag</span></motion.span>}</AnimatePresence>
        </Link>
        <button onClick={() => setOpen(!open)} className="h-7 w-7 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-accent/60 transition-colors flex-shrink-0" aria-label={open ? "Collapse sidebar" : "Expand sidebar"}>
          <motion.div animate={{ rotate: open ? 0 : 180 }} transition={{ duration: 0.2 }}><ChevronLeft className="h-4 w-4" /></motion.div>
        </button>
      </div>
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto no-sb">
        {NAV.map(({ icon: Icon, label, href }) => {
          const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 fr relative overflow-hidden", active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-accent/60")}>
              {active && <motion.div layoutId="buyer-sidebar-active" className="absolute inset-0 bg-primary/10 rounded-xl" transition={{ duration: 0.2 }} />}
              <Icon className={cn("h-4.5 w-4.5 flex-shrink-0 relative z-10", active && "text-primary")} aria-hidden />
              <AnimatePresence>{open && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap relative z-10">{label}</motion.span>}</AnimatePresence>
            </Link>
          );
        })}
      </nav>
      <div className="p-2 border-t border-white/20 dark:border-white/10">
        {user && open && <div className="px-3 py-2 mb-1"><div className="text-sm font-medium text-foreground truncate">{user.name}</div><div className="text-xs text-muted-foreground truncate">{user.businessName}</div></div>}
        <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium w-full text-muted-foreground hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all fr">
          <LogOut className="h-4.5 w-4.5 flex-shrink-0" aria-hidden />
          <AnimatePresence>{open && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Logout</motion.span>}</AnimatePresence>
        </button>
      </div>
    </aside>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 transition-all duration-300 min-h-screen p-6" id="main" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
