import {
  Button,
  Checkbox,
  CheckboxGroup,
  Form,
  RadioGroup,
  Select,
  SelectItem,
} from "@heroui/react";
import { ordersData, processingData, returnsData, warehouseData } from "./data";
import { VscQuestion } from "react-icons/vsc";
import { FaArrowRight } from "react-icons/fa6";
import { CustomRadio } from "@/components/CustomRadioBtn";
import { StoreShippingSchema } from "@/schema/profile.schema";
import { useAtom, useSetAtom } from "jotai";
import {
  createStoreInfoFormData,
  createStoreInfoStep,
} from "@/store/profile.atom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import { ProfileRoutes } from "@/types/routes";

export default function ShippingFulfillment() {
  const setStep = useSetAtom(createStoreInfoStep);
  const [formData, setFormData] = useAtom(createStoreInfoFormData);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StoreShippingSchema>({
    resolver: zodResolver(StoreShippingSchema),
    defaultValues: {
      processTime: formData.shipping.processTime,
      returns: formData.shipping.returns,
    },
  });

  const onSubmit = (values: StoreShippingSchema) => {
    setFormData((prev) => ({
      ...prev,
      shipping: values,
    }));
    navigate(ProfileRoutes.review);
  };

  return (
    <div className="w-full">
      <div className="flex md:hidden w-full">
        <h1 className="text-2xl font-semibold text-brand-black">
          Shipping & Fulfillment
        </h1>
      </div>
      <Form
        className="py-6 md:py-8 space-y-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pb-2 w-full space-y-3">
          <div className="w-full flex justify-between items-center">
            <p className="text-brand-black text-base font-medium">
              Allow shipping to
            </p>
            <p className="text-brand-black text-sm font-medium underline cursor-pointer">
              What Items Are Restricted?
            </p>
          </div>

          <div>
            <CheckboxGroup color="default" orientation="horizontal">
              <Checkbox value="uk">United Kingdom (UK)</Checkbox>
              <Checkbox value="us">United States (US)</Checkbox>
              <Checkbox value="ca">Canada (CA)</Checkbox>
            </CheckboxGroup>
          </div>
        </div>

        <div className="pb-2 w-full">
          <Select
            label="What is your average order processing time?"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Select"
            {...register("processTime")}
            isInvalid={!!errors?.processTime?.message}
            errorMessage={errors?.processTime?.message}
          >
            {processingData.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="pb-2 w-full space-y-2">
          <div className="flex items-center space-x-1">
            <p className="text-brand-black text-base font-medium">
              Choose how you'd like us to handle your orders
            </p>
            <VscQuestion className="text-lg text-brand-grey" />
          </div>

          <div>
            <RadioGroup>
              {ordersData.map((order) => (
                <CustomRadio
                  key={order.value}
                  value={order.value}
                  color="default"
                >
                  {order.label}
                </CustomRadio>
              ))}
            </RadioGroup>
          </div>
        </div>

        <div className="pb-2 w-full space-y-2">
          <div className="flex items-center space-x-1">
            <p className="text-brand-black text-base font-medium">
              How will you send this product to our Warehouse?
            </p>
            <VscQuestion className="text-lg text-brand-grey" />
          </div>

          <div>
            <RadioGroup>
              {warehouseData.map((order) => (
                <CustomRadio
                  key={order.value}
                  value={order.value}
                  color="default"
                >
                  {order.label}
                </CustomRadio>
              ))}
            </RadioGroup>
          </div>
        </div>

        <div className="pb-2 w-full">
          <Select
            label="How would you like returns and exchanges to be handled?"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            placeholder="Select"
            {...register("returns")}
            isInvalid={!!errors?.returns?.message}
            errorMessage={errors?.returns?.message}
          >
            {returnsData.map((gen) => (
              <SelectItem key={gen.key}>{gen.label}</SelectItem>
            ))}
          </Select>
        </div>

        <div className="w-full flex justify-between items-center pt-8 px-4">
          <Button
            className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
            variant="faded"
            size="md"
            radius="sm"
            onPress={() => setStep("PAYMENT")}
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
