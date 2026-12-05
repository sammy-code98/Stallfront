import { Button, Form, Input, Select, SelectItem } from "@heroui/react";
import { country } from "@/components/BusinessInfoForms/data";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { StorePaymentSchema } from "@/schema/profile.schema";
import { useAtom, useSetAtom } from "jotai";
import {
  createStoreInfoFormData,
  createStoreInfoStep,
} from "@/store/profile.atom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

export default function Payment() {
  const setStep = useSetAtom(createStoreInfoStep);
  const [formData, setFormData] = useAtom(createStoreInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StorePaymentSchema>({
    resolver: zodResolver(StorePaymentSchema),
    defaultValues: {
      payoutMethod: formData.payment.payoutMethod,
      bankName: formData.payment.bankName,
      bankAcct: formData.payment.bankAcct,
      bankAcctName: formData.payment.bankAcctName,
      payoutFrequency: formData.payment.payoutFrequency,
    },
  });

  const onSubmit = (values: StorePaymentSchema) => {
    setFormData((prev) => ({
      ...prev,
      payment: values,
    }));
    setStep("SHIPPING");
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">Payment</h1>
      </div>
      <Form
        className="py-6 md:py-12 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pb-2 w-full">
          <Select
            label="Preferred Pay-out Method"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Select"
            {...register("payoutMethod")}
            isInvalid={!!errors?.payoutMethod?.message}
            errorMessage={errors?.payoutMethod?.message}
          >
            {country.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="pb-2 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Input
              label="Bank Name"
              type="text"
              placeholder="Bank Name"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              {...register("bankName")}
              isInvalid={!!errors?.bankName?.message}
              errorMessage={errors?.bankName?.message}
            />
          </div>

          <div>
            <Input
              label="Bank Account Number"
              type="text"
              placeholder="XXXXXXXXXX"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              {...register("bankAcct")}
              isInvalid={!!errors?.bankAcct?.message}
              errorMessage={errors?.bankAcct?.message}
            />
          </div>
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Bank Account Name"
            type="text"
            placeholder="Bank Account Name"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("bankAcctName")}
            isInvalid={!!errors?.bankAcctName?.message}
            errorMessage={errors?.bankAcctName?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Select
            label="Pay-out Frequency"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Select"
            {...register("payoutFrequency")}
            isInvalid={!!errors?.payoutFrequency?.message}
            errorMessage={errors?.payoutFrequency?.message}
          >
            {country.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="py-2 px-4 flex items-center space-x-2 w-full bg-brand-primary-300 border border-brand-primary-200 rounded-lg">
          <IoMdInformationCircleOutline className="text-xl text-brand-orange" />
          <p className="text-sm text-brand-orange">
            You can make pay-out requests irrespective of your pay-out frequency
            selected.
          </p>
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => setStep("TAX")}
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
