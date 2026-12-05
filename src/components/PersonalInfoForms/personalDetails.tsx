/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Button,
  DatePicker,
  Form,
  Input,
  Select,
  SelectItem,
} from "@heroui/react";
import { useAtom, useSetAtom } from "jotai";
import { personalInfoFormData, personalInfoStep } from "@/store/profile.atom";
import { PersonalDetSchema } from "@/schema/profile.schema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { parseDate } from "@internationalized/date";
import ProfileImgUploader from "@/components/Uploaders/ProfileImgUploader";

const gender = [
  { key: "male", label: "Male" },
  { key: "female", label: "Female" },
];

export default function PersonalDetails() {
  const setStep = useSetAtom(personalInfoStep);
  const [formData, setFormData] = useAtom(personalInfoFormData);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PersonalDetSchema>({
    resolver: zodResolver(PersonalDetSchema),
    defaultValues: {
      //TODO: ADD profile image data
      nationality: formData.personalDet.nationality,
      dateOfBirth: formData.personalDet.dateOfBirth,
      gender: formData.personalDet.gender,
    },
  });

  const onSubmit = (values: PersonalDetSchema) => {
    setFormData((prev) => ({
      ...prev,
      personalDet: values,
    }));
    setStep("ADDRESSINFO");
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Personal Details
        </h1>
      </div>

      <Form
        className="py-6 md:py-12 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pb-2 w-full">
          <ProfileImgUploader
            title={"Add Profile Image"}
            subText={"PNG or JPEG. Max 5mb"}
            isAllowTakeImage={false}
          />
        </div>
        <div className="pb-2 w-full">
          <Input
            label="Nationality"
            type="text"
            placeholder="Nigeria"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("nationality")}
            isInvalid={!!errors?.nationality?.message}
            errorMessage={errors?.nationality?.message}
          />
        </div>

        <div className="pb-2 w-full">
          <Controller
            name="dateOfBirth"
            control={control}
            rules={{ required: "Date of Birth is required" }}
            render={({ field, fieldState: { invalid, error } }) => (
              <DatePicker
                label="Date of Birth"
                labelPlacement="outside"
                size="lg"
                variant="bordered"
                radius="sm"
                value={field.value ? (parseDate(field.value) as any) : null}
                onChange={(date: any | null) =>
                  field.onChange(date ? date.toString() : "")
                }
                isInvalid={invalid}
                errorMessage={error?.message}
              />
            )}
          />
        </div>

        <div className="pb-2 w-full">
          <Select
            label="Gender"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Gender"
            {...register("gender")}
            isInvalid={!!errors?.gender?.message}
            errorMessage={errors?.gender?.message}
          >
            {gender.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="w-full flex justify-between items-center  pt-12  px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            isDisabled
            type="button"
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
