import type { ProductStatus } from "@/api/contracts";

export const productStatusLabel: Record<ProductStatus, string> = {
  active: "Active",
  draft: "Draft",
  archived: "Archived",
};

/** Categories offered when adding a product. */
export { CATEGORIES as PRODUCT_CATEGORIES } from "@/pages/Onboarding/options";
