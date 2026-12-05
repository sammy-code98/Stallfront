import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { Button } from "@heroui/react";
import { IoIosArrowBack } from "react-icons/io";
import { TfiHeadphoneAlt } from "react-icons/tfi";
import { LuDot } from "react-icons/lu";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import HelmetHeader from "@/components/HelmetHeader";

const routeHelmetTitle: Record<
  OtherAuthRoutes,
  { title: string; description: string }
> = {
  [OtherAuthRoutes.waitlist]: {
    title: "Waitlist",
    description: "Enter your email to join the waitlist",
  },
  [OtherAuthRoutes.forgotPassword]: {
    title: "Forgot Password",
    description: "Enter your email to reset your password",
  },
  [OtherAuthRoutes.verifyEmailPassword]: {
    title: "Email Verification",
    description: "Verify your email address",
  },
  [OtherAuthRoutes.newPassword]: {
    title: "Set New Password",
    description: "Please enter your new password.",
  },
};

export default function OtherAuthLayout() {
  const navigate = useNavigate();
  const currentPath = useLocation().pathname as OtherAuthRoutes;

  const { title, description } = routeHelmetTitle[currentPath] || {
    title: "Stallfront",
    description: "Run your whole store from one place",
  };

  return (
    <>
      <HelmetHeader title={title} description={description} />
      <section className="w-full">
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

        <main className="flex  mx-auto justify-center items-center min-h-full py-12 px-4 w-full md:w-2/3">
          <Outlet />
        </main>

        <div className="py-3 bg-brand-white-200 absolute bottom-0 w-full  flex justify-center md:justify-between items-center flex-wrap px-4 md:px-6 space-y-1">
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
      </section>
    </>
  );
}
