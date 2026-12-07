/**
 * Typed functions for every API endpoint. Components and hooks call these,
 * never axios directly.
 */
import { z } from "zod";
import { http, parse, tokenStore } from "./client";
import {
  AccountType,
  CodeSent,
  Coupon,
  CouponInput,
  DashboardSummary,
  FinancialSummary,
  LoginChallenge,
  Onboarding,
  OnboardingSection,
  Order,
  OrderCounts,
  OrderList,
  OrderQuery,
  OrderStatus,
  PasswordChangeInput,
  Payout,
  PayoutAccount,
  Product,
  ProductInput,
  ProductList,
  ProductQuery,
  ProfileInput,
  Range,
  ResetToken,
  Session,
  Store,
  StoreProfileInput,
  Upload,
  User,
} from "./contracts";

const Ok = z.object({ ok: z.literal(true) });

const startSession = (session: Session) => {
  tokenStore.set(session.token);
  return session;
};

export const authApi = {
  signup: async (body: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
  }) => parse(CodeSent, (await http.post("/auth/signup", body)).data),

  verifyEmail: async (body: { email: string; code: string }) =>
    startSession(
      parse(Session, (await http.post("/auth/signup/verify", body)).data),
    ),

  resendEmailCode: async (body: { email: string }) =>
    parse(CodeSent, (await http.post("/auth/signup/resend", body)).data),

  login: async (body: { email: string; password: string }) =>
    parse(LoginChallenge, (await http.post("/auth/login", body)).data),

  verifyLogin: async (body: { challengeId: string; code: string }) =>
    startSession(
      parse(Session, (await http.post("/auth/login/verify", body)).data),
    ),

  resendLoginCode: async (body: { challengeId: string }) =>
    parse(LoginChallenge, (await http.post("/auth/login/resend", body)).data),

  demoLogin: async () =>
    startSession(parse(Session, (await http.post("/auth/demo")).data)),

  forgotPassword: async (body: { email: string }) =>
    parse(CodeSent, (await http.post("/auth/password/forgot", body)).data),

  verifyResetCode: async (body: { email: string; code: string }) =>
    parse(ResetToken, (await http.post("/auth/password/verify", body)).data),

  resetPassword: async (body: { resetToken: string; password: string }) =>
    parse(Ok, (await http.post("/auth/password/reset", body)).data),

  me: async () => parse(User, (await http.get("/me")).data),

  setAccountType: async (accountType: AccountType) =>
    parse(User, (await http.patch("/me", { accountType })).data),

  updateProfile: async ({ firstName, lastName, phone }: ProfileInput) =>
    parse(User, (await http.patch("/me", { firstName, lastName, phone })).data),

  changePassword: async (input: PasswordChangeInput) =>
    parse(Ok, (await http.post("/me/password", input)).data),

  logout: async () => {
    try {
      await http.post("/auth/logout");
    } finally {
      tokenStore.clear();
    }
  },

  joinWaitlist: async (body: { email: string }) =>
    parse(Ok, (await http.post("/waitlist", body)).data),
};

export const storeApi = {
  get: async () => parse(Store, (await http.get("/store")).data),

  update: async (input: StoreProfileInput) =>
    parse(Store, (await http.patch("/store", input)).data),

  payoutAccount: async () =>
    parse(PayoutAccount, (await http.get("/payout-account")).data),

  getOnboarding: async () =>
    parse(Onboarding, (await http.get("/onboarding")).data),

  saveSection: async (
    section: OnboardingSection,
    data: Record<string, unknown>,
  ) => parse(Onboarding, (await http.put(`/onboarding/${section}`, data)).data),

  submitOnboarding: async () =>
    parse(Store, (await http.post("/onboarding/submit")).data),

  upload: async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return parse(
      Upload,
      (
        await http.post("/uploads", form, {
          headers: { "Content-Type": "multipart/form-data" },
        })
      ).data,
    );
  },
};

export const productsApi = {
  list: async (query: ProductQuery = {}) =>
    parse(ProductList, (await http.get("/products", { params: query })).data),

  get: async (id: string) =>
    parse(Product, (await http.get(`/products/${id}`)).data),

  create: async (input: ProductInput) =>
    parse(Product, (await http.post("/products", input)).data),

  update: async (id: string, input: Partial<ProductInput>) =>
    parse(Product, (await http.patch(`/products/${id}`, input)).data),

  remove: async (id: string) =>
    parse(Ok, (await http.delete(`/products/${id}`)).data),

  categories: async () =>
    parse(z.array(z.string()), (await http.get("/products/categories")).data),
};

export const ordersApi = {
  list: async (query: OrderQuery = {}) =>
    parse(OrderList, (await http.get("/orders", { params: query })).data),

  counts: async () =>
    parse(OrderCounts, (await http.get("/orders/counts")).data),

  get: async (id: string) =>
    parse(Order, (await http.get(`/orders/${id}`)).data),

  updateStatus: async (id: string, status: OrderStatus) =>
    parse(Order, (await http.patch(`/orders/${id}/status`, { status })).data),
};

export const couponsApi = {
  list: async () => parse(z.array(Coupon), (await http.get("/coupons")).data),

  create: async (input: CouponInput) =>
    parse(Coupon, (await http.post("/coupons", input)).data),

  update: async (id: string, input: Partial<CouponInput>) =>
    parse(Coupon, (await http.patch(`/coupons/${id}`, input)).data),

  remove: async (id: string) =>
    parse(Ok, (await http.delete(`/coupons/${id}`)).data),
};

export const financeApi = {
  summary: async (range: Range = "30d") =>
    parse(
      FinancialSummary,
      (await http.get("/financials/summary", { params: { range } })).data,
    ),

  payouts: async () =>
    parse(z.array(Payout), (await http.get("/payouts")).data),
};

export const dashboardApi = {
  summary: async (range: Range = "30d") =>
    parse(
      DashboardSummary,
      (await http.get("/dashboard/summary", { params: { range } })).data,
    ),
};

export const demoApi = {
  reset: async () => parse(Ok, (await http.post("/demo/reset")).data),
};
