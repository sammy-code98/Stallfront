import { useState } from "react";
import { Link, useParams } from "react-router";
import { Button } from "@heroui/react";
import { toast } from "react-toastify";
import {
  ORDER_TRANSITIONS,
  PLATFORM_FEE_RATE,
  type Order,
  type OrderStatus,
} from "@/api/contracts";
import { ApiError } from "@/api/client";
import { useOrder, useUpdateOrderStatus } from "@/api/queries";
import ConfirmDialog from "@/components/Dashboard/ui/ConfirmDialog";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import QueryError from "@/components/Dashboard/ui/QueryError";
import { BlockSkeleton } from "@/components/Dashboard/ui/Skeleton";
import StatusChip from "@/components/Dashboard/ui/StatusChip";
import { button } from "@/components/Dashboard/ui/styles";
import { dashboardRoutes } from "@/types/routes";
import { errorMessage } from "@/utils/errors";
import { formatDateTime, formatNaira, plural } from "@/utils/format";
import {
  nextStepHint,
  orderStatusLabel,
  orderStatusTone,
  transitionLabel,
} from "./status";

/** Moves that can't be undone get a second question first. */
const CONFIRM: Partial<Record<OrderStatus, { title: string; body: string }>> = {
  cancelled: {
    title: "Cancel this order?",
    body: "The buyer is told the order won't arrive and is refunded. The items go back into your stock. You can't undo this.",
  },
  returned: {
    title: "Record a return?",
    body: "Do this once the items are back with you. They go back into stock, and the order is taken out of your payouts. You can't undo this.",
  },
};

const back = { to: dashboardRoutes.orders, label: "Orders" };

function Totals({ order }: { order: Order }) {
  const counted = order.status !== "cancelled" && order.status !== "returned";
  const fee = Math.round(order.total * PLATFORM_FEE_RATE);
  const rows: [string, string][] = [
    ["Subtotal", formatNaira(order.subtotal)],
    ...(order.discount > 0
      ? ([
          [
            `Discount${order.couponCode ? ` (${order.couponCode})` : ""}`,
            `−${formatNaira(order.discount)}`,
          ],
        ] as [string, string][])
      : []),
    ["Delivery", formatNaira(order.shippingFee)],
  ];
  return (
    <dl className="space-y-2 border-t border-brand-white-200 pt-4 tabular-nums">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between text-brand-grey">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div className="flex justify-between pt-1 text-lg font-semibold text-brand-black">
        <dt>Total paid</dt>
        <dd>{formatNaira(order.total)}</dd>
      </div>
      {counted && (
        <div className="flex justify-between border-t border-brand-white-200 pt-3 text-sm text-brand-grey">
          <dt>
            You receive, after the {PLATFORM_FEE_RATE * 100}% platform fee
          </dt>
          <dd className="font-medium text-brand-black">
            {formatNaira(order.total - fee)}
          </dd>
        </div>
      )}
    </dl>
  );
}

