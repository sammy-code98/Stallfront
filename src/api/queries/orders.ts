import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type { OrderQuery, OrderStatus } from "../contracts";
import { ordersApi } from "../endpoints";
import { queryKeys } from "./keys";

export function useOrders(query: OrderQuery) {
  return useQuery({
    queryKey: queryKeys.orderList(query),
    queryFn: () => ordersApi.list(query),
    placeholderData: keepPreviousData,
  });
}

export function useOrder(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.order(id ?? ""),
    queryFn: () => ordersApi.get(id!),
    enabled: Boolean(id),
  });
}

export function useOrderCounts(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: queryKeys.orderCounts,
    queryFn: ordersApi.counts,
    enabled: options.enabled ?? true,
    staleTime: 30_000,
    // Keeps the pending badge current when new orders come in.
    refetchInterval: 60_000,
  });
}

export function useUpdateOrderStatus() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      ordersApi.updateStatus(id, status),
    onSuccess: (order) => {
      client.setQueryData(queryKeys.order(order.id), order);
      void client.invalidateQueries({ queryKey: queryKeys.orders });
      void client.invalidateQueries({ queryKey: queryKeys.dashboard });
      void client.invalidateQueries({ queryKey: queryKeys.financials });
      // Cancelled and returned items go back into stock.
      if (order.status === "cancelled" || order.status === "returned") {
        void client.invalidateQueries({ queryKey: queryKeys.products });
      }
    },
  });
}
