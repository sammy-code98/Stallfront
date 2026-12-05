import { HiOutlineBuildingStorefront } from "react-icons/hi2";
import { IoChatbubbleEllipsesOutline } from "react-icons/io5";
import { HiOutlineInboxStack } from "react-icons/hi2";
import { TbAlignBoxLeftMiddle } from "react-icons/tb";
import { CiMoneyBill } from "react-icons/ci";
import { RiDiscountPercentLine } from "react-icons/ri";
import { RiAccountBoxLine } from "react-icons/ri";
import { LuLayoutDashboard } from "react-icons/lu";

export interface MenuItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href?: string;
  badge?: string;
  expandable?: boolean;
  subItems?: SubMenuItem[];
}

export interface SubMenuItem {
  label: string;
  href: string;
}

export interface ExpandedMenus {
  [key: string]: boolean;
}
export interface ResourceCardProps {
  title: string;
  description: string;
  onClick: () => void;
}

export interface Resource {
  title: string;
  description: string;
}

export interface Order {
  id: string;
  customer: string;
  items: number;
  orderNo: string;
  date: string;
  status: "Completed" | "Ongoing" | "Cancelled";
  location: { country: string; code: string };
  total: number;
}

export const mockOrders: Order[] = [
  {
    id: "1",
    customer: "Sarah Johnson",
    items: 3,
    orderNo: "ORD-001",
    date: "Feb 01, 2025",
    status: "Completed",
    location: { country: "Oyo, Nigeria", code: "NG" },
    total: 25000,
  },
  {
    id: "2",
    customer: "David Brown",
    items: 2,
    orderNo: "ORD-002",
    date: "Feb 02, 2025",
    status: "Ongoing",
    location: { country: "London, UK", code: "GB" },
    total: 18050,
  },
  {
    id: "3",
    customer: "Amira Ali",
    items: 1,
    orderNo: "ORD-003",
    date: "Feb 03, 2025",
    status: "Cancelled",
    location: { country: "Lagos, Nigeria", code: "NG" },
    total: 9000,
  },
  {
    id: "4",
    customer: "Lucas Wong",
    items: 5,
    orderNo: "ORD-004",
    date: "Feb 04, 2025",
    status: "Completed",
    location: { country: "Singapore", code: "SG" },
    total: 32075,
  },
];

export const menuItems: MenuItem[] = [
  { icon: LuLayoutDashboard, label: "Dashboard", href: "/dashboard/home" },
  {
    icon: HiOutlineInboxStack,
    label: "Products",
    expandable: true,
    subItems: [
      { label: "All Products", href: "/dashboard/products" },
      { label: "Add Product", href: "/dashboard/products/add" },
      { label: "Categories", href: "/dashboard/products/categories" },
      { label: "Inventory", href: "/dashboard/products/inventory" },
    ],
  },
  {
    icon: TbAlignBoxLeftMiddle,
    label: "Orders",
    expandable: true,
    subItems: [
      { label: "All Orders", href: "/dashboard/orders" },
      { label: "Pending", href: "/dashboard/orders/pending" },
      { label: "Completed", href: "/dashboard/orders/completed" },
      { label: "Returns", href: "/dashboard/orders/returns" },
    ],
  },
  {
    icon: RiDiscountPercentLine,
    label: "Promotions & Discounts",
    expandable: true,
    subItems: [
      { label: "Active Promotions", href: "/dashboard/promotions" },
      { label: "Create Discount", href: "/dashboard/promotions/create" },
      { label: "Coupon Codes", href: "/dashboard/promotions/coupons" },
    ],
  },
  {
    icon: HiOutlineBuildingStorefront,
    label: "Store Management",
    href: "/dashboard/store",
  },
  {
    icon: CiMoneyBill,
    label: "Financials",
    expandable: true,
    subItems: [
      { label: "Revenue", href: "/dashboard/financials/revenue" },
      { label: "Expenses", href: "/dashboard/financials/expenses" },
      { label: "Reports", href: "/dashboard/financials/reports" },
      { label: "Payouts", href: "/dashboard/financials/payouts" },
    ],
  },
  {
    icon: IoChatbubbleEllipsesOutline,
    label: "Messages",
    badge: "3",
    href: "/dashboard/messages",
  },
  { icon: RiAccountBoxLine, label: "Account", href: "/dashboard/account" },
];

export const reviewActions = [
  {
    text: "Double-Check That All Required Documents And Information Are Submitted.",
  },
  {
    text: "Explore The Dashboard To Get Familiar With The Platform.",
  },
  {
    text: "Contact Support If You Believe This Is Taking Too Long.",
    onClick: () => {
      window.location.href = "mailto:support@stallfront.app";
    },
  },
];

export const resources: Resource[] = [
  {
    title: "Setting Up a Compliant Store",
    description:
      "Checklist to ensure your documents and listings meet our guidelines.",
  },
  {
    title: "Getting Your First Order",
    description: "Prepare your store to hit the ground running once approved.",
  },
  {
    title: "Understanding Fees & Payouts",
    description: "See how you earn and when you get paid.",
  },
];
