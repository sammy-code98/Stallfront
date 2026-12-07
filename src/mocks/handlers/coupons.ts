import { HttpResponse, http } from "msw";
import { CouponInput, type Coupon } from "@/api/contracts";
import { db } from "../db";
import {
  api,
  error,
  newId,
  readJson,
  requireApprovedStore,
  requireUser,
  route,
  validationError,
} from "../http";

function findOwned(vendorId: string, id: string) {
  const coupon = db.state.coupons.find(
    (c) => c.id === id && c.vendorId === vendorId,
  );
  if (!coupon) throw error(404, "Coupon not found.");
  return coupon;
}

function checkRules(
  input: Partial<Coupon>,
  vendorId: string,
  exceptId?: string,
) {
  if (
    input.type === "percent" &&
    input.value !== undefined &&
    input.value > 100
  ) {
    return error(422, "A percentage discount can't be more than 100%.", {
      fieldErrors: { value: "Enter 1–100" },
    });
  }
  if (input.endsAt && input.startsAt && input.endsAt <= input.startsAt) {
    return error(422, "The end date must be after the start date.", {
      fieldErrors: { endsAt: "End after the start date" },
    });
  }
  const taken = db.state.coupons.some(
    (c) =>
      c.vendorId === vendorId && c.id !== exceptId && c.code === input.code,
  );
  if (input.code && taken) {
    return error(409, "You already have a coupon with this code.", {
      fieldErrors: { code: "Code must be unique" },
    });
  }
  return null;
}

export const couponHandlers = [
  http.get(
    api("/coupons"),
    route(({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      return HttpResponse.json(
        db.state.coupons
          .filter((c) => c.vendorId === user.id)
          .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
      );
    }),
  ),

  http.post(
    api("/coupons"),
    route(async ({ request }) => {
      const user = requireUser(request);
      requireApprovedStore(user);
      const parsed = CouponInput.safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      const problem = checkRules(parsed.data, user.id);
      if (problem) return problem;

      const coupon: Coupon = {
        ...parsed.data,
        id: newId("cpn"),
        vendorId: user.id,
        timesUsed: 0,
        createdAt: new Date().toISOString(),
      };
      db.state.coupons.push(coupon);
      db.commit();
      return HttpResponse.json(coupon, { status: 201 });
    }),
  ),

  http.patch(
    api("/coupons/:id"),
    route(async ({ request, params }) => {
      const user = requireUser(request);
      const coupon = findOwned(user.id, String(params.id));
      const parsed = CouponInput.partial().safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      const problem = checkRules(
        { ...coupon, ...parsed.data },
        user.id,
        coupon.id,
      );
      if (problem) return problem;
      Object.assign(coupon, parsed.data);
      db.commit();
      return HttpResponse.json(coupon);
    }),
  ),

  http.delete(
    api("/coupons/:id"),
    route(({ request, params }) => {
      const user = requireUser(request);
      const coupon = findOwned(user.id, String(params.id));
      db.state.coupons = db.state.coupons.filter((c) => c !== coupon);
      db.commit();
      return HttpResponse.json({ ok: true });
    }),
  ),
];
