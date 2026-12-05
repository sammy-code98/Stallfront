import { z } from "zod";
import { Upload, type Product, type ProductInput } from "@/api/contracts";
import { koboToInput, nairaToKobo } from "@/utils/format";

export const MAX_PRODUCT_IMAGES = 6;

const naira = z
  .string()
  .trim()
  .refine((v) => v === "" || nairaToKobo(v) !== null, {
    message: "Enter an amount in naira, like 18500 or 18,500.50",
  });

const wholeNumber = (message: string) =>
  z
    .string()
    .trim()
    .regex(/^\d+$/, message)
    .refine((v) => Number(v) <= 100_000, "That's more than we can track");

/** The product form works in what sellers type: naira strings, not kobo. */
export const ProductFormSchema = z
  .object({
    name: z.string().trim().min(2, "Enter a product name").max(80),
    description: z.string().trim().max(1000, "Keep it under 1,000 characters"),
    images: z.array(Upload).max(MAX_PRODUCT_IMAGES),
    category: z.string().min(1, "Choose a category"),
    price: naira.refine((v) => v !== "", "Enter a price"),
    compareAtPrice: naira,
    sku: z
      .string()
      .trim()
      .min(1, "Enter a SKU")
      .max(32)
      .regex(/^[A-Za-z0-9-_]+$/, "Use letters, numbers and dashes only"),
    stock: wholeNumber("Enter how many you have, like 12"),
    lowStockThreshold: wholeNumber("Enter a whole number, like 5"),
    status: z.enum(["active", "draft"]),
  })
  .superRefine((form, ctx) => {
    const price = nairaToKobo(form.price);
    const was = nairaToKobo(form.compareAtPrice);
    if (price !== null && price <= 0) {
      ctx.addIssue({
        code: "custom",
        path: ["price"],
        message: "The price must be more than ₦0",
      });
    }
    if (form.compareAtPrice && price !== null && was !== null && was <= price) {
      ctx.addIssue({
        code: "custom",
        path: ["compareAtPrice"],
        message: "Make it higher than the price, or leave it empty",
      });
    }
  });
export type ProductForm = z.infer<typeof ProductFormSchema>;

/** A saved image URL, shaped like a fresh upload so the form treats both alike. */
const imageFromUrl = (url: string, i: number): Upload => ({
  id: `existing-${i}`,
  url,
  name: `Image ${i + 1}`,
  size: 0,
  type: "image/*",
});

export function productToForm(product?: Product): ProductForm {
  return {
    name: product?.name ?? "",
    description: product?.description ?? "",
    images: product?.images.map(imageFromUrl) ?? [],
    category: product?.category ?? "",
    price: koboToInput(product?.price),
    compareAtPrice: koboToInput(product?.compareAtPrice),
    sku: product?.sku ?? "",
    stock: product ? String(product.stock) : "",
    lowStockThreshold: String(product?.lowStockThreshold ?? 5),
    status: product?.status === "draft" ? "draft" : "active",
  };
}

export function formToInput(form: ProductForm): ProductInput {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
    images: form.images.map((image) => image.url),
    category: form.category,
    price: nairaToKobo(form.price)!,
    compareAtPrice: form.compareAtPrice
      ? nairaToKobo(form.compareAtPrice)
      : null,
    sku: form.sku.trim().toUpperCase(),
    stock: Number(form.stock),
    lowStockThreshold: Number(form.lowStockThreshold),
    status: form.status,
  };
}
