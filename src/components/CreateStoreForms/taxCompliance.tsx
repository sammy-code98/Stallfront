import { Button, Form, Input, Radio, RadioGroup } from "@heroui/react";
import { useForm } from "react-hook-form";
import { useAtom, useSetAtom } from "jotai";
import { zodResolver } from "@hookform/resolvers/zod";
import { StoreTaxSchema } from "@/schema/profile.schema";
import {
  createStoreInfoFormData,
  createStoreInfoStep,
} from "@/store/profile.atom";
import DocUploader from "@/components/Uploaders/DocUploader";

export default function TaxCompliance() {
  const setStep = useSetAtom(createStoreInfoStep);
  const [formData, setFormData] = useAtom(createStoreInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StoreTaxSchema>({
    resolver: zodResolver(StoreTaxSchema),
    defaultValues: {
      nafDacReg: formData.tax.nafDacReg,
    },
  });

  const onSubmit = (values: StoreTaxSchema) => {
    setFormData((prev) => ({
      ...prev,
      tax: values,
    }));
    setStep("PAYMENT");
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Tax & Compliance
        </h1>
      </div>
      <Form
        className="py-6 md:py-12 space-y-6"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="p-6 bg-brand-white-300 rounded-lg w-full shadow-sm space-y-12">
          <div className="pb-2 w-full flex justify-between items-center">
            <p className="text-brand-black text-base font-medium">
              Do your product(s) require NAFDAC registration?
            </p>

            <div>
              <RadioGroup color="default" orientation="horizontal">
                <Radio value="yes">Yes</Radio>
                <Radio value="no">No</Radio>
              </RadioGroup>
            </div>
          </div>

          <div className="pb-2 w-full">
            <Input
              label="NAFDAC Registration Number"
              type="text"
              placeholder="NAFDAC Registration Number"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              {...register("nafDacReg")}
              isInvalid={!!errors?.nafDacReg?.message}
              errorMessage={errors?.nafDacReg?.message}
            />
          </div>

          <div className="pb-2 w-full space-y-2">
            <p className="text-brand-black">Upload NAFDAC Certificate </p>
            <DocUploader />
          </div>
        </div>

        <div className="pb-2 w-full flex justify-between items-center">
          <p className="text-brand-black text-base font-medium">
            Is your store subject to VAT/tax?
          </p>

          <div>
            <RadioGroup color="default" orientation="horizontal">
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </RadioGroup>
          </div>
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => setStep("CONTACTDET")}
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
