import { HttpResponse, http } from "msw";
import { ORDER_TRANSITIONS, OrderStatus } from "@/api/contracts";
import { db } from "../db";
import {
  api,
  error,
  paginate,
  readJson,
  requireApprovedStore,
  requireUser,
  route,
} from "../http";

export const orderHandlers = [
  http.get(
    api("/orders"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const url = new URL(request.url);
      const search = url.searchParams.get("search")?.trim().toLowerCase();
      const status = OrderStatus.safeParse(url.searchParams.get("status"));
      const from = url.searchParams.get("from");
      const to = url.searchParams.get("to");

      const items = db.state.orders
        .filter((o) => o.vendorId === user.id)
        .filter((o) => !status.success || o.status === status.data)
        .filter((o) => !from || o.createdAt >= from)
        .filter((o) => !to || o.createdAt <= to)
        .filter(
          (o) =>
            !search ||
            o.number.toLowerCase().includes(search) ||
            o.customer.name.toLowerCase().includes(search) ||
            o.customer.email.includes(search),
        )
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      return HttpResponse.json(paginate(items, url));
    }),
  ),

  http.get(
    api("/orders/counts"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const counts = Object.fromEntries(
        OrderStatus.options.map((status) => [status, 0]),
      );
      for (const order of db.state.orders) {
        if (order.vendorId === user.id) counts[order.status] += 1;
      }
      return HttpResponse.json(counts);
    }),
  ),

  http.get(
    api("/orders/:id"),
    route(({ request, params }) => {
      const user = requireUser(request);
      const order = db.state.orders.find(
        (o) => o.id === params.id && o.vendorId === user.id,
      );
      if (!order) return error(404, "Order not found.");
      return HttpResponse.json(order);
    }),
  ),

  http.patch(
    api("/orders/:id/status"),
    route(async ({ request, params }) => {
      const user = requireUser(request);
      const order = db.state.orders.find(
        (o) => o.id === params.id && o.vendorId === user.id,
      );
      if (!order) return error(404, "Order not found.");

      const next = OrderStatus.safeParse(
        (await readJson<{ status: unknown }>(request)).status,
      );
      if (!next.success) return error(422, "Unknown order status.");
      if (!ORDER_TRANSITIONS[order.status].includes(next.data)) {
        return error(
          409,
          `A ${order.status} order can't be marked ${next.data}.`,
          { code: "invalid_transition" },
        );
      }

      // Cancelled and returned items go back into stock.
      if (next.data === "cancelled" || next.data === "returned") {
        for (const item of order.items) {
          const product = db.state.products.find(
            (p) => p.id === item.productId,
          );
          if (product) product.stock += item.quantity;
        }
      }

      const now = new Date().toISOString();
      order.status = next.data;
      order.timeline.push({ status: next.data, at: now });
      order.updatedAt = now;
      db.commit();
      return HttpResponse.json(order);
    }),
  ),
];
