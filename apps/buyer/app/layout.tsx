import type { Metadata, Viewport } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";
import "../styles/globals.css";
import { Providers } from "@/components/providers";
import { CartDrawer } from "@/components/layout/cart-drawer";

/* next/font auto-subsets + preloads, zero layout shift */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const ibm = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-ibm", display: "swap", weight: ["400", "500"] });

export const metadata: Metadata = {
  title: { default: "PharmaBag — India's Trusted B2B Pharma Platform", template: "%s | PharmaBag" },
  description: "India's only trusted B2B pharma marketplace. Fastest delivery, genuine wholesale prices, zero duplicacy.",
  keywords: ["B2B pharma", "wholesale medicines", "buy medicines bulk India"],
  openGraph: { type: "website", locale: "en_IN", siteName: "PharmaBag" },
};
export const viewport: Viewport = {
  width: "device-width", initialScale: 1,
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fff" }, { media: "(prefers-color-scheme: dark)", color: "#090c14" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${ibm.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Providers>
            {children}
            <CartDrawer />
            <Toaster position="bottom-right" toastOptions={{ style: { background: "hsl(var(--card))", color: "hsl(var(--foreground))", border: "1px solid hsl(var(--border))", borderRadius: "12px", fontSize: "14px" } }} />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
