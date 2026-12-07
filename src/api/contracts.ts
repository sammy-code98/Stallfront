/**
 * The API contract. Every response the client receives is parsed against
 * these schemas, and the mock handlers build their payloads from the same
 * types, so the two sides cannot drift apart silently.
 *
 * Money is always an integer in kobo (₦1 = 100 kobo). Dates are ISO strings.
 */
import { z } from "zod";

// ─── Shared ──────────────────────────────────────────────────────────────────

export const Id = z.string().min(1);
export const IsoDate = z.string().datetime();
export const Kobo = z.number().int();

export const paginated = <T extends z.ZodTypeAny>(item: T) =>
  z.object({
    items: z.array(item),
    total: z.number().int(),
    page: z.number().int(),
    pageSize: z.number().int(),
  });

export const ApiErrorBody = z.object({
  message: z.string(),
  code: z.string().optional(),
  fieldErrors: z.record(z.string()).optional(),
});
export type ApiErrorBody = z.infer<typeof ApiErrorBody>;

// ─── Users and auth ──────────────────────────────────────────────────────────

export const AccountType = z.enum(["individual", "business"]);
export type AccountType = z.infer<typeof AccountType>;

export const User = z.object({
  id: Id,
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  phone: z.string(),
  emailVerified: z.boolean(),
  accountType: AccountType.nullable(),
  isDemo: z.boolean(),
  createdAt: IsoDate,
});
export type User = z.infer<typeof User>;

export const Session = z.object({ token: z.string(), user: User });
export type Session = z.infer<typeof Session>;

/** Returned whenever the server "sends" a code. `demoCode` exists only
 *  because no email is really sent; the UI shows it to the visitor. */
export const CodeSent = z.object({
  email: z.string().email(),
  demoCode: z.string().length(4),
});
export type CodeSent = z.infer<typeof CodeSent>;

export const LoginChallenge = CodeSent.extend({ challengeId: Id });
export type LoginChallenge = z.infer<typeof LoginChallenge>;

export const ResetToken = z.object({ resetToken: z.string() });
export type ResetToken = z.infer<typeof ResetToken>;

// ─── Store and onboarding ────────────────────────────────────────────────────

export const StoreStatus = z.enum(["draft", "under_review", "approved"]);
export type StoreStatus = z.infer<typeof StoreStatus>;

export const Store = z.object({
  id: Id,
  vendorId: Id,
  name: z.string(),
  description: z.string(),
  category: z.string(),
  logoUrl: z.string().nullable(),
  status: StoreStatus,
  submittedAt: IsoDate.nullable(),
  approvedAt: IsoDate.nullable(),
  rating: z.number().min(0).max(5),
  reviewCount: z.number().int(),
  createdAt: IsoDate,
});
export type Store = z.infer<typeof Store>;

export const OnboardingSection = z.enum([
  "personalDetails",
  "address",
  "identity",
  "businessDetails",
  "businessContact",
  "businessAddress",
  "businessRegistration",
  "storeInfo",
  "storeContact",
  "tax",
  "payment",
  "shipping",
]);
export type OnboardingSection = z.infer<typeof OnboardingSection>;

/** The onboarding steps in order, grouped as the seller sees them.
 *  Individual sellers skip the business group. */
export const ONBOARDING_GROUPS = {
  personal: ["personalDetails", "address", "identity"],
  business: [
    "businessDetails",
    "businessContact",
    "businessAddress",
    "businessRegistration",
  ],
  store: ["storeInfo", "storeContact", "tax", "payment", "shipping"],
} as const satisfies Record<string, readonly OnboardingSection[]>;

export type OnboardingGroup = keyof typeof ONBOARDING_GROUPS;

export function onboardingGroupsFor(
  accountType: AccountType | null,
): OnboardingGroup[] {
  return accountType === "individual"
    ? ["personal", "store"]
    : ["personal", "business", "store"];
}

export function requiredSections(
  accountType: AccountType | null,
): OnboardingSection[] {
  return onboardingGroupsFor(accountType).flatMap(
    (group) => ONBOARDING_GROUPS[group],
  );
}

/** Each section's payload is validated by the form schemas on the client;
 *  the API stores it as an opaque record. */
