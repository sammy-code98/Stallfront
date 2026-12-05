import { Button, Image } from "@heroui/react";
import DashLogo from "@/assets/dashboardLogo.svg";
import { FaArrowRight } from "react-icons/fa6";

export default function OnBoard() {
  return (
    <div className="py-32 space-y-3 flex justify-center items-center flex-col max-w-lg">
      <div className="flex justify-center items-center">
        <Image src={DashLogo} className="rounded-none" />
      </div>

      <div className="space-y-4">
        <h3 className="text-4xl text-brand-black font-semibold text-center">
          Welcome to Stallfront
        </h3>
        <p className="text-lg text-brand-grey text-center">
          Next, complete your business setup to list your products and start
          reaching buyers worldwide.
        </p>
      </div>

      <div className="py-4 w-full">
        <Button
          type="button"
          variant="solid"
          size="lg"
          className="bg-brand-black text-brand-white-100 font-semibold w-full"
          radius="sm"
          endContent={
            <FaArrowRight className="text-brand-white-100 text-base" />
          }
        >
          Go to dashboard
        </Button>
      </div>
    </div>
  );
}
