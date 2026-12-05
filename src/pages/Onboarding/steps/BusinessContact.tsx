import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BusinessContactSchema } from "@/schema/onboarding.schema";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";

export default function BusinessContact() {
  const step = useOnboardingStep<BusinessContactSchema>("businessContact");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessContactSchema>({
    resolver: zodResolver(BusinessContactSchema),
    defaultValues: {
      phoneNumber: step.saved.phoneNumber ?? step.user?.phone ?? "",
      emailAddress: step.saved.emailAddress ?? step.user?.email ?? "",
      website: step.saved.website ?? "",
      socialMedia: step.saved.socialMedia ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <TextField
          label="Phone number"
          type="tel"
          autoComplete="tel"
          placeholder="0803 123 4567"
          {...register("phoneNumber")}
          isInvalid={Boolean(errors.phoneNumber)}
          errorMessage={errors.phoneNumber?.message}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          {...register("emailAddress")}
          isInvalid={Boolean(errors.emailAddress)}
          errorMessage={errors.emailAddress?.message}
        />
      </div>
      <TextField
        label="Website"
        type="url"
        placeholder="https://"
        description="Optional"
        {...register("website")}
        isInvalid={Boolean(errors.website)}
        errorMessage={errors.website?.message}
      />
      <TextField
        label="Instagram or other social handle"
        placeholder="@yourbusiness"
        description="Optional"
        {...register("socialMedia")}
        isInvalid={Boolean(errors.socialMedia)}
        errorMessage={errors.socialMedia?.message}
      />
    </StepForm>
  );
}
