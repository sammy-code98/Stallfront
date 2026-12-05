import type { JSX } from "react";
import { useAtom } from "jotai";
import { businessInfoStep, type BUSINESSiNFO } from "@/store/profile.atom";
import StepperCheckbox from "@/components/StepperCheckbox";
import BusinessDetails from "@/components/BusinessInfoForms/businessDetails";
import ContactInfo from "@/components/BusinessInfoForms/contactInfo";
import BusinessAddress from "@/components/BusinessInfoForms/businessAddress";
import BusinessRegistration from "@/components/BusinessInfoForms/businessRegistration";

type StepTabT = {
  title: string;
  step: BUSINESSiNFO;
};

const stepList: StepTabT[] = [
  { title: "Business Details", step: "BUSINESSDET" },
  { title: "Business Contact Information ", step: "CONTACTINFO" },
  { title: "Business Address ", step: "ADDRESS" },
  { title: "Business Registration & Compliance ", step: "REGISTRATION" },
];

const RenderStep: Record<BUSINESSiNFO, JSX.Element | null> = {
  BUSINESSDET: <BusinessDetails />,
  CONTACTINFO: <ContactInfo />,
  ADDRESS: <BusinessAddress />,
  REGISTRATION: <BusinessRegistration />,
};

export default function BusinessInformation() {
  const [currentStep] = useAtom(businessInfoStep);
  return (
    <section className="p-2 w-full md:w-1/2 relative h-full">
      <div className="hidden md:flex w-full justify-center items-center gap-4">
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
