import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { Range } from "../contracts";
import { dashboardApi, financeApi, storeApi } from "../endpoints";
import { queryKeys } from "./keys";

export function useFinancialSummary(range: Range) {
  return useQuery({
    queryKey: queryKeys.financialSummary(range),
    queryFn: () => financeApi.summary(range),
    placeholderData: keepPreviousData,
  });
}

export function usePayouts() {
  return useQuery({
    queryKey: queryKeys.payouts,
    queryFn: financeApi.payouts,
  });
}

export function usePayoutAccount() {
  return useQuery({
    queryKey: queryKeys.payoutAccount,
    queryFn: storeApi.payoutAccount,
    staleTime: Infinity,
    retry: false,
  });
}

export function useDashboardSummary(range: Range) {
  return useQuery({
    queryKey: queryKeys.dashboardSummary(range),
    queryFn: () => dashboardApi.summary(range),
    placeholderData: keepPreviousData,
  });
}
