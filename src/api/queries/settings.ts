import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Store, User } from "../contracts";
import { authApi, storeApi } from "../endpoints";
import { queryKeys } from "./keys";

export function useUpdateStore() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: storeApi.update,
    onSuccess: (store) => client.setQueryData<Store>(queryKeys.store, store),
  });
}

export function useUpdateProfile() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: authApi.updateProfile,
    onSuccess: (user) => client.setQueryData<User>(queryKeys.me, user),
  });
}

export function useChangePassword() {
  return useMutation({ mutationFn: authApi.changePassword });
}
