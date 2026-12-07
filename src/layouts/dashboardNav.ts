import type { IconType } from "react-icons";
import {
  LuHouse,
  LuPackage,
  LuSettings,
  LuShoppingBag,
  LuTicketPercent,
  LuWallet,
} from "react-icons/lu";
import { dashboardRoutes } from "@/types/routes";

export type NavItem = {
  label: string;
  to: string;
  icon: IconType;
  /** Needs an approved store; shown locked while the store is under review. */
  needsApproval: boolean;
  /** Shown in the phone's bottom tab bar. */
  tab: boolean;
};

export const navItems: NavItem[] = [
  {
    label: "Home",
    to: dashboardRoutes.home,
    icon: LuHouse,
    needsApproval: false,
    tab: true,
  },
  {
    label: "Orders",
    to: dashboardRoutes.orders,
    icon: LuShoppingBag,
    needsApproval: true,
    tab: true,
  },
  {
    label: "Products",
    to: dashboardRoutes.products,
    icon: LuPackage,
    needsApproval: true,
    tab: true,
  },
  {
    label: "Promotions",
    to: dashboardRoutes.promotions,
    icon: LuTicketPercent,
    needsApproval: true,
    tab: false,
  },
  {
    label: "Payouts",
    to: dashboardRoutes.payouts,
    icon: LuWallet,
    needsApproval: true,
    tab: true,
  },
  {
    label: "Settings",
    to: dashboardRoutes.settings,
    icon: LuSettings,
    needsApproval: false,
    tab: false,
  },
];
