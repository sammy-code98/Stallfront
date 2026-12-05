import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@heroui/react";
import { toast } from "react-toastify";
import { IoIosArrowRoundForward } from "react-icons/io";
import { authApi } from "@/api/endpoints";
import { AuthRoutes, dashboardRoutes } from "@/types/routes";
import Logo from "@/assets/logo.svg";
import HeroPhoto from "@/assets/home/hero.webp";

const steps = [
  {
    title: "Create your account",
    body: "Sign up with your email and phone number, then confirm it with a one-time code.",
  },
  {
    title: "Set up your store",
    body: "A guided setup covers your identity, business, payouts and shipping. Your progress is saved after every step.",
  },
  {
    title: "Get approved and sell",
    body: "We review your details, then your catalogue goes live and orders start arriving in your dashboard.",
  },
];

const features = [
  {
    title: "Products and stock",
    body: "Add products, set prices and get a warning before anything sells out.",
  },
  {
    title: "Orders",
    body: "Follow every order from paid to delivered, and handle cancellations and returns.",
  },
  {
    title: "Promotions",
    body: "Create coupon codes with spending minimums, usage limits and end dates.",
  },
  {
    title: "Payouts",
    body: "See what you've earned, what's on its way and when it lands. Payouts go out weekly.",
  },
];

function useDemoLogin() {
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const start = async () => {
    setLoading(true);
    try {
      await authApi.demoLogin();
      navigate(dashboardRoutes.home);
    } catch {
      toast.error("The demo couldn't start. Please try again.");
      setLoading(false);
    }
  };
  return { start, isLoading };
}

export default function HomePage() {
  const navigate = useNavigate();
  const demo = useDemoLogin();

  return (
    <div className="bg-brand-white-100 text-brand-black">
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-brand-black3 text-brand-white-100 md:max-h-[920px]">
        <img
          src={HeroPhoto}
          alt="A shopkeeper on the phone in his stockroom, shelves of packaged goods behind him"
          className="home-hero-photo absolute inset-0 -z-10 h-full w-full object-cover object-[62%_center] md:object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-black3 via-brand-black3/55 to-brand-black3/10 md:bg-gradient-to-r md:from-brand-black3/90 md:via-brand-black3/45 md:to-transparent"
        />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
          <Link
            to={AuthRoutes.home}
            className="flex items-center gap-2 rounded-md"
          >
            <img src={Logo} alt="" className="size-7" />
            <span className="text-lg font-semibold tracking-tight">
              Stallfront
            </span>
          </Link>
          <nav className="flex items-center gap-5">
            <Link
              to={AuthRoutes.logIn}
              className="rounded-md text-sm font-medium text-brand-white-100/80 underline-offset-4 transition-colors hover:text-brand-white-100 hover:underline"
            >
              Log in
            </Link>
            <Button
              size="sm"
              radius="sm"
              className="hidden bg-brand-primary-100 font-semibold text-brand-black sm:inline-flex"
              onPress={() => navigate(AuthRoutes.createAccount)}
            >
              Open your store
            </Button>
          </nav>
        </header>

        <div className="mx-auto mt-auto w-full max-w-7xl px-6 pb-14 pt-40 sm:px-10 md:pb-24">
          <div className="max-w-[640px]">
            <h1 className="home-rise text-balance text-[clamp(2.75rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Run your whole store from one place.
            </h1>
            <p className="home-rise mt-5 max-w-md text-pretty text-lg text-brand-white-100/80 [--delay:70ms]">
              Stallfront is the seller dashboard for independent businesses in
              Nigeria. List products, fulfil orders and get paid weekly.
            </p>
            <div className="home-rise mt-8 flex flex-col gap-3 sm:flex-row [--delay:140ms]">
              <Button
                size="lg"
                radius="sm"
                className="bg-brand-primary-100 font-semibold text-brand-black"
                onPress={() => navigate(AuthRoutes.createAccount)}
              >
                Open your store
              </Button>
              <Button
                size="lg"
                radius="sm"
                variant="bordered"
                className="border-1 border-brand-white-100/35 font-semibold text-brand-white-100 data-[hover=true]:bg-brand-white-100/10"
                isLoading={demo.isLoading}
                endContent={
                  !demo.isLoading && (
                    <IoIosArrowRoundForward aria-hidden className="text-2xl" />
                  )
                }
                onPress={demo.start}
              >
                Explore the live demo
              </Button>
            </div>
            <p className="home-rise mt-4 text-sm text-brand-white-100/60 [--delay:210ms]">
              The demo opens a sample store with real-looking orders. No sign-up
              needed.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-32">
        <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          From sign-up to first sale
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="border-t border-brand-black/15 pt-6"
            >
              <span className="text-sm font-medium tabular-nums text-brand-grey">
                Step {i + 1}
              </span>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 max-w-sm text-pretty text-brand-grey">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* What's inside */}
      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-24 sm:px-10 md:grid-cols-[2fr_3fr] md:gap-16 md:pb-32">
        <div>
          <h2 className="max-w-sm text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            One dashboard for the whole job
          </h2>
          <p className="mt-4 max-w-sm text-pretty text-brand-grey">
            Everything you do after a sale, in the order you do it.
          </p>
        </div>
        <dl className="divide-y divide-brand-black/10 border-y border-brand-black/10">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="font-semibold">{feature.title}</dt>
              <dd className="text-pretty text-brand-grey">{feature.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Closing call to action */}
      <section className="bg-brand-black3 text-brand-white-100">
        <div className="mx-auto flex max-w-2xl flex-col items-center px-6 py-28 text-center md:py-40">
          <h2 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Ready when you are
          </h2>
          <p className="mt-4 max-w-md text-pretty text-brand-white-100/75">
            Have your ID, business details and bank account to hand, and you can
            finish setup in one sitting.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              radius="sm"
              className="bg-brand-primary-100 font-semibold text-brand-black"
              onPress={() => navigate(AuthRoutes.createAccount)}
            >
              Open your store
            </Button>
            <Button
              size="lg"
              radius="sm"
              variant="bordered"
              className="border-1 border-brand-white-100/35 font-semibold text-brand-white-100 data-[hover=true]:bg-brand-white-100/10"
              isLoading={demo.isLoading}
              onPress={demo.start}
            >
              Explore the live demo
            </Button>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm text-brand-grey sm:px-10">
        <p>© {new Date().getFullYear()} Stallfront</p>
        <nav className="flex gap-5">
          <a
            href="mailto:support@stallfront.app"
            className="rounded underline-offset-4 hover:text-brand-black hover:underline"
          >
            Support
          </a>
          <Link
            to={AuthRoutes.home}
            className="rounded underline-offset-4 hover:text-brand-black hover:underline"
          >
            Privacy
          </Link>
          <Link
            to={AuthRoutes.home}
            className="rounded underline-offset-4 hover:text-brand-black hover:underline"
          >
            Terms
          </Link>
        </nav>
      </footer>
    </div>
  );
}
