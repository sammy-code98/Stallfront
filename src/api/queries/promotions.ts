import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CouponInput } from "../contracts";
import { couponsApi } from "../endpoints";
import { queryKeys } from "./keys";

export function useCoupons() {
  return useQuery({ queryKey: queryKeys.coupons, queryFn: couponsApi.list });
}

function useCouponsChanged() {
  const client = useQueryClient();
  return () => void client.invalidateQueries({ queryKey: queryKeys.coupons });
}

export function useCreateCoupon() {
  const onSuccess = useCouponsChanged();
  return useMutation({
    mutationFn: (input: CouponInput) => couponsApi.create(input),
    onSuccess,
  });
}

export function useUpdateCoupon() {
  const onSuccess = useCouponsChanged();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<CouponInput> }) =>
      couponsApi.update(id, input),
    onSuccess,
  });
}

export function useDeleteCoupon() {
  const onSuccess = useCouponsChanged();
  return useMutation({
    mutationFn: (id: string) => couponsApi.remove(id),
    onSuccess,
  });
}
