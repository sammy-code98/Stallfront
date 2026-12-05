import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import { Provider as JotaiProvider } from "jotai";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { ToastContainer } from "react-toastify";
import { router } from "./App.tsx";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import { PageLoader } from "./components/PageState";
import { queryClient } from "./api/queryClient";
import { setUnauthorizedHandler } from "./api/client";
import { AuthRoutes } from "./types/routes";

const helmetContext = {};

// A session that expires mid-visit sends the seller back to log in.
setUnauthorizedHandler(() => {
  queryClient.clear();
  void router.navigate(AuthRoutes.logIn, { replace: true });
});

async function enableMocking() {
  // Mocks run unless explicitly turned off, so the static demo works anywhere.
  if (import.meta.env.VITE_ENABLE_MOCKS === "false") return;
  const { startMockApi } = await import("./mocks/browser");
  await startMockApi();
}

void enableMocking().then(() =>
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <HeroUIProvider>
        <JotaiProvider>
          <QueryClientProvider client={queryClient}>
            <HelmetProvider context={helmetContext}>
              <Suspense fallback={<PageLoader />}>
                <RouterProvider router={router} />
              </Suspense>
            </HelmetProvider>
          </QueryClientProvider>
          <ToastContainer />
        </JotaiProvider>
      </HeroUIProvider>
    </StrictMode>,
  ),
);
