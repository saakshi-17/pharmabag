"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package } from "lucide-react";
import { Button, Input, Skeleton, StatusBadge } from "@/components/ui";
import { ORDERS, formatCurrency, formatDate } from "@pharmabag/utils";
import type { OrderStatus } from "@pharmabag/utils";

const FILTERS: { label: string; v: OrderStatus | "all" }[] = [
  { label: "All", v: "all" }, { label: "Pending", v: "pending" }, { label: "Processing", v: "processing" },
  { label: "Shipped", v: "shipped" }, { label: "Delivered", v: "delivered" }, { label: "Cancelled", v: "cancelled" },
];

export default function OrdersPage() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const filtered = ORDERS.filter((o) =>
    (filter === "all" || o.status === filter) &&
    (!q || o.orderNumber.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-semibold text-2xl text-foreground">My Orders</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Track and manage all your B2B orders</p>
      </motion.div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1"><Input placeholder="Search by order number…" value={q} onChange={(e) => setQ(e.target.value)} leftIcon={<Search className="h-4 w-4" />} /></div>
        <div className="flex gap-1.5 flex-wrap" role="group" aria-label="Filter by status">
          {FILTERS.map(({ label, v }) => (
            <button key={v} onClick={() => setFilter(v)} aria-pressed={filter === v}
              className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${filter === v ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:bg-accent/60"}`}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full" aria-label="Orders">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                {["Order #", "Date", "Items", "Amount", "Savings", "Status", ""].map((h) => (
                  <th key={h} scope="col" className="px-5 py-3.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="py-16 text-center"><div className="flex flex-col items-center gap-3"><Package className="h-10 w-10 text-muted-foreground/30" /><p className="text-sm text-muted-foreground">No orders found</p></div></td></tr>
              ) : filtered.map((o, i) => (
                <motion.tr key={o.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="hover:bg-accent/30 transition-colors">
                  <td className="px-5 py-4"><span className="font-mono text-xs font-medium text-foreground">{o.orderNumber}</span></td>
                  <td className="px-5 py-4 text-xs text-muted-foreground whitespace-nowrap">{formatDate(o.createdAt)}</td>
                  <td className="px-5 py-4 text-xs text-muted-foreground">{o.items.length} items</td>
                  <td className="px-5 py-4 text-sm font-semibold text-foreground">{formatCurrency(o.finalAmount)}</td>
                  <td className="px-5 py-4 text-xs font-medium text-green-600">{formatCurrency(o.discount)}</td>
                  <td className="px-5 py-4"><StatusBadge status={o.status} /></td>
                  <td className="px-5 py-4"><Button variant="ghost" size="sm" className="text-xs h-7">View</Button></td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
