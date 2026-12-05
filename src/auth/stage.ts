import { tokenStore } from "@/api/client";
import { useMe, useStore } from "@/api/queries";
import { AuthRoutes, dashboardRoutes, onboardingRoutes } from "@/types/routes";

/**
 * Where a visitor is in the seller journey. Each stage owns a set of
 * routes; the route guard sends anyone in the wrong place to their stage's
 * home.
 */
export type Stage = "guest" | "accountType" | "onboarding" | "dashboard";

export const stageHome: Record<Stage, string> = {
  guest: AuthRoutes.logIn,
  accountType: AuthRoutes.accountType,
  onboarding: onboardingRoutes.start,
  dashboard: dashboardRoutes.home,
};

export type StageState =
  | { status: "loading" }
  | { status: "error"; retry: () => void }
  | { status: "ready"; stage: Stage };

export function useStage(): StageState {
  const hasToken = Boolean(tokenStore.get());
  const me = useMe();
  const needsStore = hasToken && Boolean(me.data?.accountType);
  const store = useStore({ enabled: needsStore });

  if (!hasToken) return { status: "ready", stage: "guest" };
  if (me.isPending) return { status: "loading" };
  if (me.isError) {
    // A 401 has already cleared the token, so the visitor is a guest again.
    return tokenStore.get()
      ? { status: "error", retry: () => void me.refetch() }
      : { status: "ready", stage: "guest" };
  }
  if (!me.data.accountType) return { status: "ready", stage: "accountType" };
  if (store.isPending) return { status: "loading" };
  if (store.isError)
    return { status: "error", retry: () => void store.refetch() };
  return {
    status: "ready",
    stage: store.data.status === "draft" ? "onboarding" : "dashboard",
  };
}
