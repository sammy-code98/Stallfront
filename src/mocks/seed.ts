/**
 * Builds the demo world: one approved seller with a catalogue, about 90 days
 * of orders, payouts and coupons. Dates are relative to `now`, so the demo
 * always looks current. A fixed random seed keeps every visitor's data the
 * same.
 */
import type {
  Coupon,
  Order,
  OrderItem,
  OrderStatus,
  Payout,
  Product,
  Store,
} from "@/api/contracts";
import { PLATFORM_FEE_RATE } from "@/api/contracts";
import type { DbState, UserRecord } from "./db";
import { DB_VERSION } from "./db";

export const DEMO_EMAIL = "demo@stallfront.app";
export const DEMO_PASSWORD = "demo1234";
export const DEMO_USER_ID = "usr_demo";
const DEMO_STORE_ID = "str_demo";
const HISTORY_DAYS = 90;
const DAY = 86_400_000;
const HOUR = 3_600_000;

/** mulberry32: tiny, fast, seedable PRNG. */
function createRng(seed: number) {
  let a = seed;
  const next = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (min: number, max: number) =>
      Math.floor(next() * (max - min + 1)) + min,
    pick: <T>(items: readonly T[]) => items[Math.floor(next() * items.length)],
    chance: (p: number) => next() < p,
    weighted: <T>(items: readonly T[], weights: readonly number[]) => {
      const total = weights.reduce((sum, w) => sum + w, 0);
      let roll = next() * total;
      for (let i = 0; i < items.length; i++) {
        roll -= weights[i];
        if (roll <= 0) return items[i];
      }
      return items[items.length - 1];
    },
  };
}
type Rng = ReturnType<typeof createRng>;

const naira = (amount: number) => amount * 100;

// name, category, price (₦), stock, popularity weight
const CATALOGUE: [string, string, number, number, number][] = [
  ["Indigo Adire Wrapper (2 yards)", "Fashion", 18_500, 34, 9],
  ["Hand-dyed Adire Kimono", "Fashion", 32_000, 12, 6],
  ["Ankara Bucket Hat", "Fashion", 7_500, 48, 8],
  ["Aso-Oke Gele, Burgundy", "Fashion", 24_000, 4, 5],
  ["Ankara Print Tote Bag", "Fashion", 12_000, 26, 7],
  ["Kente-Trim Linen Shirt", "Fashion", 28_500, 15, 4],
  ["Linen Kaftan, Sand", "Fashion", 35_000, 9, 4],
  ["Coral Bead Necklace", "Accessories", 22_000, 3, 6],
  ["Brass Drop Earrings", "Accessories", 6_500, 61, 10],
  ["Cowrie Shell Bracelet", "Accessories", 4_800, 72, 9],
  ["Beaded Waist Chain", "Accessories", 5_500, 40, 6],
  ["Leather Card Wallet", "Accessories", 9_000, 22, 5],
  ["Raffia Clutch", "Accessories", 14_500, 0, 3],
  ["Handmade Leather Slides", "Footwear", 16_000, 19, 7],
  ["Woven Leather Sandals", "Footwear", 19_500, 2, 5],
  ["Aso-Oke Loafers", "Footwear", 42_000, 7, 2],
  ["Raw Shea Butter, 500g", "Beauty", 6_000, 85, 10],
  ["African Black Soap, 3-pack", "Beauty", 4_500, 64, 9],
  ["Chebe Hair Oil, 100ml", "Beauty", 8_500, 5, 6],
  ["Baobab Body Oil, 100ml", "Beauty", 7_800, 30, 4],
  ["Woven Raffia Placemats, set of 4", "Home", 11_000, 18, 3],
  ["Calabash Fruit Bowl", "Home", 9_500, 11, 3],
  ["Adire Throw Pillow Cover", "Home", 8_000, 27, 4],
  ["Clay Incense Holder", "Home", 5_200, 33, 3],
  ["Hand-carved Serving Spoon", "Home", 6_800, 4, 2],
  ["Zobo Hibiscus Tea, 250g", "Food & Drink", 3_500, 120, 8],
  ["Ofada Rice, 5kg", "Food & Drink", 14_000, 25, 5],
  ["Suya Spice Blend, 200g", "Food & Drink", 2_800, 95, 7],
  ["Kilishi, 200g", "Food & Drink", 6_500, 14, 5],
  ["Cold-pressed Palm Oil, 1L", "Food & Drink", 5_000, 3, 4],
];

