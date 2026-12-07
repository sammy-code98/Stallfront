import type { FormEventHandler, ReactNode } from "react";
import { Form } from "@heroui/react";
import StepActions from "./StepActions";
import type { StepControls } from "./useOnboardingStep";

export default function StepForm(props: {
  step: StepControls;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
}) {
  return (
    <Form
      className="w-full gap-5"
      validationBehavior="aria"
      onSubmit={props.onSubmit}
    >
      {props.children}
      <StepActions step={props.step} />
    </Form>
  );
}
