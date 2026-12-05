import { Button } from "@heroui/react";
import { useNavigate } from "react-router";
import { IoIosArrowRoundForward } from "react-icons/io";
import { AuthRoutes } from "@/types/routes";

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-1 md:space-y-3">
        <h1 className="text-4xl md:text-7xl font-bold text-center  text-brand-white-100">
          Run your whole store from one place
        </h1>
        <p className="text-xl md:text-2xl text-brand-white-200 text-center">
          Join Stallfront and reach new customers across the US and UK today.
        </p>
      </div>

      <div className="space-y-5 max-w-lg  mx-auto">
        <Button
          className="bg-brand-primary-100 text-brand-black font-semibold"
          radius="sm"
          fullWidth
          onPress={() => navigate(AuthRoutes.createAccount)}
        >
          Create Account
        </Button>
        <Button
          className="bg-transparent text-brand-primary-100 font-semibold"
          radius="sm"
          variant="light"
          fullWidth
          endContent={
            <IoIosArrowRoundForward className="text-xl text-brand-primary-100 font-bold mt-1" />
          }
          onPress={() => navigate(AuthRoutes.logIn)}
        >
          Log in to your account
        </Button>
      </div>
    </div>
  );
}
