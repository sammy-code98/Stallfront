import { Link, useNavigate, useRouteError } from "react-router";
import { Button } from "@heroui/react";
import HelmetHeader from "@/components/HelmetHeader";
import { button, linkButton } from "@/components/Dashboard/ui/styles";
import Logo from "@/assets/logo.svg";
import { AuthRoutes } from "@/types/routes";
import { describeRouteError, problemCopy, type RouteProblem } from "./describe";

/** Shown when an error stops a page outside the dashboard from rendering. */
function ProblemPage({
  problem,
  detail,
}: {
  problem: RouteProblem;
  detail?: string;
}) {
  const navigate = useNavigate();
  const { title, body } = problemCopy[problem];
  const reload = () => window.location.reload();

  return (
    <>
      <HelmetHeader title={title} description={body} />
      <div className="flex min-h-dvh flex-col bg-brand-white-100 px-6 py-5 sm:px-10">
        <header>
          <Link
            to={AuthRoutes.home}
            className="inline-flex items-center gap-2 rounded-md"
          >
            <img src={Logo} alt="" className="size-7" />
            <span className="text-lg font-semibold tracking-tight text-brand-black">
              Stallfront
            </span>
          </Link>
        </header>
        <main className="flex flex-1 items-center">
          <div className="mx-auto w-full max-w-md py-16">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
              {title}
            </h1>
            <p className="mt-3 text-pretty text-brand-grey">{body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {problem === "notFound" ? (
                <>
                  <Link
                    to={AuthRoutes.home}
                    className={`${linkButton} ${button.primary}`}
                  >
                    Go to the homepage
                  </Link>
                  <Button
                    radius="sm"
                    variant="bordered"
                    className={button.outline}
                    onPress={() => navigate(-1)}
                  >
                    Go back
                  </Button>
                </>
              ) : (
                <>
                  <Button radius="sm" className={button.ink} onPress={reload}>
                    Reload page
                  </Button>
                  <Link
                    to={AuthRoutes.home}
                    className={`${linkButton} ${button.outline} hover:bg-brand-white-300`}
                  >
                    Go to the homepage
                  </Link>
                </>
              )}
            </div>
            {detail && (
              <details className="mt-10 text-sm text-brand-grey">
                <summary className="cursor-pointer">Error details</summary>
                <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md bg-brand-white-300 p-3 font-mono text-xs text-brand-black">
                  {detail}
                </pre>
              </details>
            )}
          </div>
        </main>
      </div>
    </>
  );
}

/** The router's errorElement: unknown URLs, crashes and stale code. */
export default function RouteError() {
  const error = useRouteError();
  const problem = describeRouteError(error);
  const detail =
    import.meta.env.DEV && problem === "crash" && error instanceof Error
      ? (error.stack ?? error.message)
      : undefined;
  return <ProblemPage problem={problem} detail={detail} />;
}

/** The catch-all route for addresses that match nothing. */
export function NotFoundPage() {
  return <ProblemPage problem="notFound" />;
}
