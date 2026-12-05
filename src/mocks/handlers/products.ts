import { HttpResponse, http } from "msw";
import { ProductInput, ProductStatus, type Product } from "@/api/contracts";
import { db } from "../db";
import {
  api,
  error,
  newId,
  paginate,
  readJson,
  requireApprovedStore,
  requireUser,
  route,
  validationError,
} from "../http";

export const isLowStock = (p: Product) =>
  p.status === "active" && p.stock <= p.lowStockThreshold;

const sorters: Record<string, (a: Product, b: Product) => number> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  name: (a, b) => a.name.localeCompare(b.name),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  stock_asc: (a, b) => a.stock - b.stock,
};

function findOwned(vendorId: string, id: string) {
  const product = db.state.products.find(
    (p) => p.id === id && p.vendorId === vendorId,
  );
  if (!product) throw error(404, "Product not found.");
  return product;
}

function skuTaken(vendorId: string, sku: string, exceptId?: string) {
  return db.state.products.some(
    (p) =>
      p.vendorId === vendorId &&
      p.id !== exceptId &&
      p.sku.toLowerCase() === sku.toLowerCase(),
  );
}

const skuConflict = () =>
  error(409, "Another product already uses this SKU.", {
    fieldErrors: { sku: "SKU must be unique" },
  });

export const productHandlers = [
  http.get(
    api("/products/categories"),
    route(({ request }) => {
      const user = requireUser(request);
      const categories = new Set(
        db.state.products
          .filter((p) => p.vendorId === user.id)
          .map((p) => p.category),
      );
      return HttpResponse.json([...categories].sort());
    }),
  ),

  http.get(
    api("/products"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const url = new URL(request.url);
      const search = url.searchParams.get("search")?.trim().toLowerCase();
      const status = ProductStatus.safeParse(url.searchParams.get("status"));
      const category = url.searchParams.get("category");
      const lowStock = url.searchParams.get("lowStock") === "true";
      const sort =
        sorters[url.searchParams.get("sort") ?? ""] ?? sorters.newest;

      const items = db.state.products
        .filter((p) => p.vendorId === user.id)
        .filter((p) =>
          status.success ? p.status === status.data : p.status !== "archived",
        )
        .filter((p) => !category || p.category === category)
        .filter((p) => !lowStock || isLowStock(p))
        .filter(
          (p) =>
            !search ||
            p.name.toLowerCase().includes(search) ||
            p.sku.toLowerCase().includes(search),
        )
        .sort(sort);
      return HttpResponse.json(paginate(items, url));
    }),
  ),

  http.get(
    api("/products/:id"),
    route(({ request, params }) => {
      const user = requireUser(request);
      return HttpResponse.json(findOwned(user.id, String(params.id)));
    }),
  ),

  http.post(
    api("/products"),
    route(async ({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const parsed = ProductInput.safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      if (skuTaken(user.id, parsed.data.sku)) return skuConflict();

      const now = new Date().toISOString();
      const product: Product = {
        ...parsed.data,
        id: newId("prd"),
        vendorId: user.id,
        createdAt: now,
        updatedAt: now,
      };
      db.state.products.push(product);
      db.commit();
      return HttpResponse.json(product, { status: 201 });
    }),
  ),

  http.patch(
    api("/products/:id"),
    route(async ({ request, params }) => {
      const user = requireUser(request);
      const product = findOwned(user.id, String(params.id));
      const parsed = ProductInput.partial().safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      if (parsed.data.sku && skuTaken(user.id, parsed.data.sku, product.id)) {
        return skuConflict();
      }
      // `partial()` skips defaults, so only the fields sent are changed.
      Object.assign(product, parsed.data, {
        updatedAt: new Date().toISOString(),
      });
      db.commit();
      return HttpResponse.json(product);
    }),
  ),

  http.delete(
    api("/products/:id"),
    route(({ request, params }) => {
      const user = requireUser(request);
      const product = findOwned(user.id, String(params.id));
      const hasOrders = db.state.orders.some((o) =>
        o.items.some((item) => item.productId === product.id),
      );
      if (hasOrders) {
        return error(
          409,
          "This product has orders, so it can't be deleted. Archive it instead.",
          { code: "product_has_orders" },
        );
      }
      db.state.products = db.state.products.filter((p) => p !== product);
      db.commit();
      return HttpResponse.json({ ok: true });
    }),
  ),
];
