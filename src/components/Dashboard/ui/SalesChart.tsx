import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { SalesPoint } from "@/api/contracts";
import { formatNaira } from "@/utils/format";

const shortDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
  });

/** ₦1.2m, ₦850k: short enough for an axis. */
function compactNaira(kobo: number) {
  const naira = kobo / 100;
  if (naira >= 1_000_000) return `₦${(naira / 1_000_000).toFixed(1)}m`;
  if (naira >= 1_000) return `₦${Math.round(naira / 1_000)}k`;
  return `₦${naira}`;
}

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: SalesPoint }[];
}) {
  const point = payload?.[0]?.payload;
  if (!active || !point) return null;
  return (
    <div className="rounded-md border border-brand-white-200 bg-brand-white-100 px-3 py-2 text-sm shadow-[0_4px_16px_rgba(2,6,23,0.08)]">
      <p className="text-brand-grey">{shortDate(point.date)}</p>
      <p className="font-semibold tabular-nums text-brand-black">
        {formatNaira(point.revenue)}
      </p>
      <p className="tabular-nums text-brand-grey">
        {point.orders} {point.orders === 1 ? "order" : "orders"}
      </p>
    </div>
  );
}

/** Daily sales as bars: one series, so no legend; the heading names it. */
export default function SalesChart({ series }: { series: SalesPoint[] }) {
  const total = series.reduce((sum, p) => sum + p.revenue, 0);
  return (
    <figure>
      <div
        className="h-56 [&_.recharts-surface:focus]:outline-none"
        role="img"
        aria-label={`Daily sales over ${series.length} days, ${formatNaira(total)} in total`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={series}
            margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
            barCategoryGap={series.length > 40 ? 1 : 2}
          >
            <CartesianGrid vertical={false} stroke="#EDEDED" />
            <XAxis
              dataKey="date"
              tickFormatter={shortDate}
              tickLine={false}
              axisLine={{ stroke: "#E2E2E2" }}
              tick={{ fill: "#475569", fontSize: 12 }}
              minTickGap={24}
            />
            <YAxis
              tickFormatter={compactNaira}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#475569", fontSize: 12 }}
              width={52}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{ fill: "#F5F7F9" }}
              isAnimationActive={false}
            />
            <Bar
              dataKey="revenue"
              fill="#020617"
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">
        Daily sales, from {series[0] && shortDate(series[0].date)} to{" "}
        {series.at(-1) && shortDate(series.at(-1)!.date)}.
      </figcaption>
    </figure>
  );
}
