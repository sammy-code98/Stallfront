import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import { Provider as JotaiProvider } from "jotai";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { ToastContainer } from "react-toastify";
import { router } from "./App.tsx";
import "./index.css";
import "react-toastify/dist/ReactToastify.css";
import Loader from "./components/Loader/index.tsx";

const queryClient = new QueryClient();
const helmetContext = {};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HeroUIProvider>
      <JotaiProvider>
        <QueryClientProvider client={queryClient}>
          <HelmetProvider context={helmetContext}>
            <Suspense
              fallback={
                <Loader
                  title={"Stallfront"}
                  subText="Run your whole store from one place"
                />
              }
            >
              <RouterProvider router={router} />
            </Suspense>
          </HelmetProvider>
        </QueryClientProvider>
        <ToastContainer />
      </JotaiProvider>
    </HeroUIProvider>
  </StrictMode>,
);
