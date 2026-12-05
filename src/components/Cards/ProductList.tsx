import { BsArrowRight } from "react-icons/bs";
import { Image } from "@heroui/react";

interface Product {
  id: number;
  name: string;
  image: string;
  stock?: number;
  sales?: string;
}

interface ProductListCardProps {
  title: string;
  products: Product[];
  type: "lowStock" | "topSelling";
}

export default function ProductListCard({
  title,
  products,
  type,
}: ProductListCardProps) {
  return (
    <div className="rounded-2xl border border-brand-border p-6 space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-medium mb-2">{title}</h3>
        <BsArrowRight className="w-5 h-5 text-brand-black/70" />
      </div>

      {/* Products */}
      {products.length > 0 &&
        products.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Image
                src={product.image}
                alt={product.name}
                width={40}
                height={40}
                className="rounded-md shrink-0"
              />
              <div className="min-w-0">
                <p className="text-sm text-brand-black truncate">
                  {product.name}
                </p>

                {type === "lowStock" && (
                  <div className="max-w-[150px] md:max-w-[200px] w-full h-3 flex items-center px-0.5 bg-gray-200 rounded-full mt-1">
                    <div
                      className="h-2 rounded-full bg-red-500"
                      style={{ width: "20%" }}
                    />
                  </div>
                )}

                {type === "topSelling" && (
                  <p className="text-sm text-brand-grey/70 truncate">
                    {product.sales} Sales
                  </p>
                )}
              </div>
            </div>

            {type === "lowStock" && (
              <p className="text-sm text-[#A5170F] shrink-0">
                {product.stock} left
              </p>
            )}
          </div>
        ))}
    </div>
  );
}
