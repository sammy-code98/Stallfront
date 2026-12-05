import { Outlet, useLocation, useNavigate } from "react-router";
import { Button } from "@heroui/react";
import { LuLock } from "react-icons/lu";
import { useStore } from "@/api/queries";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import { button } from "@/components/Dashboard/ui/styles";
import { navItems } from "@/layouts/dashboardNav";
import { dashboardRoutes } from "@/types/routes";

/** Selling pages open once the store is approved; until then, say so. */
export default function RequireApproved() {
  const { data: store } = useStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  if (store?.status === "approved") return <Outlet />;

  const section =
    navItems.find((item) => pathname.startsWith(item.to))?.label ?? "This page";
  return (
    <>
      <PageHeader title={section} />
      <div className="rounded-lg border border-brand-white-200">
        <EmptyState
          icon={<LuLock />}
          title={`${section} opens when your store is approved`}
          body="We're checking your details now. In this demo, approval takes about 30 seconds, and this page will unlock by itself."
          action={
            <Button
              radius="sm"
              variant="bordered"
              className={button.outline}
              onPress={() => navigate(dashboardRoutes.home)}
            >
              Back to home
            </Button>
          }
        />
      </div>
    </>
  );
}
