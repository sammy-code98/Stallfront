import { useState } from "react";
import { LuLandmark, LuWallet } from "react-icons/lu";
import { PLATFORM_FEE_RATE, type Payout, type Range } from "@/api/contracts";
import {
  useFinancialSummary,
  usePayoutAccount,
  usePayouts,
} from "@/api/queries";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import QueryError from "@/components/Dashboard/ui/QueryError";
import RangePicker from "@/components/Dashboard/ui/RangePicker";
import Section from "@/components/Dashboard/ui/Section";
import {
  BlockSkeleton,
  ListSkeleton,
} from "@/components/Dashboard/ui/Skeleton";
import StatusChip from "@/components/Dashboard/ui/StatusChip";
import { formatDate, formatNaira, plural } from "@/utils/format";
import SalesChart from "@/components/Dashboard/ui/SalesChart";

const FEE_PERCENT = PLATFORM_FEE_RATE * 100;

function payoutDay(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function period(payout: Payout) {
  const start = new Date(payout.periodStart);
  const end = new Date(payout.periodEnd);
  const sameMonth = start.getMonth() === end.getMonth();
  const day = (d: Date, withMonth: boolean) =>
    d.toLocaleDateString("en-GB", {
      day: "numeric",
      ...(withMonth && { month: "short" }),
    });
  return `${day(start, !sameMonth)} – ${day(end, true)}`;
}

function NextPayout() {
  const summary = useFinancialSummary("7d");
  const account = usePayoutAccount();
  const s = summary.data;

  return (
    <section
      aria-labelledby="next-payout"
      className="grid gap-6 rounded-lg bg-brand-black3 p-6 text-brand-white-100 md:grid-cols-[1fr_auto] md:items-end md:p-8"
    >
      <div>
        <h2 id="next-payout" className="text-brand-white-100/80">
          Next payout
        </h2>
        {summary.isPending ? (
          <div className="mt-2 h-12 w-48 motion-safe:animate-pulse rounded bg-brand-white-100/10" />
        ) : s && s.pendingBalance > 0 && s.nextPayoutDate ? (
          <>
            <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight md:text-5xl">
              {formatNaira(s.pendingBalance)}
            </p>
            <p className="mt-2 text-brand-white-100/80">
              Arrives {payoutDay(s.nextPayoutDate)}, after the {FEE_PERCENT}%
              platform fee.
            </p>
          </>
        ) : (
          <>
            <p className="mt-1 text-4xl font-semibold tabular-nums tracking-tight md:text-5xl">
              {formatNaira(0)}
            </p>
            <p className="mt-2 text-brand-white-100/80">
              Nothing waiting yet. Delivered orders are added here.
            </p>
          </>
        )}
      </div>
      <div className="flex items-center gap-3 rounded-md bg-brand-white-100/[0.06] px-4 py-3">
        <LuLandmark
          aria-hidden
          className="size-5 shrink-0 text-brand-white-100/80"
        />
        {account.data ? (
          <div className="text-sm">
            <p className="font-medium">
              {account.data.bankName} ····{account.data.accountNumberLast4}
            </p>
            <p className="text-brand-white-100/60">
              {account.data.accountName}
            </p>
          </div>
        ) : (
          <p className="text-sm text-brand-white-100/60">
            {account.isPending
              ? "Loading account…"
              : "No payout account on file"}
          </p>
        )}
      </div>
    </section>
  );
}

function Earnings() {
  const [range, setRange] = useState<Range>("30d");
  const summary = useFinancialSummary(range);
  const s = summary.data;

  return (
    <Section
      title="Earnings"
      description={`Sales by the day orders were placed. Cancelled orders aren't counted; returns are taken off.`}
      actions={<RangePicker value={range} onChange={setRange} />}
    >
      {summary.isPending ? (
        <BlockSkeleton className="h-56" />
      ) : summary.isError ? (
        <QueryError
          what="your earnings"
          error={summary.error}
          onRetry={() => void summary.refetch()}
        />
      ) : (
        s && (
          <div
            className={`grid gap-8 transition-opacity lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12 ${summary.isPlaceholderData ? "opacity-60" : ""}`}
          >
            <SalesChart series={s.series} />
            <dl className="space-y-3 self-start tabular-nums">
              <div className="flex justify-between gap-4">
                <dt className="text-brand-grey">Sales</dt>
                <dd className="text-brand-black">
                  {formatNaira(s.grossSales)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-brand-grey">Returns</dt>
                <dd className="text-brand-black">
                  {s.refunds > 0
                    ? `−${formatNaira(s.refunds)}`
                    : formatNaira(0)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-brand-grey">
                  Platform fee ({FEE_PERCENT}%)
                </dt>
                <dd className="text-brand-black">−{formatNaira(s.fees)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-brand-white-200 pt-3 text-lg font-semibold">
                <dt className="text-brand-black">You earned</dt>
                <dd className="text-brand-black">
                  {formatNaira(s.netEarnings)}
                </dd>
              </div>
            </dl>
          </div>
        )
      )}
    </Section>
  );
}

function History() {
  const payouts = usePayouts();
  return (
    <Section
      title="Payout history"
      description="Every Tuesday we pay out the orders delivered the week before."
    >
      {payouts.isPending ? (
        <ListSkeleton rows={4} />
      ) : payouts.isError ? (
        <QueryError
          what="your payouts"
          error={payouts.error}
          onRetry={() => void payouts.refetch()}
        />
      ) : payouts.data.length === 0 ? (
        <div className="rounded-lg border border-brand-white-200">
          <EmptyState
            icon={<LuWallet />}
            title="No payouts yet"
            body="Your first payout goes out the Tuesday after your first order is delivered."
          />
        </div>
      ) : (
        <>
          <table className="hidden w-full text-left md:table">
            <thead>
              <tr className="border-b border-brand-white-200 text-sm text-brand-grey">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Week
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Reference
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Orders
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Fee
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Paid to you
                </th>
                <th scope="col" className="py-3 pl-4 font-medium">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-white-200 tabular-nums">
              {payouts.data.map((p) => (
                <tr key={p.id}>
                  <td className="whitespace-nowrap py-3.5 pr-4 text-brand-black">
                    {period(p)}
                  </td>
                  <td className="px-4 py-3.5 text-brand-grey">{p.reference}</td>
                  <td className="px-4 py-3.5 text-right text-brand-grey">
                    {p.orderCount}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right text-brand-grey">
                    {formatNaira(p.fees)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-medium text-brand-black">
                    {formatNaira(p.amount)}
                  </td>
                  <td className="py-3.5 pl-4">
                    {p.status === "paid" ? (
                      <StatusChip tone="success">
                        {`Paid ${formatDate(p.paidAt!)}`}
                      </StatusChip>
                    ) : (
                      <StatusChip tone="info">Scheduled</StatusChip>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="divide-y divide-brand-white-200 border-y border-brand-white-200 md:hidden">
            {payouts.data.map((p) => (
              <li key={p.id} className="py-4 tabular-nums">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-brand-black">
                    {period(p)}
                  </span>
                  <span className="font-medium text-brand-black">
                    {formatNaira(p.amount)}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-3 text-sm text-brand-grey">
                  <span>
                    {plural(p.orderCount, "order")} · {formatNaira(p.fees)} fee
                  </span>
                  <span>
                    {p.status === "paid"
                      ? `Paid ${formatDate(p.paidAt!)}`
                      : "Scheduled"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  );
}

export default function PayoutsPage() {
  return (
    <>
      <PageHeader
        title="Payouts"
        description={`What you've earned and when it reaches your bank. Delivered orders are paid out weekly, less the ${FEE_PERCENT}% platform fee.`}
      />
      <div className="space-y-10">
        <NextPayout />
        <div>
          <Earnings />
          <History />
        </div>
      </div>
    </>
  );
}
