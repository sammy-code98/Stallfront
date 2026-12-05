import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  StoreContactSchema,
  type BusinessAddressSchema,
  type BusinessContactSchema,
} from "@/schema/onboarding.schema";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import AddressFields from "../AddressFields";

export default function StoreContact() {
  const step = useOnboardingStep<StoreContactSchema>("storeContact");
  const contact = step.savedFrom<BusinessContactSchema>("businessContact");
  const address = step.savedFrom<BusinessAddressSchema>("businessAddress");
  const saved = step.saved;
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<StoreContactSchema>({
    resolver: zodResolver(StoreContactSchema),
    defaultValues: {
      storePhone:
        saved.storePhone ?? contact.phoneNumber ?? step.user?.phone ?? "",
      storeEmail:
        saved.storeEmail ?? contact.emailAddress ?? step.user?.email ?? "",
      street: saved.street ?? address.street ?? "",
      city: saved.city ?? address.city ?? "",
      state: saved.state ?? address.state ?? "",
      postalCode: saved.postalCode ?? address.postalCode ?? "",
      map: saved.map ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <TextField
          label="Store phone"
          type="tel"
          autoComplete="tel"
          placeholder="0803 123 4567"
          {...register("storePhone")}
          isInvalid={Boolean(errors.storePhone)}
          errorMessage={errors.storePhone?.message}
        />
        <TextField
          label="Store email"
          type="email"
          autoComplete="email"
          {...register("storeEmail")}
          isInvalid={Boolean(errors.storeEmail)}
          errorMessage={errors.storeEmail?.message}
        />
      </div>
      <p className="w-full pt-2 font-semibold text-brand-black">
        Where orders ship from
      </p>
      <AddressFields register={register} control={control} errors={errors} />
      <TextField
        label="Google Maps link"
        type="url"
        placeholder="https://maps.app.goo.gl/…"
        description="Optional. Helps couriers find you"
        {...register("map")}
        isInvalid={Boolean(errors.map)}
        errorMessage={errors.map?.message}
      />
    </StepForm>
  );
}
