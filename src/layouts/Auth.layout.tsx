import { Button } from "@heroui/react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { IoIosArrowBack } from "react-icons/io";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { LuDot } from "react-icons/lu";
import { AuthRoutes } from "@/types/routes";
import HelmetHeader from "@/components/HelmetHeader";
import AuthCarousel from "@/components/AuthCarousel";

const routeHelmetTitle: Record<
  AuthRoutes,
  { title: string; description: string }
> = {
  [AuthRoutes.logIn]: {
    title: "LogIn",
    description: "Welcome back! Please log in to your account.",
  },
  [AuthRoutes.createAccount]: {
    title: "Create Account",
    description: "Join us today by creating a new account.",
  },
  [AuthRoutes.verifyOtp]: {
    title: "Confirm Email",
    description: "Confirm the 4 digit code we sent you",
  },
  [AuthRoutes.accountType]: {
    title: "Account Type",
    description: "Select an account type that best matches you",
  },
  [AuthRoutes.TwoFA]: {
    title: "2FA",
    description: "Confirm the 4 digit code we sent you",
  },
};
export default function AuthLayout() {
  const navigate = useNavigate();
  const currentPath = useLocation().pathname as AuthRoutes;

  const { title, description } = routeHelmetTitle[currentPath] || {
    title: "Stallfront",
    description: "Run your whole store from one place",
  };
  return (
    <>
      <HelmetHeader title={title} description={description} />
      <section className="overflow-y-auto md:overflow-y-hidden md:flex relative h-screen justify-between items-center-">
        <div className="w-full xl:w-2/4">
          <div className="w-full flex justify-between items-center py-2 px-4 md:px-6">
            <Button
              size="md"
              radius="sm"
              variant="bordered"
              className="text-md text-brand-black items-center border-1"
              startContent={<IoIosArrowBack />}
              onPress={() => navigate(-1)}
            >
              Back
            </Button>

            <Button
              size="md"
              radius="sm"
              variant="bordered"
              className="text-md text-brand-black items-center border-1"
              endContent={<TfiHeadphoneAlt />}
            >
              Contact Support
            </Button>
          </div>
          <main className="flex justify-start mx-auto md:justify-center items-center min-h-full py-12 px-4 w-full md:w-2/3">
            <Outlet />
          </main>

          <div className="py-3 bg-brand-white-200 absolute bottom-0 w-full xl:w-2/4 flex justify-center md:justify-between items-center flex-wrap px-4 md:px-6 space-y-1">
            <div>
              <p className="text-sm text-brand-black">
                © {new Date().getFullYear()}, all rights reserved
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <Link
                to={AuthRoutes.home}
                className="text-sm text-brand-black hover:underline"
              >
                Privacy Policy
              </Link>
              <LuDot className="text-sm text-brand-black" />

              <Link
                to={AuthRoutes.home}
                className="text-sm text-brand-black hover:underline"
              >
                Terms and condition
              </Link>
            </div>
          </div>
        </div>

        <div className="hidden md:block w-full xl:w-2/4 overflow-hidden h-full">
          <AuthCarousel />
        </div>
      </section>
    </>
  );
}
