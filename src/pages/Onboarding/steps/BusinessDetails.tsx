import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BusinessDetailsSchema } from "@/schema/onboarding.schema";
import FileField from "@/components/Uploaders/FileField";
import SelectField from "@/components/Fields/SelectField";
import TextField from "@/components/Fields/TextField";
import TextareaField from "@/components/Fields/TextareaField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { BUSINESS_TYPES, CATEGORIES } from "../options";

export default function BusinessDetails() {
  const step = useOnboardingStep<BusinessDetailsSchema>("businessDetails");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BusinessDetailsSchema>({
    resolver: zodResolver(BusinessDetailsSchema),
    defaultValues: {
      logo: step.saved.logo ?? null,
      businessName: step.saved.businessName ?? "",
      businessType: step.saved.businessType ?? "",
      businessCat: step.saved.businessCat ?? "",
      businessDesc: step.saved.businessDesc ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <Controller
        name="logo"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="Business logo"
            hint="Square images work best. JPG, PNG or WebP, up to 5 MB"
            isOptional
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <TextField
        label="Registered business name"
        description="Exactly as it appears on your CAC certificate"
        autoComplete="organization"
        {...register("businessName")}
        isInvalid={Boolean(errors.businessName)}
        errorMessage={errors.businessName?.message}
      />
      <SelectField
        control={control}
        name="businessType"
        label="Registration type"
        options={BUSINESS_TYPES}
      />
      <SelectField
        control={control}
        name="businessCat"
        label="What the business sells"
        options={CATEGORIES}
      />
      <TextareaField
        control={control}
        name="businessDesc"
        label="About the business (optional)"
        placeholder="A sentence or two about what you make or sell"
        maxLength={300}
      />
    </StepForm>
  );
}
