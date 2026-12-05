import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "node",
      include: ["src/**/*.test.ts"],
      setupFiles: ["src/test/setup-api.ts"],
      // Node has no page origin, so the API client needs an absolute URL.
      env: { VITE_API_BASE_URL: "http://localhost/api" },
    },
  }),
);