const DRAFT_PRODUCTS = new Set(["Aso-Oke Loafers"]);

const FIRST_NAMES = [
  "Adaeze",
  "Tunde",
  "Chiamaka",
  "Emeka",
  "Funmilayo",
  "Ibrahim",
  "Ngozi",
  "Segun",
  "Aisha",
  "Obinna",
  "Zainab",
  "Kelechi",
  "Bola",
  "Yusuf",
  "Ifeoma",
  "Damilola",
  "Halima",
  "Chinedu",
  "Temitope",
  "Musa",
  "Uche",
  "Folake",
];
const LAST_NAMES = [
  "Okonkwo",
  "Adeyemi",
  "Bello",
  "Eze",
  "Ogunleye",
  "Abubakar",
  "Nwosu",
  "Balogun",
  "Okafor",
  "Lawal",
  "Ibe",
  "Akande",
  "Danjuma",
  "Obi",
  "Afolabi",
];
const CITIES: [string, number, string[]][] = [
  // city, shipping fee (₦), streets
  [
    "Lagos",
    2_500,
    [
      "Admiralty Way, Lekki",
      "Allen Avenue, Ikeja",
      "Herbert Macaulay Way, Yaba",
    ],
  ],
  ["Abuja", 4_000, ["Aminu Kano Crescent, Wuse 2", "Gimbiya Street, Garki"]],
  ["Port Harcourt", 4_500, ["Aba Road, GRA", "Woji Road, Woji"]],
  ["Ibadan", 3_500, ["Ring Road", "Bodija Road"]],
  ["Enugu", 4_500, ["Ogui Road", "Independence Layout"]],
  ["Kano", 5_000, ["Zoo Road", "Murtala Mohammed Way"]],
  ["Benin City", 4_500, ["Airport Road", "Sapele Road"]],
];
const CITY_WEIGHTS = [10, 5, 3, 3, 2, 2, 2];

const iso = (ms: number) => new Date(ms).toISOString();

function buildProducts(rng: Rng, now: number): Product[] {
  return CATALOGUE.map(([name, category, price, stock], i) => {
    const createdAt = now - (HISTORY_DAYS + 30 - i) * DAY;
    const onSale = rng.chance(0.2);
    return {
      id: `prd_${String(i + 1).padStart(3, "0")}`,
      vendorId: DEMO_USER_ID,
      name,
      sku: `${category.slice(0, 3).toUpperCase()}-${String(1000 + i * 7)}`,
      description: `${name}, made in small batches by independent makers.`,
      category,
      price: naira(price),
      compareAtPrice: onSale
        ? naira(Math.round((price * 1.25) / 100) * 100)
        : null,
      stock,
      lowStockThreshold: 5,
      status: DRAFT_PRODUCTS.has(name) ? "draft" : "active",
      images: [],
      createdAt: iso(createdAt),
      updatedAt: iso(createdAt + rng.int(1, 20) * DAY),
    };
  });
}

/** Which status an order of a given age has most likely reached. */
function statusForAge(rng: Rng, ageDays: number): OrderStatus {
  if (ageDays < 1) return rng.weighted(["pending", "processing"], [6, 4]);
  if (ageDays < 3)
    return rng.weighted(["pending", "processing", "shipped"], [1, 4, 5]);
  if (ageDays < 7)
    return rng.weighted(["shipped", "delivered", "cancelled"], [30, 65, 5]);
  return rng.weighted(["delivered", "cancelled", "returned"], [92, 5, 3]);
}

const PATH: Record<OrderStatus, OrderStatus[]> = {
  pending: ["pending"],
  processing: ["pending", "processing"],
  shipped: ["pending", "processing", "shipped"],
  delivered: ["pending", "processing", "shipped", "delivered"],
  cancelled: ["pending", "cancelled"],
  returned: ["pending", "processing", "shipped", "delivered", "returned"],
};

