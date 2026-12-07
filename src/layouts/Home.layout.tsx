import { Outlet } from "react-router";
import HelmetHeader from "@/components/HelmetHeader";

export default function HomeLayout() {
  return (
    <>
      <HelmetHeader
        title="Sell online across Nigeria"
        description="Stallfront is the seller dashboard for independent businesses in Nigeria: products, orders, promotions and payouts in one place."
      />
      <Outlet />
    </>
  );
}
