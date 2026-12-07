import { describe, expect, it } from "vitest";
import { ProductInput } from "@/api/contracts";
import {
  ProductFormSchema,
  formToInput,
  productToForm,
  type ProductForm,
} from "./product.schema";

const valid: ProductForm = {
  ...productToForm(),
  name: "Ankara Bucket Hat",
  category: "Fashion",
  price: "7,500",
  sku: "fas-1014",
  stock: "48",
};

describe("product form", () => {
  it("turns what a seller types into the API's input", () => {
    const form = ProductFormSchema.parse(valid);
    const input = formToInput(form);
    expect(input).toMatchObject({
      price: 750_000,
      compareAtPrice: null,
      sku: "FAS-1014",
      stock: 48,
    });
    expect(ProductInput.safeParse(input).success).toBe(true);
  });

  it("needs a compare-at price above the price", () => {
    const result = ProductFormSchema.safeParse({
      ...valid,
      compareAtPrice: "7000",
    });
    expect(result.error?.flatten().fieldErrors.compareAtPrice).toBeDefined();
  });

  it("rejects prices and stock it can't read", () => {
    const result = ProductFormSchema.safeParse({
      ...valid,
      price: "0",
      stock: "2.5",
    });
    const errors = result.error?.flatten().fieldErrors;
    expect(errors?.price).toBeDefined();
    expect(errors?.stock).toBeDefined();
  });
});
