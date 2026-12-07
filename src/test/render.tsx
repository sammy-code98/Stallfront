import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { HeroUIProvider } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider as JotaiProvider, createStore } from "jotai";
import { HelmetProvider } from "react-helmet-async";
import {
  RouterProvider,
  createMemoryRouter,
  type RouteObject,
} from "react-router";

/**
 * Renders routes with the app's providers, a fresh query cache and atom
 * store, starting at `path`. Requests go to the MSW mock API.
 */
export function renderRoutes(routes: RouteObject[], path = "/") {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const wrap = (node: ReactNode) => (
    <HeroUIProvider>
      <JotaiProvider store={createStore()}>
        <QueryClientProvider client={queryClient}>
          <HelmetProvider>{node}</HelmetProvider>
        </QueryClientProvider>
      </JotaiProvider>
    </HeroUIProvider>
  );
  return { router, ...render(wrap(<RouterProvider router={router} />)) };
}