export default function OrderDetail() {
  const { id } = useParams();
  const order = useOrder(id);
  const update = useUpdateOrderStatus();
  const [confirming, setConfirming] = useState<OrderStatus | null>(null);

  if (order.isPending) {
    return (
      <>
        <PageHeader title="Order" back={back} />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <BlockSkeleton className="h-80" />
          <BlockSkeleton className="h-80" />
        </div>
      </>
    );
  }
  if (order.isError) {
    const missing =
      order.error instanceof ApiError && order.error.status === 404;
    return (
      <>
        <PageHeader title="Order" back={back} />
        {missing ? (
          <div className="rounded-lg border border-brand-white-200">
            <EmptyState
              title="We couldn't find that order"
              body="It may belong to another store, or the link may be wrong."
            />
          </div>
        ) : (
          <QueryError
            what="this order"
            error={order.error}
            onRetry={() => void order.refetch()}
          />
        )}
      </>
    );
  }

  const o = order.data;
  const moves = ORDER_TRANSITIONS[o.status];
  // The step forward is the main action; cancelling or returning is secondary.
  const forward = moves.find((s) => !CONFIRM[s]);
  const others = moves.filter((s) => s !== forward);

  const move = (status: OrderStatus) =>
    update.mutate(
      { id: o.id, status },
      {
        onSuccess: (next) => {
          setConfirming(null);
          toast.success(
            `${next.number} is now ${orderStatusLabel[next.status].toLowerCase()}.`,
          );
        },
        onError: (err) => {
          setConfirming(null);
          toast.error(errorMessage(err));
        },
      },
    );

  const units = o.items.reduce((sum, item) => sum + item.quantity, 0);
  const confirm = confirming ? CONFIRM[confirming] : undefined;

  return (
    <>
      <PageHeader
        title={`Order ${o.number}`}
        back={back}
        meta={
          <StatusChip tone={orderStatusTone[o.status]}>
            {orderStatusLabel[o.status]}
          </StatusChip>
        }
        description={`Placed ${formatDateTime(o.createdAt)} · ${plural(units, "item")}`}
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <div className="min-w-0 space-y-10">
          <section
            aria-labelledby="next-step"
            className="rounded-lg bg-brand-white-400 p-5"
          >
            <h2 id="next-step" className="font-semibold text-brand-black">
              {moves.length ? "Next step" : "Nothing left to do"}
            </h2>
            <p className="mt-1 max-w-prose text-pretty text-brand-grey">
              {nextStepHint[o.status]}
            </p>
            {moves.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {forward && (
                  <Button
                    radius="sm"
                    className={button.primary}
                    isLoading={
                      update.isPending && update.variables?.status === forward
                    }
                    isDisabled={update.isPending}
                    onPress={() => move(forward)}
                  >
                    {transitionLabel[forward]}
                  </Button>
                )}
                {others.map((status) => (
                  <Button
                    key={status}
                    radius="sm"
                    variant="bordered"
                    className={
                      status === "cancelled" ? button.danger : button.outline
                    }
                    isDisabled={update.isPending}
                    onPress={() => setConfirming(status)}
                  >
                    {transitionLabel[status]}
                  </Button>
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="items">
            <h2
              id="items"
              className="mb-3 text-lg font-semibold tracking-tight text-brand-black"
            >
              Items
            </h2>
            <ul className="divide-y divide-brand-white-200 border-t border-brand-white-200">
              {o.items.map((item) => (
                <li
                  key={item.productId}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <Link
                      to={dashboardRoutes.product(item.productId)}
                      className="rounded font-medium text-brand-black underline-offset-4 hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm tabular-nums text-brand-grey">
                      {item.sku} · {item.quantity} ×{" "}
                      {formatNaira(item.unitPrice)}
                    </p>
                  </div>
                  <p className="shrink-0 font-medium tabular-nums text-brand-black">
                    {formatNaira(item.unitPrice * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
            <Totals order={o} />
          </section>
        </div>

        <aside className="space-y-10">
          <section aria-labelledby="customer">
            <h2
              id="customer"
              className="mb-3 text-lg font-semibold tracking-tight text-brand-black"
            >
              Customer
            </h2>
            <div className="space-y-1 border-t border-brand-white-200 pt-4">
              <p className="font-medium text-brand-black">{o.customer.name}</p>
              <p>
                <a
                  href={`mailto:${o.customer.email}`}
                  className="rounded text-brand-grey underline-offset-4 hover:text-brand-black hover:underline"
                >
                  {o.customer.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${o.customer.phone.replace(/\s/g, "")}`}
                  className="rounded tabular-nums text-brand-grey underline-offset-4 hover:text-brand-black hover:underline"
                >
                  {o.customer.phone}
                </a>
              </p>
            </div>
            <h3 className="mt-5 text-sm font-medium text-brand-black">
              Deliver to
            </h3>
            <p className="mt-1 text-pretty text-brand-grey">
              {o.customer.address}
              <br />
              {o.customer.city}
            </p>
          </section>

          <section aria-labelledby="history">
            <h2
              id="history"
              className="mb-3 text-lg font-semibold tracking-tight text-brand-black"
            >
              History
            </h2>
            <ol className="border-t border-brand-white-200 pt-4">
              {[...o.timeline].reverse().map((step, i) => (
                <li
                  key={`${step.status}-${step.at}`}
                  className="relative flex gap-3 pb-5 last:pb-0"
                >
                  {i < o.timeline.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute left-[5px] top-4 h-full w-px bg-brand-white-200"
                    />
                  )}
                  <span
                    aria-hidden
                    className={`relative mt-1.5 size-[11px] shrink-0 rounded-full border-2 ${
                      i === 0
                        ? "border-brand-black3 bg-brand-black3"
                        : "border-brand-white-200 bg-brand-white-100"
                    }`}
                  />
                  <div>
                    <p className="font-medium text-brand-black">
                      {orderStatusLabel[step.status]}
                    </p>
                    <p className="text-sm tabular-nums text-brand-grey">
                      {formatDateTime(step.at)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </aside>
      </div>

      <ConfirmDialog
        isOpen={Boolean(confirm)}
        title={confirm?.title ?? ""}
        body={confirm?.body}
        confirmLabel={confirming ? transitionLabel[confirming] : ""}
        isDestructive={confirming === "cancelled"}
        isLoading={update.isPending}
        onConfirm={() => confirming && move(confirming)}
        onClose={() => setConfirming(null)}
      />
    </>
  );
}
