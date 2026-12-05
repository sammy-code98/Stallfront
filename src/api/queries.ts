/**
 * React Query bindings for the session, the store and onboarding. Pages read
 * server state through these hooks; nothing caches API data anywhere else.
 */
import {
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { tokenStore } from "./client";
import type { OnboardingSection, Session, Store, User } from "./contracts";
import { authApi, storeApi } from "./endpoints";

export const queryKeys = {
  me: ["me"] as const,
  store: ["store"] as const,
  onboarding: ["onboarding"] as const,
};

/** How often to re-check a store that is waiting for approval. */
const REVIEW_POLL_MS = 5_000;

export function useMe() {
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: authApi.me,
    enabled: Boolean(tokenStore.get()),
    staleTime: Infinity,
    retry: false,
  });
}

export function useStore(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: queryKeys.store,
    queryFn: storeApi.get,
    enabled: (options.enabled ?? true) && Boolean(tokenStore.get()),
    staleTime: 30_000,
    retry: false,
    // The demo approves a store 30 s after submission; polling lets the
    // dashboard change over without a reload.
    refetchInterval: (query) =>
      query.state.data?.status === "under_review" ? REVIEW_POLL_MS : false,
  });
}

export function useOnboarding() {
  return useQuery({
    queryKey: queryKeys.onboarding,
    queryFn: storeApi.getOnboarding,
    staleTime: Infinity,
  });
}

/** Seeds the cache with the signed-in user so guards don't refetch, and
 *  drops anything cached for a previous account. The `me` query itself is
 *  kept so components already watching it are notified. */
export function primeSession(client: QueryClient, session: Session) {
  client.removeQueries({
    predicate: (query) => query.queryKey[0] !== queryKeys.me[0],
  });
  client.setQueryData<User>(queryKeys.me, session.user);
}

export function useSaveSection(section: OnboardingSection) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, unknown>) =>
      storeApi.saveSection(section, data),
    onSuccess: (onboarding) => {
      client.setQueryData(queryKeys.onboarding, onboarding);
      if (section === "storeInfo") {
        void client.invalidateQueries({ queryKey: queryKeys.store });
      }
    },
  });
}

export function useSubmitOnboarding() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: storeApi.submitOnboarding,
    onSuccess: (store) => {
      client.setQueryData<Store>(queryKeys.store, store);
      void client.invalidateQueries({ queryKey: queryKeys.onboarding });
    },
  });
}

export function useSetAccountType() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: authApi.setAccountType,
    onSuccess: (user) => client.setQueryData<User>(queryKeys.me, user),
  });
}

export function useUpload() {
  return useMutation({ mutationFn: storeApi.upload });
}

export function useLogout() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: authApi.logout,
    onSettled: () => client.clear(),
  });
}
