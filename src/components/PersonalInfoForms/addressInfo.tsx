import { Button, Form, Input, Select, SelectItem } from "@heroui/react";
import { useAtom, useSetAtom } from "jotai";
import { personalInfoFormData, personalInfoStep } from "@/store/profile.atom";
import { AddressInfoSchema } from "@/schema/profile.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const country = [
  { key: "nigeria", label: "Nigeria" },
  { key: "kenya", label: "Kenya" },
  { key: "congo", label: "Congo" },
  { key: "niger", label: "Niger" },
  { key: "benin", label: "Benin" },
  { key: "togo", label: "Togo" },
];

export default function AddressInfo() {
  const setStep = useSetAtom(personalInfoStep);
  const [formData, setFormData] = useAtom(personalInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressInfoSchema>({
    resolver: zodResolver(AddressInfoSchema),
    defaultValues: {
      residence: formData.addressInfo.residence,
      street: formData.addressInfo.street,
      state: formData.addressInfo.state,
      city: formData.addressInfo.city,
      postalCode: formData.addressInfo.postalCode,
    },
  });

  const onSubmit = (values: AddressInfoSchema) => {
    setFormData((prev) => ({
      ...prev,
      addressInfo: values,
    }));
    setStep("IDVERIFICATION");
  };
  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Address Information
        </h1>
      </div>

      <Form className="py-6 space-y-2" onSubmit={handleSubmit(onSubmit)}>
        <div className="pb-2 w-full">
          <Select
            label="Country of Residence"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Country of Residence"
            {...register("residence")}
            isInvalid={!!errors?.residence?.message}
            errorMessage={errors?.residence?.message}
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
              label="Postal Code"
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
            onPress={() => setStep("PERSONALDET")}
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
