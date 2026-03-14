"use client";
import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Grid3X3, List } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button, Input, ProductSkeleton, Badge } from "@/components/ui";
import { ProductCard } from "./product-card";
import { PRODUCTS, CATEGORIES, BRANDS } from "@pharmabag/utils";
import { cn } from "@/lib/utils";

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [loading] = useState(false);

  const filtered = PRODUCTS.filter((p) =>
    p.approvalStatus === "approved" &&
    (!cat || p.category === cat) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()) || p.genericName.toLowerCase().includes(search.toLowerCase()) || p.manufacturer.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen" id="main" tabIndex={-1}>
        {/* Page header */}
        <div className="bg-muted/30 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
            <h1 className="font-semibold text-3xl text-foreground mb-1">Browse Medicines</h1>
            <p className="text-sm text-muted-foreground">50,000+ products at genuine B2B wholesale prices</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {/* Search + controls */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="flex-1">
              <Input placeholder="Search medicines, generics, brands…" value={search}
                onChange={(e) => setSearch(e.target.value)}
                leftIcon={<Search className="h-4 w-4" />} aria-label="Search products" />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" leftIcon={<SlidersHorizontal className="h-4 w-4" />} size="sm">Filters</Button>
              <div className="flex border border-border rounded-xl overflow-hidden" role="group" aria-label="View mode">
                {(["grid", "list"] as const).map((v) => (
                  <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
                    aria-label={`${v} view`}
                    className={cn("px-3 py-2 transition-colors", view === v ? "bg-primary text-white" : "text-muted-foreground hover:bg-accent/60")}>
                    {v === "grid" ? <Grid3X3 className="h-4 w-4" /> : <List className="h-4 w-4" />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto no-sb mb-6 pb-1" role="group" aria-label="Category filter">
            <button onClick={() => setCat(null)} className={cn("flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium border transition-all", !cat ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:bg-accent/60")}>All</button>
            {CATEGORIES.map((c) => (
              <button key={c.id} onClick={() => setCat(cat === c.id ? null : c.id)} aria-pressed={cat === c.id}
                className={cn("flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border transition-all whitespace-nowrap", cat === c.id ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:bg-accent/60")}>
                <span aria-hidden>{c.icon}</span>{c.name}
                <span className="text-[11px] opacity-70">({c.count >= 1000 ? `${(c.count / 1000).toFixed(0)}K` : c.count})</span>
              </button>
            ))}
          </div>

          {/* Count */}
          {!loading && <p className="text-sm text-muted-foreground mb-5">Showing <span className="font-semibold text-foreground">{filtered.length}</span> products</p>}

          {/* Grid */}
          <div className={cn(view === "grid" ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" : "grid grid-cols-1 gap-3")} aria-busy={loading}>
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
              : filtered.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <ProductCard product={p} />
                </motion.div>
              ))}
          </div>

          {!loading && filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg mb-4">No products found</p>
              <Button variant="outline" onClick={() => { setSearch(""); setCat(null); }}>Clear filters</Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
