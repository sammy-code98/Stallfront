import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IdentitySchema } from "@/schema/onboarding.schema";
import FileField from "@/components/Uploaders/FileField";
import SelectField from "@/components/Fields/SelectField";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { ID_TYPES } from "../options";

export default function Identity() {
  const step = useOnboardingStep<IdentitySchema>("identity");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<IdentitySchema>({
    resolver: zodResolver(IdentitySchema),
    defaultValues: {
      idType: step.saved.idType ?? "",
      idNumber: step.saved.idNumber ?? "",
      idFront: step.saved.idFront ?? null,
      idBack: step.saved.idBack ?? null,
      selfie: step.saved.selfie ?? null,
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <SelectField
          control={control}
          name="idType"
          label="ID type"
          options={ID_TYPES}
        />
        <TextField
          label="ID number"
          placeholder="As printed on the ID"
          {...register("idNumber")}
          isInvalid={Boolean(errors.idNumber)}
          errorMessage={errors.idNumber?.message}
        />
      </div>
      <Controller
        name="idFront"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="Front of your ID"
            hint="A clear photo or scan. JPG, PNG or PDF, up to 5 MB"
            accept="document"
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="idBack"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="Back of your ID"
            hint="Not needed for a passport"
            accept="document"
            isOptional
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        name="selfie"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="Selfie"
            hint="Helps us match you to your ID, so approval is quicker"
            isOptional
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
    </StepForm>
  );
}
