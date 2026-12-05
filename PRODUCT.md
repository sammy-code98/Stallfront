# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: small independent sellers in Nigeria.** Makers and traders who sell crafts, fashion, beauty products and food, with catalogues of a few dozen items. Often one person runs the whole business (stock, orders, customers, money) from a phone or a laptop between other work. They sell on a multi-vendor marketplace and use Stallfront to run their side of it.

**Secondary: portfolio reviewers.** Recruiters, hiring managers and engineers judging the project, usually in a short walkthrough of the live demo. They are a real audience, but the product is designed as if it were real for sellers; reviewers are served by a working demo, honest labelling and quality they can inspect, not by a product bent around them.

## Product Purpose

Stallfront is the seller dashboard for a Nigerian multi-vendor marketplace. A seller signs up, passes identity and business verification, sets up a store, and is then approved to sell. After that they manage products and stock, fulfil orders, run promotions and track earnings and payouts.

Success for a seller: getting from sign-up to an approved store without confusion, and handling daily work (new orders, low stock, money owed to them) quickly and confidently.

Success for the project: a reviewer can open the live demo in one click and find a coherent, complete, working product.

## Positioning

Built for the one-person seller, not the operations team. The scope covers what a small seller actually does after a sale, in the order they do it. (Derived from the confirmed seller profile; there is no competitive positioning beyond this.)

## Operating Context

- **Market:** Nigeria only. Prices are in naira (stored as integer kobo). Regulated goods use NAFDAC registration numbers. Visitors outside Nigeria are sent to a waitlist. Exporting abroad is out of scope.
- **Account types:** individual sellers (no registered business; skip the business steps) and registered businesses (full verification).
- **Seller journey:** create account → confirm email with a one-time code → choose account type → onboarding (personal details, address, identity; business details, contact, address, registration; store info, store contact, tax, payment, shipping) → review → store under review → approved → dashboard.
- **Daily work:** check new orders and move them through pending → processing → shipped → delivered (plus cancellations and returns), watch low stock, check earnings and the next weekly payout.
- **Devices:** phones matter as much as laptops; sellers often work on the go.

## Capabilities and Constraints

- **Front end only.** React 18 + TypeScript (Vite), Tailwind + HeroUI, React Router, TanStack Query, react-hook-form + zod, Jotai, Recharts.
- **Mock back end.** The API is a zod contract (`src/api/contracts.ts`) served in the browser by MSW (`src/mocks/`), with data saved per visitor in IndexedDB. The deployed demo needs no server. Verification codes are shown on screen instead of being emailed. Store approval happens automatically 30 s after submission.
- **Capabilities:** auth with email confirmation and two-step login, password reset, waitlist, guided onboarding with uploads, products and stock, orders with enforced status transitions, coupon codes, dashboard and financial summaries, weekly payouts with a 5% platform fee, one-click demo login and demo reset.
- **Terminology:** "store" (the seller's shop), "seller" (the user), "payout" (weekly transfer of earnings), "under review" / "approved" (store status).
- **Deliberately out of scope:** buyer messaging, expenses tracking, multi-staff accounts, export and multi-currency.

## Brand Commitments

- **Name:** Stallfront (renamed from Enita). Tagline in use: "Run your whole store from one place."
- **Voice:** plain, direct and warm. Controls name their action; errors say what went wrong and how to fix it. No hype.
- **Assets:** logo (`src/assets/logo.svg`), photography of a shopkeeper (`src/assets/home/hero.webp`) and of handmade goods (`src/assets/auth/panel.jpg`).

## Evidence on Hand

- **Demo data** (`src/mocks/seed.ts`): one fictional store, "Adire House", with 30 products and about 90 days of generated orders. It is sample data and must always be presented as such.
- **None of the following exist, and none may be invented:** real sellers, customers, testimonials, usage numbers, revenue figures, press or partner logos.

## Product Principles

1. **One person, one dashboard.** Every screen should make sense to someone running the whole business alone, often on a phone.
2. **Show what needs doing.** New orders, low stock and money owed come first; history and reporting come second.
3. **Honest by default.** The demo and mock API are labelled plainly; nothing claims customers, numbers or reach the product doesn't have.
4. **Finished beats broad.** A small scope that works end to end beats more sections that are empty.
5. **Local, not localised.** Naira, Nigerian places, names and regulation are the default, not an afterthought.
