import {
  ONBOARDING_GROUPS,
  onboardingGroupsFor,
  requiredSections,
  type OnboardingSection,
} from "@/api/contracts";
import { useMe, useOnboarding } from "@/api/queries";

/** The seller's route through onboarding and how far along they are. */
export function useOnboardingProgress() {
  const { data: user } = useMe();
  const { data: onboarding } = useOnboarding();
  const accountType = user?.accountType ?? null;
  const flow = requiredSections(accountType);
  const completed = new Set(onboarding?.completed ?? []);
  const firstIncomplete = flow.find((s) => !completed.has(s)) ?? null;
  const reachedIndex = firstIncomplete
    ? flow.indexOf(firstIncomplete)
    : flow.length;

  return {
    flow,
    groups: onboardingGroupsFor(accountType).map((group) => ({
      group,
      sections: ONBOARDING_GROUPS[group] as readonly OnboardingSection[],
    })),
    completed,
    firstIncomplete,
    doneCount: flow.filter((s) => completed.has(s)).length,
    isComplete: firstIncomplete === null,
    /** Sellers can revisit any finished step, plus the next one to do. */
    canVisit: (section: OnboardingSection) =>
      flow.includes(section) && flow.indexOf(section) <= reachedIndex,
  };
}
