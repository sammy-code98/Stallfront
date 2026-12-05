import { lazy } from "react";
import { createBrowserRouter } from "react-router";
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
import ErrorPage from "./pages/ErrorPage";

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
const DashboardHomePage = lazy(
  () => import("./pages/Dashboard/DashboardHeroSection"),
);

/**
 * Each <Gate> admits visitors at one stage of the seller journey (signed
 * out, choosing an account type, onboarding, or running a store) and
 * redirects everyone else to where they belong.
 */
export const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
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
              { path: dashboardRoutes.home, element: <DashboardHomePage /> },
            ],
          },
        ],
      },
    ],
  },
]);
