import type { JSX } from "react";
import StepperCheckbox from "@/components/StepperCheckbox";
import PersonalDetails from "@/components/PersonalInfoForms/personalDetails";
import AddressInfo from "@/components/PersonalInfoForms/addressInfo";
import IdentityVerification from "@/components/PersonalInfoForms/identityVerification";
import { personalInfoStep, type PERSONALINFO } from "@/store/profile.atom";
import { useAtom } from "jotai";

type StepTabT = {
  title: string;
  step: PERSONALINFO;
};

const stepList: StepTabT[] = [
  { title: "Personal Details", step: "PERSONALDET" },
  { title: "Address Information", step: "ADDRESSINFO" },
  { title: " Identity Verification", step: "IDVERIFICATION" },
];

const RenderStep: Record<PERSONALINFO, JSX.Element | null> = {
  PERSONALDET: <PersonalDetails />,
  ADDRESSINFO: <AddressInfo />,
  IDVERIFICATION: <IdentityVerification />,
};

export default function PersonalInformation() {
  const [currentStep] = useAtom(personalInfoStep);

  return (
    <section className="p-2 w-full md:w-1/2 relative h-full">
      <div className="hidden md:flex w-full justify-between items-center">
        {stepList.map((step) => (
          <StepperCheckbox
            key={step.step}
            title={step.title}
            step={step.step}
            activeStep={currentStep}
          />
        ))}
      </div>
      <div className="w-full">{RenderStep[currentStep]}</div>
    </section>
  );
}
