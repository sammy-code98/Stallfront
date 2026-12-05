import { describe, expect, it } from "vitest";
import { CouponInput } from "@/api/contracts";
import {
  CouponFormSchema,
  couponToForm,
  formToCouponInput,
  type CouponForm,
} from "./coupon.schema";

const base: CouponForm = {
  ...couponToForm(undefined, new Date(2026, 11, 1)),
  code: "detty-dec",
  value: "15",
  minSpend: "20,000",
  endsAt: "2026-12-31",
};

describe("coupon form", () => {
  it("builds valid API input, covering the whole last day", () => {
    const input = formToCouponInput(CouponFormSchema.parse(base));
    expect(input).toMatchObject({
      code: "DETTY-DEC",
      value: 15,
      minSpend: 2_000_000,
    });
    expect(new Date(input.endsAt!).getHours()).toBe(23);
    expect(CouponInput.safeParse(input).success).toBe(true);
  });

  it("reads a fixed discount in naira", () => {
    const input = formToCouponInput(
      CouponFormSchema.parse({ ...base, type: "fixed", value: "2,500" }),
    );
    expect(input.value).toBe(250_000);
  });

  it("keeps percentages between 1 and 100 and dates in order", () => {
    const result = CouponFormSchema.safeParse({
      ...base,
      value: "150",
      endsAt: "2026-11-01",
    });
    const errors = result.error?.flatten().fieldErrors;
    expect(errors?.value).toBeDefined();
    expect(errors?.endsAt).toBeDefined();
  });
});
