import {
  Button,
  Checkbox,
  Form,
  Input,
  Select,
  SelectItem,
} from "@heroui/react";
import { useForm } from "react-hook-form";
import { useAtom, useSetAtom } from "jotai";
import { zodResolver } from "@hookform/resolvers/zod";
import { country } from "@/components/BusinessInfoForms/data";
import { StoreContactInfoSchema } from "@/schema/profile.schema";
import {
  createStoreInfoFormData,
  createStoreInfoStep,
} from "@/store/profile.atom";

export default function ContactDetails() {
  const setStep = useSetAtom(createStoreInfoStep);
  const [formData, setFormData] = useAtom(createStoreInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StoreContactInfoSchema>({
    resolver: zodResolver(StoreContactInfoSchema),
    defaultValues: {
      storePhone: formData.contactDet.storePhone,
      storeEmail: formData.contactDet.storeEmail,
      street: formData.contactDet.street,
      state: formData.contactDet.state,
      city: formData.contactDet.city,
      postalCode: formData.contactDet.postalCode,
      map: formData.contactDet.map,
    },
  });

  const onSubmit = (values: StoreContactInfoSchema) => {
    setFormData((prev) => ({
      ...prev,
      contactDet: values,
    }));
    setStep("TAX");
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Contact Details
        </h1>
      </div>
      <Form
        className="py-6 md:py-12 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pb-2 w-full">
          <Input
            label="Store Phone Number"
            type="text"
            placeholder="Store Phone Number"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("storePhone")}
            isInvalid={!!errors?.storePhone?.message}
            errorMessage={errors?.storePhone?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Store Email Address"
            type="email"
            placeholder="Store Email Address"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("storeEmail")}
            isInvalid={!!errors?.storeEmail?.message}
            errorMessage={errors?.storeEmail?.message}
          />
        </div>
        <div className="pb-2 w-full flex justify-between items-center">
          <p className="text-brand-black text-sm font-medium">
            Customer Support Contact
          </p>
          <div>
            <Checkbox color="default">Same as above</Checkbox>
          </div>
        </div>

        <div className="pb-2 w-full flex justify-between items-center">
          <p className="text-brand-black text-sm font-medium">
            Business Address
          </p>
          <div>
            <Checkbox color="default">Same as business</Checkbox>
          </div>
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Street Address"
            type="text"
            placeholder="Address"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("street")}
            isInvalid={!!errors?.street?.message}
            errorMessage={errors?.street?.message}
          />
        </div>

        <div className="grid grid-cols-3 gap-3 items-center">
          <div className="pb-2 w-full">
            <Select
              label="State/Region"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              placeholder="Select"
              {...register("state")}
              isInvalid={!!errors?.state?.message}
              errorMessage={errors?.state?.message}
            >
              {country.map((gen) => (
                <SelectItem key={gen.key}>{gen.label}</SelectItem>
              ))}
            </Select>
          </div>

          <div className="pb-2 w-full">
            <Select
              label="City"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              placeholder="Select"
              {...register("city")}
              isInvalid={!!errors?.city?.message}
              errorMessage={errors?.city?.message}
            >
              {country.map((gen) => (
                <SelectItem key={gen.key}>{gen.label}</SelectItem>
              ))}
            </Select>
          </div>

          <div className="pb-2 w-full">
            <Input
              label="Zip/Postal Code"
              type="text"
              placeholder="XXXXXX"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              {...register("postalCode")}
              isInvalid={!!errors?.postalCode?.message}
              errorMessage={errors?.postalCode?.message}
            />
          </div>
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Google Maps Location (Optional, if available)"
            labelPlacement="outside"
            placeholder="www.website.com "
            size="lg"
            variant="bordered"
            radius="sm"
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-default-400 text-small">https://</span>
              </div>
            }
            type="url"
            {...register("map")}
            isInvalid={!!errors.map?.message}
            errorMessage={errors?.map?.message}
          />
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => setStep("STOREINFO")}
          >
            Previous
          </Button>
          <Button
            className="bg-brand-black text-brand-white-100 font-medium"
            size="md"
            radius="sm"
            type="submit"
          >
            Next
          </Button>
        </div>
      </Form>
    </div>
  );
}
