"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingBag, TrendingUp, PiggyBank, Clock, Bell, Search, BarChart3, Package } from "lucide-react";
import { Button, StatSkeleton, StatusBadge } from "@/components/ui";
import { BUYER_STATS, ORDERS, CHART_DATA, formatCurrency, formatDate } from "@pharmabag/utils";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const STATS = [
  { title: "Total Orders", value: String(BUYER_STATS.totalOrders), change: "+12 this month", up: true, icon: ShoppingBag, color: "bg-blue-50 dark:bg-blue-900/20", icolor: "text-blue-600" },
  { title: "Total Spent", value: formatCurrency(BUYER_STATS.totalSpent), change: "+8.4% vs last month", up: true, icon: TrendingUp, color: "bg-green-50 dark:bg-green-900/20", icolor: "text-green-600" },
  { title: "Total Savings", value: formatCurrency(BUYER_STATS.savedAmount), change: "vs MRP pricing", up: true, icon: PiggyBank, color: "bg-purple-50 dark:bg-purple-900/20", icolor: "text-purple-600" },
  { title: "Avg Delivery", value: BUYER_STATS.avgDeliveryTime, change: `${BUYER_STATS.pendingOrders} pending`, up: false, icon: Clock, color: "bg-orange-50 dark:bg-orange-900/20", icolor: "text-orange-600" },
];

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-semibold text-2xl text-foreground">Good morning, Rajesh 👋</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Here&apos;s what&apos;s happening with your orders today.</p>
        </div>
        <div className="flex items-center gap-2">
          {[{ Icon: Search, label: "Search" }, { Icon: Bell, label: "Notifications", badge: 3 }].map(({ Icon, label, badge }) => (
            <button key={label} aria-label={label} className="relative h-9 w-9 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:bg-accent/60 transition-colors">
              <Icon className="h-4 w-4" />
              {badge && <span className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-primary text-[9px] font-bold text-white flex items-center justify-center" aria-hidden>{badge}</span>}
            </button>
          ))}
          <Link href="/shop"><Button size="sm" leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}>New Order</Button></Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" role="list" aria-label="Dashboard stats">
        {STATS.map((s, i) => (
          <motion.div key={s.title} role="listitem" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <div className="glass-card rounded-2xl p-5 h-full">
              <div className="flex items-start justify-between mb-4">
                <p className="text-sm font-medium text-muted-foreground">{s.title}</p>
                <div className={`h-9 w-9 rounded-xl ${s.color} flex items-center justify-center`}><s.icon className={`h-4.5 w-4.5 ${s.icolor}`} aria-hidden /></div>
              </div>
              <p className="font-semibold text-2xl text-foreground">{s.value}</p>
              <p className={`text-xs font-medium mt-1 ${s.up ? "text-green-600" : "text-muted-foreground"}`}>{s.up ? "↑ " : ""}{s.change}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          {/* Chart */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div><h2 className="font-semibold text-foreground">Order Volume</h2><p className="text-xs text-muted-foreground mt-0.5">Monthly orders this year</p></div>
              <BarChart3 className="h-5 w-5 text-muted-foreground" aria-hidden />
            </div>
            <div className="h-56" aria-label="Order volume chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CHART_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(142,71%,45%)" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="hsl(142,71%,45%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="orders" stroke="hsl(142,71%,45%)" strokeWidth={2} fill="url(#og)" dot={{ r: 3, fill: "hsl(142,71%,45%)" }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Recent orders */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-border/50">
              <div><h2 className="font-semibold text-foreground">Recent Orders</h2><p className="text-xs text-muted-foreground mt-0.5">Your latest B2B orders</p></div>
              <Link href="/dashboard/orders"><Button variant="ghost" size="sm">View all</Button></Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full" aria-label="Recent orders">
                <thead>
                  <tr className="border-b border-border/50">
                    {["Order #", "Date", "Amount", "Status"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-3.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {ORDERS.slice(0, 4).map((o) => (
                    <tr key={o.id} className="hover:bg-accent/30 transition-colors">
                      <td className="px-5 py-4"><span className="font-mono text-xs font-medium text-foreground">{o.orderNumber}</span></td>
                      <td className="px-5 py-4 text-xs text-muted-foreground">{formatDate(o.createdAt)}</td>
                      <td className="px-5 py-4 text-sm font-semibold text-foreground">{formatCurrency(o.finalAmount)}</td>
                      <td className="px-5 py-4"><StatusBadge status={o.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Sidebar widgets */}
        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-sm text-foreground mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { icon: ShoppingBag, label: "Place New Order", href: "/shop", c: "text-primary bg-primary/10" },
                { icon: Package, label: "Track Order", href: "/dashboard/orders", c: "text-blue-600 bg-blue-50 dark:bg-blue-900/20" },
                { icon: TrendingUp, label: "View Analytics", href: "/dashboard", c: "text-purple-600 bg-purple-50 dark:bg-purple-900/20" },
              ].map(({ icon: Icon, label, href, c }) => (
                <Link key={label} href={href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent/60 transition-colors fr">
                  <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${c}`}><Icon className="h-4 w-4" aria-hidden /></div>
                  <span className="text-sm font-medium text-foreground">{label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl bg-pharma p-5">
            <PiggyBank className="h-8 w-8 text-green-700 mb-3" aria-hidden />
            <div className="font-semibold text-2xl text-gray-900">{formatCurrency(BUYER_STATS.savedAmount)}</div>
            <div className="text-sm font-medium text-gray-700 mb-1">Total Savings</div>
            <div className="text-xs text-gray-600">vs MRP pricing across all orders</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
