import { useState } from "react";
import { BsFillPlusSquareFill } from "react-icons/bs";
import HelmetHeader from "@/components/HelmetHeader";
import { Header } from "@/components/InfoBanner/Header";
import { Card } from "@/components/InfoBanner/Banner";

import UnderReviewLayout from "@/components/Dashboard/Home/UnderReviewLayout";
import ApprovedDashboardLayout from "@/components/Dashboard/Home/ApprovedDashboardLayout";
import StoreHeader from "@/components/Dashboard/Home/StoreHeader";
import InfoDashboardLayout from "@/components/Dashboard/Home/InfoDashboard";

type DashboardState = "underReview" | "approved" | "info";

export default function DashboardHeroSection() {
  const rating = 4.5;
  const [dashboardState, setDashboardState] = useState<DashboardState>("info");

  const handleApproveStore = () => setDashboardState("approved");
  // Resource articles arrive with the help centre in Phase 3.
  const handleResourceClick = (_title: string) => {};
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <HelmetHeader title="Dashboard" description="Your store at a glance" />
      <section className="md:bg-brand-white-300">
        <Header
          title="Welcome back, Zainab!"
          subtitle={today}
          variant="default"
          showAnalytics={true}
          primaryButton={{
            text: "Add Products",
            icon: <BsFillPlusSquareFill size={17} />,
          }}
        />

        <main className="px-4 pb-6 md:p-6 space-y-4">
          <Card>
            <StoreHeader rating={rating} />

            {dashboardState === "underReview" && (
              <UnderReviewLayout
                handleApprove={handleApproveStore}
                onResourceClick={handleResourceClick}
              />
            )}

            {dashboardState === "approved" && (
              <ApprovedDashboardLayout onResourceClick={handleResourceClick} />
            )}

            {dashboardState === "info" && <InfoDashboardLayout />}
          </Card>
        </main>
      </section>
    </>
  );
}
