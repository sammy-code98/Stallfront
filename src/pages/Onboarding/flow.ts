import type { OnboardingGroup, OnboardingSection } from "@/api/contracts";

export const groupTitles: Record<OnboardingGroup, string> = {
  personal: "About you",
  business: "Your business",
  store: "Your store",
};

export const sectionTitles: Record<OnboardingSection, string> = {
  personalDetails: "Personal details",
  address: "Home address",
  identity: "Identity",
  businessDetails: "Business details",
  businessContact: "Business contact",
  businessAddress: "Business address",
  businessRegistration: "Registration",
  storeInfo: "Store details",
  storeContact: "Store contact",
  tax: "Tax and compliance",
  payment: "Payouts",
  shipping: "Shipping and returns",
};

export const sectionIntros: Record<OnboardingSection, string> = {
  personalDetails: "Tell us who's running the store.",
  address:
    "Where you live. We use it to verify your identity, not for shipping.",
  identity: "A government ID keeps buyers and sellers safe.",
  businessDetails: "How your business is registered.",
  businessContact: "How buyers and our team can reach the business.",
  businessAddress: "The address on your registration documents.",
  businessRegistration: "Your CAC and tax details.",
  storeInfo: "What buyers see first: your store's name, category and logo.",
  storeContact: "Where orders ship from and how buyers reach you.",
  tax: "Only needed if you sell food, drinks, cosmetics or medicine.",
  payment: "Where we send your earnings each week.",
  shipping: "How quickly you dispatch orders and how you handle returns.",
};
