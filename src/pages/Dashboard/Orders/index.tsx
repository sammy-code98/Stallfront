import { useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Select, SelectItem } from "@heroui/react";
import { LuShoppingBag } from "react-icons/lu";
import { OrderStatus, type Order } from "@/api/contracts";
import { useOrderCounts, useOrders } from "@/api/queries";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import Pagination from "@/components/Dashboard/ui/Pagination";
import QueryError from "@/components/Dashboard/ui/QueryError";
import SearchField from "@/components/Dashboard/ui/SearchField";
import { ListSkeleton } from "@/components/Dashboard/ui/Skeleton";
import StatusChip from "@/components/Dashboard/ui/StatusChip";
import { button } from "@/components/Dashboard/ui/styles";
import { dashboardRoutes } from "@/types/routes";
import { formatDay, formatNaira, formatTime, plural } from "@/utils/format";
import { useListParams } from "../useListParams";
import { orderStatusLabel, orderStatusTone } from "./status";

const PAGE_SIZE = 20;
const RANGES = [
  { key: "", label: "All time" },
  { key: "7", label: "Last 7 days" },
  { key: "30", label: "Last 30 days" },
  { key: "90", label: "Last 90 days" },
];
const FILTER_KEYS = ["status", "search", "days"] as const;

function itemSummary(order: Order) {
  const [first, ...rest] = order.items;
  return rest.length
    ? `${first.name} and ${plural(rest.length, "more")}`
    : first.name;
}

function sinceDaysAgo(days: string) {
  if (!days) return undefined;
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - (Number(days) - 1));
  return start.toISOString();
}

