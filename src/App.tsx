import { lazy } from "react";
import { Navigate, createBrowserRouter } from "react-router";
import {
  AuthRoutes,
  OtherAuthRoutes,
  dashboardRoutes,
  onboardingRoutes,
} from "./types/routes";
import Gate from "./auth/Gate";
import HomeLayout from "./layouts/Home.layout";
import AuthLayout from "./layouts/Auth.layout";
import DashboardLayout from "./layouts/Dashboard.layout";
import RouteError, { NotFoundPage } from "./pages/ErrorPage";
import RequireApproved from "./pages/Dashboard/RequireApproved";
import {
  DashboardNotFound,
  DashboardRouteError,
} from "./pages/Dashboard/RouteError";

const HomePage = lazy(() => import("./pages/Home"));
const LoginPage = lazy(() => import("./pages/Auth/Login"));
const TwoFaPage = lazy(() => import("./pages/Auth/Login/TwoFa"));
const CreateAccountPage = lazy(() => import("./pages/Auth/CreateAccount"));
const ConfirmEmailPage = lazy(
  () => import("./pages/Auth/CreateAccount/confirmEmail"),
);
const AccountTypePage = lazy(() => import("./pages/Auth/AccountType"));
const WaitlistPage = lazy(() => import("./pages/Auth/Waitlist"));
const ForgotPasswordPage = lazy(() => import("./pages/Auth/ForgotPassword"));
const VerifyEmailPassword = lazy(
  () => import("./pages/Auth/ForgotPassword/verifyEmail"),
);
const NewPasswordPage = lazy(() => import("./pages/Auth/NewPassword"));
const OnboardingLayout = lazy(() => import("./pages/Onboarding/Layout"));
const OnboardingStart = lazy(() =>
  import("./pages/Onboarding/StepPage").then((m) => ({
    default: m.OnboardingStart,
  })),
);
const OnboardingStepPage = lazy(() => import("./pages/Onboarding/StepPage"));
const OnboardingReview = lazy(() => import("./pages/Onboarding/Review"));
const DashboardHome = lazy(() => import("./pages/Dashboard/Home"));
const OrdersPage = lazy(() => import("./pages/Dashboard/Orders"));
const OrderDetail = lazy(() => import("./pages/Dashboard/Orders/OrderDetail"));
const ProductsPage = lazy(() => import("./pages/Dashboard/Products"));
const EditProductPage = lazy(
  () => import("./pages/Dashboard/Products/ProductEditor"),
);
const NewProductPage = lazy(() =>
  import("./pages/Dashboard/Products/ProductEditor").then((m) => ({
    default: m.NewProductPage,
  })),
);
const PromotionsPage = lazy(() => import("./pages/Dashboard/Promotions"));
const PayoutsPage = lazy(() => import("./pages/Dashboard/Payouts"));
const SettingsPage = lazy(() => import("./pages/Dashboard/Settings"));

/**
 * Each <Gate> admits visitors at one stage of the seller journey (signed
 * out, choosing an account type, onboarding, or running a store) and
 * redirects everyone else to where they belong.
 */
export const router = createBrowserRouter([
  {
    errorElement: <RouteError />,
    children: [
      {
        element: <HomeLayout />,
        children: [{ path: AuthRoutes.home, element: <HomePage /> }],
      },
      {
        element: <Gate allow={["guest"]} />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              { path: AuthRoutes.logIn, element: <LoginPage /> },
              { path: AuthRoutes.TwoFA, element: <TwoFaPage /> },
              {
                path: AuthRoutes.createAccount,
                element: <CreateAccountPage />,
              },
              { path: AuthRoutes.verifyOtp, element: <ConfirmEmailPage /> },
              {
                path: OtherAuthRoutes.forgotPassword,
                element: <ForgotPasswordPage />,
              },
              {
                path: OtherAuthRoutes.verifyEmailPassword,
                element: <VerifyEmailPassword />,
              },
              {
                path: OtherAuthRoutes.newPassword,
                element: <NewPasswordPage />,
              },
            ],
          },
        ],
      },
      {
        element: <AuthLayout />,
        children: [
          { path: OtherAuthRoutes.waitlist, element: <WaitlistPage /> },
        ],
      },
      {
        element: <Gate allow={["accountType"]} />,
        children: [
          {
            element: <AuthLayout />,
            children: [
              { path: AuthRoutes.accountType, element: <AccountTypePage /> },
            ],
          },
        ],
      },
      {
        element: <Gate allow={["onboarding"]} />,
        children: [
          {
            element: <OnboardingLayout />,
            children: [
              { path: onboardingRoutes.start, element: <OnboardingStart /> },
              { path: onboardingRoutes.review, element: <OnboardingReview /> },
              { path: "/onboarding/:section", element: <OnboardingStepPage /> },
            ],
          },
        ],
      },
      {
        element: <Gate allow={["dashboard"]} />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              {
                // A crash in one page shows in the page area; the shell stays.
                errorElement: <DashboardRouteError />,
                children: [
                  {
                    path: "/dashboard",
                    element: <Navigate to={dashboardRoutes.home} replace />,
                  },
                  { path: dashboardRoutes.home, element: <DashboardHome /> },
                  { path: dashboardRoutes.settings, element: <SettingsPage /> },
                  {
                    // Selling pages need an approved store.
                    element: <RequireApproved />,
                    children: [
                      { path: dashboardRoutes.orders, element: <OrdersPage /> },
                      {
                        path: "/dashboard/orders/:id",
                        element: <OrderDetail />,
                      },
                      {
                        path: dashboardRoutes.products,
                        element: <ProductsPage />,
                      },
                      {
                        path: dashboardRoutes.newProduct,
                        element: <NewProductPage />,
                      },
                      {
                        path: "/dashboard/products/:id",
                        element: <EditProductPage />,
                      },
                      {
                        path: dashboardRoutes.promotions,
                        element: <PromotionsPage />,
                      },
                      {
                        path: dashboardRoutes.payouts,
                        element: <PayoutsPage />,
                      },
                    ],
                  },
                  { path: "/dashboard/*", element: <DashboardNotFound /> },
                ],
              },
            ],
          },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
