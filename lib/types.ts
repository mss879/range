// ─────────────────────────────────────────────────────────────
//  Shared domain types for RANGE
// ─────────────────────────────────────────────────────────────

export type ProductCategory = "outerwear" | "knitwear" | "tailoring" | "leather" | "accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  /** Price in the smallest currency unit is avoided here — kept as whole units. */
  price: number;
  currency: string;
  /** Short editorial line shown on cards. */
  tagline: string;
  description: string;
  /** Composition / care notes shown on the product page. */
  details: string[];
  sizes: string[];
  colorName: string;
  images: string[];
  /** Featured items appear on the homepage. */
  featured?: boolean;
  /** Optional model/look number for editorial flavour. */
  look?: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  size: string;
  colorName: string;
  quantity: number;
}

// ── Backend records (mirror the Supabase tables) ───────────────

export type OrderStatus =
  | "received"
  | "ready"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderLineItem {
  product_id: string;
  name: string;
  size: string;
  color: string;
  quantity: number;
  unit_price: number;
}

export interface Order {
  id: string;
  order_number: string;
  status: OrderStatus;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  shipping_address: string;
  shipping_city: string;
  shipping_postcode: string;
  shipping_country: string;
  notes: string | null;
  items: OrderLineItem[];
  subtotal: number;
  shipping_cost: number;
  total: number;
  currency: string;
  created_at: string;
  updated_at: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  handled: boolean;
  created_at: string;
}

export interface Subscription {
  id: string;
  email: string;
  source: string | null;
  created_at: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  body: string;
  cover_image: string | null;
  author: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export const ORDER_STATUSES: { value: OrderStatus; label: string }[] = [
  { value: "received", label: "Received" },
  { value: "ready", label: "Ready" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];
