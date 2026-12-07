import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { authApi } from "@/api/endpoints";
import { primeSession } from "@/api/queries";
import { dashboardRoutes } from "@/types/routes";

/** Signs in to the seeded demo store in one step. */
export function useDemoLogin() {
  const client = useQueryClient();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: authApi.demoLogin,
    onSuccess: (session) => {
      primeSession(client, session);
      navigate(dashboardRoutes.home);
    },
    onError: () => toast.error("The demo couldn't start. Please try again."),
  });
  return { start: () => mutation.mutate(), isLoading: mutation.isPending };
}
