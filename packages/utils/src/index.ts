// ─── Types ───────────────────────────────────────────────────────────────────
export type UserRole = "buyer" | "seller" | "admin";
export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
export type ApprovalStatus = "pending" | "approved" | "rejected";
export type PaymentStatus = "paid" | "pending" | "failed";

export interface User {
  id: string; name: string; email: string; phone: string; role: UserRole;
  isVerified: boolean; isActive: boolean; createdAt: string;
  businessName?: string; licenseNumber?: string; gstNumber?: string;
  storeName?: string; rating?: number; totalSales?: number;
  address?: { street: string; city: string; state: string; pincode: string; };
}

export interface Product {
  id: string; name: string; genericName: string; manufacturer: string;
  sellerId: string; sellerName: string; category: string;
  price: number; mrp: number; discount: number; stock: number;
  unit: string; description: string; composition: string;
  packSize: string; expiryDate: string; hsnCode: string; gst: number;
  isFeatured: boolean; approvalStatus: ApprovalStatus; tags: string[]; createdAt: string;
}

export interface OrderItem {
  productId: string; productName: string; quantity: number;
  unitPrice: number; totalPrice: number;
}

export interface Order {
  id: string; orderNumber: string; buyerId: string; buyerName: string;
  buyerBusiness: string; sellerId: string; sellerName: string;
  items: OrderItem[]; status: OrderStatus; totalAmount: number;
  discount: number; gst: number; finalAmount: number;
  createdAt: string; updatedAt: string; deliveryDate?: string;
  trackingId?: string; paymentMethod: string; paymentStatus: PaymentStatus;
}

export interface CartItem { product: Product; quantity: number; }

export interface InventoryItem {
  productId: string; productName: string; sku: string;
  currentStock: number; minStock: number; unitCost: number;
  lastRestocked: string; status: "in_stock" | "low_stock" | "out_of_stock";
}

export interface Payout {
  id: string; amount: number; status: "pending" | "processing" | "completed" | "failed";
  initiatedAt: string; completedAt?: string; bankAccount: string; utr?: string;
}

