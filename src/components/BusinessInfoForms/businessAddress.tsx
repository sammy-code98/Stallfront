import { Button, Form, Input, Select, SelectItem } from "@heroui/react";
import { useAtom, useSetAtom } from "jotai";
import { businessInfoFormData, businessInfoStep } from "@/store/profile.atom";
import { BusinessAddressSchema } from "@/schema/profile.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { country } from "./data";

export default function BusinessAddress() {
  const setStep = useSetAtom(businessInfoStep);
  const [formData, setFormData] = useAtom(businessInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessAddressSchema>({
    resolver: zodResolver(BusinessAddressSchema),
    defaultValues: {
      incorporationCountry: formData.address.incorporationCountry,
      streetAddress: formData.address.streetAddress,
      state: formData.address.state,
      city: formData.address.city,
      postalCode: formData.address.postalCode,
    },
  });

  const onSubmit = (values: BusinessAddressSchema) => {
    setFormData((prev) => ({
      ...prev,
      addressInfo: values,
    }));
    setStep("REGISTRATION");
  };
  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Business Address
        </h1>
      </div>

      <Form className="py-12 space-y-2" onSubmit={handleSubmit(onSubmit)}>
        <div className="pb-2 w-full">
          <Select
            label="Country of Incorporation"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Country of Incorporation"
            {...register("incorporationCountry")}
            isInvalid={!!errors?.incorporationCountry?.message}
            errorMessage={errors?.incorporationCountry?.message}
          >
            {country.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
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
            {...register("streetAddress")}
            isInvalid={!!errors?.streetAddress?.message}
            errorMessage={errors?.streetAddress?.message}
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

        <div className="w-full flex justify-between items-center  pt-12  px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => setStep("CONTACTINFO")}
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
