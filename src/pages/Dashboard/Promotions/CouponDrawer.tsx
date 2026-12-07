import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  Radio,
  RadioGroup,
  Switch,
} from "@heroui/react";
import { toast } from "react-toastify";
import type { Coupon } from "@/api/contracts";
import {
  useCreateCoupon,
  useDeleteCoupon,
  useUpdateCoupon,
} from "@/api/queries";
import ConfirmDialog from "@/components/Dashboard/ui/ConfirmDialog";
import { button } from "@/components/Dashboard/ui/styles";
import TextField from "@/components/Fields/TextField";
import FormAlert from "@/components/FormAlert";
import {
  CouponFormSchema,
  couponToForm,
  formToCouponInput,
  type CouponForm,
} from "@/schema/coupon.schema";
import { applyApiError, errorMessage } from "@/utils/errors";
import { nairaToKobo } from "@/utils/format";
import { couponOffer } from "./describe";

const FIELDS = [
  "code",
  "value",
  "minSpend",
  "usageLimit",
  "startsAt",
  "endsAt",
] as const;

/** A plain-language preview of the offer as the seller fills the form in. */
function Preview({
  control,
}: {
  control: ReturnType<typeof useForm<CouponForm>>["control"];
}) {
  const [code, type, value, minSpend] = useWatch({
    control,
    name: ["code", "type", "value", "minSpend"],
  });
  const amount = type === "percent" ? Number(value) : nairaToKobo(value);
  if (!amount || amount <= 0) return null;
  return (
    <p className="rounded-lg bg-brand-white-400 px-4 py-3 text-sm text-brand-black">
      Buyers who enter{" "}
      <span className="font-semibold">
        {code.trim().toUpperCase() || "the code"}
      </span>{" "}
      get{" "}
      {couponOffer({
        type,
        value: amount,
        minSpend: minSpend ? nairaToKobo(minSpend) : null,
      })}
      .
    </p>
  );
}