function StatusFilter({
  value,
  counts,
  onChange,
}: {
  value: string;
  counts: Partial<Record<OrderStatus, number>> | undefined;
  onChange: (status: string | null) => void;
}) {
  const total = counts
    ? Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0)
    : undefined;
  const options = [
    { key: "", label: "All", count: total },
    ...OrderStatus.options.map((s) => ({
      key: s,
      label: orderStatusLabel[s],
      count: counts?.[s],
    })),
  ];
  return (
    <div
      role="group"
      aria-label="Filter by status"
      className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
    >
      {options.map((option) => {
        const active = value === option.key;
        return (
          <button
            key={option.key || "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.key || null)}
            className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black3 ${
              active
                ? "bg-brand-black3 text-brand-white-100"
                : "text-brand-grey hover:bg-brand-white-300 hover:text-brand-black"
            }`}
          >
            {option.label}
            {option.count !== undefined && (
              <span
                className={`tabular-nums ${active ? "text-brand-white-100/70" : "text-brand-grey/80"}`}
              >
                {option.count.toLocaleString()}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default function OrdersPage() {
  const navigate = useNavigate();
  const { values, page, set, isFiltered, clear } = useListParams(FILTER_KEYS);
  const status = OrderStatus.safeParse(values.status);
  const query = useMemo(
    () => ({
      status: status.success ? status.data : undefined,
      search: values.search || undefined,
      from: sinceDaysAgo(values.days),
      page,
      pageSize: PAGE_SIZE,
    }),
    [status.success, status.data, values.search, values.days, page],
  );
  const orders = useOrders(query);
  const counts = useOrderCounts();
  const list = orders.data;

  return (
    <>
      <PageHeader
        title="Orders"
        description="Accept new orders, then move each one along as you pack it, send it and hear that it arrived."
      />

      <div className="space-y-4">
        <StatusFilter
          value={values.status}
          counts={counts.data}
          onChange={(s) => set({ status: s })}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchField
            label="Search orders"
            placeholder="Order number or customer"
            value={values.search}
            onSearch={(search) => set({ search })}
          />
          <Select
            aria-label="Date range"
            selectedKeys={[values.days]}
            onSelectionChange={(keys) =>
              set({ days: String(Array.from(keys)[0] ?? "") })
            }
            variant="bordered"
            radius="sm"
            disallowEmptySelection
            className="sm:max-w-44"
            classNames={{ trigger: "border-1 bg-brand-white-100" }}
          >
            {RANGES.map((r) => (
              <SelectItem key={r.key}>{r.label}</SelectItem>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-6">
        {orders.isPending ? (
          <ListSkeleton />
        ) : orders.isError ? (
          <QueryError
            what="your orders"
            error={orders.error}
            onRetry={() => void orders.refetch()}
          />
        ) : list && list.items.length === 0 ? (
          <div className="rounded-lg border border-brand-white-200">
            {isFiltered ? (
              <EmptyState
                icon={<LuShoppingBag />}
                title="No orders match"
                body="Try another status or date range, or check the spelling of the order number."
                action={
                  <Button
                    radius="sm"
                    variant="bordered"
                    className={button.outline}
                    onPress={clear}
                  >
                    Clear filters
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon={<LuShoppingBag />}
                title="No orders yet"
                body="When a buyer orders from your store it appears here, ready for you to accept."
              />
            )}
          </div>
        ) : (
          list && (
            <div
              className={`transition-opacity ${orders.isPlaceholderData ? "opacity-60" : ""}`}
            >
              {/* Tables from tablet up; stacked rows on phones. */}
              <table className="hidden w-full table-fixed text-left md:table">
                <colgroup>
                  <col />
                  <col className="w-[24%]" />
                  <col className="w-32" />
                  <col className="w-32" />
                  <col className="w-36" />
                </colgroup>
                <thead>
                  <tr className="border-b border-brand-white-200 text-sm text-brand-grey">
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Order
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Customer
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Placed
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right font-medium"
                    >
                      Total
                    </th>
                    <th scope="col" className="py-3 pl-4 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-white-200">
                  {list.items.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => navigate(dashboardRoutes.order(order.id))}
                      className="cursor-pointer transition-colors hover:bg-brand-white-400"
                    >
                      <td className="max-w-0 py-3.5 pr-4">
                        <Link
                          to={dashboardRoutes.order(order.id)}
                          onClick={(e) => e.stopPropagation()}
                          className="rounded font-medium text-brand-black underline-offset-4 hover:underline"
                        >
                          {order.number}
                        </Link>
                        <p className="truncate text-sm text-brand-grey">
                          {itemSummary(order)}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-brand-black">
                          {order.customer.name}
                        </p>
                        <p className="text-sm text-brand-grey">
                          {order.customer.city}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5">
                        <p className="text-brand-black">
                          {formatDay(order.createdAt)}
                        </p>
                        <p className="text-sm tabular-nums text-brand-grey">
                          {formatTime(order.createdAt)}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-right font-medium tabular-nums text-brand-black">
                        {formatNaira(order.total)}
                      </td>
                      <td className="py-3.5 pl-4">
                        <StatusChip tone={orderStatusTone[order.status]}>
                          {orderStatusLabel[order.status]}
                        </StatusChip>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <ul className="divide-y divide-brand-white-200 border-y border-brand-white-200 md:hidden">
                {list.items.map((order) => (
                  <li key={order.id}>
                    <Link
                      to={dashboardRoutes.order(order.id)}
                      className="block py-4 focus-visible:outline-offset-[-2px]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-medium text-brand-black">
                          {order.number}
                        </span>
                        <StatusChip tone={orderStatusTone[order.status]}>
                          {orderStatusLabel[order.status]}
                        </StatusChip>
                      </div>
                      <p className="mt-1 truncate text-sm text-brand-grey">
                        {order.customer.name} · {itemSummary(order)}
                      </p>
                      <div className="mt-1 flex justify-between text-sm tabular-nums">
                        <span className="text-brand-grey">
                          {formatDay(order.createdAt)},{" "}
                          {formatTime(order.createdAt)}
                        </span>
                        <span className="font-medium text-brand-black">
                          {formatNaira(order.total)}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <Pagination
                page={list.page}
                pageSize={list.pageSize}
                total={list.total}
                noun="orders"
                onChange={(p) => {
                  set({ page: p });
                  window.scrollTo({ top: 0 });
                }}
              />
            </div>
          )
        )}
      </div>
    </>
  );
}
