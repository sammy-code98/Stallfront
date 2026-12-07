import { Radio, RadioGroup } from "@heroui/react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { StoreTaxSchema } from "@/schema/onboarding.schema";
import FileField from "@/components/Uploaders/FileField";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";

export default function Tax() {
  const step = useOnboardingStep<StoreTaxSchema>("tax");

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<StoreTaxSchema>({
    resolver: zodResolver(StoreTaxSchema),
    defaultValues: {
      needsNafdac: step.saved.needsNafdac,
      nafDacReg: step.saved.nafDacReg ?? "",
      nafdacDoc: step.saved.nafdacDoc ?? null,
      chargesVat: step.saved.chargesVat,
    },
  });
  const needsNafdac = useWatch({ control, name: "needsNafdac" });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <Controller
        name="needsNafdac"
        control={control}
        render={({ field, fieldState }) => (
          <RadioGroup
            label="Do any of your products need NAFDAC registration?"
            description="Food, drinks, cosmetics, medicines and chemicals usually do."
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

      {needsNafdac === "yes" && (
        <div className="w-full space-y-5">
          <TextField
            label="NAFDAC registration number"
            placeholder="A1-1234"
            {...register("nafDacReg")}
            isInvalid={Boolean(errors.nafDacReg)}
            errorMessage={errors.nafDacReg?.message}
          />
          <Controller
            name="nafdacDoc"
            control={control}
            render={({ field, fieldState }) => (
              <FileField
                label="NAFDAC certificate"
                hint="PDF, JPG or PNG, up to 5 MB"
                accept="document"
                isOptional
                value={field.value}
                onChange={field.onChange}
                error={fieldState.error?.message}
              />
            )}
          />
        </div>
      )}

      <Controller
        name="chargesVat"
        control={control}
        render={({ field, fieldState }) => (
          <RadioGroup
            label="Are you registered to charge VAT?"
            description="Answer yes only if your business is already registered for VAT."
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
    </StepForm>
  );
}
