import { Checkbox } from "@heroui/react";

type StepperCheckboxT = {
  title: string;
  step: string;
  activeStep: string;
};
export default function StepperCheckbox(props: StepperCheckboxT) {
  const isActive = props.step === props.activeStep;

  return (
    <div
      className={`border rounded-lg py-2 px-6 whitespace-nowrap
      ${
        isActive
          ? "border-brand-primary-200 text-brand-orange font-semibold bg-brand-primary-300"
          : "border-brand-black2"
      }
    `}
    >
      <Checkbox
        radius="full"
        className="font-medium text-brand-black"
        color="success"
      >
        {props.title}
      </Checkbox>
    </div>
  );
}
