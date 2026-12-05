import { Checkbox, Radio, RadioGroup } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BusinessRegistrationSchema } from "@/schema/onboarding.schema";
import FileField from "@/components/Uploaders/FileField";
import SelectField from "@/components/Fields/SelectField";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { ROLES } from "../options";

export default function BusinessRegistration() {
  const step = useOnboardingStep<BusinessRegistrationSchema>(
    "businessRegistration",
  );
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BusinessRegistrationSchema>({
    resolver: zodResolver(BusinessRegistrationSchema),
    defaultValues: {
      bizRegNumber: step.saved.bizRegNumber ?? "",
      taxIdNumber: step.saved.taxIdNumber ?? "",
      registrationDoc: step.saved.registrationDoc ?? null,
      role: step.saved.role ?? "",
      soleOwner: step.saved.soleOwner,
      confirmed: step.saved.confirmed,
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <TextField
          label="CAC registration number"
          placeholder="RC 1234567"
          {...register("bizRegNumber")}
          isInvalid={Boolean(errors.bizRegNumber)}
          errorMessage={errors.bizRegNumber?.message}
        />
        <TextField
          label="Tax ID (TIN)"
          placeholder="12345678-0001"
          {...register("taxIdNumber")}
          isInvalid={Boolean(errors.taxIdNumber)}
          errorMessage={errors.taxIdNumber?.message}
        />
      </div>
      <Controller
        name="registrationDoc"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="CAC certificate"
            hint="PDF, JPG or PNG, up to 5 MB"
            accept="document"
            isOptional
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <SelectField
        control={control}
        name="role"
        label="Your role in the business"
        options={ROLES}
      />
      <Controller
        name="soleOwner"
        control={control}
        render={({ field, fieldState }) => (
          <RadioGroup
            label="Are you the only owner of the business?"
            orientation="horizontal"
            color="default"
            value={field.value ?? ""}
            onValueChange={field.onChange}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
            classNames={{ label: "text-base text-brand-black" }}
          >
            <Radio value="yes">Yes</Radio>
            <Radio value="no">No</Radio>
          </RadioGroup>
        )}
      />
      <Controller
        name="confirmed"
        control={control}
        render={({ field, fieldState }) => (
          <div className="w-full">
            <Checkbox
              color="default"
              isSelected={field.value === true}
              onValueChange={(checked) =>
                field.onChange(checked ? true : undefined)
              }
              isInvalid={fieldState.invalid}
              classNames={{ label: "text-sm text-brand-black" }}
            >
              I'm authorised to act for this business, and I'll update these
              details if its ownership changes.
            </Checkbox>
            {fieldState.error && (
              <p className="mt-1 text-xs text-danger">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )}
      />
    </StepForm>
  );
}
