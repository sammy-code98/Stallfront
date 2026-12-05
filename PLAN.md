# Stallfront — Build Plan

Stallfront is a vendor dashboard for a multi-vendor e-commerce marketplace. Sellers sign up, verify their identity, set up a store, and manage products, orders, promotions and payouts.

**Approach:** front end only, with a mock back end. All API calls go through a typed API layer to a mocked REST API built with [MSW](https://mswjs.io). The mock API runs in the browser in development and in production, so the deployed demo needs no server. Data is kept per visitor in IndexedDB, and to move to a real back end you only change the base URL.

**Stack:** React 18, Vite, TypeScript, Tailwind + HeroUI, React Router 7, TanStack Query, react-hook-form + zod, Jotai, Recharts, MSW.

---

## Phase 0: Foundation
- [x] Turn the folder into a git repo, rename the project to Stallfront (package name, page titles, copy), and rename the `enita-*` Tailwind tokens to `brand-*`
- [x] Fix the misspelled file and folder names (`Dasboard.layout`, `CustomeUploaders`, `IndividaulAccountModal`)
- [x] Use the `@/` import shortcut everywhere
- [x] Remove the leftover `console.log` calls and placeholder copy
- [x] Match the React type definitions to React 18
- [x] Fix schema bugs (last-name error message; website and map link should be optional)
- [x] Add a Prettier config and `.env.example`
- [x] Replace the starter README

## Phase 1: Mock API (MSW)
- [x] `src/api/`: typed client (axios), with zod contracts that every response is checked against
- [x] `src/mocks/`: in-browser database (users, stores, onboarding, products, orders, coupons, payouts, uploads) saved to IndexedDB
- [x] Seed data: a demo seller ("Adire House") with 30 products and about 90 days of orders, the same for every visitor
- [x] Endpoint handlers: auth (signup, code check, login + 2FA, password reset, demo login), onboarding, uploads, products, orders, coupons, dashboard, financials, payouts, demo reset
- [x] Simulated delay (200–600 ms) and a "chaos" switch (`localStorage["sf:chaos"] = "1"`)
- [x] Codes are returned as `demoCode` (the screens that show them come in Phase 2); uploads stored as blobs
- [x] A new store is approved automatically 30 s after the seller submits it
- [x] Vitest: 26 tests run the real client against the handlers in Node
- [x] Auth screens: two layouts merged into one simpler shell with a single photo instead of the carousel; react-slick removed

## Phase 2: Connect the flows ✓
- [x] React Query hooks for the session, store and onboarding; one "stage" per visitor (guest, account type, onboarding, dashboard)
- [x] Route guard: each route group admits one stage and sends everyone else where they belong
- [x] Auth forms call the API, show server field errors on the right field, and show the demo code on screen (one shared code screen for sign-up, login and reset)
- [x] Visitors outside Nigeria go to the waitlist; individual sellers are supported and skip the business steps
- [x] Onboarding rebuilt as one route per section (`/onboarding/:section`), saved after every step and resumable after a reload; real uploads with previews
- [x] Onboarding forms use real Nigerian data (36 states and the FCT, banks, CAC/TIN/NAFDAC formats); NAFDAC only asked for when it applies
- [x] Review page summarises every section with edit links, then submits; the dashboard follows the real store status and switches to approved without a reload
- [x] The mock database writes before it responds, so a save survives closing the tab
- [x] Tests: 34 (API contract, onboarding order, durability, form rules)

## Phase 3: Dashboard pages
- [ ] Products: list, add/edit with images, categories, stock levels and low-stock alerts
- [ ] Orders: list with filters, detail page, status changes (pending → shipped → delivered, returns)
- [ ] Promotions: coupon codes
- [ ] Financials: revenue (from orders), payouts
- [ ] Store settings and account
- [ ] Cut Messages and Expenses from the sidebar

## Phase 4: Real data and demo account
- [ ] KPIs, sales chart, top sellers and low-stock list calculated from the data
- [ ] "Try the demo" sign-in button and a "Reset demo data" button

## Phase 5: Polish and testing
- [ ] Loading, empty and error states on every page; 404 page; error boundary
- [ ] Accessibility and mobile checks
- [ ] Testing Library tests for forms and helper functions (Vitest is already set up)
- [ ] Playwright test of the whole flow: sign up → onboard → add a product → fulfil an order

## Phase 6: Ship
- [ ] Deploy to Vercel (replaces the CodeDeploy setup)
- [ ] README: GIF, screenshots, architecture diagram, demo login details, live link