export const Onboarding = z.object({
  sections: z.record(z.record(z.unknown())),
  completed: z.array(OnboardingSection),
  submittedAt: IsoDate.nullable(),
});
export type Onboarding = z.infer<typeof Onboarding>;

export const Upload = z.object({
  id: Id,
  url: z.string(),
  name: z.string(),
  size: z.number().int(),
  type: z.string(),
});
export type Upload = z.infer<typeof Upload>;

// ─── Catalogue ───────────────────────────────────────────────────────────────

export const ProductStatus = z.enum(["active", "draft", "archived"]);
export type ProductStatus = z.infer<typeof ProductStatus>;

export const Product = z.object({
  id: Id,
  vendorId: Id,
  name: z.string(),
  sku: z.string(),
  description: z.string(),
  category: z.string(),
  price: Kobo,
  compareAtPrice: Kobo.nullable(),
  stock: z.number().int(),
  lowStockThreshold: z.number().int(),
  status: ProductStatus,
  images: z.array(z.string()),
  createdAt: IsoDate,
  updatedAt: IsoDate,
});
export type Product = z.infer<typeof Product>;

export const ProductInput = z.object({
  name: z.string().trim().min(2, "Name is required"),
  sku: z.string().trim().min(1, "SKU is required"),
  description: z.string().trim().default(""),
  category: z.string().min(1, "Category is required"),
  price: Kobo.positive("Price must be more than zero"),
  compareAtPrice: Kobo.positive().nullable().default(null),
  stock: z.number().int().min(0, "Stock cannot be negative"),
  lowStockThreshold: z.number().int().min(0).default(5),
  status: ProductStatus.default("active"),
  images: z.array(z.string()).default([]),
});
export type ProductInput = z.input<typeof ProductInput>;

export const ProductList = paginated(Product);
export type ProductList = z.infer<typeof ProductList>;

export const ProductQuery = z.object({
  search: z.string().optional(),
  status: ProductStatus.optional(),
  category: z.string().optional(),
  lowStock: z.boolean().optional(),
  sort: z
    .enum(["newest", "name", "price_asc", "price_desc", "stock_asc"])
    .optional(),
  page: z.number().int().optional(),
  pageSize: z.number().int().optional(),
});
export type ProductQuery = z.infer<typeof ProductQuery>;

// ─── Orders ──────────────────────────────────────────────────────────────────

export const OrderStatus = z.enum([
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
]);
export type OrderStatus = z.infer<typeof OrderStatus>;

/** Allowed status changes. The server enforces these; the UI uses them to
 *  decide which actions to offer. */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: ["returned"],
  cancelled: [],
  returned: [],
};

export const OrderItem = z.object({
  productId: Id,
  name: z.string(),
  sku: z.string(),
  unitPrice: Kobo,
  quantity: z.number().int().positive(),
});
export type OrderItem = z.infer<typeof OrderItem>;

export const Order = z.object({
  id: Id,
  number: z.string(),
  vendorId: Id,
  customer: z.object({
    name: z.string(),
    email: z.string().email(),
    phone: z.string(),
    city: z.string(),
    address: z.string(),
  }),
  items: z.array(OrderItem),
  subtotal: Kobo,
  discount: Kobo,
  shippingFee: Kobo,
  total: Kobo,
  couponCode: z.string().nullable(),
  status: OrderStatus,
  timeline: z.array(z.object({ status: OrderStatus, at: IsoDate })),
  createdAt: IsoDate,
  updatedAt: IsoDate,
});
export type Order = z.infer<typeof Order>;

export const OrderList = paginated(Order);
export type OrderList = z.infer<typeof OrderList>;

export const OrderQuery = z.object({
  search: z.string().optional(),
  status: OrderStatus.optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  page: z.number().int().optional(),
  pageSize: z.number().int().optional(),
});
export type OrderQuery = z.infer<typeof OrderQuery>;

// ─── Promotions ──────────────────────────────────────────────────────────────

export const Coupon = z.object({
  id: Id,
  vendorId: Id,
  code: z.string(),
  type: z.enum(["percent", "fixed"]),
  /** Percent (1–100) or kobo, depending on `type`. */
  value: z.number().int().positive(),
  minSpend: Kobo.nullable(),
  usageLimit: z.number().int().nullable(),
  timesUsed: z.number().int(),
  startsAt: IsoDate,
  endsAt: IsoDate.nullable(),
  active: z.boolean(),
  createdAt: IsoDate,
});
export type Coupon = z.infer<typeof Coupon>;

