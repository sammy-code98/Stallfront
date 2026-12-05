import type { ComponentType } from "react";
import { Navigate, useParams } from "react-router";
import { OnboardingSection } from "@/api/contracts";
import { onboardingRoutes } from "@/types/routes";
import { sectionIntros, sectionTitles } from "./flow";
import { useOnboardingProgress } from "./progress";
import PersonalDetails from "./steps/PersonalDetails";
import HomeAddress from "./steps/HomeAddress";
import Identity from "./steps/Identity";
import BusinessDetails from "./steps/BusinessDetails";
import BusinessContact from "./steps/BusinessContact";
import BusinessAddress from "./steps/BusinessAddress";
import BusinessRegistration from "./steps/BusinessRegistration";
import StoreInfo from "./steps/StoreInfo";
import StoreContact from "./steps/StoreContact";
import Tax from "./steps/Tax";
import Payment from "./steps/Payment";
import Shipping from "./steps/Shipping";

const steps: Record<OnboardingSection, ComponentType> = {
  personalDetails: PersonalDetails,
  address: HomeAddress,
  identity: Identity,
  businessDetails: BusinessDetails,
  businessContact: BusinessContact,
  businessAddress: BusinessAddress,
  businessRegistration: BusinessRegistration,
  storeInfo: StoreInfo,
  storeContact: StoreContact,
  tax: Tax,
  payment: Payment,
  shipping: Shipping,
};

/** /onboarding with no section: resume where the seller left off. */
export function OnboardingStart() {
  const { firstIncomplete } = useOnboardingProgress();
  return (
    <Navigate
      to={
        firstIncomplete
          ? onboardingRoutes.section(firstIncomplete)
          : onboardingRoutes.review
      }
      replace
    />
  );
}

export default function OnboardingStepPage() {
  const params = useParams();
  const progress = useOnboardingProgress();
  const parsed = OnboardingSection.safeParse(params.section);

  if (!parsed.success || !progress.canVisit(parsed.data)) {
    return <Navigate to={onboardingRoutes.start} replace />;
  }
  const section = parsed.data;
  const Step = steps[section];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          {sectionTitles[section]}
        </h1>
        <p className="text-pretty text-brand-grey">{sectionIntros[section]}</p>
      </div>
      <Step key={section} />
    </div>
  );
}
