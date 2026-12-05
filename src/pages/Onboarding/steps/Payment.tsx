import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PaymentSchema } from "@/schema/onboarding.schema";
import SelectField from "@/components/Fields/SelectField";
import TextField from "@/components/Fields/TextField";
import { useOnboardingStep } from "../useOnboardingStep";
import StepForm from "../StepForm";
import { BANKS } from "../options";

export default function Payment() {
  const step = useOnboardingStep<PaymentSchema>("payment");
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<PaymentSchema>({
    resolver: zodResolver(PaymentSchema),
    defaultValues: {
      bankName: step.saved.bankName ?? "",
      bankAcct: step.saved.bankAcct ?? "",
      bankAcctName: step.saved.bankAcctName ?? "",
    },
  });

  return (
    <StepForm step={step} onSubmit={handleSubmit(step.submit)}>
      <SelectField
        control={control}
        name="bankName"
        label="Bank"
        options={BANKS}
      />
      <div className="grid w-full gap-5 sm:grid-cols-2">
        <TextField
          label="Account number"
          inputMode="numeric"
          maxLength={10}
          placeholder="10 digits"
          {...register("bankAcct")}
          isInvalid={Boolean(errors.bankAcct)}
          errorMessage={errors.bankAcct?.message}
        />
        <TextField
          label="Account name"
          {...register("bankAcctName")}
          isInvalid={Boolean(errors.bankAcctName)}
          errorMessage={errors.bankAcctName?.message}
        />
      </div>
      <div className="w-full rounded-lg bg-brand-white-300 px-4 py-3 text-sm text-brand-grey">
        Payouts go out every Monday for orders delivered the week before. We
        keep a 5% platform fee on each sale; there's nothing else to pay.
      </div>
    </StepForm>
  );
}
