import { isRouteErrorResponse } from "react-router";

export type RouteProblem = "notFound" | "stale" | "crash";

/** A failed lazy import means the code on the server has changed since
 *  this tab loaded; a reload fixes it. */
const STALE_CHUNK =
  /dynamically imported module|Importing a module script failed|error loading dynamically imported module|Loading chunk/i;

export function describeRouteError(error: unknown): RouteProblem {
  if (isRouteErrorResponse(error) && error.status === 404) return "notFound";
  if (error instanceof Error && STALE_CHUNK.test(error.message)) return "stale";
  return "crash";
}

export const problemCopy: Record<
  RouteProblem,
  { title: string; body: string }
> = {
  notFound: {
    title: "We can't find that page",
    body: "The link may be broken, or the page may have moved.",
  },
  stale: {
    title: "Stallfront has been updated",
    body: "Reload to get the latest version. Anything you've saved is safe.",
  },
  crash: {
    title: "Something went wrong on this page",
    body: "Reload to try again. If it keeps happening, go back and take another route; your saved work is safe.",
  },
};