function buildOrders(rng: Rng, products: Product[], now: number) {
  const sellable = products.filter((p) => p.status === "active");
  const weights = sellable.map(
    (p) => CATALOGUE.find(([name]) => name === p.name)![4],
  );
  const orders: Order[] = [];
  let number = 10_001;

  for (let daysAgo = HISTORY_DAYS - 1; daysAgo >= 0; daysAgo--) {
    const dayStart = now - daysAgo * DAY;
    const weekday = new Date(dayStart).getDay();
    const weekend = weekday === 0 || weekday === 6;
    // Gentle growth over the period, busier weekends.
    const growth = 1 + (HISTORY_DAYS - daysAgo) / HISTORY_DAYS;
    const expected = 3.5 * growth * (weekend ? 1.35 : 1);
    const count = Math.max(0, Math.round(expected + (rng.next() - 0.5) * 4));

    for (let n = 0; n < count; n++) {
      // Today's orders must not be in the future.
      const maxHour = daysAgo === 0 ? new Date(now).getHours() : 22;
      const createdMs = Math.min(
        now - 5 * 60_000,
        new Date(dayStart).setHours(
          rng.int(7, Math.max(7, maxHour)),
          rng.int(0, 59),
        ),
      );

      const lineCount = rng.weighted([1, 2, 3], [6, 3, 1]);
      const items: OrderItem[] = [];
      for (let l = 0; l < lineCount; l++) {
        const product = rng.weighted(sellable, weights);
        if (items.some((item) => item.productId === product.id)) continue;
        items.push({
          productId: product.id,
          name: product.name,
          sku: product.sku,
          unitPrice: product.price,
          quantity: rng.weighted([1, 2, 3], [8, 3, 1]),
        });
      }

      const [city, fee, streets] = rng.weighted(CITIES, CITY_WEIGHTS);
      const first = rng.pick(FIRST_NAMES);
      const last = rng.pick(LAST_NAMES);
      const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
      const useCoupon = rng.chance(0.12);
      const discount = useCoupon ? Math.round(subtotal * 0.1) : 0;
      const shippingFee = naira(fee);
      const status = statusForAge(rng, (now - createdMs) / DAY);

      let at = createdMs;
      const timeline = PATH[status].map((step, i) => {
        if (i > 0) at = Math.min(now - 60_000, at + rng.int(2, 30) * HOUR);
        return { status: step, at: iso(at) };
      });

      orders.push({
        id: `ord_${number}`,
        number: `SF-${number}`,
        vendorId: DEMO_USER_ID,
        customer: {
          name: `${first} ${last}`,
          email: `${first}.${last}@example.com`.toLowerCase(),
          phone: `+234 80${rng.int(1, 9)} ${rng.int(100, 999)} ${rng.int(1000, 9999)}`,
          city,
          address: `${rng.int(1, 120)} ${rng.pick(streets)}, ${city}`,
        },
        items,
        subtotal,
        discount,
        shippingFee,
        total: subtotal - discount + shippingFee,
        couponCode: useCoupon ? "WELCOME10" : null,
        status,
        timeline,
        createdAt: iso(createdMs),
        updatedAt: timeline[timeline.length - 1].at,
      });
      number++;
    }
  }
  return { orders, nextOrderNumber: number };
}

/** Weekly payouts (Monday to Sunday) of delivered orders, less the platform fee. */
function buildPayouts(orders: Order[], now: number): Payout[] {
  const payouts: Payout[] = [];
  const thisMonday = new Date(now);
  thisMonday.setHours(0, 0, 0, 0);
  thisMonday.setDate(thisMonday.getDate() - ((thisMonday.getDay() + 6) % 7));

  for (let week = 12; week >= 1; week--) {
    const start = thisMonday.getTime() - week * 7 * DAY;
    const end = start + 7 * DAY - 1;
    const delivered = orders.filter((o) => {
      const t = Date.parse(o.createdAt);
      return o.status === "delivered" && t >= start && t <= end;
    });
    if (delivered.length === 0) continue;
    const gross = delivered.reduce((s, o) => s + o.total, 0);
    const fees = Math.round(gross * PLATFORM_FEE_RATE);
    const paidAt = end + 2 * DAY + 10 * HOUR;
    payouts.push({
      id: `pay_${week}`,
      vendorId: DEMO_USER_ID,
      reference: `PO-${new Date(start).toISOString().slice(0, 10).replaceAll("-", "")}`,
      amount: gross - fees,
      fees,
      orderCount: delivered.length,
      periodStart: iso(start),
      periodEnd: iso(end),
      status: paidAt <= now ? "paid" : "scheduled",
      paidAt: paidAt <= now ? iso(paidAt) : null,
    });
  }
  return payouts;
}

