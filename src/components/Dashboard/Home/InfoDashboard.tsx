import { useState } from "react";
import { useNavigate } from "react-router";
import Banner from "@/components/InfoBanner/Banner";
import { dashboardRoutes } from "@/types/routes";
import { SellerSummaryCard } from "@/components/Cards/SellerSummary";
import ProductListCard from "@/components/Cards/ProductList";
import SalesChart from "./SalesChart";
import DesktopOrdersTable from "@/components/Tables/OrdersTables";
import MobileOrdersCards from "@/components/Tables/mobileOrdersTable";

const lowStockProducts = [
  {
    id: 1,
    name: "Apple 16-inch MacBook Pro 2023",
    stock: 24,
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1350&q=80",
  },
];

const topSellingProducts = [
  {
    id: 1,
    name: "Apple 16-inch MacBook Pro 2023",
    sales: "3,394",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1350&q=80",
  },
];

export default function InfoDashboardLayout() {
  const navigate = useNavigate();
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="p-2 space-y-6">
      {showBanner && (
        <Banner
          variant="grey"
          title="Get your first sale faster"
          description="Stores with at least five products and clear photos get noticeably more views. Add your catalogue so shoppers can start finding you."
          actionText="Add products"
          onAction={() => navigate(dashboardRoutes.addProduct)}
          onClose={() => setShowBanner(false)}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SalesChart />
          <div className="hidden md:block">
            <DesktopOrdersTable />
          </div>

          <div className="md:hidden">
            <MobileOrdersCards />
          </div>
        </div>

        <div className="space-y-6">
          <SellerSummaryCard />

          <ProductListCard
            title="LOW STOCK ALERT"
            products={lowStockProducts}
            type="lowStock"
          />

          <ProductListCard
            title="TOP SELLING PRODUCTS"
            products={topSellingProducts}
            type="topSelling"
          />
        </div>
      </div>
    </div>
  );
}
