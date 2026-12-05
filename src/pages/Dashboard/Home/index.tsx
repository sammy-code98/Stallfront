import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@heroui/react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import type { DashboardSummary, Range, Store, User } from "@/api/contracts";
import {
  useDashboardSummary,
  useFinancialSummary,
  useMe,
  useOrderCounts,
  useProducts,
  useStore,
} from "@/api/queries";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import QueryError from "@/components/Dashboard/ui/QueryError";
import RangePicker from "@/components/Dashboard/ui/RangePicker";
import SalesChart from "@/components/Dashboard/ui/SalesChart";
import Section from "@/components/Dashboard/ui/Section";
import { BlockSkeleton } from "@/components/Dashboard/ui/Skeleton";
import StatusChip from "@/components/Dashboard/ui/StatusChip";
import { button } from "@/components/Dashboard/ui/styles";
import { dashboardRoutes } from "@/types/routes";
import { formatDay, formatNaira, plural } from "@/utils/format";
import { orderStatusLabel, orderStatusTone } from "../Orders/status";
import { ProductThumb, StockLevel } from "../Products/shared";

function greeting(now = new Date()) {
  const hour = now.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const today = () =>
  new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

/* ─── Under review ─────────────────────────────────────────────────────── */

function UnderReview({ user, store }: { user: User; store: Store }) {
  const steps = [
    { label: "Details submitted", done: true },
    { label: "We check your identity and store", done: false, current: true },
    { label: "Your store opens for orders", done: false },
  ];
  return (
    <>
      <PageHeader title={`Welcome, ${user.firstName}`} description={today()} />
      <div className="max-w-2xl">
        <section
          aria-labelledby="review-title"
          className="mb-10 rounded-lg bg-brand-black3 p-6 text-brand-white-100 md:p-8"
        >
          <h2
            id="review-title"
            className="text-balance text-2xl font-semibold tracking-tight"
          >
            {store.name || "Your store"} is under review
          </h2>
          <p className="mt-2 max-w-prose text-pretty text-brand-white-100/80">
            We're checking your details. Once you're approved you can add
            products and take orders. In this demo, approval takes about 30
            seconds and this page updates by itself.
          </p>
          <ol className="mt-6 space-y-3">
            {steps.map((step) => (
              <li key={step.label} className="flex items-center gap-3">
                {step.done ? (
                  <span className="flex size-6 items-center justify-center rounded-full bg-brand-white-100 text-brand-black3">
                    <LuCheck aria-hidden className="size-3.5" />
                  </span>
                ) : (
                  <span
                    className={`size-6 rounded-full border-2 ${step.current ? "border-brand-primary-100 motion-safe:animate-pulse" : "border-brand-white-100/25"}`}
                  />
                )}
                <span
                  className={
                    step.done || step.current
                      ? "text-brand-white-100"
                      : "text-brand-white-100/60"
                  }
                >
                  {step.label}
                  {step.done && <span className="sr-only"> (done)</span>}
                  {step.current && (
                    <span className="sr-only"> (in progress)</span>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <Section title="While you wait" id="wait">
          <ul className="divide-y divide-brand-white-200 border-y border-brand-white-200">
            <li className="py-4">
              <Link
                to={dashboardRoutes.settings}
                className="group flex items-center justify-between gap-4"
              >
                <span>
                  <span className="block font-medium text-brand-black">
                    Check your store details
                  </span>
                  <span className="text-brand-grey">
                    Your logo, name and description are what buyers see first.
                  </span>
                </span>
                <LuArrowRight
                  aria-hidden
                  className="size-5 shrink-0 text-brand-grey group-hover:text-brand-black"
                />
              </Link>
            </li>
            <li className="py-4">
              <a
                href="mailto:support@stallfront.app"
                className="group flex items-center justify-between gap-4"
              >
                <span>
                  <span className="block font-medium text-brand-black">
                    Taking too long?
                  </span>
                  <span className="text-brand-grey">
                    Email support@stallfront.app and we'll look into it.
                  </span>
                </span>
                <LuArrowRight
                  aria-hidden
                  className="size-5 shrink-0 text-brand-grey group-hover:text-brand-black"
                />
              </a>
            </li>
          </ul>
        </Section>
      </div>
    </>
  );
}

/* ─── First steps for a new store ──────────────────────────────────────── */

function GetStarted({ user }: { user: User }) {
  const navigate = useNavigate();
  const steps = [
    {
      title: "Add your first product",
      body: "A name, a price, a photo and how many you have.",
      to: dashboardRoutes.newProduct,
    },
    {
      title: "Check your store details",
      body: "Your logo and description are what buyers see first.",
      to: dashboardRoutes.settings,
    },
    {
      title: "Create a welcome coupon",
      body: "A small discount helps first-time buyers take a chance on you.",
      to: dashboardRoutes.promotions,
    },
  ];
  return (
    <>
      <PageHeader
        title={`Your store is open, ${user.firstName}`}
        description="You're approved. Three things to do before your first order."
        actions={
          <Button
            radius="sm"
            className={button.primary}
            onPress={() => navigate(dashboardRoutes.newProduct)}
          >
            Add a product
          </Button>
        }
      />
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((step, i) => (
          <li key={step.title} className="border-t border-brand-black/15 pt-5">
            <span className="text-sm font-medium tabular-nums text-brand-grey">
              Step {i + 1}
            </span>
            <h2 className="mt-2 text-xl font-semibold tracking-tight">
              <Link
                to={step.to}
                className="rounded underline-offset-4 hover:underline"
              >
                {step.title}
              </Link>
            </h2>
            <p className="mt-1 text-pretty text-brand-grey">{step.body}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

/* ─── Running store ────────────────────────────────────────────────────── */

function ToDo({ lowStock }: { lowStock: number }) {
  const counts = useOrderCounts();
  const money = useFinancialSummary("7d");
  const pending = counts.data?.pending ?? 0;
  const processing = counts.data?.processing ?? 0;
  const payout = money.data;

  const items = [
    {
      value: pending.toLocaleString(),
      label: pending === 1 ? "new order to accept" : "new orders to accept",
      to: `${dashboardRoutes.orders}?status=pending`,
      urgent: pending > 0,
    },
    {
      value: processing.toLocaleString(),
      label: processing === 1 ? "order to ship" : "orders to ship",
      to: `${dashboardRoutes.orders}?status=processing`,
      urgent: false,
    },
    {
      value: lowStock.toLocaleString(),
      label: lowStock === 1 ? "product running low" : "products running low",
      to: `${dashboardRoutes.products}?stock=low`,
      urgent: false,
    },
    {
      value: payout ? formatNaira(payout.pendingBalance) : "…",
      label: payout?.nextPayoutDate
        ? `next payout, ${formatDay(payout.nextPayoutDate)}`
        : "waiting to be paid out",
      to: dashboardRoutes.payouts,
      urgent: false,
    },
  ];

  return (
    <section aria-label="To do">
      <ul className="grid grid-cols-2 border-y border-brand-white-200 lg:grid-cols-4">
        {items.map((item, i) => (
          <li
            key={item.to}
            className={`border-brand-white-200 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <Link
              to={item.to}
              className="group flex h-full flex-col gap-1 p-4 transition-colors hover:bg-brand-white-400 lg:p-5"
            >
              <span className="flex items-center gap-2 text-2xl font-semibold tabular-nums tracking-tight text-brand-black">
                {item.urgent && (
                  <span
                    aria-hidden
                    className="size-2 rounded-full bg-brand-red"
                  />
                )}
                {item.value}
              </span>
              <span className="flex items-center justify-between gap-2 text-sm text-brand-grey group-hover:text-brand-black">
                {item.label}
                <LuArrowRight aria-hidden className="size-4 shrink-0" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function change(value: number | null) {
  if (value === null) return null;
  const pct = Math.round(value * 100);
  if (pct === 0) return "same as the period before";
  return `${pct > 0 ? "up" : "down"} ${Math.abs(pct)}% on the period before`;
}

function Sales({
  summary,
  range,
  onRange,
}: {
  summary: DashboardSummary;
  range: Range;
  onRange: (r: Range) => void;
}) {
  const facts = [
    {
      label: "Sales",
      value: formatNaira(summary.revenue),
      note: change(summary.revenueChange),
    },
    {
      label: "Orders",
      value: summary.orders.toLocaleString(),
      note: change(summary.ordersChange),
    },
    {
      label: "Average order",
      value: formatNaira(summary.averageOrderValue),
      note: null,
    },
  ];
  return (
    <Section
      id="sales"
      title="Sales"
      description="Cancelled and returned orders aren't counted."
      actions={<RangePicker value={range} onChange={onRange} />}
    >
      <dl className="mb-6 flex flex-wrap gap-x-10 gap-y-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="text-sm text-brand-grey">{f.label}</dt>
            <dd className="text-2xl font-semibold tabular-nums tracking-tight text-brand-black">
              {f.value}
            </dd>
            {f.note && <dd className="text-sm text-brand-grey">{f.note}</dd>}
          </div>
        ))}
      </dl>
      <SalesChart series={summary.series} />
    </Section>
  );
}

function SideList({
  title,
  link,
  children,
  empty,
}: {
  title: string;
  link: { to: string; label: string };
  children: React.ReactNode[];
  empty: string;
}) {
  return (
    <section>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight text-brand-black">
          {title}
        </h2>
        <Link
          to={link.to}
          className="rounded text-sm font-medium text-brand-grey underline-offset-4 hover:text-brand-black hover:underline"
        >
          {link.label}
        </Link>
      </div>
      {children.length ? (
        <ul className="divide-y divide-brand-white-200 border-t border-brand-white-200">
          {children}
        </ul>
      ) : (
        <p className="border-t border-brand-white-200 py-4 text-brand-grey">
          {empty}
        </p>
      )}
    </section>
  );
}

function Running({ user }: { user: User }) {
  const [range, setRange] = useState<Range>("30d");
  const summary = useDashboardSummary(range);
  const catalogue = useProducts({ pageSize: 1 });
  const lowStock = useProducts({ lowStock: true, pageSize: 1 });

  if (catalogue.data?.total === 0) return <GetStarted user={user} />;

  const s = summary.data;
  return (
    <>
      <PageHeader
        title={`${greeting()}, ${user.firstName}`}
        description={today()}
      />
      <div className="space-y-10">
        <ToDo lowStock={lowStock.data?.total ?? 0} />

        {summary.isPending ? (
          <BlockSkeleton className="h-80" />
        ) : summary.isError ? (
          <QueryError
            what="your sales"
            error={summary.error}
            onRetry={() => void summary.refetch()}
          />
        ) : (
          s && (
            <div
              className={`space-y-10 transition-opacity ${summary.isPlaceholderData ? "opacity-60" : ""}`}
            >
              <Sales summary={s} range={range} onRange={setRange} />

              <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
                <SideList
                  title="Latest orders"
                  link={{ to: dashboardRoutes.orders, label: "All orders" }}
                  empty="No orders yet."
                >
                  {s.recentOrders.map((o) => (
                    <li key={o.id}>
                      <Link
                        to={dashboardRoutes.order(o.id)}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-brand-black">
                            {o.customer.name}
                          </span>
                          <span className="text-sm text-brand-grey">
                            {o.number} · {formatDay(o.createdAt)}
                          </span>
                        </span>
                        <span className="flex shrink-0 flex-col items-end gap-1">
                          <span className="font-medium tabular-nums text-brand-black">
                            {formatNaira(o.total)}
                          </span>
                          <StatusChip tone={orderStatusTone[o.status]}>
                            {orderStatusLabel[o.status]}
                          </StatusChip>
                        </span>
                      </Link>
                    </li>
                  ))}
                </SideList>

                <div className="space-y-10">
                  <SideList
                    title="Best sellers"
                    link={{
                      to: dashboardRoutes.products,
                      label: "All products",
                    }}
                    empty="Nothing sold in this period."
                  >
                    {s.topSelling.map(({ product, unitsSold, revenue }) => (
                      <li key={product.id}>
                        <Link
                          to={dashboardRoutes.product(product.id)}
                          className="flex items-center gap-3 py-3"
                        >
                          <ProductThumb product={product} size="size-10" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium text-brand-black">
                              {product.name}
                            </span>
                            <span className="text-sm tabular-nums text-brand-grey">
                              {plural(unitsSold, "sold", "sold")}
                            </span>
                          </span>
                          <span className="shrink-0 font-medium tabular-nums text-brand-black">
                            {formatNaira(revenue)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </SideList>

                  <SideList
                    title="Running low"
                    link={{
                      to: `${dashboardRoutes.products}?stock=low`,
                      label: "Restock",
                    }}
                    empty="Everything is well stocked."
                  >
                    {s.lowStock.map((product) => (
                      <li key={product.id}>
                        <Link
                          to={dashboardRoutes.product(product.id)}
                          className="flex items-center gap-3 py-3"
                        >
                          <ProductThumb product={product} size="size-10" />
                          <span className="min-w-0 flex-1 truncate font-medium text-brand-black">
                            {product.name}
                          </span>
                          <span className="shrink-0 text-sm">
                            <StockLevel product={product} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </SideList>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </>
  );
}

export default function DashboardHome() {
  // The route guard has loaded both before this page renders.
  const { data: user } = useMe();
  const { data: store } = useStore();
  if (!user || !store) return null;
  return store.status === "approved" ? (
    <Running user={user} />
  ) : (
    <UnderReview user={user} store={store} />
  );
}
