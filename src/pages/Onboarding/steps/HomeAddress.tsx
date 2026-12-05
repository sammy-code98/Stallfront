import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { HomeAddressSchema } from "@/schema/onboarding.schema";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import AddressFields from "../AddressFields";

export default function HomeAddress() {
  const step = useOnboardingStep<HomeAddressSchema>("address");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<HomeAddressSchema>({
    resolver: zodResolver(HomeAddressSchema),
    defaultValues: {
      street: step.saved.street ?? "",
      city: step.saved.city ?? "",
      state: step.saved.state ?? "",
      postalCode: step.saved.postalCode ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <AddressFields register={register} control={control} errors={errors} />
    </StepForm>
  );
}
