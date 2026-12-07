import { HttpResponse, http } from "msw";
import { z } from "zod";
import {
  OnboardingSection,
  StoreProfileInput,
  requiredSections,
} from "@/api/contracts";
import { db } from "../db";
import {
  api,
  error,
  newId,
  readJson,
  requireStore,
  requireUser,
  route,
  validationError,
} from "../http";

const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const UPLOAD_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
];

export const storeHandlers = [
  http.get(
    api("/store"),
    route(({ request }) =>
      HttpResponse.json(requireStore(requireUser(request))),
    ),
  ),

  http.patch(
    api("/store"),
    route(async ({ request }) => {
      const user = requireUser(request);
      const store = requireStore(user);
      if (store.status === "draft") {
        return error(409, "Finish setting up your store first.");
      }
      const parsed = StoreProfileInput.safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      const { logo, ...details } = parsed.data;
      Object.assign(store, details, { logoUrl: logo?.url ?? null });
      db.commit();
      return HttpResponse.json(store);
    }),
  ),

  http.get(
    api("/payout-account"),
    route(({ request }) => {
      const user = requireUser(request);
      const payment = db.state.onboarding[user.id]?.sections.payment;
      if (!payment) return error(404, "No payout account yet.");
      return HttpResponse.json({
        bankName: String(payment.bankName ?? ""),
        accountName: String(payment.bankAcctName ?? ""),
        accountNumberLast4: String(payment.bankAcct ?? "").slice(-4),
      });
    }),
  ),

  http.get(
    api("/onboarding"),
    route(({ request }) => {
      const user = requireUser(request);
      return HttpResponse.json(db.state.onboarding[user.id]);
    }),
  ),

  http.put(
    api("/onboarding/:section"),
    route(async ({ request, params }) => {
      const user = requireUser(request);
      const store = requireStore(user);
      const section = OnboardingSection.safeParse(params.section);
      if (!section.success) return error(404, "Unknown onboarding section.");
      if (store.status !== "draft") {
        return error(409, "Your store has already been submitted.");
      }

      const data = z.record(z.unknown()).parse(await readJson(request));
      const record = db.state.onboarding[user.id];
      record.sections[section.data] = data;
      if (!record.completed.includes(section.data)) {
        record.completed.push(section.data);
      }

      // The store's public details come from the store info step.
      if (section.data === "storeInfo") {
        store.name = String(data.storeName ?? "");
        store.description = String(data.storeDesc ?? "");
        store.category = String(data.storeCat ?? "");
        const logo = data.logo as { url?: unknown } | null | undefined;
        store.logoUrl = typeof logo?.url === "string" ? logo.url : null;
      }
      db.commit();
      return HttpResponse.json(record);
    }),
  ),

  http.post(
    api("/onboarding/submit"),
    route(({ request }) => {
      const user = requireUser(request);
      const store = requireStore(user);
      if (store.status !== "draft") {
        return error(409, "Your store has already been submitted.");
      }
      const record = db.state.onboarding[user.id];
      const missing = requiredSections(user.accountType).filter(
        (s) => !record.completed.includes(s),
      );
      if (missing.length > 0) {
        return error(422, "Finish every step before submitting.", {
          code: "onboarding_incomplete",
          fieldErrors: Object.fromEntries(
            missing.map((s) => [s, "Incomplete"]),
          ),
        });
      }
      const now = new Date().toISOString();
      store.status = "under_review";
      store.submittedAt = now;
      record.submittedAt = now;
      db.commit();
      return HttpResponse.json(store);
    }),
  ),

  http.post(
    api("/uploads"),
    route(async ({ request }) => {
      requireUser(request);
      const form = await request.formData();
      const file = form.get("file");
      if (!(file instanceof Blob))
        return error(400, "Attach a file to upload.");
      if (!UPLOAD_TYPES.includes(file.type)) {
        return error(415, "Upload a JPG, PNG, WebP or PDF file.");
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        return error(413, "Files must be 5 MB or smaller.");
      }
      const id = newId("upl");
      await db.putBlob(id, file);
      const upload = {
        id,
        url: api(`/uploads/${id}`),
        name: file instanceof File ? file.name : "upload",
        size: file.size,
        type: file.type,
      };
      db.state.uploads.push(upload);
      db.commit();
      return HttpResponse.json(upload, { status: 201 });
    }),
  ),

  // Public, like a CDN URL, so <img src> works without an auth header.
  http.get(
    api("/uploads/:id"),
    route(async ({ params }) => {
      const blob = await db.getBlob(String(params.id));
      if (!blob) return error(404, "File not found.");
      return new HttpResponse(blob, {
        headers: { "Content-Type": blob.type || "application/octet-stream" },
      });
    }),
  ),
];
