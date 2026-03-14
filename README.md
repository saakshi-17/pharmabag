# PharmaBag — Production Turborepo Monorepo

World-class B2B pharma platform built for 300M+ users. Three fully independent Next.js 14 apps — Buyer, Seller, Admin — sharing packages via Turborepo.

---

## 🏗️ Architecture

```
pharmabag/
├── apps/
│   ├── buyer/          → Port 3000 — Customer-facing B2B marketplace
│   ├── seller/         → Port 3001 — Seller portal (products, orders, payouts)
│   └── admin/          → Port 3002 — Admin panel (users, verification, analytics)
├── packages/
│   └── utils/          → Shared types, mock data, formatters
├── turbo.json          → Turborepo pipeline config
└── package.json        → Workspace root
```

---

## 🚀 Quick Start

```bash
# Install all dependencies
npm install

# Run all 3 apps simultaneously
npm run dev

# Run individual apps
npm run dev:buyer     # http://localhost:3000
npm run dev:seller    # http://localhost:3001
npm run dev:admin     # http://localhost:3002
```

---

## 🔑 Demo Credentials

| App    | Credentials                                |
|--------|--------------------------------------------|
| Buyer  | Phone: any 10 digits · OTP: **123456**     |
| Seller | Phone: any 10 digits · OTP: **123456**     |
| Admin  | Email: admin@pharmabag.in · PW: **admin123** |

---

## 📱 All Pages Built

### Buyer App (port 3000)
| Route | Description |
|-------|-------------|
| `/` | Landing — Hero, Features (Fastest Delivery, B2B Rates, Quality), Testimonials, CTA |
| `/auth` | Express Login — Phone + OTP (no signup required) |
| `/shop` | Product listing — search, category filters, grid/list view |
| `/shop/[id]` | Product detail — cart controls, composition, pricing |
| `/cart` | Cart review |
| `/checkout` | 3-step checkout — Address → Payment → Confirm |
| `/dashboard` | Buyer dashboard — stats, order chart, recent orders |
| `/dashboard/orders` | Full orders table with status filters |
| `/dashboard/settings` | Account & business settings |

### Seller App (port 3001)
| Route | Description |
|-------|-------------|
| `/auth` | Seller login |
| `/dashboard` | Revenue charts, orders, quick actions, rating |
| `/products` | Product management — approval status, edit, delete |
| `/orders` | Order management — confirm, ship, view |
| `/inventory` | Stock levels, low-stock alerts, restock tracking |
| `/analytics` | Revenue + orders charts |
| `/payouts` | Payout history, request withdrawal |

### Admin App (port 3002)
| Route | Description |
|-------|-------------|
| `/auth` | Admin login |
| `/dashboard` | Platform overview — KPIs, charts, alert banners, recent orders |
| `/users` | User management — verify sellers, view buyers, approve/reject |
| `/products` | Product verification — approve/reject listings, fraud flags |
| `/orders` | Full platform order monitoring |
| `/analytics` | Revenue + user growth + KPI table |
| `/settings` | Platform config, feature flags, security settings |

---

## 🎨 Design System

### Color Themes per App
| App | Primary Color | Theme |
|-----|--------------|-------|
| Buyer | `hsl(142,71%,45%)` Green | Mint→Lime→Sky gradient |
| Seller | `hsl(239,84%,67%)` Indigo | Violet gradient |
| Admin | `hsl(38,92%,50%)` Amber | Gold gradient |

### Typography
- **Primary**: Inter — clean, readable
- **Mono**: IBM Plex Mono — order numbers, SKUs, codes

### Visual Effects
- Glassmorphism cards (`backdrop-filter: blur`)
- Shimmer skeleton loaders
- Framer Motion stagger animations
- Floating animated product cards on hero
- Recharts for all data visualizations

---

## ⚡ Performance Architecture

| Feature | Implementation |
|---------|---------------|
| React Server Components | Default for all static pages |
| Code splitting | Automatic per-route |
| Font optimization | `next/font` with `display: swap` |
| Shimmer skeletons | CSS animation, no JS |
| TanStack Query | Stale-while-revalidate caching |
| Image optimization | `next/image` with AVIF/WebP |
| Zero console in prod | `removeConsole` compiler option |
| Security headers | X-Frame-Options, nosniff, referrer |

---

## ♿ Accessibility
- Full ARIA labelling (`aria-label`, `aria-current`, `aria-live`, `aria-pressed`)
- Keyboard navigation on all interactive elements
- Focus-visible rings on all focusables
- Semantic HTML (`nav`, `main`, `aside`, `section`, `article`, `table`)
- Screen reader live regions for cart count updates

---

## 🔒 Security
- Security response headers on all routes
- Input sanitization helpers
- No sensitive data in client bundles
- Role-based routing (buyer/seller/admin)
- Environment variable pattern for secrets

---

## 📦 Build

```bash
# Build all apps
npm run build

# Build individual
npx turbo run build --filter=buyer
npx turbo run build --filter=seller
npx turbo run build --filter=admin
```

---

## 🚀 Deploy

Each app deploys independently to Vercel:

```bash
# Buyer
cd apps/buyer && vercel --prod

# Seller
cd apps/seller && vercel --prod

# Admin
cd apps/admin && vercel --prod
```

---

PharmaBag © 2024 — India's Only Trusted B2B Pharma Platform