function buildCoupons(orders: Order[], now: number): Coupon[] {
  const welcomeUses = orders.filter((o) => o.couponCode === "WELCOME10").length;
  return [
    {
      id: "cpn_welcome",
      vendorId: DEMO_USER_ID,
      code: "WELCOME10",
      type: "percent",
      value: 10,
      minSpend: null,
      usageLimit: null,
      timesUsed: welcomeUses,
      startsAt: iso(now - HISTORY_DAYS * DAY),
      endsAt: null,
      active: true,
      createdAt: iso(now - HISTORY_DAYS * DAY),
    },
    {
      id: "cpn_sallah",
      vendorId: DEMO_USER_ID,
      code: "SALLAH2K",
      type: "fixed",
      value: naira(2_000),
      minSpend: naira(15_000),
      usageLimit: 100,
      timesUsed: 0,
      startsAt: iso(now - 60 * DAY),
      endsAt: iso(now - 50 * DAY),
      active: false,
      createdAt: iso(now - 62 * DAY),
    },
    {
      id: "cpn_detty",
      vendorId: DEMO_USER_ID,
      code: "DETTYDEC",
      type: "percent",
      value: 15,
      minSpend: naira(20_000),
      usageLimit: 250,
      timesUsed: 0,
      startsAt: iso(now + 3 * DAY),
      endsAt: iso(now + 33 * DAY),
      active: true,
      createdAt: iso(now - 1 * DAY),
    },
  ];
}

export function seedDatabase(nowDate: Date): DbState {
  const now = nowDate.getTime();
  const rng = createRng(20_260_105);

  const user: UserRecord = {
    id: DEMO_USER_ID,
    email: DEMO_EMAIL,
    password: DEMO_PASSWORD,
    firstName: "Amaka",
    lastName: "Okafor",
    phone: "+234 803 555 0142",
    emailVerified: true,
    accountType: "business",
    isDemo: true,
    createdAt: iso(now - (HISTORY_DAYS + 30) * DAY),
  };

  const store: Store = {
    id: DEMO_STORE_ID,
    vendorId: DEMO_USER_ID,
    name: "Adire House",
    description:
      "Hand-dyed textiles, jewellery and pantry goods from makers across Nigeria.",
    category: "Fashion",
    logoUrl: null,
    status: "approved",
    submittedAt: iso(now - (HISTORY_DAYS + 28) * DAY),
    approvedAt: iso(now - (HISTORY_DAYS + 26) * DAY),
    rating: 4.7,
    reviewCount: 318,
    createdAt: user.createdAt,
  };

  const products = buildProducts(rng, now);
  const { orders, nextOrderNumber } = buildOrders(rng, products, now);

  return {
    version: DB_VERSION,
    users: [user],
    sessions: {},
    codes: [],
    resetTokens: {},
    stores: [store],
    onboarding: {
      [DEMO_USER_ID]: {
        // The demo seller's payout account; other onboarding answers aren't
        // needed after approval.
        sections: {
          payment: {
            bankName: "GTBank",
            bankAcct: "0123456789",
            bankAcctName: "Adire House Ltd",
          },
        },
        completed: ["payment"],
        submittedAt: store.submittedAt,
      },
    },
    products,
    orders,
    coupons: buildCoupons(orders, now),
    payouts: buildPayouts(orders, now),
    uploads: [],
    waitlist: [],
    nextOrderNumber,
  };
}
