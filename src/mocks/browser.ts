import { setupWorker } from "msw/browser";
import { indexedDbPersistence, initDb } from "./db";
import { handlers } from "./handlers";

/** Starts the in-browser mock API. Requests outside `/api` pass through. */
export async function startMockApi() {
  await initDb(indexedDbPersistence());
  await setupWorker(...handlers).start({
    onUnhandledRequest: "bypass",
    quiet: true,
  });
}
