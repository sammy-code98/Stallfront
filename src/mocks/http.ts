/**
 * Helpers shared by the mock handlers: realistic latency, optional "chaos"
 * failures, auth, errors, and pagination.
 */
import { HttpResponse, delay, type HttpResponseResolver } from "msw";
import type { ZodError } from "zod";
import { API_BASE_URL } from "@/api/client";
import type { Store } from "@/api/contracts";
import { db, type UserRecord } from "./db";

export const api = (path: string) => `${API_BASE_URL}${path}`;

/** A new store is approved this long after the seller submits it. */
export const APPROVAL_DELAY_MS = 30_000;
/** A new seller's first order arrives this long after their first live product. */
export const FIRST_ORDER_DELAY_MS = 20_000;

/** Set `localStorage["sf:fast"] = "1"` to shorten both waits to two
 *  seconds; the end-to-end test uses it. */
function demoDelay(ms: number) {
  const fast =
    typeof localStorage !== "undefined" &&
    localStorage.getItem("sf:fast") === "1";
  return fast ? 2_000 : ms;
}
const CODE_TTL_MS = 10 * 60_000;

export const settings = {
  /** Off in tests so they run fast. */
  latency: true,
};

/** Set `localStorage["sf:chaos"] = "1"` to make 15% of requests fail. */
function chaosEnabled() {
  return (
    typeof localStorage !== "undefined" &&
    localStorage.getItem("sf:chaos") === "1"
  );
}

export function error(
  status: number,
  message: string,
  extra: { code?: string; fieldErrors?: Record<string, string> } = {},
) {
  return HttpResponse.json({ message, ...extra }, { status });
}

export function validationError(zodError: ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of zodError.issues) {
    const key = issue.path.join(".") || "_";
    fieldErrors[key] ??= issue.message;
  }
  return error(422, "Some fields need attention.", {
    code: "validation",
    fieldErrors,
  });
}

/**
 * Wraps a resolver with latency and chaos, and turns a thrown Response
 * (from `requireUser` and friends) into the reply.
 */
export function route(resolver: HttpResponseResolver): HttpResponseResolver {
  return async (info) => {
    if (settings.latency) await delay(200 + Math.random() * 400);
    if (chaosEnabled() && Math.random() < 0.15) {
      return error(503, "The server is busy. Please try again.", {
        code: "chaos",
      });
    }
    try {
      return await resolver(info);
    } catch (thrown) {
      if (thrown instanceof Response) return thrown;
      console.error("[mock api]", thrown);
      return error(500, "Something went wrong on our side.");
    } finally {
      await db.flush();
    }
  };
}

export async function readJson<T = Record<string, unknown>>(
  request: Request,
): Promise<T> {
  try {
    return (await request.json()) as T;
  } catch {
    throw error(400, "Request body must be JSON.");
  }
}

export function requireUser(request: Request): UserRecord {
  const token = request.headers.get("Authorization")?.replace(/^Bearer /, "");
  const userId = token ? db.state.sessions[token] : undefined;
  const user = userId && db.state.users.find((u) => u.id === userId);
  if (!user) throw error(401, "Your session has ended. Please log in again.");
  return user;
}

/** Applies the timed approval lazily whenever a store is read. */
export function refreshStoreStatus(store: Store, now = Date.now()) {
  if (
    store.status === "under_review" &&
    store.submittedAt &&
    now - Date.parse(store.submittedAt) >= demoDelay(APPROVAL_DELAY_MS)
  ) {
    store.status = "approved";
    store.approvedAt = new Date(now).toISOString();
    db.commit();
  }
  return store;
}

export function requireStore(user: UserRecord): Store {
  const store = db.state.stores.find((s) => s.vendorId === user.id);
  if (!store) throw error(404, "Store not found.");
  return refreshStoreStatus(store);
}

/** Catalogue, orders and money endpoints need an approved store. */
export function requireApprovedStore(user: UserRecord): Store {
  const store = requireStore(user);
  if (store.status !== "approved") {
    throw error(403, "Your store is still under review.", {
      code: "store_not_approved",
    });
  }
  deliverFirstOrder(user);
  return store;
}

/**
 * Sends a new seller their first order a little while after their first
 * product goes live, so a fresh account can try fulfilment end to end.
 * Applied lazily, like approval. The demo store has its own orders.
 */
export function deliverFirstOrder(user: UserRecord, now = Date.now()) {
  if (user.isDemo) return;
  if (db.state.orders.some((o) => o.vendorId === user.id)) return;
  const product = db.state.products
    .filter((p) => p.vendorId === user.id && p.status === "active")
    .filter((p) => p.stock > 0)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
  if (
    !product ||
    now - Date.parse(product.createdAt) < demoDelay(FIRST_ORDER_DELAY_MS)
  ) {
    return;
  }

  const at = new Date(now).toISOString();
  const shippingFee = 2_500_00;
  const number = db.state.nextOrderNumber++;
  db.state.orders.push({
    id: `ord_${number}`,
    number: `SF-${number}`,
    vendorId: user.id,
    customer: {
      name: "Chiamaka Obi",
      email: "chiamaka.obi@example.com",
      phone: "+234 802 555 0187",
      city: "Lagos",
      address: "14 Admiralty Way, Lekki Phase 1, Lagos",
    },
    items: [
      {
        productId: product.id,
        name: product.name,
        sku: product.sku,
        unitPrice: product.price,
        quantity: 1,
      },
    ],
    subtotal: product.price,
    discount: 0,
    shippingFee,
    total: product.price + shippingFee,
    couponCode: null,
    status: "pending",
    timeline: [{ status: "pending", at }],
    createdAt: at,
    updatedAt: at,
  });
  product.stock -= 1;
  product.updatedAt = at;
  db.commit();
}

export function newId(prefix: string) {
  return `${prefix}_${crypto.randomUUID().replaceAll("-", "").slice(0, 12)}`;
}

export function issueCode(key: string, userId: string) {
  const code = String(Math.floor(1000 + Math.random() * 9000));
  db.state.codes = db.state.codes.filter((c) => c.key !== key);
  db.state.codes.push({
    key,
    code,
    userId,
    expiresAt: Date.now() + CODE_TTL_MS,
  });
  db.commit();
  return code;
}

/** Returns the user id if the code matches, then spends the code. */
export function consumeCode(key: string, code: string): string {
  const entry = db.state.codes.find((c) => c.key === key);
  if (!entry || entry.expiresAt < Date.now()) {
    throw error(400, "That code has expired. Request a new one.", {
      code: "code_expired",
    });
  }
  if (entry.code !== code) {
    throw error(400, "That code isn't right. Check it and try again.", {
      code: "code_invalid",
      fieldErrors: { code: "Incorrect code" },
    });
  }
  db.state.codes = db.state.codes.filter((c) => c !== entry);
  db.commit();
  return entry.userId;
}

export function startSession(userId: string) {
  const token = crypto.randomUUID();
  db.state.sessions[token] = userId;
  db.commit();
  return token;
}

export function publicUser(user: UserRecord) {
  const { password: _password, ...rest } = user;
  return rest;
}

export function paginate<T>(items: T[], url: URL, defaultSize = 20) {
  const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(url.searchParams.get("pageSize")) || defaultSize),
  );
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    total: items.length,
    page,
    pageSize,
  };
}
