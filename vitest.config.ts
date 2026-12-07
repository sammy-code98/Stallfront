import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      // Node has no page origin, so the API client needs an absolute URL.
      env: { VITE_API_BASE_URL: "http://localhost/api" },
      projects: [
        {
          extends: true,
          test: {
            name: "api",
            environment: "node",
            include: ["src/**/*.test.ts"],
            setupFiles: ["src/test/setup-api.ts"],
          },
        },
        {
          extends: true,
          test: {
            name: "ui",
            environment: "jsdom",
            include: ["src/**/*.test.tsx"],
            setupFiles: ["src/test/setup-api.ts", "src/test/setup-ui.ts"],
          },
        },
      ],
    },
  }),
);
