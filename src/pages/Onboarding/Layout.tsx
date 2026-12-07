import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { FaCheck } from "react-icons/fa6";
import HelmetHeader from "@/components/HelmetHeader";
import { PageError, PageLoader } from "@/components/PageState";
import { useLogout, useOnboarding } from "@/api/queries";
import { AuthRoutes, onboardingRoutes } from "@/types/routes";
import Logo from "@/assets/logo.svg";
import { groupTitles, sectionTitles } from "./flow";
import { useOnboardingProgress } from "./progress";

function StepMarker({ state }: { state: "done" | "current" | "todo" }) {
  if (state === "done") {
    return (
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-black text-brand-white-100">
        <FaCheck aria-hidden className="size-2.5" />
      </span>
    );
  }
  return (
    <span
      className={`size-5 shrink-0 rounded-full border-2 ${state === "current" ? "border-brand-black" : "border-brand-black/15"}`}
    />
  );
}

export default function OnboardingLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onboarding = useOnboarding();
  const progress = useOnboardingProgress();
  const logout = useLogout();

  if (onboarding.isPending) return <PageLoader />;
  if (onboarding.isError) {
    return (
      <PageError
        title="We couldn't load your setup"
        body="Your answers are saved. Check your connection and try again."
        onRetry={() => void onboarding.refetch()}
      />
    );
  }

  const total = progress.flow.length;
  const percent = Math.round((progress.doneCount / total) * 100);

  return (
    <>
      <HelmetHeader
        title="Set up your store"
        description="Tell us about you and your store so buyers can start ordering."
      />
      <div className="min-h-dvh bg-brand-white-100">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
          <Link
            to={AuthRoutes.home}
            className="flex items-center gap-2 rounded-md"
          >
            <img src={Logo} alt="" className="size-7" />
            <span className="text-lg font-semibold tracking-tight text-brand-black">
              Stallfront
            </span>
          </Link>
          <button
            type="button"
            className="rounded text-sm font-medium text-brand-grey underline-offset-4 hover:text-brand-black hover:underline"
            onClick={() =>
              logout.mutate(undefined, {
                onSettled: () => navigate(AuthRoutes.home),
              })
            }
          >
            Save and log out
          </button>
        </header>

        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 pt-4 sm:px-10 lg:grid-cols-[15rem_1fr] lg:gap-16 lg:pt-10">
          <nav aria-label="Setup steps" className="hidden lg:block">
            <div className="sticky top-10 space-y-8">
              <div>
                <p className="text-sm font-medium tabular-nums text-brand-black">
                  {progress.doneCount} of {total} done
                </p>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-brand-black/10">
                  <div
                    className="h-full rounded-full bg-brand-black transition-[width] duration-500 ease-out"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
              {progress.groups.map(({ group, sections }) => (
                <div key={group}>
                  <p className="text-sm text-brand-grey">
                    {groupTitles[group]}
                  </p>
                  <ol className="mt-3 space-y-1">
                    {sections.map((section) => {
                      const path = onboardingRoutes.section(section);
                      const isCurrent = pathname === path;
                      const state = progress.completed.has(section)
                        ? "done"
                        : isCurrent
                          ? "current"
                          : "todo";
                      const label = (
                        <>
                          <StepMarker state={state} />
                          {sectionTitles[section]}
                        </>
                      );
                      return (
                        <li key={section}>
                          {progress.canVisit(section) ? (
                            <NavLink
                              to={path}
                              aria-current={isCurrent ? "step" : undefined}
                              className={`flex items-center gap-3 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-brand-white-300 ${isCurrent ? "font-semibold text-brand-black" : "text-brand-black"}`}
                            >
                              {label}
                            </NavLink>
                          ) : (
                            <span className="flex items-center gap-3 px-2 py-1.5 text-sm text-brand-grey/70">
                              {label}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
              <div className="border-t border-brand-black/10 pt-4">
                {progress.isComplete ? (
                  <NavLink
                    to={onboardingRoutes.review}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-brand-white-300 ${isActive ? "font-semibold" : ""} text-brand-black`
                    }
                  >
                    <StepMarker
                      state={
                        pathname === onboardingRoutes.review
                          ? "current"
                          : "todo"
                      }
                    />
                    Review and submit
                  </NavLink>
                ) : (
                  <span className="flex items-center gap-3 px-2 py-1.5 text-sm text-brand-grey/70">
                    <StepMarker state="todo" />
                    Review and submit
                  </span>
                )}
              </div>
            </div>
          </nav>

          <main className="min-w-0">
            <div className="mb-8 lg:hidden">
              <p className="text-sm tabular-nums text-brand-grey">
                {progress.doneCount} of {total} steps done
              </p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-brand-black/10">
                <div
                  className="h-full rounded-full bg-brand-black transition-[width] duration-500 ease-out"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
            <div key={pathname} className="auth-step max-w-xl">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
