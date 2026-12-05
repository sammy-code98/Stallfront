import { Select, SelectItem } from "@heroui/react";
import { HiSparkles } from "react-icons/hi2";
import { HiOutlineShoppingBag } from "react-icons/hi";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";

const orders = {
  totalOrders: 120,
  pendingOrders: 35,
  completedOrders: 85,
  rating: 4,
  reviews: 200,
  awaitingApproval: 5,
};

export const SellerSummaryCard: React.FC = () => {
  return (
    <div className="rounded-xl bg-brand-white-400 border border-brand-border pt-4">
      <div className="flex items-center justify-between mb-4 px-4">
        <div className="flex items-center gap-2 min-w-0">
          <HiSparkles className="w-5 h-5 shrink-0" />
          <h2 className="text-lg font-semibold text-gray-800 truncate">
            Seller Summary
          </h2>
        </div>
        <Select
          aria-label="Time range"
          defaultSelectedKeys={["month"]}
          className="w-[100px] shrink-0"
          classNames={{
            trigger:
              "bg-white border hover:bg-brand-grey border-brand-border rounded-md text-sm",
            value: "text-gray-700",
            popoverContent: "bg-white",
          }}
        >
          <SelectItem key="week">Week</SelectItem>
          <SelectItem key="month">Month</SelectItem>
          <SelectItem key="year">Year</SelectItem>
        </Select>
      </div>

      <div className="rounded-b-xl border-b border-t border-brand-border bg-white p-6 space-y-3">
        <div className="border-brand-border border-b pb-2">
          <p className="text-sm text-brand-grey/80">Store Rating</p>
          <div className="flex items-center justify-between min-w-0">
            <div className="flex items-center gap-1 min-w-0">
              {Array.from({ length: 5 }).map((_, i) =>
                i < orders.rating ? (
                  <AiFillStar key={i} className="text-black shrink-0" />
                ) : (
                  <AiOutlineStar key={i} className="text-black shrink-0" />
                ),
              )}
              <span className="font-semibold text-brand-grey">
                {orders.rating}/5
              </span>
            </div>
            <span className="text-xs text-brand-grey/70 truncate">
              ({orders.reviews} reviews)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="border-r border-brand-border pr-2">
            <p className="text-sm text-brand-grey/70 truncate">Total Orders</p>
            <p className="text-base font-semibold">{orders.totalOrders}</p>
          </div>
          <div className="border-r border-brand-border pr-2">
            <p className="text-sm text-brand-grey/70 truncate">Pending</p>
            <p className="text-base font-semibold">{orders.pendingOrders}</p>
          </div>
          <div>
            <p className="text-sm text-brand-grey/70 truncate">Completed</p>
            <p className="text-base font-semibold">{orders.completedOrders}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-4 text-sm text-gray-700 min-w-0">
        <HiOutlineShoppingBag className="text-lg shrink-0" />
        <p className="font-medium truncate">
          {orders.awaitingApproval} Products Awaiting Approval
        </p>
      </div>
    </div>
  );
};
