import Link from "next/link";
import { Package } from "lucide-react";
import { FOOTER_LINKS } from "@pharmabag/utils";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand col */}
          <div className="col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center">
                <Package className="h-4 w-4 text-white" />
              </div>
              <div>
                <span className="font-semibold text-lg text-foreground">Pharma</span>
                <span className="font-semibold text-lg text-primary">Bag</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              India&apos;s only trusted B2B pharma platform. Fastest delivery, only B2B rates, zero tolerance to duplicacy.
            </p>
            <p className="text-xs text-muted-foreground">B2B Pharma Platform</p>
          </div>
          {/* Link cols */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section} className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">{section}</h3>
              <ul className="space-y-2" role="list">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} PharmaBag. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">🇮🇳 Made in India for Indian Pharma</p>
        </div>
      </div>
    </footer>
  );
}
