import type { OrderQuery, ProductQuery, Range } from "../contracts";

/** Every cache key in one place, so invalidation stays consistent. */
export const queryKeys = {
  me: ["me"] as const,
  store: ["store"] as const,
  onboarding: ["onboarding"] as const,
  payoutAccount: ["payoutAccount"] as const,

  products: ["products"] as const,
  productList: (query: ProductQuery) => ["products", "list", query] as const,
  product: (id: string) => ["products", "detail", id] as const,
  categories: ["products", "categories"] as const,

  orders: ["orders"] as const,
  orderList: (query: OrderQuery) => ["orders", "list", query] as const,
  order: (id: string) => ["orders", "detail", id] as const,
  orderCounts: ["orders", "counts"] as const,

  coupons: ["coupons"] as const,

  financials: ["financials"] as const,
  financialSummary: (range: Range) => ["financials", "summary", range] as const,
  payouts: ["financials", "payouts"] as const,

  dashboard: ["dashboard"] as const,
  dashboardSummary: (range: Range) => ["dashboard", range] as const,
};
