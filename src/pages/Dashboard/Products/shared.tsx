import type { Product, ProductStatus } from "@/api/contracts";
import { productStatusLabel } from "./status";
import StatusChip, { type Tone } from "@/components/Dashboard/ui/StatusChip";

const productStatusTone: Record<ProductStatus, Tone> = {
  active: "success",
  draft: "neutral",
  archived: "muted",
};

export function ProductStatusChip({ status }: { status: ProductStatus }) {
  return (
    <StatusChip tone={productStatusTone[status]}>
      {productStatusLabel[status]}
    </StatusChip>
  );
}

/** "Out of stock", "3 left" or "48 in stock", coloured when it needs action. */
export function StockLevel({ product }: { product: Product }) {
  if (product.stock === 0) {
    return <span className="font-medium text-[#B42F0A]">Out of stock</span>;
  }
  if (product.stock <= product.lowStockThreshold) {
    return (
      <span className="font-medium tabular-nums text-[#8A5300]">
        {product.stock} left
      </span>
    );
  }
  return (
    <span className="tabular-nums text-brand-black">
      {product.stock.toLocaleString()} in stock
    </span>
  );
}

/** The cover image, or the product's initial on a quiet tile. */
export function ProductThumb({
  product,
  size = "size-11",
}: {
  product: Pick<Product, "name" | "images">;
  size?: string;
}) {
  const cover = product.images[0];
  return cover ? (
    <img
      src={cover}
      alt=""
      className={`${size} shrink-0 rounded-md bg-brand-white-300 object-cover`}
    />
  ) : (
    <span
      aria-hidden
      className={`${size} flex shrink-0 items-center justify-center rounded-md bg-brand-white-300 font-semibold text-brand-grey`}
    >
      {product.name.charAt(0).toUpperCase()}
    </span>
  );
}
