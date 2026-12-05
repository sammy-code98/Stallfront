import HelmetHeader from "@/components/HelmetHeader";
import { Header } from "@/components/InfoBanner/Header";
import { Card } from "@/components/InfoBanner/Banner";
import UnderReviewLayout from "@/components/Dashboard/Home/UnderReviewLayout";
import ApprovedDashboardLayout from "@/components/Dashboard/Home/ApprovedDashboardLayout";
import StoreHeader from "@/components/Dashboard/Home/StoreHeader";
import InfoDashboardLayout from "@/components/Dashboard/Home/InfoDashboard";
import { useMe, useStore } from "@/api/queries";

/** A store approved within this window still gets the "you're live" view. */
const JUST_APPROVED_MS = 24 * 60 * 60 * 1000;

export default function DashboardHeroSection() {
  // The route guard has already loaded both before this page renders.
  const { data: user } = useMe();
  const { data: store } = useStore();
  if (!user || !store) return null;

  // Resource articles arrive with the help centre in Phase 3.
  const handleResourceClick = (_title: string) => {};
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const isUnderReview = store.status === "under_review";
  const justApproved =
    store.status === "approved" &&
    store.approvedAt !== null &&
    Date.now() - Date.parse(store.approvedAt) < JUST_APPROVED_MS;

  return (
    <>
      <HelmetHeader title="Dashboard" description="Your store at a glance" />
      <section className="md:bg-brand-white-300">
        <Header
          title={
            isUnderReview
              ? `Welcome, ${user.firstName}`
              : `Welcome back, ${user.firstName}`
          }
          subtitle={today}
          variant="default"
          showAnalytics={!isUnderReview}
        />

        <main className="space-y-4 px-4 pb-6 md:p-6">
          <Card>
            <StoreHeader store={store} />

            {isUnderReview && (
              <UnderReviewLayout onResourceClick={handleResourceClick} />
            )}
            {justApproved && (
              <ApprovedDashboardLayout onResourceClick={handleResourceClick} />
            )}
            {store.status === "approved" && !justApproved && (
              <InfoDashboardLayout />
            )}
          </Card>
        </main>
      </section>
    </>
  );
}
