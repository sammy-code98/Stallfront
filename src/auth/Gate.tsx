import { Navigate, Outlet, useLocation } from "react-router";
import { PageError, PageLoader } from "@/components/PageState";
import { stageHome, useStage, type Stage } from "./stage";

/**
 * Layout route that renders its children only for visitors at one of the
 * allowed stages, and redirects everyone else to where they belong.
 */
export default function Gate({ allow }: { allow: Stage[] }) {
  // Subscribing to the location re-checks the stage on every navigation:
  // the router reuses this element, and the session token isn't reactive.
  useLocation();
  const state = useStage();

  if (state.status === "loading") return <PageLoader />;
  if (state.status === "error") {
    return (
      <PageError
        title="We couldn't load your account"
        body="Check your connection and try again."
        onRetry={state.retry}
      />
    );
  }
  if (allow.includes(state.stage)) return <Outlet />;
  return <Navigate to={stageHome[state.stage]} replace />;
}
