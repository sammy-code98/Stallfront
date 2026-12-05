import { Checkbox, Chip, Image, Pagination } from "@heroui/react";
import noOrderImg from "@/assets/dashboard/no-order.png";
import ReactCountryFlag from "react-country-flag";
import { mockOrders } from "@/components/data/dashboard";

export default function MobileOrdersCards() {
  if (!mockOrders.length) {
    return (
      <div className="rounded-2xl border border-brand-border overflow-hidden p-4">
        <p className="text-lg font-medium mb-4">Orders</p>
        <div className="h-56 rounded-xl flex items-center justify-center bg-brand-white-400 border border-brand-border flex-col">
          <Image src={noOrderImg} alt="no order yet" />
          <p className="font-medium text-lg text-black">No Orders yet</p>
          <p className="text-brand-grey">You have no orders yet</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 border border-brand-border rounded-xl p-4">
      <div className="flex justify-between items-center ">
        <h2 className="text-lg font-medium">Orders</h2>
        <button className="text-brand-grey text-sm">See all</button>
      </div>

      <div className="space-y-3 ">
        {mockOrders.map((order) => (
          <div
            key={order.id}
            className="bg-white first:border-t border-b last:border-b-0 border-brand-border py-4 space-y-3"
          >
            <div className="flex items-start justify-between pb-1">
              <div className="flex items-start gap-3">
                <Checkbox aria-label={`Select order ${order.orderNo}`} />
                <div>
                  <div className="flex gap-2">
                    {" "}
                    <p className=" text-black">{order.customer}</p>
                    <Chip
                      size="sm"
                      variant="flat"
                      color={
                        order.status === "Completed"
                          ? "success"
                          : order.status === "Ongoing"
                            ? "warning"
                            : "danger"
                      }
                      className="px-1 rounded  py-1"
                    >
                      {order.status}
                    </Chip>
                  </div>
                  <p className="text-xs text-brand-grey/70">
                    {order.items} Items
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-black">
                  ₦{order.total.toLocaleString()}
                </p>
                <p className="text-sm text-brand-grey/70">{order.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 ml-8">
              <div className="bg-[#21211E0D] border px-3 h-6 flex items-center rounded">
                <p className="text-xs font-medium text-brand-black">
                  {order.orderNo}
                </p>
              </div>
              <div className="bg-[#21211E0D] border px-3   h-6 flex items-center rounded">
                <ReactCountryFlag
                  countryCode={order.location.code}
                  svg
                  style={{
                    width: "1.2em",
                    height: "1.2em",
                    borderRadius: "100%",
                  }}
                />
                <span className="text-sm text-brand-grey ml-1">
                  {order.location.country}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="justify-center pt-4 hidden">
        <Pagination
          total={1}
          initialPage={1}
          showControls
          classNames={{
            wrapper:
              "gap-0 overflow-visible h-8 rounded border border-brand-border",
            item: "w-8 h-8 text-small rounded-none bg-transparent",
            cursor: "bg-black text-white font-medium",
          }}
        />
      </div>
    </div>
  );
}
