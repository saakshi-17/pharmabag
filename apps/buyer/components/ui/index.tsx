"use client";
import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OrderStatus } from "@pharmabag/utils";

/* ─── Button ─── */
interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "glass" | "danger";
  size?: "xs" | "sm" | "md" | "lg" | "icon";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}
export const Button = forwardRef<HTMLButtonElement, BtnProps>(
  ({ variant = "primary", size = "md", loading, leftIcon, rightIcon, children, className, disabled, ...p }, ref) => (
    <motion.button ref={ref} whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.01 }} transition={{ duration: 0.12 }}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-150 select-none",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        size === "xs" && "h-7 px-2.5 text-xs", size === "sm" && "h-8 px-3 text-sm",
        size === "md" && "h-10 px-4 text-sm", size === "lg" && "h-12 px-6 text-base",
        size === "icon" && "h-10 w-10",
        variant === "primary" && "bg-primary text-white hover:bg-primary/90 shadow-sm",
        variant === "secondary" && "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        variant === "ghost" && "hover:bg-accent text-foreground",
        variant === "outline" && "border border-border bg-transparent hover:bg-accent text-foreground",
        variant === "glass" && "glass text-foreground hover:bg-white/80 dark:hover:bg-white/10",
        variant === "danger" && "bg-red-500 text-white hover:bg-red-600",
        className
      )} {...p}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </motion.button>
  )
);
Button.displayName = "Button";

/* ─── Badge ─── */
interface BadgeProps { variant?: "default"|"success"|"warning"|"error"|"info"|"purple"; size?: "sm"|"md"; children: React.ReactNode; className?: string; }
export function Badge({ variant = "default", size = "sm", children, className }: BadgeProps) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 rounded-full font-medium border",
      size === "sm" && "px-2.5 py-0.5 text-xs", size === "md" && "px-3 py-1 text-sm",
      variant === "default" && "bg-muted text-muted-foreground border-border",
      variant === "success" && "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800",
      variant === "warning" && "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400",
      variant === "error" && "bg-red-50 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400",
      variant === "info" && "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400",
      variant === "purple" && "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400",
      className
    )}>{children}</span>
  );
}
export function StatusBadge({ status }: { status: OrderStatus }) {
  const map: Record<OrderStatus, { label: string; variant: BadgeProps["variant"] }> = {
    pending: { label: "Pending", variant: "warning" }, confirmed: { label: "Confirmed", variant: "info" },
    processing: { label: "Processing", variant: "purple" }, shipped: { label: "Shipped", variant: "info" },
    delivered: { label: "Delivered", variant: "success" }, cancelled: { label: "Cancelled", variant: "error" },
  };
  const { label, variant } = map[status];
  return <Badge variant={variant}><span className="h-1.5 w-1.5 rounded-full bg-current" />{label}</Badge>;
}

/* ─── Skeleton ─── */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("rounded-lg bg-muted shimmer", className)} aria-hidden />;
}
export function ProductSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-4 space-y-3">
      <Skeleton className="h-44 rounded-xl w-full" />
      <Skeleton className="h-4 w-3/4" /><Skeleton className="h-3 w-1/2" />
      <div className="flex justify-between"><Skeleton className="h-6 w-20" /><Skeleton className="h-8 w-24 rounded-xl" /></div>
    </div>
  );
}
export function StatSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-5 space-y-3">
      <div className="flex justify-between"><Skeleton className="h-4 w-24" /><Skeleton className="h-9 w-9 rounded-xl" /></div>
      <Skeleton className="h-8 w-32" /><Skeleton className="h-3 w-20" />
    </div>
  );
}

/* ─── Card ─── */
export function Card({ children, className, glass, hover }: { children: React.ReactNode; className?: string; glass?: boolean; hover?: boolean }) {
  return (
    <div className={cn("rounded-2xl border", glass ? "glass-card" : "bg-card border-border", hover && "card-lift cursor-pointer", className)}>
      {children}
    </div>
  );
}

/* ─── Input ─── */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; error?: string; hint?: string; leftIcon?: React.ReactNode; rightIcon?: React.ReactNode; }
export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, hint, leftIcon, rightIcon, className, id, ...p }, ref) => {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && <label htmlFor={inputId} className="block text-sm font-medium text-foreground">{label}</label>}
      <div className="relative">
        {leftIcon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{leftIcon}</div>}
        <input ref={ref} id={inputId} className={cn(
          "w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm",
          "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/60",
          "disabled:opacity-50 transition-all duration-150",
          leftIcon && "pl-9", rightIcon && "pr-9", error && "border-red-400",
          className
        )} aria-invalid={!!error} {...p} />
        {rightIcon && <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{rightIcon}</div>}
      </div>
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && <p className="text-xs text-red-500" role="alert">{error}</p>}
    </div>
  );
});
Input.displayName = "Input";

/* ─── Table ─── */
export function Table({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <div className="overflow-x-auto" role="region" aria-label={label}>
      <table className="w-full" aria-label={label}>{children}</table>
    </div>
  );
}
export function Th({ children }: { children: React.ReactNode }) {
  return <th scope="col" className="px-5 py-3.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{children}</th>;
}
export function Td({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-5 py-4", className)}>{children}</td>;
}
