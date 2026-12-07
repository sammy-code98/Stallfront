/**
 * End-to-end tests of the API contract: the real client and endpoint
 * functions, talking to the MSW mock back end in Node.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, tokenStore } from "./client";
import {
  Coupon,
  Order,
  Payout,
  Product,
  ORDER_TRANSITIONS,
  requiredSections,
  type OnboardingSection,
} from "./contracts";
import {
  authApi,
  couponsApi,
  dashboardApi,
  demoApi,
  financeApi,
  ordersApi,
  productsApi,
  storeApi,
} from "./endpoints";
import { db, initDb, memoryPersistence } from "@/mocks/db";
import { APPROVAL_DELAY_MS, FIRST_ORDER_DELAY_MS } from "@/mocks/http";
import { DEMO_EMAIL, DEMO_PASSWORD, seedDatabase } from "@/mocks/seed";

async function rejection(promise: Promise<unknown>): Promise<ApiError> {
  try {
    await promise;
  } catch (e) {
    expect(e).toBeInstanceOf(ApiError);
    return e as ApiError;
  }
  throw new Error("Expected the request to fail");
}

async function signUpNewSeller(email = "ada@example.com") {
  const sent = await authApi.signup({
    firstName: "Ada",
    lastName: "Eze",
    email,
    phone: "+2348035550000",
    password: "correct-horse",
  });
  return authApi.verifyEmail({ email, code: sent.demoCode });
}

const loginAsDemo = () => authApi.demoLogin();

afterEach(() => {
  vi.useRealTimers();
});

describe("seed data", () => {
  it("is deterministic for a given date", () => {
    const now = new Date("2026-03-01T12:00:00Z");
    expect(seedDatabase(now)).toEqual(seedDatabase(now));
  });

  it("matches the API contract", () => {
    const state = seedDatabase(new Date());
    expect(state.orders.length).toBeGreaterThan(300);
    for (const p of state.products) Product.parse(p);
    for (const o of state.orders) Order.parse(o);
    for (const c of state.coupons) Coupon.parse(c);
    for (const p of state.payouts) Payout.parse(p);
  });

  it("has no orders dated in the future", () => {
    const now = new Date();
    const state = seedDatabase(now);
    for (const o of state.orders) {
      expect(Date.parse(o.createdAt)).toBeLessThanOrEqual(now.getTime());
      expect(Date.parse(o.updatedAt)).toBeLessThanOrEqual(now.getTime());
    }
  });
});

describe("auth", () => {
  it("rejects requests without a session", async () => {
    const err = await rejection(authApi.me());
    expect(err.status).toBe(401);
  });

  it("signs up, confirms the email and starts a session", async () => {
    const session = await signUpNewSeller();
    expect(tokenStore.get()).toBe(session.token);
    expect(session.user.emailVerified).toBe(true);
    expect((await authApi.me()).email).toBe("ada@example.com");
  });

  it("refuses a second account with the same email", async () => {
    await signUpNewSeller();
    const err = await rejection(
      authApi.signup({
        firstName: "Ada",
        lastName: "Eze",
        email: "ADA@example.com",
        phone: "+2348035550000",
        password: "another-pass",
      }),
    );
    expect(err.status).toBe(409);
    expect(err.fieldErrors?.email).toBeDefined();
  });

  it("returns field errors for invalid signup input", async () => {
    const err = await rejection(
      authApi.signup({
        firstName: "A",
        lastName: "Eze",
        email: "not-an-email",
        phone: "1",
        password: "short",
      }),
    );
    expect(err.status).toBe(422);
    expect(Object.keys(err.fieldErrors ?? {})).toEqual(
      expect.arrayContaining(["firstName", "email", "phone", "password"]),
    );
  });

  it("logs in with a second step and rejects a wrong code", async () => {
    const challenge = await authApi.login({
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
    });
    const wrong = challenge.demoCode === "1111" ? "2222" : "1111";
    const err = await rejection(
      authApi.verifyLogin({ challengeId: challenge.challengeId, code: wrong }),
    );
    expect(err.code).toBe("code_invalid");

    const session = await authApi.verifyLogin({
      challengeId: challenge.challengeId,
      code: challenge.demoCode,
    });
    expect(session.user.isDemo).toBe(true);
  });

  it("rejects a wrong password without saying which field was wrong", async () => {
    const err = await rejection(
      authApi.login({ email: DEMO_EMAIL, password: "nope-nope" }),
    );
    expect(err.status).toBe(401);
    expect(err.message).toBe("Email or password is incorrect.");
  });

  it("resets a password and signs out existing sessions", async () => {
    await loginAsDemo();
    const oldToken = tokenStore.get();

    const sent = await authApi.forgotPassword({ email: DEMO_EMAIL });
    const { resetToken } = await authApi.verifyResetCode({
      email: DEMO_EMAIL,
      code: sent.demoCode,
    });
    await authApi.resetPassword({ resetToken, password: "new-password-1" });

    expect(oldToken && db.state.sessions[oldToken]).toBeFalsy();
    const challenge = await authApi.login({
      email: DEMO_EMAIL,
      password: "new-password-1",
    });
    expect(challenge.challengeId).toBeTruthy();
  });

  it("logs out", async () => {
    await loginAsDemo();
    await authApi.logout();
    expect(tokenStore.get()).toBeNull();
    expect((await rejection(authApi.me())).status).toBe(401);
  });
});

describe("onboarding", () => {
  const individualSections: OnboardingSection[] = [
    "personalDetails",
    "address",
    "identity",
    "storeInfo",
    "storeContact",
    "tax",
    "payment",
    "shipping",
  ];

  it("asks individuals for fewer steps than businesses", () => {
    expect(requiredSections("individual")).toEqual(individualSections);
    expect(requiredSections("business")).toEqual([
      "personalDetails",
      "address",
      "identity",
      "businessDetails",
      "businessContact",
      "businessAddress",
      "businessRegistration",
      ...individualSections.slice(3),
    ]);
  });

  it("starts with a draft store that can't sell yet", async () => {
    await signUpNewSeller();
    expect((await storeApi.get()).status).toBe("draft");
    const err = await rejection(productsApi.list());
    expect(err.status).toBe(403);
    expect(err.code).toBe("store_not_approved");
  });

  it("won't submit until every step is saved", async () => {
    await signUpNewSeller();
    await authApi.setAccountType("individual");
    await storeApi.saveSection("personalDetails", { gender: "female" });
    const err = await rejection(storeApi.submitOnboarding());
    expect(err.code).toBe("onboarding_incomplete");
  });

  it("goes from draft to under review to approved", async () => {
    await signUpNewSeller();
    await authApi.setAccountType("individual");
    for (const section of individualSections) {
      await storeApi.saveSection(
        section,
        section === "storeInfo"
          ? { storeName: "Ada's Pantry", storeDesc: "Spices", storeCat: "Food" }
          : { saved: true },
      );
    }
    const onboarding = await storeApi.getOnboarding();
    expect(onboarding.completed).toHaveLength(individualSections.length);

    const submitted = await storeApi.submitOnboarding();
    expect(submitted.status).toBe("under_review");
    expect(submitted.name).toBe("Ada's Pantry");

    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.now() + APPROVAL_DELAY_MS + 1_000);
    expect((await storeApi.get()).status).toBe("approved");
    expect((await productsApi.list()).items).toEqual([]);
    expect((await ordersApi.list()).total).toBe(0);

    // The first order arrives a little after the first product goes live.
    const product = await productsApi.create({
      name: "Suya spice",
      sku: "SUYA-1",
      description: "",
      category: "Food",
      price: 3_500_00,
      compareAtPrice: null,
      stock: 10,
      lowStockThreshold: 2,
      status: "active",
      images: [],
    });
    expect((await ordersApi.list()).total).toBe(0);
    vi.setSystemTime(Date.now() + FIRST_ORDER_DELAY_MS + 1_000);
    const { items } = await ordersApi.list();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ status: "pending", total: 6_000_00 });
    expect((await productsApi.get(product.id)).stock).toBe(9);
    // Only ever one.
    vi.setSystemTime(Date.now() + FIRST_ORDER_DELAY_MS * 3);
    expect((await ordersApi.list()).total).toBe(1);
  });

  it("makes businesses finish the business steps too", async () => {
    await signUpNewSeller();
    await authApi.setAccountType("business");
    for (const section of individualSections) {
      await storeApi.saveSection(section, { saved: true });
    }
    const err = await rejection(storeApi.submitOnboarding());
    expect(err.code).toBe("onboarding_incomplete");
    expect(Object.keys(err.fieldErrors ?? {})).toContain("businessDetails");
  });

  it("uses the uploaded store logo", async () => {
    await signUpNewSeller();
    const logo = await storeApi.upload(
      new File([new Uint8Array([1, 2, 3])], "logo.png", { type: "image/png" }),
    );
    await storeApi.saveSection("storeInfo", {
      storeName: "Ada's Pantry",
      storeDesc: "Spices",
      storeCat: "Food & Drink",
      logo,
    });
    expect((await storeApi.get()).logoUrl).toBe(logo.url);
  });

  it("saves a step durably before answering", async () => {
    // A seller who closes the tab right after "Save" must keep their work.
    const disk = memoryPersistence();
    await initDb(disk);
    await signUpNewSeller();
    await storeApi.saveSection("address", { city: "Surulere" });
    const onDisk = await disk.load();
    const user = onDisk?.users.find((u) => u.email === "ada@example.com");
    expect(onDisk?.onboarding[user!.id].sections.address).toEqual({
      city: "Surulere",
    });
  });

  it("stores uploads and serves them back", async () => {
    await signUpNewSeller();
    const bytes = new Uint8Array([137, 80, 78, 71, 1, 2, 3]);
    const upload = await storeApi.upload(
      new File([bytes], "id-front.png", { type: "image/png" }),
    );
    expect(upload).toMatchObject({ name: "id-front.png", size: 7 });
    const served = await fetch(upload.url);
    expect(new Uint8Array(await served.arrayBuffer())).toEqual(bytes);
  });

  it("rejects unsupported upload types", async () => {
    await signUpNewSeller();
    const err = await rejection(
      storeApi.upload(
        new File(["x"], "virus.exe", { type: "application/x-msdownload" }),
      ),
    );
    expect(err.status).toBe(415);
  });
});

describe("products", () => {
  it("lists, filters and paginates the catalogue", async () => {
    await loginAsDemo();
    const page = await productsApi.list({ pageSize: 10 });
    expect(page.items).toHaveLength(10);
    expect(page.total).toBeGreaterThan(10);

    const beauty = await productsApi.list({
      category: "Beauty",
      pageSize: 100,
    });
    expect(beauty.items.every((p) => p.category === "Beauty")).toBe(true);

    const low = await productsApi.list({ lowStock: true, pageSize: 100 });
    expect(low.items.length).toBeGreaterThan(0);
    expect(low.items.every((p) => p.stock <= p.lowStockThreshold)).toBe(true);

    const search = await productsApi.list({ search: "shea" });
    expect(search.items[0].name).toContain("Shea");
  });

  it("creates, updates part of, and deletes a product", async () => {
    await loginAsDemo();
    const created = await productsApi.create({
      name: "Adire Face Mask",
      sku: "FAS-9001",
      category: "Fashion",
      price: 2_500_00,
      stock: 40,
      status: "draft",
    });
    expect(created.lowStockThreshold).toBe(5);

    const updated = await productsApi.update(created.id, { stock: 3 });
    expect(updated.stock).toBe(3);
    // Fields not sent must not fall back to their defaults.
    expect(updated.status).toBe("draft");

    await productsApi.remove(created.id);
    expect((await rejection(productsApi.get(created.id))).status).toBe(404);
  });

  it("enforces unique SKUs", async () => {
    await loginAsDemo();
    const [existing] = (await productsApi.list()).items;
    const err = await rejection(
      productsApi.create({
        name: "Copy",
        sku: existing.sku.toLowerCase(),
        category: "Home",
        price: 100,
        stock: 1,
      }),
    );
    expect(err.status).toBe(409);
    expect(err.fieldErrors?.sku).toBeDefined();
  });

  it("won't delete a product that has orders", async () => {
    await loginAsDemo();
    const [order] = (await ordersApi.list()).items;
    const err = await rejection(productsApi.remove(order.items[0].productId));
    expect(err.code).toBe("product_has_orders");
  });
});

describe("orders", () => {
  it("only allows valid status changes", async () => {
    await loginAsDemo();
    const { items } = await ordersApi.list({ status: "pending", pageSize: 1 });
    const order = items[0];
    expect(order).toBeDefined();

    const err = await rejection(ordersApi.updateStatus(order.id, "delivered"));
    expect(err.code).toBe("invalid_transition");

    const processing = await ordersApi.updateStatus(order.id, "processing");
    expect(processing.status).toBe("processing");
    expect(processing.timeline.at(-1)?.status).toBe("processing");
    expect(ORDER_TRANSITIONS.processing).toContain("shipped");
  });

  it("puts cancelled items back into stock", async () => {
    await loginAsDemo();
    const { items } = await ordersApi.list({ status: "pending", pageSize: 1 });
    const order = items[0];
    const line = order.items[0];
    const before = (await productsApi.get(line.productId)).stock;

    await ordersApi.updateStatus(order.id, "cancelled");
    const after = (await productsApi.get(line.productId)).stock;
    expect(after).toBe(before + line.quantity);
  });

  it("finds orders by number or customer", async () => {
    await loginAsDemo();
    const [first] = (await ordersApi.list()).items;
    const byNumber = await ordersApi.list({ search: first.number });
    expect(byNumber.items[0].id).toBe(first.id);
  });
});

describe("insights", () => {
  it("summarises the dashboard consistently", async () => {
    await loginAsDemo();
    const summary = await dashboardApi.summary("30d");
    expect(summary.series).toHaveLength(30);
    expect(summary.series.reduce((s, p) => s + p.revenue, 0)).toBe(
      summary.revenue,
    );
    expect(summary.series.reduce((s, p) => s + p.orders, 0)).toBe(
      summary.orders,
    );
    expect(summary.topSelling.length).toBeLessThanOrEqual(5);
    expect(summary.recentOrders).toHaveLength(5);
    expect(summary.lowStock.every((p) => p.stock <= p.lowStockThreshold)).toBe(
      true,
    );
  });

  it("reports earnings net of refunds and fees", async () => {
    await loginAsDemo();
    const f = await financeApi.summary("90d");
    expect(f.netEarnings).toBe(f.grossSales - f.refunds - f.fees);
    const payouts = await financeApi.payouts();
    expect(payouts.length).toBeGreaterThan(0);
  });

  it("manages coupons with validation", async () => {
    await loginAsDemo();
    const startsAt = new Date().toISOString();
    const created = await couponsApi.create({
      code: "easter20",
      type: "percent",
      value: 20,
      startsAt,
    });
    expect(created.code).toBe("EASTER20");

    const tooBig = await rejection(
      couponsApi.create({
        code: "HUGE",
        type: "percent",
        value: 150,
        startsAt,
      }),
    );
    expect(tooBig.fieldErrors?.value).toBeDefined();

    const dup = await rejection(
      couponsApi.create({
        code: "EASTER20",
        type: "fixed",
        value: 500,
        startsAt,
      }),
    );
    expect(dup.status).toBe(409);

    const paused = await couponsApi.update(created.id, { active: false });
    expect(paused.active).toBe(false);
    expect(paused.value).toBe(20);
  });
});

describe("settings", () => {
  it("counts orders in every status", async () => {
    await loginAsDemo();
    const counts = await ordersApi.counts();
    const total = Object.values(counts).reduce((s, n) => s + (n ?? 0), 0);
    expect(total).toBe((await ordersApi.list({ pageSize: 1 })).total);
    expect(counts.pending).toBe(
      (await ordersApi.list({ status: "pending", pageSize: 1 })).total,
    );
  });

  it("updates the store's public details and logo", async () => {
    await loginAsDemo();
    const logo = await storeApi.upload(
      new File([new Uint8Array([1, 2, 3])], "logo.png", { type: "image/png" }),
    );
    const store = await storeApi.update({
      name: "Adire House Lagos",
      description: "Hand-dyed textiles and jewellery from Lagos makers.",
      category: "Fashion",
      logo,
    });
    expect(store.name).toBe("Adire House Lagos");
    expect(store.logoUrl).toBe(logo.url);
    expect((await storeApi.get()).name).toBe("Adire House Lagos");

    const err = await rejection(
      storeApi.update({ ...store, description: "Too short", logo: null }),
    );
    expect(err.fieldErrors?.description).toBeDefined();
  });

  it("won't edit a store that hasn't been submitted", async () => {
    await signUpNewSeller("draft@example.com");
    const err = await rejection(
      storeApi.update({
        name: "Early",
        description: "A store that isn't set up yet, trying to change.",
        category: "Fashion",
        logo: null,
      }),
    );
    expect(err.status).toBe(409);
  });

  it("updates the seller's details", async () => {
    await loginAsDemo();
    const user = await authApi.updateProfile({
      firstName: "Amaka",
      lastName: "Obi",
      phone: "0803 555 0142",
    });
    expect(user.lastName).toBe("Obi");
    const err = await rejection(
      authApi.updateProfile({ ...user, phone: "12345" }),
    );
    expect(err.fieldErrors?.phone).toBeDefined();
  });

  it("changes the password only with the current one", async () => {
    await loginAsDemo();
    const wrong = await rejection(
      authApi.changePassword({
        currentPassword: "nope",
        newPassword: "new-pass-1",
      }),
    );
    expect(wrong.fieldErrors?.currentPassword).toBeDefined();

    await authApi.changePassword({
      currentPassword: DEMO_PASSWORD,
      newPassword: "new-pass-1",
    });
    await authApi.logout();
    await rejection(
      authApi.login({ email: DEMO_EMAIL, password: DEMO_PASSWORD }),
    );
    await authApi.login({ email: DEMO_EMAIL, password: "new-pass-1" });
  });

  it("shows only the end of the payout account number", async () => {
    await loginAsDemo();
    const account = await storeApi.payoutAccount();
    expect(account).toEqual({
      bankName: "GTBank",
      accountName: "Adire House Ltd",
      accountNumberLast4: "6789",
    });
  });
});

describe("demo reset", () => {
  it("restores the demo store and keeps other sellers and the session", async () => {
    await signUpNewSeller();
    await loginAsDemo();
    const [first] = (await productsApi.list({ pageSize: 1 })).items;
    await productsApi.update(first.id, { name: "Changed by a visitor" });
    await storeApi.update({
      name: "Renamed Store",
      description: "A description that is long enough to pass.",
      category: "Fashion",
      logo: null,
    });

    await demoApi.reset();

    // Still signed in, with the seeded store and catalogue back.
    expect((await storeApi.get()).name).toBe("Adire House");
    expect((await productsApi.get(first.id)).name).toBe(first.name);
    expect(db.state.users.some((u) => u.email === "ada@example.com")).toBe(
      true,
    );
  });

  it("refuses sellers who aren't the demo account", async () => {
    await signUpNewSeller();
    expect((await rejection(demoApi.reset())).status).toBe(403);
  });
});
