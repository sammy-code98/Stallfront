import { Button } from "@heroui/react";
import type { StepControls } from "./useOnboardingStep";

export default function StepActions({ step }: { step: StepControls }) {
  return (
    <div className="mt-4 flex w-full items-center justify-between gap-3 border-t border-brand-black/10 pt-6">
      <Button
        size="lg"
        radius="sm"
        variant="bordered"
        className="border-1 border-brand-black/15 font-semibold text-brand-black"
        isDisabled={step.isFirst || step.isSaving}
        onPress={step.back}
      >
        Back
      </Button>
      <Button
        type="submit"
        size="lg"
        radius="sm"
        className="bg-brand-black font-semibold text-brand-white-100"
        isLoading={step.isSaving}
      >
        {step.isLast ? "Save and review" : "Save and continue"}
      </Button>
    </div>
  );
}
