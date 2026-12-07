import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PersonalDetailsSchema } from "@/schema/onboarding.schema";
import FileField from "@/components/Uploaders/FileField";
import SelectField from "@/components/Fields/SelectField";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { GENDERS } from "../options";

/** Sellers must be adults; the latest allowed birth date, as YYYY-MM-DD. */
const latestBirthDate = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 18);
  return d.toISOString().slice(0, 10);
};

export default function PersonalDetails() {
  const step = useOnboardingStep<PersonalDetailsSchema>("personalDetails");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PersonalDetailsSchema>({
    resolver: zodResolver(PersonalDetailsSchema),
    defaultValues: {
      photo: step.saved.photo ?? null,
      nationality: step.saved.nationality ?? "Nigerian",
      dateOfBirth: step.saved.dateOfBirth ?? "",
      gender: step.saved.gender ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <Controller
        name="photo"
        control={control}
        render={({ field, fieldState }) => (
          <FileField
            label="Profile photo"
            hint="JPG, PNG or WebP, up to 5 MB"
            isOptional
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />
      <TextField
        label="Nationality"
        {...register("nationality")}
        isInvalid={Boolean(errors.nationality)}
        errorMessage={errors.nationality?.message}
      />
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <TextField
          label="Date of birth"
          type="date"
          autoComplete="bday"
          max={latestBirthDate()}
          {...register("dateOfBirth")}
          isInvalid={Boolean(errors.dateOfBirth)}
          errorMessage={errors.dateOfBirth?.message}
        />
        <SelectField
          control={control}
          name="gender"
          label="Gender"
          options={GENDERS}
        />
      </div>
    </StepForm>
  );
}
