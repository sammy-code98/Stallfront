/**
 * The mock back end's database: plain objects in memory, saved per visitor.
 * In the browser it saves to IndexedDB; in tests it stays in memory.
 */
import { createStore, del, get, set } from "idb-keyval";
import type {
  Coupon,
  Onboarding,
  Order,
  Payout,
  Product,
  Store,
  Upload,
  User,
} from "@/api/contracts";
import { DEMO_USER_ID, seedDatabase } from "./seed";

export interface UserRecord extends User {
  /** Kept in plain text: this "server" runs in the visitor's own browser. */
  password: string;
}

export interface PendingCode {
  /** e.g. `signup:<email>`, `login:<challengeId>`, `reset:<email>` */
  key: string;
  code: string;
  userId: string;
  expiresAt: number;
}

export interface DbState {
  version: number;
  users: UserRecord[];
  sessions: Record<string, string>;
  codes: PendingCode[];
  resetTokens: Record<string, string>;
  stores: Store[];
  onboarding: Record<string, Onboarding>;
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  payouts: Payout[];
  uploads: Upload[];
  waitlist: string[];
  nextOrderNumber: number;
}

/** Bump when the seed or the shape changes; older saves are replaced. */
export const DB_VERSION = 2;

export interface Persistence {
  load(): Promise<DbState | undefined>;
  save(state: DbState): Promise<void>;
  clear(): Promise<void>;
  putBlob(id: string, blob: Blob): Promise<void>;
  getBlob(id: string): Promise<Blob | undefined>;
}

export function indexedDbPersistence(): Persistence {
  const store = createStore("stallfront-mock", "kv");
  return {
    load: () => get<DbState>("db", store),
    save: (state) => set("db", state, store),
    clear: () => del("db", store),
    putBlob: (id, blob) => set(`blob:${id}`, blob, store),
    getBlob: (id) => get<Blob>(`blob:${id}`, store),
  };
}

export function memoryPersistence(): Persistence {
  let saved: DbState | undefined;
  const blobs = new Map<string, Blob>();
  return {
    load: async () => (saved ? structuredClone(saved) : undefined),
    save: async (state) => {
      saved = structuredClone(state);
    },
    clear: async () => {
      saved = undefined;
    },
    putBlob: async (id, blob) => {
      blobs.set(id, blob);
    },
    getBlob: async (id) => blobs.get(id),
  };
}

let state: DbState | null = null;
let persistence: Persistence = memoryPersistence();
let dirty = false;
let saving: Promise<void> = Promise.resolve();

export async function initDb(store: Persistence, now = new Date()) {
  persistence = store;
  const saved = await persistence.load();
  state = saved?.version === DB_VERSION ? saved : seedDatabase(now);
  if (!saved || saved.version !== DB_VERSION) await persistence.save(state);
}

export async function resetDb(now = new Date()) {
  state = seedDatabase(now);
  await persistence.save(state);
}

/**
 * Puts the demo seller's records back to a fresh seed. Other sellers,
 * sign-ins and uploads stay, so the visitor who pressed the button is
 * still logged in afterwards.
 */
export async function resetDemoData(now = new Date()) {
  const current = db.state;
  const fresh = seedDatabase(now);
  const others = <T extends { vendorId: string }>(rows: T[]) =>
    rows.filter((r) => r.vendorId !== DEMO_USER_ID);
  const { [DEMO_USER_ID]: _demo, ...otherOnboarding } = current.onboarding;
  state = {
    ...current,
    users: [
      ...fresh.users,
      ...current.users.filter((u) => u.id !== DEMO_USER_ID),
    ],
    stores: [...fresh.stores, ...others(current.stores)],
    onboarding: { ...otherOnboarding, ...fresh.onboarding },
    products: [...fresh.products, ...others(current.products)],
    orders: [...fresh.orders, ...others(current.orders)],
    coupons: [...fresh.coupons, ...others(current.coupons)],
    payouts: [...fresh.payouts, ...others(current.payouts)],
    codes: current.codes.filter((c) => c.userId !== DEMO_USER_ID),
    nextOrderNumber: Math.max(fresh.nextOrderNumber, current.nextOrderNumber),
  };
  dirty = false;
  await persistence.save(state);
}

export const db = {
  get state(): DbState {
    if (!state) throw new Error("Mock database used before initDb()");
    return state;
  },

  /** Call after every change. Nothing is written until `flush`, so a
   *  request that changes several records saves once. */
  commit() {
    dirty = true;
  },

  /** Writes pending changes. The request wrapper calls this before every
   *  response, so a seller who closes the tab straight after saving keeps
   *  their work, as they would with a real server. */
  flush(): Promise<void> {
    if (dirty && state) {
      dirty = false;
      const snapshot = state;
      saving = saving
        .then(() => persistence.save(snapshot))
        .catch((err) => console.error("[mock db] save failed", err));
    }
    return saving;
  },

  putBlob: (id: string, blob: Blob) => persistence.putBlob(id, blob),
  getBlob: (id: string) => persistence.getBlob(id),
};
