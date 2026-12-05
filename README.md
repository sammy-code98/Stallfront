# Stallfront

A vendor dashboard for a multi-vendor e-commerce marketplace. Sellers create an account, verify their identity and business, set up a store, then manage products, orders, promotions and payouts from one place.

> **Status:** in active development. See [PLAN.md](PLAN.md) for the roadmap.

## Features

- **Authentication:** sign-up with email verification, login with two-factor authentication, password reset, waitlist for unsupported regions
- **Guided onboarding:** a multi-step flow covering personal details, identity verification, business registration and store setup (contact, tax compliance, payouts, shipping), with a final review step
- **Dashboard:** sales chart, order table (responsive card layout on mobile), seller summary, low-stock and top-selling products, and a review state while a new store awaits approval

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | React 18 + TypeScript, built with Vite |
| UI | Tailwind CSS + HeroUI, Framer Motion |
| Routing | React Router 7 (lazy-loaded routes) |
| Server state | TanStack Query |
| Client state | Jotai |
| Forms & validation | react-hook-form + zod |
| Charts | Recharts |
| Mock API | MSW (Mock Service Worker) |

### Why a mock back end?

Stallfront is a front-end project. Its API is a typed REST contract, served in the browser by [MSW](https://mswjs.io) in both development and the deployed demo. The demo never goes down and needs no server, and each visitor gets their own data. Every request goes through one API client, so moving to a real back end only means changing `VITE_API_BASE_URL`.

## The mock API

Everything under `/api` is answered by MSW handlers in [`src/mocks/`](src/mocks), backed by a small database saved to IndexedDB.

- **Demo account:** `demo@stallfront.app` / `demo1234`, an approved store with about 90 days of order history.
- **Verification codes:** nothing is emailed. The API returns the code as `demoCode`, and the UI shows it.
- **Store review:** a newly submitted store is approved automatically after 30 seconds.
- **Failure testing:** run `localStorage.setItem("sf:chaos", "1")` in the console to make 15% of requests fail.
- **Contract:** [`src/api/contracts.ts`](src/api/contracts.ts) defines every request and response with zod. The client checks every response against it, so the mocks can't drift from what the UI expects.

## Getting started

Requires Node 22+ and Yarn 1.

```bash
yarn install
cp .env.example .env
yarn dev
```

| Script | What it does |
| --- | --- |
| `yarn dev` | Start the dev server |
| `yarn build` | Type-check and build for production |
| `yarn preview` | Serve the production build locally |
| `yarn test` | API contract tests (Vitest + MSW in Node) |
| `yarn lint` | ESLint |
| `yarn typecheck` | TypeScript project build check |
| `yarn format` / `format:check` | Prettier |

## Project structure

```
src/
  api/           API contract (zod), HTTP client and typed endpoints
  mocks/         MSW handlers, in-browser database and seed data
  assets/        images and illustrations
  components/    shared UI and the per-step onboarding forms
  layouts/       auth, onboarding and dashboard shells
  pages/         route-level pages
  schema/        zod schemas for every form
  store/         Jotai atoms
  types/         route constants
  utils/         helper functions
```

Imports use the `@/` alias for `src/`.
