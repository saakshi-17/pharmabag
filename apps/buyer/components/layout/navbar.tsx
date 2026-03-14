"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Search, ShoppingCart, Sun, Moon, Menu, X } from "lucide-react";
import { useCart, useUI } from "@/store";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Shop", href: "/shop" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const { isOpen, toggle: toggleCart, items } = useCart();
  const { menu, search, toggleMenu, toggleSearch } = useUI();
  const count = items.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const toggleTheme = () => {
    setDark((d) => !d);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <>
      <header role="banner" className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "glass border-b border-white/30 dark:border-white/10 shadow-sm" : "bg-transparent"
      )}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Main navigation">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 fr rounded-lg" aria-label="PharmaBag home">
            <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center shadow-sm">
              <Package className="h-4 w-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-semibold text-lg tracking-tight text-foreground">
              Pharma<span className="text-primary">Bag</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-0.5" role="list">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={cn(
                  "px-3 py-2 text-sm font-medium rounded-lg transition-all duration-150 fr",
                  pathname === l.href ? "text-foreground bg-accent/60" : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                )}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button onClick={toggleSearch} aria-label="Open search"
              className="h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-all fr">
              <Search className="h-4 w-4" />
            </button>
            <button onClick={toggleTheme} aria-label="Toggle theme"
              className="h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-all fr">
              <AnimatePresence mode="wait">
                <motion.div key={dark ? "sun" : "moon"} initial={{ rotate: -30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 30, opacity: 0 }} transition={{ duration: 0.15 }}>
                  {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                </motion.div>
              </AnimatePresence>
            </button>
            <button onClick={toggleCart} aria-label={`Cart with ${count} items`}
              className="relative h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent/60 transition-all fr">
              <ShoppingCart className="h-4 w-4" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span key="cb" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-white flex items-center justify-center" aria-hidden>
                    {count > 9 ? "9+" : count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link href="/auth" className="hidden sm:flex ml-1">
              <Button size="sm">Express Login</Button>
            </Link>
            <button onClick={toggleMenu} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}
              className="md:hidden h-9 w-9 rounded-xl flex items-center justify-center text-muted-foreground hover:bg-accent/60 transition-all fr">
              <AnimatePresence mode="wait">
                <motion.div key={menu ? "x" : "m"} initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.15 }}>
                  {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/20 glass overflow-hidden">
              <div className="px-4 py-3 space-y-1">
                {LINKS.map((l) => (
                  <Link key={l.href} href={l.href} onClick={toggleMenu}
                    className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-xl hover:bg-accent/60 transition-all">
                    {l.label}
                  </Link>
                ))}
                <div className="pt-2"><Link href="/auth" onClick={toggleMenu}><Button className="w-full" size="sm">Express Login</Button></Link></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {search && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm" onClick={toggleSearch}
            role="dialog" aria-label="Search" aria-modal>
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
              className="max-w-2xl mx-auto mt-24 px-4" onClick={(e) => e.stopPropagation()}>
              <div className="glass-card rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <Search className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  <input autoFocus type="search" placeholder="Search medicines, brands, generics…"
                    className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-base focus:outline-none"
                    aria-label="Search products" onKeyDown={(e) => e.key === "Escape" && toggleSearch()} />
                  <kbd className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-lg border border-border hidden sm:flex">ESC</kbd>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">Popular</p>
                  <div className="flex flex-wrap gap-2">
                    {["Paracetamol", "Amoxicillin", "Vitamin D3", "Azithromycin", "Omeprazole"].map((t) => (
                      <button key={t} className="text-xs px-3 py-1.5 rounded-lg bg-accent/60 hover:bg-accent text-foreground transition-colors">{t}</button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
