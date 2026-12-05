import { z } from "zod";
import type { Coupon, CouponInput } from "@/api/contracts";
import { koboToInput, nairaToKobo } from "@/utils/format";

const naira = (message: string) =>
  z
    .string()
    .trim()
    .refine((v) => v === "" || (nairaToKobo(v) ?? 0) > 0, message);

/** "2026-12-05" for a date input, in the seller's own time zone. */
export function toDateInput(iso: string) {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Midnight at the start of a date-input day, or the last moment of it. */
function fromDateInput(value: string, endOfDay = false) {
  const [y, m, d] = value.split("-").map(Number);
  const date = endOfDay
    ? new Date(y, m - 1, d, 23, 59, 59, 999)
    : new Date(y, m - 1, d);
  return date.toISOString();
}

export const CouponFormSchema = z
  .object({
    code: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9-]{3,20}$/, "Use 3 to 20 letters, numbers or dashes"),
    type: z.enum(["percent", "fixed"]),
    value: z.string().trim().min(1, "Enter the discount"),
    minSpend: naira("Enter an amount in naira, or leave it empty"),
    usageLimit: z
      .string()
      .trim()
      .refine(
        (v) => v === "" || (/^\d+$/.test(v) && Number(v) > 0),
        "Enter a whole number, or leave it empty",
      ),
    startsAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a start date"),
    endsAt: z.string(),
    active: z.boolean(),
  })
  .superRefine((form, ctx) => {
    if (form.type === "percent") {
      const n = Number(form.value);
      if (!/^\d+$/.test(form.value) || n < 1 || n > 100) {
        ctx.addIssue({
          code: "custom",
          path: ["value"],
          message: "Enter a whole percentage from 1 to 100",
        });
      }
    } else if ((nairaToKobo(form.value) ?? 0) <= 0) {
      ctx.addIssue({
        code: "custom",
        path: ["value"],
        message: "Enter an amount in naira, like 2000",
      });
    }
    if (form.endsAt && form.endsAt < form.startsAt) {
      ctx.addIssue({
        code: "custom",
        path: ["endsAt"],
        message: "End on or after the start date",
      });
    }
  });
export type CouponForm = z.infer<typeof CouponFormSchema>;

export function couponToForm(coupon?: Coupon, now = new Date()): CouponForm {
  return {
    code: coupon?.code ?? "",
    type: coupon?.type ?? "percent",
    value: coupon
      ? coupon.type === "percent"
        ? String(coupon.value)
        : koboToInput(coupon.value)
      : "",
    minSpend: koboToInput(coupon?.minSpend),
    usageLimit: coupon?.usageLimit ? String(coupon.usageLimit) : "",
    startsAt: toDateInput(coupon?.startsAt ?? now.toISOString()),
    endsAt: coupon?.endsAt ? toDateInput(coupon.endsAt) : "",
    active: coupon?.active ?? true,
  };
}

export function formToCouponInput(form: CouponForm): CouponInput {
  return {
    code: form.code.trim().toUpperCase(),
    type: form.type,
    value:
      form.type === "percent" ? Number(form.value) : nairaToKobo(form.value)!,
    minSpend: form.minSpend ? nairaToKobo(form.minSpend) : null,
    usageLimit: form.usageLimit ? Number(form.usageLimit) : null,
    startsAt: fromDateInput(form.startsAt),
    endsAt: form.endsAt ? fromDateInput(form.endsAt, true) : null,
    active: form.active,
  };
}
