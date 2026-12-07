import { Link, useRouteError } from "react-router";
import { Button } from "@heroui/react";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import { button, linkButton } from "@/components/Dashboard/ui/styles";
import { dashboardRoutes } from "@/types/routes";
import {
  describeRouteError,
  problemCopy,
  type RouteProblem,
} from "@/pages/ErrorPage/describe";

/**
 * Errors inside the dashboard render in the page area, so the sidebar and
 * tabs stay put and the seller can carry on elsewhere.
 */
function DashboardProblem({ problem }: { problem: RouteProblem }) {
  const { title, body } = problemCopy[problem];
  return (
    <>
      <PageHeader title={title} description={body} />
      <div className="flex flex-wrap gap-3">
        {problem !== "notFound" && (
          <Button
            radius="sm"
            className={button.ink}
            onPress={() => window.location.reload()}
          >
            Reload page
          </Button>
        )}
        <Link
          to={dashboardRoutes.home}
          className={`${linkButton} ${
            problem === "notFound"
              ? button.ink
              : `${button.outline} hover:bg-brand-white-300`
          }`}
        >
          Back to your dashboard
        </Link>
      </div>
    </>
  );
}

export function DashboardRouteError() {
  return <DashboardProblem problem={describeRouteError(useRouteError())} />;
}

export function DashboardNotFound() {
  return <DashboardProblem problem="notFound" />;
}
