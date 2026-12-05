import { Link, Outlet, useLocation } from "react-router";
import { AuthRoutes, OtherAuthRoutes, ProfileRoutes } from "@/types/routes";
import HelmetHeader from "@/components/HelmetHeader";
import Logo from "@/assets/logo.svg";
import PanelPhoto from "@/assets/auth/panel.jpg";

const pageMeta: Record<string, { title: string; description: string }> = {
  [AuthRoutes.logIn]: {
    title: "Log in",
    description: "Log in to your Stallfront seller account.",
  },
  [AuthRoutes.TwoFA]: {
    title: "Two-step verification",
    description: "Enter the code we sent to confirm it's you.",
  },
  [AuthRoutes.createAccount]: {
    title: "Create account",
    description: "Open a Stallfront seller account.",
  },
  [AuthRoutes.verifyOtp]: {
    title: "Confirm email",
    description: "Enter the 4-digit code we sent to your email.",
  },
  [AuthRoutes.accountType]: {
    title: "Account type",
    description: "Choose the account type that fits how you sell.",
  },
  [OtherAuthRoutes.waitlist]: {
    title: "Waitlist",
    description: "Join the waitlist to hear when Stallfront reaches you.",
  },
  [OtherAuthRoutes.forgotPassword]: {
    title: "Forgot password",
    description: "Reset the password for your seller account.",
  },
  [OtherAuthRoutes.verifyEmailPassword]: {
    title: "Verify email",
    description: "Enter the code we sent to reset your password.",
  },
  [OtherAuthRoutes.newPassword]: {
    title: "New password",
    description: "Choose a new password for your account.",
  },
  [ProfileRoutes.onboard]: {
    title: "Welcome",
    description: "Your store is set up and ready for review.",
  },
};

const fallbackMeta = {
  title: "Stallfront",
  description: "Run your whole store from one place.",
};

export default function AuthLayout() {
  const { pathname } = useLocation();
  const { title, description } = pageMeta[pathname] ?? fallbackMeta;

  return (
    <>
      <HelmetHeader title={title} description={description} />
      <div className="grid min-h-dvh bg-brand-white-100 lg:grid-cols-2">
        <div className="flex min-h-dvh flex-col px-6 py-5 sm:px-10">
          <header className="flex items-center justify-between">
            <Link
              to={AuthRoutes.home}
              className="flex items-center gap-2 rounded-md"
            >
              <img src={Logo} alt="" className="size-7" />
              <span className="text-lg font-semibold tracking-tight text-brand-black">
                Stallfront
              </span>
            </Link>
            <a
              href="mailto:support@stallfront.app"
              className="rounded-md text-sm text-brand-grey underline-offset-4 transition-colors hover:text-brand-black hover:underline"
            >
              Need help?
            </a>
          </header>

          <main className="flex flex-1 items-center justify-center py-12">
            <div key={pathname} className="auth-step w-full max-w-[420px]">
              <Outlet />
            </div>
          </main>

          <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-brand-grey">
            <p>© {new Date().getFullYear()} Stallfront</p>
            <nav className="flex gap-4">
              <Link
                to={AuthRoutes.home}
                className="rounded underline-offset-4 hover:text-brand-black hover:underline"
              >
                Privacy
              </Link>
              <Link
                to={AuthRoutes.home}
                className="rounded underline-offset-4 hover:text-brand-black hover:underline"
              >
                Terms
              </Link>
            </nav>
          </footer>
        </div>

        <aside className="sticky top-0 hidden h-dvh overflow-hidden bg-brand-black3 lg:block">
          <img
            src={PanelPhoto}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="relative flex h-full flex-col items-center justify-center px-16 text-center">
            <p className="max-w-sm text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-brand-white-100">
              Run your whole store from one place.
            </p>
            <p className="mt-4 max-w-xs text-pretty text-base text-brand-white-100/75">
              Products, orders and payouts in one dashboard, built for
              independent sellers.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
