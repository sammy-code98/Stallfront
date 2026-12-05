import { useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { Button, Select, SelectItem } from "@heroui/react";
import { LuPackage, LuPlus, LuTriangleAlert } from "react-icons/lu";
import { ProductStatus, ProductQuery } from "@/api/contracts";
import { useCategories, useProducts } from "@/api/queries";
import EmptyState from "@/components/Dashboard/ui/EmptyState";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import Pagination from "@/components/Dashboard/ui/Pagination";
import QueryError from "@/components/Dashboard/ui/QueryError";
import SearchField from "@/components/Dashboard/ui/SearchField";
import { ListSkeleton } from "@/components/Dashboard/ui/Skeleton";
import { button } from "@/components/Dashboard/ui/styles";
import { dashboardRoutes } from "@/types/routes";
import { formatNaira, plural } from "@/utils/format";
import { useListParams } from "../useListParams";
import { ProductStatusChip, ProductThumb, StockLevel } from "./shared";

const PAGE_SIZE = 20;
const FILTER_KEYS = ["status", "category", "search", "stock", "sort"] as const;

const STATUS_FILTERS = [
  { key: "", label: "All" },
  { key: "active", label: "Active" },
  { key: "draft", label: "Drafts" },
  { key: "archived", label: "Archived" },
];

const SORTS = [
  { key: "", label: "Newest first" },
  { key: "name", label: "Name, A to Z" },
  { key: "stock_asc", label: "Lowest stock" },
  { key: "price_asc", label: "Price, low to high" },
  { key: "price_desc", label: "Price, high to low" },
];

const selectClasses = { trigger: "border-1 bg-brand-white-100" };

/** How many active products are at or below their alert level. */
function useLowStockCount() {
  const low = useProducts({ lowStock: true, pageSize: 1 });
  return low.data?.total ?? 0;
}

export default function ProductsPage() {
  const navigate = useNavigate();
  const { values, page, set, isFiltered, clear } = useListParams(FILTER_KEYS);
  const lowStockOnly = values.stock === "low";
  const query = useMemo<ProductQuery>(() => {
    const status = ProductStatus.safeParse(values.status);
    const sort = ProductQuery.shape.sort.safeParse(values.sort || undefined);
    return {
      status: status.success ? status.data : undefined,
      category: values.category || undefined,
      search: values.search || undefined,
      lowStock: lowStockOnly || undefined,
      sort: sort.success ? sort.data : undefined,
      page,
      pageSize: PAGE_SIZE,
    };
  }, [values, lowStockOnly, page]);

  const products = useProducts(query);
  const categories = useCategories();
  const lowStockCount = useLowStockCount();
  const list = products.data;

  const addButton = (
    <Button
      radius="sm"
      className={button.primary}
      startContent={<LuPlus aria-hidden className="size-4" />}
      onPress={() => navigate(dashboardRoutes.newProduct)}
    >
      Add product
    </Button>
  );

  return (
    <>
      <PageHeader
        title="Products"
        description="Everything in your catalogue. Buyers only see active products."
        // An empty catalogue offers the button in the empty state instead.
        actions={list?.total === 0 && !isFiltered ? undefined : addButton}
      />

      {lowStockCount > 0 && !lowStockOnly && (
        <div className="mb-6 flex flex-col gap-3 rounded-lg bg-brand-primary-300 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-3 text-brand-black">
            <LuTriangleAlert
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-[#8A5300]"
            />
            <span>
              <span className="font-medium">
                {plural(lowStockCount, "product")}{" "}
                {lowStockCount === 1 ? "is" : "are"} running low.
              </span>{" "}
              Restock soon so you don't miss orders.
            </span>
          </p>
          <Button
            size="sm"
            radius="sm"
            variant="bordered"
            className={`${button.outline} shrink-0`}
            onPress={() => set({ stock: "low", status: null })}
          >
            Show them
          </Button>
        </div>
      )}

      <div className="space-y-4">
        <div
          role="group"
          aria-label="Filter by status"
          className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0"
        >
          {STATUS_FILTERS.map((option) => {
            const active = values.status === option.key && !lowStockOnly;
            return (
              <button
                key={option.key || "all"}
                type="button"
                aria-pressed={active}
                onClick={() => set({ status: option.key || null, stock: null })}
                className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black3 ${
                  active
                    ? "bg-brand-black3 text-brand-white-100"
                    : "text-brand-grey hover:bg-brand-white-300 hover:text-brand-black"
                }`}
              >
                {option.label}
              </button>
            );
          })}
          <button
            type="button"
            aria-pressed={lowStockOnly}
            onClick={() => set({ stock: lowStockOnly ? null : "low" })}
            className={`shrink-0 rounded-md px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black3 ${
              lowStockOnly
                ? "bg-brand-black3 text-brand-white-100"
                : "text-brand-grey hover:bg-brand-white-300 hover:text-brand-black"
            }`}
          >
            Low stock
            {lowStockCount > 0 && (
              <span
                className={`ml-2 tabular-nums ${lowStockOnly ? "text-brand-white-100/70" : "text-brand-grey/80"}`}
              >
                {lowStockCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchField
            label="Search products"
            placeholder="Name or SKU"
            value={values.search}
            onSearch={(search) => set({ search })}
          />
          <Select
            aria-label="Category"
            placeholder="All categories"
            selectedKeys={values.category ? [values.category] : []}
            onSelectionChange={(keys) =>
              set({ category: String(Array.from(keys)[0] ?? "") })
            }
            variant="bordered"
            radius="sm"
            className="sm:max-w-48"
            classNames={selectClasses}
          >
            {(categories.data ?? []).map((c) => (
              <SelectItem key={c}>{c}</SelectItem>
            ))}
          </Select>
          <Select
            aria-label="Sort by"
            selectedKeys={[values.sort]}
            onSelectionChange={(keys) =>
              set({ sort: String(Array.from(keys)[0] ?? "") })
            }
            disallowEmptySelection
            variant="bordered"
            radius="sm"
            className="sm:max-w-48"
            classNames={selectClasses}
          >
            {SORTS.map((s) => (
              <SelectItem key={s.key}>{s.label}</SelectItem>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-6">
        {products.isPending ? (
          <ListSkeleton />
        ) : products.isError ? (
          <QueryError
            what="your products"
            error={products.error}
            onRetry={() => void products.refetch()}
          />
        ) : list && list.items.length === 0 ? (
          <div className="rounded-lg border border-brand-white-200">
            {isFiltered ? (
              <EmptyState
                icon={<LuPackage />}
                title={
                  lowStockOnly ? "Nothing is running low" : "No products match"
                }
                body={
                  lowStockOnly
                    ? "Every active product has more stock than its alert level."
                    : "Try another filter, or check the spelling of the name or SKU."
                }
                action={
                  <Button
                    radius="sm"
                    variant="bordered"
                    className={button.outline}
                    onPress={clear}
                  >
                    Show all products
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon={<LuPackage />}
                title="Add your first product"
                body="Give it a name, a price and how many you have. You can save it as a draft and finish it later."
                action={addButton}
              />
            )}
          </div>
        ) : (
          list && (
            <div
              className={`transition-opacity ${products.isPlaceholderData ? "opacity-60" : ""}`}
            >
              <table className="hidden w-full table-fixed text-left md:table">
                <colgroup>
                  <col />
                  <col className="w-40" />
                  <col className="w-32" />
                  <col className="w-36" />
                  <col className="w-28" />
                </colgroup>
                <thead>
                  <tr className="border-b border-brand-white-200 text-sm text-brand-grey">
                    <th scope="col" className="py-3 pr-4 font-medium">
                      Product
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Category
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right font-medium"
                    >
                      Price
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      Stock
                    </th>
                    <th scope="col" className="py-3 pl-4 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-white-200">
                  {list.items.map((product) => (
                    <tr
                      key={product.id}
                      onClick={() =>
                        navigate(dashboardRoutes.product(product.id))
                      }
                      className="cursor-pointer transition-colors hover:bg-brand-white-400"
                    >
                      <td className="max-w-0 py-3 pr-4">
                        <div className="flex items-center gap-3">
                          <ProductThumb product={product} />
                          <div className="min-w-0">
                            <Link
                              to={dashboardRoutes.product(product.id)}
                              onClick={(e) => e.stopPropagation()}
                              className="block truncate rounded font-medium text-brand-black underline-offset-4 hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="text-sm text-brand-grey">
                              {product.sku}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-brand-grey">
                        {product.category}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums">
                        <span className="font-medium text-brand-black">
                          {formatNaira(product.price)}
                        </span>
                        {product.compareAtPrice && (
                          <s className="block text-sm text-brand-grey">
                            {formatNaira(product.compareAtPrice)}
                          </s>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <StockLevel product={product} />
                      </td>
                      <td className="py-3 pl-4">
                        <ProductStatusChip status={product.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <ul className="divide-y divide-brand-white-200 border-y border-brand-white-200 md:hidden">
                {list.items.map((product) => (
                  <li key={product.id}>
                    <Link
                      to={dashboardRoutes.product(product.id)}
                      className="flex gap-3 py-4"
                    >
                      <ProductThumb product={product} size="size-14" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate font-medium text-brand-black">
                            {product.name}
                          </p>
                          <span className="shrink-0 font-medium tabular-nums text-brand-black">
                            {formatNaira(product.price)}
                          </span>
                        </div>
                        <p className="text-sm text-brand-grey">
                          {product.sku} · {product.category}
                        </p>
                        <div className="mt-1.5 flex items-center justify-between gap-2 text-sm">
                          <StockLevel product={product} />
                          {product.status !== "active" && (
                            <ProductStatusChip status={product.status} />
                          )}
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <Pagination
                page={list.page}
                pageSize={list.pageSize}
                total={list.total}
                noun="products"
                onChange={(p) => {
                  set({ page: p });
                  window.scrollTo({ top: 0 });
                }}
              />
            </div>
          )
        )}
      </div>
    </>
  );
}
