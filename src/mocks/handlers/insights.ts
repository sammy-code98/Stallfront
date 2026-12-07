import { HttpResponse, http } from "msw";
import {
  PLATFORM_FEE_RATE,
  Range,
  type Order,
  type SalesPoint,
} from "@/api/contracts";
import { db, resetDemoData } from "../db";
import { api, error, requireApprovedStore, requireUser, route } from "../http";
import { isLowStock } from "./products";

const DAY = 86_400_000;
const RANGE_DAYS: Record<Range, number> = { "7d": 7, "30d": 30, "90d": 90 };

/** Orders that count as sales: everything except cancelled or returned. */
const counts = (o: Order) =>
  o.status !== "cancelled" && o.status !== "returned";

const dayKey = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function startOfDay(ms: number) {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function windowFor(range: Range, now: number) {
  const days = RANGE_DAYS[range];
  const start = startOfDay(now) - (days - 1) * DAY;
  return { start, end: now, prevStart: start - days * DAY, days };
}

function inWindow(orders: Order[], start: number, end: number) {
  return orders.filter((o) => {
    const t = Date.parse(o.createdAt);
    return t >= start && t <= end;
  });
}

function dailySeries(
  orders: Order[],
  start: number,
  days: number,
): SalesPoint[] {
  const buckets = new Map<string, SalesPoint>();
  for (let i = 0; i < days; i++) {
    const key = dayKey(start + i * DAY);
    buckets.set(key, { date: key, revenue: 0, orders: 0 });
  }
  for (const order of orders.filter(counts)) {
    const bucket = buckets.get(dayKey(Date.parse(order.createdAt)));
    if (bucket) {
      bucket.revenue += order.total;
      bucket.orders += 1;
    }
  }
  return [...buckets.values()];
}

const change = (current: number, previous: number) =>
  previous === 0 ? null : (current - previous) / previous;

const sum = (orders: Order[]) => orders.reduce((s, o) => s + o.total, 0);

function parseRange(request: Request): Range {
  const parsed = Range.safeParse(
    new URL(request.url).searchParams.get("range"),
  );
  return parsed.success ? parsed.data : "30d";
}

export const insightHandlers = [
  http.get(
    api("/dashboard/summary"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const range = parseRange(request);
      const now = Date.now();
      const { start, end, prevStart, days } = windowFor(range, now);

      const mine = db.state.orders.filter((o) => o.vendorId === user.id);
      const current = inWindow(mine, start, end);
      const previous = inWindow(mine, prevStart, start - 1);
      const currentSales = current.filter(counts);
      const previousSales = previous.filter(counts);
      const revenue = sum(currentSales);

      const units = new Map<string, { unitsSold: number; revenue: number }>();
      for (const order of currentSales) {
        for (const item of order.items) {
          const entry = units.get(item.productId) ?? {
            unitsSold: 0,
            revenue: 0,
          };
          entry.unitsSold += item.quantity;
          entry.revenue += item.unitPrice * item.quantity;
          units.set(item.productId, entry);
        }
      }
      const products = db.state.products.filter((p) => p.vendorId === user.id);
      const topSelling = [...units.entries()]
        .sort((a, b) => b[1].unitsSold - a[1].unitsSold)
        .slice(0, 5)
        .flatMap(([productId, stats]) => {
          const product = products.find((p) => p.id === productId);
          return product ? [{ product, ...stats }] : [];
        });

      return HttpResponse.json({
        range,
        revenue,
        revenueChange: change(revenue, sum(previousSales)),
        orders: currentSales.length,
        ordersChange: change(currentSales.length, previousSales.length),
        averageOrderValue: currentSales.length
          ? Math.round(revenue / currentSales.length)
          : 0,
        pendingOrders: mine.filter(
          (o) => o.status === "pending" || o.status === "processing",
        ).length,
        series: dailySeries(current, start, days),
        topSelling,
        lowStock: products
          .filter(isLowStock)
          .sort((a, b) => a.stock - b.stock)
          .slice(0, 5),
        recentOrders: [...mine]
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
          .slice(0, 5),
      });
    }),
  ),

  http.get(
    api("/financials/summary"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const range = parseRange(request);
      const now = Date.now();
      const { start, end, days } = windowFor(range, now);

      const mine = db.state.orders.filter((o) => o.vendorId === user.id);
      const current = inWindow(mine, start, end);
      const grossSales = sum(current.filter((o) => o.status !== "cancelled"));
      const refunds = sum(current.filter((o) => o.status === "returned"));
      const fees = Math.round((grossSales - refunds) * PLATFORM_FEE_RATE);

      // Delivered orders not yet covered by a paid payout.
      const paid = db.state.payouts.filter(
        (p) => p.vendorId === user.id && p.status === "paid",
      );
      const paidThrough = paid.reduce(
        (latest, p) => Math.max(latest, Date.parse(p.periodEnd)),
        0,
      );
      const unpaid = sum(
        mine.filter(
          (o) =>
            o.status === "delivered" && Date.parse(o.createdAt) > paidThrough,
        ),
      );

      // Payouts run on Tuesdays at 10:00 for the week before.
      const next = new Date(now);
      next.setHours(10, 0, 0, 0);
      next.setDate(next.getDate() + ((9 - next.getDay()) % 7 || 7));

      return HttpResponse.json({
        range,
        grossSales,
        refunds,
        fees,
        netEarnings: grossSales - refunds - fees,
        pendingBalance: unpaid - Math.round(unpaid * PLATFORM_FEE_RATE),
        nextPayoutDate: unpaid > 0 ? next.toISOString() : null,
        series: dailySeries(current, start, days),
      });
    }),
  ),

  http.get(
    api("/payouts"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      return HttpResponse.json(
        db.state.payouts
          .filter((p) => p.vendorId === user.id)
          .sort((a, b) => b.periodStart.localeCompare(a.periodStart)),
      );
    }),
  ),

  http.post(
    api("/demo/reset"),
    route(async ({ request }) => {
      const user = requireUser(request);
      if (!user.isDemo) {
        throw error(403, "Only the demo store can be reset.");
      }
      await resetDemoData();
      return HttpResponse.json({ ok: true });
    }),
  ),
];