export interface BuyerStats {
  totalOrders: number; pendingOrders: number; totalSpent: number;
  savedAmount: number; avgDeliveryTime: string;
}
export interface SellerStats {
  totalProducts: number; activeListings: number; totalOrders: number;
  pendingOrders: number; totalRevenue: number; pendingPayouts: number;
  avgRating: number; lowStockItems: number;
}
export interface AdminStats {
  totalUsers: number; activeBuyers: number; activeSellers: number;
  pendingApprovals: number; totalProducts: number; pendingProducts: number;
  totalOrders: number; platformRevenue: number; flaggedProducts: number;
  unresolvedComplaints: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
export function formatCurrency(n: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 }).format(n);
}
export function formatDate(d: string): string {
  return new Intl.DateTimeFormat("en-IN", { year: "numeric", month: "short", day: "numeric" }).format(new Date(d));
}
export function formatCompact(n: number): string {
  if (n >= 1e7) return `${(n / 1e7).toFixed(1)}Cr`;
  if (n >= 1e5) return `${(n / 1e5).toFixed(1)}L`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(0)}K`;
  return String(n);
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
export const BRANDS = ["Sun Pharma", "Cipla", "Dr. Reddy's", "Lupin", "Abbott", "Zydus", "Torrent", "Mankind"];

export const CATEGORIES = [
  { id: "tablets", name: "Tablets", icon: "💊", count: 4820 },
  { id: "capsules", name: "Capsules", icon: "🔴", count: 2100 },
  { id: "syrups", name: "Syrups", icon: "🧪", count: 1240 },
  { id: "injections", name: "Injections", icon: "💉", count: 890 },
  { id: "eye-drops", name: "Eye Drops", icon: "👁️", count: 320 },
  { id: "vitamins", name: "Vitamins", icon: "🌟", count: 1500 },
  { id: "ointments", name: "Ointments", icon: "🏥", count: 560 },
  { id: "surgical", name: "Surgical", icon: "🩺", count: 750 },
];

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Dorzox Eye Drops 5ml", genericName: "Dorzolamide 2%", manufacturer: "Sun Pharma", sellerId: "s1", sellerName: "SunPharma Direct", category: "eye-drops", price: 89.5, mrp: 120, discount: 25, stock: 245, unit: "5ml", description: "For glaucoma treatment", composition: "Dorzolamide HCl 2%", packSize: "5ml", expiryDate: "2026-08", hsnCode: "30049099", gst: 12, isFeatured: true, approvalStatus: "approved", tags: ["glaucoma", "eye care"], createdAt: "2024-01-10T10:00:00Z" },
  { id: "p2", name: "Amoxicillin 500mg", genericName: "Amoxicillin Trihydrate", manufacturer: "Cipla", sellerId: "s1", sellerName: "SunPharma Direct", category: "capsules", price: 45, mrp: 65, discount: 31, stock: 1200, unit: "10 caps", description: "Broad-spectrum antibiotic", composition: "Amoxicillin 500mg", packSize: "10 capsules", expiryDate: "2026-12", hsnCode: "30041000", gst: 12, isFeatured: true, approvalStatus: "approved", tags: ["antibiotic"], createdAt: "2024-01-11T10:00:00Z" },
  { id: "p3", name: "Paracetamol 500mg", genericName: "Paracetamol IP", manufacturer: "Dr. Reddy's", sellerId: "s2", sellerName: "Cipla Wholesale", category: "tablets", price: 12, mrp: 18, discount: 33, stock: 5000, unit: "15 tabs", description: "Fever and pain relief", composition: "Paracetamol 500mg", packSize: "15 tablets", expiryDate: "2027-01", hsnCode: "30049099", gst: 12, isFeatured: false, approvalStatus: "approved", tags: ["fever", "pain"], createdAt: "2024-01-12T10:00:00Z" },
  { id: "p4", name: "Azithromycin 250mg", genericName: "Azithromycin Dihydrate", manufacturer: "Lupin", sellerId: "s2", sellerName: "Cipla Wholesale", category: "tablets", price: 78, mrp: 110, discount: 29, stock: 800, unit: "6 tabs", description: "Macrolide antibiotic", composition: "Azithromycin 250mg", packSize: "6 tablets", expiryDate: "2026-09", hsnCode: "30041000", gst: 12, isFeatured: true, approvalStatus: "approved", tags: ["antibiotic"], createdAt: "2024-01-13T10:00:00Z" },
  { id: "p5", name: "Vitamin D3 60K", genericName: "Cholecalciferol 60K IU", manufacturer: "Abbott", sellerId: "s1", sellerName: "SunPharma Direct", category: "vitamins", price: 35, mrp: 55, discount: 36, stock: 2200, unit: "4 caps", description: "Bone health supplement", composition: "Cholecalciferol 60,000 IU", packSize: "4 capsules", expiryDate: "2027-03", hsnCode: "29362900", gst: 5, isFeatured: true, approvalStatus: "approved", tags: ["vitamin", "bone"], createdAt: "2024-01-14T10:00:00Z" },
  { id: "p6", name: "Omeprazole 20mg", genericName: "Omeprazole", manufacturer: "Zydus", sellerId: "s3", sellerName: "Lupin B2B", category: "capsules", price: 28, mrp: 42, discount: 33, stock: 3000, unit: "10 caps", description: "Acid reflux treatment", composition: "Omeprazole 20mg", packSize: "10 capsules", expiryDate: "2026-11", hsnCode: "30049099", gst: 12, isFeatured: false, approvalStatus: "approved", tags: ["acid reflux"], createdAt: "2024-01-15T10:00:00Z" },
  { id: "p7", name: "Metformin 500mg", genericName: "Metformin HCl", manufacturer: "Sun Pharma", sellerId: "s1", sellerName: "SunPharma Direct", category: "tablets", price: 22, mrp: 35, discount: 37, stock: 4500, unit: "20 tabs", description: "Diabetes management", composition: "Metformin HCl 500mg", packSize: "20 tablets", expiryDate: "2026-10", hsnCode: "30049099", gst: 12, isFeatured: false, approvalStatus: "pending", tags: ["diabetes"], createdAt: "2024-02-01T10:00:00Z" },
  { id: "p8", name: "Atorvastatin 10mg", genericName: "Atorvastatin Calcium", manufacturer: "Cipla", sellerId: "s2", sellerName: "Cipla Wholesale", category: "tablets", price: 65, mrp: 95, discount: 32, stock: 150, unit: "10 tabs", description: "Cholesterol management", composition: "Atorvastatin 10mg", packSize: "10 tablets", expiryDate: "2026-07", hsnCode: "30049099", gst: 12, isFeatured: false, approvalStatus: "rejected", tags: ["cholesterol"], createdAt: "2024-02-05T10:00:00Z" },
];

export const ORDERS: Order[] = [
  { id: "o1", orderNumber: "PB-LM7K2X-AB12", buyerId: "b1", buyerName: "Rajesh Kumar", buyerBusiness: "Kumar Medical", sellerId: "s1", sellerName: "SunPharma Direct", items: [{ productId: "p1", productName: "Dorzox Eye Drops", quantity: 50, unitPrice: 89.5, totalPrice: 4475 }], status: "delivered", totalAmount: 4475, discount: 448, gst: 483, finalAmount: 4510, createdAt: "2024-07-10T09:30:00Z", updatedAt: "2024-07-13T14:20:00Z", deliveryDate: "2024-07-13", trackingId: "TRK7829104", paymentMethod: "UPI", paymentStatus: "paid" },
  { id: "o2", orderNumber: "PB-LM8P4Q-CD34", buyerId: "b1", buyerName: "Rajesh Kumar", buyerBusiness: "Kumar Medical", sellerId: "s2", sellerName: "Cipla Wholesale", items: [{ productId: "p2", productName: "Amoxicillin 500mg", quantity: 200, unitPrice: 45, totalPrice: 9000 }], status: "shipped", totalAmount: 9000, discount: 900, gst: 972, finalAmount: 9072, createdAt: "2024-07-14T11:00:00Z", updatedAt: "2024-07-15T08:45:00Z", trackingId: "TRK8931205", paymentMethod: "NEFT", paymentStatus: "paid" },
  { id: "o3", orderNumber: "PB-LM9R5S-EF56", buyerId: "b2", buyerName: "Priya Sharma", buyerBusiness: "HealthFirst Pharmacy", sellerId: "s1", sellerName: "SunPharma Direct", items: [{ productId: "p5", productName: "Vitamin D3 60K", quantity: 100, unitPrice: 35, totalPrice: 3500 }], status: "processing", totalAmount: 3500, discount: 350, gst: 158, finalAmount: 3308, createdAt: "2024-07-16T15:30:00Z", updatedAt: "2024-07-16T15:35:00Z", paymentMethod: "UPI", paymentStatus: "paid" },
  { id: "o4", orderNumber: "PB-LN0T6U-GH78", buyerId: "b3", buyerName: "Amit Patel", buyerBusiness: "Sunrise Hospital", sellerId: "s3", sellerName: "Lupin B2B", items: [{ productId: "p6", productName: "Omeprazole 20mg", quantity: 500, unitPrice: 28, totalPrice: 14000 }], status: "pending", totalAmount: 14000, discount: 1400, gst: 1512, finalAmount: 14112, createdAt: "2024-07-17T10:00:00Z", updatedAt: "2024-07-17T10:00:00Z", paymentMethod: "Credit", paymentStatus: "pending" },
  { id: "o5", orderNumber: "PB-LN1U7V-IJ90", buyerId: "b2", buyerName: "Priya Sharma", buyerBusiness: "HealthFirst Pharmacy", sellerId: "s2", sellerName: "Cipla Wholesale", items: [{ productId: "p3", productName: "Paracetamol 500mg", quantity: 1000, unitPrice: 12, totalPrice: 12000 }], status: "confirmed", totalAmount: 12000, discount: 1200, gst: 1296, finalAmount: 12096, createdAt: "2024-07-18T09:00:00Z", updatedAt: "2024-07-18T09:30:00Z", paymentMethod: "NEFT", paymentStatus: "paid" },
];

export const USERS: User[] = [
  { id: "b1", name: "Rajesh Kumar", email: "rajesh@kumarmedical.com", phone: "9876543210", role: "buyer", isVerified: true, isActive: true, createdAt: "2024-01-01T00:00:00Z", businessName: "Kumar Medical Agencies", licenseNumber: "DL-MH-123456", gstNumber: "27AABCU9603R1ZX", address: { street: "Shop 12, Medicine Market", city: "Mumbai", state: "Maharashtra", pincode: "400001" } },
  { id: "b2", name: "Priya Sharma", email: "priya@healthfirst.com", phone: "9123456789", role: "buyer", isVerified: true, isActive: true, createdAt: "2024-01-05T00:00:00Z", businessName: "HealthFirst Pharmacy" },
  { id: "b3", name: "Amit Patel", email: "amit@sunrise.com", phone: "9087654321", role: "buyer", isVerified: false, isActive: true, createdAt: "2024-02-10T00:00:00Z", businessName: "Sunrise Multi-Specialty Hospital" },
  { id: "s1", name: "Vikram Singh", email: "vikram@sunpharma.com", phone: "9765432180", role: "seller", isVerified: true, isActive: true, createdAt: "2023-12-01T00:00:00Z", storeName: "SunPharma Direct", rating: 4.8, totalSales: 2450000 },
  { id: "s2", name: "Deepa Nair", email: "deepa@cipla.com", phone: "9654321879", role: "seller", isVerified: true, isActive: true, createdAt: "2023-11-15T00:00:00Z", storeName: "Cipla Wholesale", rating: 4.6, totalSales: 1870000 },
  { id: "s3", name: "Rohit Mehta", email: "rohit@lupin.com", phone: "9543218760", role: "seller", isVerified: false, isActive: true, createdAt: "2024-01-20T00:00:00Z", storeName: "Lupin B2B", rating: 4.2, totalSales: 580000 },
  { id: "a1", name: "Admin User", email: "admin@pharmabag.in", phone: "9000000001", role: "admin", isVerified: true, isActive: true, createdAt: "2023-01-01T00:00:00Z" },
];

export const INVENTORY: InventoryItem[] = [
  { productId: "p1", productName: "Dorzox Eye Drops 5ml", sku: "DRZ-5ML-001", currentStock: 245, minStock: 50, unitCost: 72, lastRestocked: "2024-07-01", status: "in_stock" },
  { productId: "p2", productName: "Amoxicillin 500mg", sku: "AMX-500-001", currentStock: 42, minStock: 100, unitCost: 36, lastRestocked: "2024-07-05", status: "low_stock" },
  { productId: "p5", productName: "Vitamin D3 60K", sku: "VTD-60K-001", currentStock: 0, minStock: 200, unitCost: 28, lastRestocked: "2024-06-15", status: "out_of_stock" },
  { productId: "p3", productName: "Paracetamol 500mg", sku: "PCM-500-001", currentStock: 5000, minStock: 500, unitCost: 9, lastRestocked: "2024-07-10", status: "in_stock" },
];

export const PAYOUTS: Payout[] = [
  { id: "py1", amount: 142000, status: "completed", initiatedAt: "2024-07-01T10:00:00Z", completedAt: "2024-07-02T14:00:00Z", bankAccount: "HDFC ****4321", utr: "UTR2024070112345" },
  { id: "py2", amount: 87500, status: "processing", initiatedAt: "2024-07-10T10:00:00Z", bankAccount: "HDFC ****4321" },
  { id: "py3", amount: 215000, status: "pending", initiatedAt: "2024-07-17T10:00:00Z", bankAccount: "HDFC ****4321" },
];

export const BUYER_STATS: BuyerStats = { totalOrders: 284, pendingOrders: 3, totalSpent: 1840000, savedAmount: 218000, avgDeliveryTime: "2.4 days" };
export const SELLER_STATS: SellerStats = { totalProducts: 48, activeListings: 42, totalOrders: 312, pendingOrders: 8, totalRevenue: 4280000, pendingPayouts: 302500, avgRating: 4.7, lowStockItems: 5 };
export const ADMIN_STATS: AdminStats = { totalUsers: 10482, activeBuyers: 8750, activeSellers: 340, pendingApprovals: 12, totalProducts: 52000, pendingProducts: 28, totalOrders: 142000, platformRevenue: 48200000, flaggedProducts: 4, unresolvedComplaints: 17 };

export const CHART_DATA = [
  { month: "Jan", orders: 2400, revenue: 14200000, buyers: 420, sellers: 24 },
  { month: "Feb", orders: 3100, revenue: 18700000, buyers: 580, sellers: 31 },
  { month: "Mar", orders: 2800, revenue: 16200000, buyers: 510, sellers: 28 },
  { month: "Apr", orders: 4200, revenue: 24800000, buyers: 740, sellers: 42 },
  { month: "May", orders: 3800, revenue: 22100000, buyers: 690, sellers: 38 },
  { month: "Jun", orders: 5200, revenue: 31200000, buyers: 930, sellers: 52 },
  { month: "Jul", orders: 4700, revenue: 28400000, buyers: 850, sellers: 47 },
];

export const FOOTER_LINKS = {
  Blogs: [{ label: "Blog", href: "/blog" }, { label: "About", href: "/about" }],
  Support: [{ label: "Support", href: "/support" }, { label: "Help Center", href: "/help" }],
  Legal: [{ label: "Terms & Conditions", href: "/terms" }, { label: "Privacy Policy", href: "/privacy" }, { label: "Return Policy", href: "/returns" }, { label: "Shipping Policy", href: "/shipping" }, { label: "Contact", href: "/contact" }],
};