export const CouponInput = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9-]{3,20}$/, "Use 3–20 letters, numbers or dashes"),
  type: z.enum(["percent", "fixed"]),
  value: z.number().int().positive(),
  minSpend: Kobo.nullable().default(null),
  usageLimit: z.number().int().positive().nullable().default(null),
  startsAt: IsoDate,
  endsAt: IsoDate.nullable().default(null),
  active: z.boolean().default(true),
});
export type CouponInput = z.input<typeof CouponInput>;

// ─── Money ───────────────────────────────────────────────────────────────────

export const Payout = z.object({
  id: Id,
  vendorId: Id,
  reference: z.string(),
  amount: Kobo,
  fees: Kobo,
  orderCount: z.number().int(),
  periodStart: IsoDate,
  periodEnd: IsoDate,
  status: z.enum(["scheduled", "paid"]),
  paidAt: IsoDate.nullable(),
});
export type Payout = z.infer<typeof Payout>;

export const Range = z.enum(["7d", "30d", "90d"]);
export type Range = z.infer<typeof Range>;

export const SalesPoint = z.object({
  date: z.string(),
  revenue: Kobo,
  orders: z.number().int(),
});
export type SalesPoint = z.infer<typeof SalesPoint>;

export const DashboardSummary = z.object({
  range: Range,
  revenue: Kobo,
  revenueChange: z.number().nullable(),
  orders: z.number().int(),
  ordersChange: z.number().nullable(),
  averageOrderValue: Kobo,
  pendingOrders: z.number().int(),
  series: z.array(SalesPoint),
  topSelling: z.array(
    z.object({ product: Product, unitsSold: z.number().int(), revenue: Kobo }),
  ),
  lowStock: z.array(Product),
  recentOrders: z.array(Order),
});
export type DashboardSummary = z.infer<typeof DashboardSummary>;

export const FinancialSummary = z.object({
  range: Range,
  grossSales: Kobo,
  refunds: Kobo,
  fees: Kobo,
  netEarnings: Kobo,
  pendingBalance: Kobo,
  nextPayoutDate: IsoDate.nullable(),
  series: z.array(SalesPoint),
});
export type FinancialSummary = z.infer<typeof FinancialSummary>;

/** Platform commission taken from each delivered order. */
export const PLATFORM_FEE_RATE = 0.05;

// ─── Settings ────────────────────────────────────────────────────────────────

/** How many orders the seller has in each status, for filters and badges. */
export const OrderCounts = z.record(OrderStatus, z.number().int());
export type OrderCounts = z.infer<typeof OrderCounts>;

export const StoreProfileInput = z.object({
  name: z.string().trim().min(2, "Enter your store's name").max(60),
  description: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters")
    .max(300, "Keep it under 300 characters"),
  category: z.string().min(1, "Choose a category"),
  logo: Upload.nullable(),
});
export type StoreProfileInput = z.infer<typeof StoreProfileInput>;

export const ProfileInput = z.object({
  firstName: z.string().trim().min(1, "Enter your first name").max(40),
  lastName: z.string().trim().min(1, "Enter your last name").max(40),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => /^(\+?234|0)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, "")),
      "Enter a Nigerian mobile number, like 0803 123 4567",
    ),
});
export type ProfileInput = z.infer<typeof ProfileInput>;

export const PasswordChangeInput = z.object({
  currentPassword: z.string().min(1, "Enter your current password"),
  newPassword: z
    .string()
    .min(8, "Use at least 8 characters")
    .regex(/[\d\W_]/, "Include a number or symbol"),
});
export type PasswordChangeInput = z.infer<typeof PasswordChangeInput>;

/** Where payouts are sent, from the payment step of onboarding. */
export const PayoutAccount = z.object({
  bankName: z.string(),
  accountName: z.string(),
  /** Only the last four digits leave the server. */
  accountNumberLast4: z.string(),
});
export type PayoutAccount = z.infer<typeof PayoutAccount>;
