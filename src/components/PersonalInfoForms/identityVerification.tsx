import { Button, Form, Input, Select, SelectItem } from "@heroui/react";
import { RiInformationLine } from "react-icons/ri";
import ProfileImgUploader from "@/components/Uploaders/ProfileImgUploader";
import IdCardUploader from "@/components/Uploaders/IdCardUploader";
import { useAtom, useSetAtom } from "jotai";
import { personalInfoFormData, personalInfoStep } from "@/store/profile.atom";
import { FaArrowRight } from "react-icons/fa6";
import { IdVerificationSchema } from "@/schema/profile.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { ProfileRoutes } from "@/types/routes";

const idTypes = [
  { key: "national id", label: "National ID" },
  { key: "passport", label: "Passport" },
  { key: "driver licence", label: "Driver's Licence" },
];

export default function IdentityVerification() {
  const setStep = useSetAtom(personalInfoStep);
  const [formData, setFormData] = useAtom(personalInfoFormData);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IdVerificationSchema>({
    resolver: zodResolver(IdVerificationSchema),
    defaultValues: {
      idType: formData.idVerification.idType,
      idNumber: formData.idVerification.idNumber,
    },
  });
  const onSubmit = (values: IdVerificationSchema) => {
    setFormData((prev) => ({
      ...prev,
      idVerification: values,
    }));
    navigate(ProfileRoutes.businessInfo);
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Identity Verification
        </h1>
      </div>

      <Form className="py-4 space-y-1" onSubmit={handleSubmit(onSubmit)}>
        <div className="pb-2 w-full">
          <Select
            label="Identification Type"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Select"
            {...register("idType")}
            isInvalid={!!errors?.idType?.message}
            errorMessage={errors?.idType?.message}
          >
            {idTypes.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="pb-2 w-full">
          <Input
            label="ID Number"
            type="text"
            placeholder="XXXXXXXXXXXXXX"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("idNumber")}
            isInvalid={!!errors?.idNumber?.message}
            errorMessage={errors?.idNumber?.message}
          />
        </div>

        <div className="pb-2 w-full space-y-2">
          <div className="space-y-2">
            <p className="text-brand-black">ID Upload</p>
            <p className="text-xs text-brand-grey">
              PDF, JPEG or PNG (max. 5MB each)
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <IdCardUploader
              title={"Front side of document"}
              subText={"Upload the front side of your document"}
            />
            <IdCardUploader
              title={"Back side of document"}
              subText={"Upload the back side of your document"}
            />
          </div>
        </div>

        <div className="pb-2 w-full space-y-1">
          <p className="text-brand-black">Selfie for Verification (Optional)</p>
          <ProfileImgUploader
            title={"Upload a clear portrait of you"}
            subText={"We’ll use this as your profile image"}
            isAllowTakeImage={true}
          />
          <div className="flex items-center space-x-1">
            <RiInformationLine className="text-xl text-brand-grey" />
            <p className="text-sm text-brand-grey">
              We recommend completing this step to get your products live.
            </p>
          </div>
        </div>

        <div className="w-full flex justify-between items-center  pt-10  px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            onPress={() => setStep("ADDRESSINFO")}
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
