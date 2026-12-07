import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  StoreInfoSchema,
  type BusinessDetailsSchema,
} from "@/schema/onboarding.schema";
import FileField from "@/components/Uploaders/FileField";
import SelectField from "@/components/Fields/SelectField";
import TextField from "@/components/Fields/TextField";
import TextareaField from "@/components/Fields/TextareaField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { CATEGORIES } from "../options";

export default function StoreInfo() {
  const step = useOnboardingStep<StoreInfoSchema>("storeInfo");
  // Registered businesses start from what they told us about the business.
  const business = step.savedFrom<BusinessDetailsSchema>("businessDetails");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<StoreInfoSchema>({
    resolver: zodResolver(StoreInfoSchema),
    defaultValues: {
      logo: step.saved.logo ?? business.logo ?? null,
      storeName: step.saved.storeName ?? business.businessName ?? "",
      storeDesc: step.saved.storeDesc ?? business.businessDesc ?? "",
      storeCat: step.saved.storeCat ?? business.businessCat ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <Controller
        name="logo"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="Store logo"
            hint="Shown next to your products. Square, up to 5 MB"
            isOptional
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <TextField
        label="Store name"
        description="Buyers see this on every product and order"
        {...register("storeName")}
        isInvalid={Boolean(errors.storeName)}
        errorMessage={errors.storeName?.message}
      />
      <SelectField
        control={control}
        name="storeCat"
        label="Main category"
        options={CATEGORIES}
      />
      <TextareaField
        control={control}
        name="storeDesc"
        label="About your store"
        placeholder="Hand-dyed adire fabrics and ready-to-wear pieces, made in Abeokuta."
        maxLength={300}
      />
    </StepForm>
  );
}
