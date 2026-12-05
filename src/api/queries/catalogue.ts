import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { Product, ProductInput, ProductQuery } from "../contracts";
import { productsApi } from "../endpoints";
import { queryKeys } from "./keys";

export function useProducts(query: ProductQuery) {
  return useQuery({
    queryKey: queryKeys.productList(query),
    queryFn: () => productsApi.list(query),
    placeholderData: keepPreviousData,
  });
}

export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.product(id ?? ""),
    queryFn: () => productsApi.get(id!),
    enabled: Boolean(id),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: productsApi.categories,
    staleTime: 5 * 60_000,
  });
}

/** Stock and catalogue changes show up on the dashboard too. */
function useCatalogueChanged() {
  const client = useQueryClient();
  return (product?: Product) => {
    if (product) client.setQueryData(queryKeys.product(product.id), product);
    void client.invalidateQueries({ queryKey: queryKeys.products });
    void client.invalidateQueries({ queryKey: queryKeys.dashboard });
  };
}

export function useCreateProduct() {
  const changed = useCatalogueChanged();
  return useMutation({
    mutationFn: (input: ProductInput) => productsApi.create(input),
    onSuccess: changed,
  });
}

export function useUpdateProduct() {
  const changed = useCatalogueChanged();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<ProductInput> }) =>
      productsApi.update(id, input),
    onSuccess: changed,
  });
}

export function useDeleteProduct() {
  const client = useQueryClient();
  const changed = useCatalogueChanged();
  return useMutation({
    mutationFn: (id: string) => productsApi.remove(id),
    onSuccess: (_ok, id) => {
      client.removeQueries({ queryKey: queryKeys.product(id) });
      changed();
    },
  });
}
