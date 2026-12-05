import {
  Button,
  Checkbox,
  Form,
  Input,
  Select,
  SelectItem,
  Textarea,
} from "@heroui/react";
import { useAtom, useSetAtom } from "jotai";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ProfileImgUploader from "@/components/Uploaders/ProfileImgUploader";
import { StoreInfoSchema } from "@/schema/profile.schema";
import {
  createStoreInfoFormData,
  createStoreInfoStep,
} from "@/store/profile.atom";
import { storeData } from "./data";

export default function StoreInfo() {
  const setStep = useSetAtom(createStoreInfoStep);
  const [formData, setFormData] = useAtom(createStoreInfoFormData);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StoreInfoSchema>({
    resolver: zodResolver(StoreInfoSchema),
    defaultValues: {
      storeName: formData.storeInfo.storeName,
      storeDesc: formData.storeInfo.storeDesc,
      storeCat: formData.storeInfo.storeCat,
    },
  });

  const onSubmit = (values: StoreInfoSchema) => {
    setFormData((prev) => ({
      ...prev,
      storeInfo: values,
    }));
    setStep("CONTACTDET");
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Store Information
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
          <Checkbox color="default">Same as Business Logo</Checkbox>
        </div>
        <div className="pb-2 w-full">
          <Input
            label="Store Name"
            type="text"
            placeholder="Store Name"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("storeName")}
            isInvalid={!!errors?.storeName?.message}
            errorMessage={errors?.storeName?.message}
          />
        </div>

        <div className="pb-2 w-full space-y-1">
          <Textarea
            label="Store Description"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            placeholder="Brief overview of what the store offers"
            radius="sm"
            {...register("storeDesc")}
            isInvalid={!!errors?.storeDesc?.message}
            errorMessage={errors?.storeDesc?.message}
          />

          <div className="flex justify-end">
            <p className="text-brand-grey text-xs">0/200 words</p>
          </div>
        </div>

        <div className="pb-2 w-full">
          <div className="flex justify-end -mb-5">
            <span className="text-brand-grey text-sm">Select up to 2</span>
          </div>
          <Select
            label="Store Category"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Store Category"
            selectionMode="multiple"
            {...register("storeCat")}
            isInvalid={!!errors?.storeCat?.message}
            errorMessage={errors?.storeCat?.message}
          >
            {storeData.map((store) => (
              <SelectItem key={store.key}>{store.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            type="button"
            isDisabled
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
