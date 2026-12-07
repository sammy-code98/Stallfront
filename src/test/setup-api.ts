import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, beforeEach } from "vitest";
import { tokenStore } from "@/api/client";
import { initDb, memoryPersistence, resetDb } from "@/mocks/db";
import { handlers } from "@/mocks/handlers";
import { settings } from "@/mocks/http";

const server = setupServer(...handlers);

beforeAll(async () => {
  settings.latency = false;
  await initDb(memoryPersistence());
  server.listen({ onUnhandledRequest: "error" });
});

beforeEach(async () => {
  await resetDb();
  tokenStore.clear();
});

afterEach(() => server.resetHandlers());
afterAll(() => server.close());
