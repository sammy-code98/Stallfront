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

export const ProfileRoutes = {
  personalInfo: "/profile/personal-information",
  businessInfo: "/profile/business-information",
  storeSetup: "/profile/store-setup",
  review: "/profile/review",
  onboard: "/profile/onboard",
};

export const dashboardRoutes = {
  home: "/dashboard/home",
  products: "/dashboard/products",
  addProduct: "/dashboard/products/add",
  orders: "/dashboard/orders",
};

export type AuthRoutes = (typeof AuthRoutes)[keyof typeof AuthRoutes];
export type OtherAuthRoutes =
  (typeof OtherAuthRoutes)[keyof typeof OtherAuthRoutes];
export type ProfileRoutes = (typeof ProfileRoutes)[keyof typeof ProfileRoutes];
export type DashboardRoutes =
  (typeof dashboardRoutes)[keyof typeof dashboardRoutes];
