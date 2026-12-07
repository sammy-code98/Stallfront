import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "./client";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Retry flaky failures, but never auth or validation errors.
      retry: (count, err) =>
        count < 2 &&
        !(err instanceof ApiError && err.status < 500 && err.status > 0),
      refetchOnWindowFocus: false,
    },
  },
});
