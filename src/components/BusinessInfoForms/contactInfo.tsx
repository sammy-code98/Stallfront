import { Button, Form, Input } from "@heroui/react";
import { useAtom, useSetAtom } from "jotai";
import { businessInfoFormData, businessInfoStep } from "@/store/profile.atom";
import { useForm } from "react-hook-form";
import { BusinessContactInfoSchema } from "@/schema/profile.schema";
import { zodResolver } from "@hookform/resolvers/zod";

export default function ContactInfo() {
  const setStep = useSetAtom(businessInfoStep);
  const [formData, setFormData] = useAtom(businessInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessContactInfoSchema>({
    resolver: zodResolver(BusinessContactInfoSchema),
    defaultValues: {
      phoneNumber: formData.contactInfo.phoneNumber,
      emailAddress: formData.contactInfo.emailAddress,
      website: formData.contactInfo.website,
      socialMedia: formData.contactInfo.socialMedia,
    },
  });

  const onSubmit = (values: BusinessContactInfoSchema) => {
    setFormData((prev) => ({
      ...prev,
      contactInfo: values,
    }));
    setStep("ADDRESS");
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Business Contact Information
        </h1>
      </div>

      <Form
        className="py-6 md:py-12 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pb-2 w-full">
          <Input
            label="Business Phone Number"
            type="text"
            placeholder="Business Phone Number"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("phoneNumber")}
            isInvalid={!!errors?.phoneNumber?.message}
            errorMessage={errors?.phoneNumber?.message}
          />
        </div>
        <div className="pb-2 w-full">
          <Input
            label="Business Email Address"
            type="email"
            placeholder="Business Email Address"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("emailAddress")}
            isInvalid={!!errors?.emailAddress?.message}
            errorMessage={errors?.emailAddress?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Business Website (Optional)"
            labelPlacement="outside"
            placeholder="www.yourbusiness.com"
            size="lg"
            variant="bordered"
            radius="sm"
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-default-400 text-small">https://</span>
              </div>
            }
            type="url"
            {...register("website")}
            isInvalid={!!errors.website?.message}
            errorMessage={errors?.website?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Social Media"
            labelPlacement="outside"
            placeholder="Social Media"
            size="lg"
            variant="bordered"
            radius="sm"
            startContent={
              <div className="pointer-events-none flex items-center">
                <span className="text-default-400 text-small">https://</span>
              </div>
            }
            type="url"
            {...register("socialMedia")}
            isInvalid={!!errors.socialMedia?.message}
            errorMessage={errors?.socialMedia?.message}
          />
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => setStep("BUSINESSDET")}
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