function CouponFormBody({
  coupon,
  onClose,
}: {
  coupon?: Coupon;
  onClose: () => void;
}) {
  const create = useCreateCoupon();
  const update = useUpdateCoupon();
  const remove = useDeleteCoupon();
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const {
    control,
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CouponForm>({
    resolver: zodResolver(CouponFormSchema),
    defaultValues: couponToForm(coupon),
  });
  const type = useWatch({ control, name: "type" });
  const saving = create.isPending || update.isPending;

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    const input = formToCouponInput(values);
    const callbacks = {
      onSuccess: () => {
        toast.success(coupon ? "Coupon saved." : "Coupon created.");
        onClose();
      },
      onError: (err: unknown) =>
        setFormError(applyApiError(err, setError, FIELDS)),
    };
    if (coupon) update.mutate({ id: coupon.id, input }, callbacks);
    else create.mutate(input, callbacks);
  });

  const onDelete = () =>
    coupon &&
    remove.mutate(coupon.id, {
      onSuccess: () => {
        toast.success(`${coupon.code} deleted.`);
        setConfirmDelete(false);
        onClose();
      },
      onError: (err) => toast.error(errorMessage(err)),
    });

  return (
    <>
      <DrawerHeader className="flex-col gap-1 border-b border-brand-white-200 pb-4">
        <h2 className="text-xl font-semibold tracking-tight text-brand-black">
          {coupon ? `Edit ${coupon.code}` : "New coupon"}
        </h2>
        {coupon && coupon.timesUsed > 0 && (
          <p className="text-sm font-normal text-brand-grey">
            Used {coupon.timesUsed.toLocaleString()} times so far.
          </p>
        )}
      </DrawerHeader>
      <DrawerBody className="py-6">
        <form
          id="coupon-form"
          onSubmit={onSubmit}
          noValidate
          className="flex flex-col gap-6"
        >
          <FormAlert message={formError} />
          <TextField
            label="Code"
            description="What buyers type at checkout. Letters, numbers and dashes."
            autoCapitalize="characters"
            classNames={{ input: "uppercase" }}
            {...register("code")}
            isInvalid={Boolean(errors.code)}
            errorMessage={errors.code?.message}
          />

          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <RadioGroup
                label="Discount"
                orientation="horizontal"
                value={field.value}
                onValueChange={field.onChange}
                classNames={{
                  label: "text-base text-brand-black",
                  wrapper: "gap-6",
                }}
              >
                <Radio value="percent">Percentage</Radio>
                <Radio value="fixed">Fixed amount</Radio>
              </RadioGroup>
            )}
          />

          <TextField
            label={type === "percent" ? "Percentage off" : "Amount off"}
            inputMode="decimal"
            startContent={
              type === "fixed" && (
                <span aria-hidden className="text-brand-grey">
                  ₦
                </span>
              )
            }
            endContent={
              type === "percent" && (
                <span aria-hidden className="text-brand-grey">
                  %
                </span>
              )
            }
            {...register("value")}
            isInvalid={Boolean(errors.value)}
            errorMessage={errors.value?.message}
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              label="Minimum spend"
              inputMode="decimal"
              description="Optional."
              startContent={
                <span aria-hidden className="text-brand-grey">
                  ₦
                </span>
              }
              {...register("minSpend")}
              isInvalid={Boolean(errors.minSpend)}
              errorMessage={errors.minSpend?.message}
            />
            <TextField
              label="Usage limit"
              inputMode="numeric"
              description="Optional. Total uses across all buyers."
              {...register("usageLimit")}
              isInvalid={Boolean(errors.usageLimit)}
              errorMessage={errors.usageLimit?.message}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <TextField
              type="date"
              label="Starts"
              {...register("startsAt")}
              isInvalid={Boolean(errors.startsAt)}
              errorMessage={errors.startsAt?.message}
            />
            <TextField
              type="date"
              label="Ends"
              description="Optional. Runs to the end of this day."
              {...register("endsAt")}
              isInvalid={Boolean(errors.endsAt)}
              errorMessage={errors.endsAt?.message}
            />
          </div>

          <Controller
            control={control}
            name="active"
            render={({ field }) => (
              <Switch isSelected={field.value} onValueChange={field.onChange}>
                <span className="text-brand-black">Turned on</span>
                <span className="block text-sm text-brand-grey">
                  Turn it off to pause the code without deleting it.
                </span>
              </Switch>
            )}
          />

          <Preview control={control} />
        </form>
      </DrawerBody>
      <DrawerFooter className="justify-between border-t border-brand-white-200">
        {coupon ? (
          <Button
            radius="sm"
            variant="bordered"
            className={button.danger}
            onPress={() => setConfirmDelete(true)}
          >
            Delete
          </Button>
        ) : (
          <span />
        )}
        <div className="flex gap-2">
          <Button
            radius="sm"
            variant="bordered"
            className={button.outline}
            onPress={onClose}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="coupon-form"
            radius="sm"
            className={button.ink}
            isLoading={saving}
          >
            {coupon ? "Save coupon" : "Create coupon"}
          </Button>
        </div>
      </DrawerFooter>

      <ConfirmDialog
        isOpen={confirmDelete}
        title={`Delete ${coupon?.code ?? "this coupon"}?`}
        body={
          coupon && coupon.timesUsed > 0
            ? `It's been used ${coupon.timesUsed.toLocaleString()} times. Past orders keep their discount, but buyers can't use the code again.`
            : "Buyers won't be able to use the code. You can't undo this."
        }
        confirmLabel="Delete coupon"
        isDestructive
        isLoading={remove.isPending}
        onConfirm={onDelete}
        onClose={() => setConfirmDelete(false)}
      />
    </>
  );
}

/** Create or edit a coupon in a side panel, keeping the list in view. */
export default function CouponDrawer({
  isOpen,
  coupon,
  formKey,
  onClose,
}: {
  isOpen: boolean;
  coupon?: Coupon;
  /** Changes each time the drawer opens, so the form starts fresh. */
  formKey: number;
  onClose: () => void;
}) {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      placement="right"
      size="md"
      radius="none"
      classNames={{ backdrop: "bg-brand-black3/40" }}
    >
      <DrawerContent>
        <CouponFormBody key={formKey} coupon={coupon} onClose={onClose} />
      </DrawerContent>
    </Drawer>
  );
}
