import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShippingSchema } from "@/schema/onboarding.schema";
import SelectField from "@/components/Fields/SelectField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { DELIVERY_AREAS, DISPATCH_TIMES, RETURN_POLICIES } from "../options";

export default function Shipping() {
  const step = useOnboardingStep<ShippingSchema>("shipping");
  const { handleSubmit, control } = useForm<ShippingSchema>({
    resolver: zodResolver(ShippingSchema),
    defaultValues: {
      processTime: step.saved.processTime ?? "",
      deliveryArea: step.saved.deliveryArea ?? "",
      returns: step.saved.returns ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <SelectField
        control={control}
        name="processTime"
        label="Dispatch time"
        description="How long you take to hand an order to the courier"
        options={DISPATCH_TIMES}
      />
      <SelectField
        control={control}
        name="deliveryArea"
        label="Where you deliver"
        options={DELIVERY_AREAS}
      />
      <SelectField
        control={control}
        name="returns"
        label="Returns policy"
        description="Shown to buyers on every product page"
        options={RETURN_POLICIES}
      />
    </StepForm>
  );
}
