import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import {
  AuthRoutes,
  OtherAuthRoutes,
  ProfileRoutes,
  dashboardRoutes,
} from "./types/routes";

import HomeLayout from "./layouts/Home.layout";
import AuthLayout from "./layouts/Auth.layout";
import OtherAuthLayout from "./layouts/OtherAuth.layout";
import CompleteProfileLayout from "./layouts/CompleteProfile.layout";

const HomePage = lazy(() => import("./pages/Home"));
const DashboardHomePage = lazy(
  () => import("./pages/Dashboard/DashboardHeroSection"),
);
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
const PersonalInformation = lazy(
  () => import("./pages/CompleteProfile/PersonalInfo"),
);
const BusinessInformation = lazy(
  () => import("./pages/CompleteProfile/BusinessInfo"),
);
const StoreInformation = lazy(
  () => import("./pages/CompleteProfile/StoreInfo"),
);
const Review = lazy(() => import("./pages/CompleteProfile/Review"));
const OnBoard = lazy(() => import("./pages/CompleteProfile/OnBoard"));

import ErrorPage from "./pages/ErrorPage";
import DashboardLayout from "./layouts/Dashboard.layout";

export const router = createBrowserRouter([
  {
    element: <HomeLayout />,
    errorElement: <ErrorPage />,
    children: [{ path: AuthRoutes.home, element: <HomePage /> }],
  },
  {
    element: <AuthLayout />,
    children: [
      {
        path: AuthRoutes.logIn,
        element: <LoginPage />,
      },
      {
        path: AuthRoutes.TwoFA,
        element: <TwoFaPage />,
      },
      {
        path: AuthRoutes.createAccount,
        element: <CreateAccountPage />,
      },
      {
        path: AuthRoutes.verifyOtp,
        element: <ConfirmEmailPage />,
      },
      {
        path: AuthRoutes.accountType,
        element: <AccountTypePage />,
      },
    ],
  },
  {
    element: <OtherAuthLayout />,
    children: [
      {
        path: OtherAuthRoutes.waitlist,
        element: <WaitlistPage />,
      },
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
      {
        path: ProfileRoutes.onboard,
        element: <OnBoard />,
      },
    ],
  },
  {
    element: <CompleteProfileLayout />,
    children: [
      {
        path: ProfileRoutes.personalInfo,
        element: <PersonalInformation />,
      },
      {
        path: ProfileRoutes.businessInfo,
        element: <BusinessInformation />,
      },
      {
        path: ProfileRoutes.storeSetup,
        element: <StoreInformation />,
      },
      {
        path: ProfileRoutes.review,
        element: <Review />,
      },
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      {
        path: dashboardRoutes.home,
        element: <DashboardHomePage />,
      },
    ],
  },
]);
