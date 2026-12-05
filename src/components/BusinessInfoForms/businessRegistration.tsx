import { useAtom, useSetAtom } from "jotai";
import { businessInfoFormData, businessInfoStep } from "@/store/profile.atom";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BusinessRegistrationSchema } from "@/schema/profile.schema";
import { ProfileRoutes } from "@/types/routes";
import {
  Button,
  Checkbox,
  Form,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectItem,
} from "@heroui/react";
import DocUploader from "@/components/Uploaders/DocUploader";
import { businessCatData } from "./data";
import { FaArrowRight } from "react-icons/fa6";

export default function BusinessRegistration() {
  const setStep = useSetAtom(businessInfoStep);
  const [formData, setFormData] = useAtom(businessInfoFormData);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessRegistrationSchema>({
    resolver: zodResolver(BusinessRegistrationSchema),
    defaultValues: {
      taxIdNumber: formData.registration.taxIdNumber,
      bizRegNumber: formData.registration.bizRegNumber,
      role: formData.registration.role,
      // beneficiary: formData.registration.beneficiary,
      // confirmation: formData.registration.confirmation,
    },
  });

  const onSubmit = (values: BusinessRegistrationSchema) => {
    setFormData((prev) => ({
      ...prev,
      registration: values,
    }));
    navigate(ProfileRoutes.storeSetup);
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Business Registration & Compliance
        </h1>
      </div>

      <Form className="py-6 space-y-2" onSubmit={handleSubmit(onSubmit)}>
        <div className="pb-2 w-full">
          <Input
            label="Business Tax Identification Number (TIN)"
            type="text"
            placeholder="Enter your TIN"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("taxIdNumber")}
            isInvalid={!!errors?.taxIdNumber?.message}
            errorMessage={errors?.taxIdNumber?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Business Registration Number (CAC)"
            type="text"
            placeholder="Enter your CAC"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("bizRegNumber")}
            isInvalid={!!errors?.bizRegNumber?.message}
            errorMessage={errors?.bizRegNumber?.message}
          />
        </div>
        <div className="pb-2 w-full space-y-2">
          <p className="text-brand-black">
            Upload Business Registration Document{" "}
          </p>
          <DocUploader />
        </div>

        <div className="pb-2 w-full">
          <Select
            label="Select your role"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Select your role"
            {...register("role")}
            isInvalid={!!errors?.role?.message}
            errorMessage={errors?.role?.message}
          >
            {businessCatData.map((biz) => (
              <SelectItem key={biz.key}>{biz.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="pb-2 w-full">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-brand-black text-sm font-medium">
                Are you the only beneficial owner of the business?
              </p>
            </div>
            <div>
              <RadioGroup orientation="horizontal">
                <Radio value="yes" color="default">
                  Yes
                </Radio>
                <Radio value="no" color="default">
                  No
                </Radio>
              </RadioGroup>
            </div>
          </div>
        </div>

        <div className="pb-2 w-full">
          <Checkbox
            color="default"
            // {...register("confirmation")}
            // isInvalid={!!errors?.confirmation?.message}
          >
            <span className="text-sm text-brand-black">
              I confirm of acting on own behalf or on behalf of registered
              business, and I commit to updating the beneficial ownership
              information whenever a change has been made.
            </span>
          </Checkbox>
          {/* {errors.confirmation && (
            <p className="text-red-500 text-sm mt-1">{errors.confirmation.message}</p>
          )} */}
        </div>

        <div className="w-full flex justify-between items-center pt-6 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => setStep("ADDRESS")}
          >
            Previous
          </Button>

          <Button
            className="bg-brand-black text-brand-white-100 font-medium"
            size="md"
            radius="sm"
            type="submit"
            endContent={
              <FaArrowRight className="text-brand-white-100 text-sm" />
            }
          >
            Next Section
          </Button>
        </div>
      </Form>
    </div>
  );
}
