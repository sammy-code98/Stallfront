import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import type { FieldValues } from "react-hook-form";
import { requiredSections, type OnboardingSection } from "@/api/contracts";
import { useMe, useOnboarding, useSaveSection } from "@/api/queries";
import { onboardingRoutes } from "@/types/routes";
import { errorMessage } from "@/utils/errors";

export type StepControls = {
  isFirst: boolean;
  isLast: boolean;
  isSaving: boolean;
  back: () => void;
};

/**
 * Everything an onboarding form needs: its saved draft, and a submit that
 * saves the section to the API before moving to the next one. Saving after
 * every step means a seller can leave and pick up where they stopped.
 */
export function useOnboardingStep<T extends FieldValues>(
  section: OnboardingSection,
) {
  const navigate = useNavigate();
  const { data: onboarding } = useOnboarding();
  const { data: user } = useMe();
  const save = useSaveSection(section);

  const flow = requiredSections(user?.accountType ?? null);
  const index = flow.indexOf(section);
  const prev = flow[index - 1];
  const next = flow[index + 1];

  const sections = onboarding?.sections ?? {};

  return {
    saved: (sections[section] ?? {}) as Partial<T>,
    /** Another section's saved answers, used to prefill related fields. */
    savedFrom: <S>(other: OnboardingSection) =>
      (sections[other] ?? {}) as Partial<S>,
    user,
    isFirst: index <= 0,
    isLast: index === flow.length - 1,
    isSaving: save.isPending,
    back: () => {
      if (prev) navigate(onboardingRoutes.section(prev));
    },
    submit: (values: T) =>
      save.mutate(values, {
        onSuccess: () =>
          navigate(
            next ? onboardingRoutes.section(next) : onboardingRoutes.review,
          ),
        onError: (err) => toast.error(errorMessage(err)),
      }),
  };
}
