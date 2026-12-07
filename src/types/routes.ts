export const AuthRoutes = {
  home: "/",
  logIn: "/auth/login",
  TwoFA: "/auth/login/2fa",
  createAccount: "/auth/create-account",
  verifyOtp: "/auth/create-account/verify",
  accountType: "/auth/create-account/account-type",
};
export const OtherAuthRoutes = {
  waitlist: "/auth/waitlist",
  forgotPassword: "/auth/forgot-password",
  verifyEmailPassword: "/auth/forgot-password/verify",
  newPassword: "/auth/set-new-password",
};

/** One route per onboarding section, e.g. /onboarding/storeInfo. */
export const onboardingRoutes = {
  start: "/onboarding",
  review: "/onboarding/review",
  section: (section: string) => `/onboarding/${section}`,
};

export const dashboardRoutes = {
  home: "/dashboard/home",
  orders: "/dashboard/orders",
  order: (id: string) => `/dashboard/orders/${id}`,
  products: "/dashboard/products",
  newProduct: "/dashboard/products/new",
  product: (id: string) => `/dashboard/products/${id}`,
  promotions: "/dashboard/promotions",
  payouts: "/dashboard/payouts",
  settings: "/dashboard/settings",
};

export type AuthRoutes = (typeof AuthRoutes)[keyof typeof AuthRoutes];
export type OtherAuthRoutes =
  (typeof OtherAuthRoutes)[keyof typeof OtherAuthRoutes];
