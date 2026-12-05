import { Input } from "@heroui/react";
import type { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import SelectField from "@/components/Fields/SelectField";
import { STATES } from "./options";

type Address = {
  street: string;
  city: string;
  state: string;
  postalCode: string;
};

/** Street, city, state and postcode, shared by every address step. */
export default function AddressFields<T extends Address>(props: {
  register: UseFormRegister<T>;
  control: Control<T>;
  errors: FieldErrors<T>;
}) {
  // The generic form type always contains these four fields.
  const register = props.register as unknown as UseFormRegister<Address>;
  const control = props.control as unknown as Control<Address>;
  const errors = props.errors as FieldErrors<Address>;

  return (
    <>
      <Input
        label="Street address"
        autoComplete="street-address"
        labelPlacement="outside"
        placeholder="12 Admiralty Way, Lekki Phase 1"
        size="lg"
        variant="bordered"
        radius="sm"
        {...register("street")}
        isInvalid={Boolean(errors.street)}
        errorMessage={errors.street?.message}
      />
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <Input
          label="City or town"
          autoComplete="address-level2"
          labelPlacement="outside"
          placeholder="Lekki"
          size="lg"
          variant="bordered"
          radius="sm"
          {...register("city")}
          isInvalid={Boolean(errors.city)}
          errorMessage={errors.city?.message}
        />
        <SelectField
          control={control}
          name="state"
          label="State"
          options={STATES}
        />
      </div>
      <Input
        label="Postcode"
        autoComplete="postal-code"
        inputMode="numeric"
        labelPlacement="outside"
        placeholder="106104"
        description="Optional"
        size="lg"
        variant="bordered"
        radius="sm"
        {...register("postalCode")}
        isInvalid={Boolean(errors.postalCode)}
        errorMessage={errors.postalCode?.message}
      />
    </>
  );
}
