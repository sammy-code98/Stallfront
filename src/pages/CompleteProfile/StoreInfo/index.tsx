import type { JSX } from "react";
import { useAtom } from "jotai";
import {
  createStoreInfoStep,
  type CREATESTOREINFO,
} from "@/store/profile.atom";
import StoreInfo from "@/components/CreateStoreForms/storeInfo";
import ContactDetails from "@/components/CreateStoreForms/contactDetails";
import TaxCompliance from "@/components/CreateStoreForms/taxCompliance";
import Payment from "@/components/CreateStoreForms/payment";
import ShippingFulfillment from "@/components/CreateStoreForms/shippingFulfillment";
import StepperCheckbox from "@/components/StepperCheckbox";

type StepTabT = {
  title: string;
  step: CREATESTOREINFO;
};

const stepList: StepTabT[] = [
  { title: "Store Information", step: "STOREINFO" },
  { title: "Contact Details", step: "CONTACTDET" },
  { title: "Tax & Compliance", step: "TAX" },
  { title: "Payment", step: "PAYMENT" },
  { title: "Shipping & Fulfillment", step: "SHIPPING" },
];

const RenderStep: Record<CREATESTOREINFO, JSX.Element | null> = {
  STOREINFO: <StoreInfo />,
  CONTACTDET: <ContactDetails />,
  TAX: <TaxCompliance />,
  PAYMENT: <Payment />,
  SHIPPING: <ShippingFulfillment />,
};

export default function StoreInformation() {
  const [currentStep] = useAtom(createStoreInfoStep);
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
