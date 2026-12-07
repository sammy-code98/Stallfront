import { screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderRoutes } from "@/test/render";
import RouteError, { NotFoundPage } from ".";

function Boom(): never {
  throw new Error("Cannot read properties of undefined");
}

function renderAt(path: string, element: React.ReactNode) {
  return renderRoutes(
    [
      {
        errorElement: <RouteError />,
        children: [
          { path: "/broken", element },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
    path,
  );
}

describe("route errors", () => {
  // React logs caught render errors; keep the test output readable.
  const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
  afterEach(() => quiet.mockClear());

  it("tells visitors when a page doesn't exist", async () => {
    renderAt("/nowhere", null);
    expect(
      await screen.findByRole("heading", { name: "We can't find that page" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Go to the homepage" }),
    ).toHaveAttribute("href", "/");
  });

  it("offers a reload when a page crashes", async () => {
    renderAt("/broken", <Boom />);
    expect(
      await screen.findByRole("heading", {
        name: "Something went wrong on this page",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Reload page" }),
    ).toBeInTheDocument();
  });

  it("explains a failed code download as an update", async () => {
    renderRoutes(
      [
        {
          errorElement: <RouteError />,
          children: [
            {
              path: "/payouts",
              lazy: () =>
                Promise.reject(
                  new TypeError(
                    "Failed to fetch dynamically imported module: /assets/Payouts.js",
                  ),
                ),
            },
          ],
        },
      ],
      "/payouts",
    );
    expect(
      await screen.findByRole("heading", {
        name: "Stallfront has been updated",
      }),
    ).toBeInTheDocument();
  });
});
