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

## Phase 3: Dashboard pages ✓
- [x] New dashboard shell: ink sidebar on desktop, drawer menu on tablets, bottom tabs on phones; selling pages lock (and unlock by themselves) while a store is under review
- [x] Products: list with status, category, low-stock and search filters kept in the URL; add and edit with up to six photos, naira prices, compare-at price, stock and alert level; drafts, archive and restore, delete (refused for products with orders)
- [x] Orders: list with status counts, search and date range; detail page with items, totals, the seller's share after the fee, customer, history, and the next step as one button; cancelling and returns ask first
- [x] Promotions: coupon codes with percentage or fixed discounts, minimum spend, usage limit and dates; pause with a switch; edit in a side panel with a live preview
- [x] Payouts: next payout and bank account, earnings by period with a chart, payout history
- [x] Settings: store details and logo, the seller's own details, password change (new API endpoints with tests)
- [x] Messages and Expenses cut; the old placeholder dashboard widgets removed
- [x] Tests: 49 (new endpoints, money and date formatting, product and coupon form rules)

## Phase 4: Real data and demo account ✓
- [x] KPIs, sales chart, top sellers and low-stock list calculated from the data (done in Phase 3: the dashboard home shows what needs doing, sales and lists from the API)
- [x] "Try the demo" sign-in button (done in Phase 1)
- [x] "Reset demo data" button (Settings, demo account only; restores the demo seller's records and keeps other accounts and the current sign-in)

## Phase 5: Polish and testing ✓
- [x] Loading, empty and error states on every page; 404 page; error boundary (a crash, unknown page or failed code download shows in the dashboard's page area with the shell intact; a full page elsewhere)
- [x] Accessibility and mobile checks (axe scan of 13 screens at desktop and phone size in `e2e/accessibility.spec.ts`; helper text contrast fixed; skip link)
- [x] Testing Library tests for forms and helper functions (login, settings, route errors; helpers and schemas already covered)
- [x] Playwright test of the whole flow: sign up → onboard → add a product → fulfil an order (`e2e/seller-journey.spec.ts`; new sellers now get a first order after their first product goes live)

## Phase 6: Ship
- [ ] Deploy to Vercel (replaces the CodeDeploy setup)
- [ ] README: GIF, screenshots, architecture diagram, demo login details, live link
