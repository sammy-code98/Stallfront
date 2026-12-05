import {
  Button,
  Form,
  Input,
  Select,
  SelectItem,
  Textarea,
} from "@heroui/react";
import ProfileImgUploader from "@/components/Uploaders/ProfileImgUploader";
import { useAtom, useSetAtom } from "jotai";
import { businessInfoFormData, businessInfoStep } from "@/store/profile.atom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BusinessDetailSchema } from "@/schema/profile.schema";
import { businessCatData, businessTypeData } from "./data";
import { useNavigate } from "react-router";
import { ProfileRoutes } from "@/types/routes";

export default function BusinessDetails() {
  const setStep = useSetAtom(businessInfoStep);
  const [formData, setFormData] = useAtom(businessInfoFormData);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessDetailSchema>({
    resolver: zodResolver(BusinessDetailSchema),
    defaultValues: {
      //add business logo
      businessName: formData.businessDet.businessName,
      businessType: formData.businessDet.businessType,
      businessCat: formData.businessDet.businessCat,
      businessDesc: formData.businessDet.businessDesc,
    },
  });

  const onSubmit = (values: BusinessDetailSchema) => {
    setFormData((prev) => ({
      ...prev,
      businessDet: values,
    }));
    setStep("CONTACTINFO");
  };
  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Business Details
        </h1>
      </div>

      <Form
        className="py-6 md:py-12 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pb-2 w-full space-y-1">
          <p className="text-brand-black">Logo</p>
          <ProfileImgUploader
            title={"Add Business Logo"}
            subText={"PNG or JPEG. Max 5mb"}
            isAllowTakeImage={false}
          />
        </div>

        <div className="pb-2 w-full">
          <Input
            label="Business Name"
            type="text"
            placeholder="Business Name"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("businessName")}
            isInvalid={!!errors?.businessName?.message}
            errorMessage={errors?.businessName?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Select
            label="Business Type"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Business Type"
            {...register("businessType")}
            isInvalid={!!errors?.businessType?.message}
            errorMessage={errors?.businessType?.message}
          >
            {businessTypeData.map((biz) => (
              <SelectItem key={biz.key}>{biz.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="pb-2 w-full">
          <Select
            label="Business Industry/Category"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Business Industry/Category"
            {...register("businessCat")}
            isInvalid={!!errors?.businessCat?.message}
            errorMessage={errors?.businessCat?.message}
          >
            {businessCatData.map((biz) => (
              <SelectItem key={biz.key}>{biz.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="pb-2 w-full space-y-1">
          <Textarea
            label="Business Description (Optional)"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            placeholder="Tell us what your business is about"
            radius="sm"
            {...register("businessDesc")}
            isInvalid={!!errors?.businessDesc?.message}
            errorMessage={errors?.businessDesc?.message}
          />

          <div className="flex justify-end">
            <p className="text-brand-grey text-xs">0/200 words</p>
          </div>
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            onPress={() => navigate(ProfileRoutes.personalInfo)}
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
