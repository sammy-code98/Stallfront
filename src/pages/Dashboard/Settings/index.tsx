import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/react";
import { toast } from "react-toastify";
import {
  PasswordChangeInput,
  ProfileInput,
  StoreProfileInput,
  type Store,
  type User,
} from "@/api/contracts";
import {
  useChangePassword,
  useMe,
  useResetDemo,
  useStore,
  useUpdateProfile,
  useUpdateStore,
} from "@/api/queries";
import ConfirmDialog from "@/components/Dashboard/ui/ConfirmDialog";
import PageHeader from "@/components/Dashboard/ui/PageHeader";
import Section from "@/components/Dashboard/ui/Section";
import { button } from "@/components/Dashboard/ui/styles";
import SelectField from "@/components/Fields/SelectField";
import TextareaField from "@/components/Fields/TextareaField";
import TextField from "@/components/Fields/TextField";
import FormAlert from "@/components/FormAlert";
import { PasswordField } from "@/components/PasswordField";
import FileField from "@/components/Uploaders/FileField";
import { CATEGORIES } from "@/pages/Onboarding/options";
import { applyApiError } from "@/utils/errors";

function SaveButton({
  isLoading,
  isDirty,
}: {
  isLoading: boolean;
  isDirty: boolean;
}) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <Button
        type="submit"
        radius="sm"
        className={button.ink}
        isLoading={isLoading}
        isDisabled={!isDirty}
      >
        Save changes
      </Button>
      {!isDirty && (
        <span className="text-sm text-brand-grey">No changes yet</span>
      )}
    </div>
  );
}

function StoreForm({ store }: { store: Store }) {
  const update = useUpdateStore();
  const [formError, setFormError] = useState<string | null>(null);
  const toForm = (s: Store): StoreProfileInput => ({
    name: s.name,
    description: s.description,
    category: s.category,
    logo: s.logoUrl
      ? {
          id: "current",
          url: s.logoUrl,
          name: "Current logo",
          size: 0,
          type: "image/*",
        }
      : null,
  });
  const {
    control,
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = useForm<StoreProfileInput>({
    resolver: zodResolver(StoreProfileInput),
    defaultValues: toForm(store),
  });

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    update.mutate(values, {
      onSuccess: (saved) => {
        reset(toForm(saved));
        toast.success("Store details saved.");
      },
      onError: (err) =>
        setFormError(
          applyApiError(err, setError, ["name", "description", "category"]),
        ),
    });
  });

  const categories = CATEGORIES.some((c) => c.key === store.category)
    ? CATEGORIES
    : [...CATEGORIES, { key: store.category, label: store.category }];

  return (
    <Section
      id="store"
      title="Store"
      description="What buyers see on your storefront."
    >
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex max-w-xl flex-col gap-6"
      >
        <FormAlert message={formError} />
        <Controller
          control={control}
          name="logo"
          render={({ field }) => (
            <FileField
              label="Logo"
              hint="Square, at least 400 × 400 pixels."
              value={field.value}
              onChange={field.onChange}
              isOptional
            />
          )}
        />
        <TextField
          label="Store name"
          {...register("name")}
          isInvalid={Boolean(errors.name)}
          errorMessage={errors.name?.message}
        />
        <TextareaField
          control={control}
          name="description"
          label="Description"
          maxLength={300}
        />
        <SelectField
          control={control}
          name="category"
          label="Main category"
          options={categories}
        />
        <SaveButton isLoading={update.isPending} isDirty={isDirty} />
      </form>
    </Section>
  );
}

function AccountForm({ user }: { user: User }) {
  const update = useUpdateProfile();
  const [formError, setFormError] = useState<string | null>(null);
  const toForm = (u: User): ProfileInput => ({
    firstName: u.firstName,
    lastName: u.lastName,
    phone: u.phone,
  });
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileInput>({
    resolver: zodResolver(ProfileInput),
    defaultValues: toForm(user),
  });

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    update.mutate(values, {
      onSuccess: (saved) => {
        reset(toForm(saved));
        toast.success("Your details are saved.");
      },
      onError: (err) =>
        setFormError(
          applyApiError(err, setError, ["firstName", "lastName", "phone"]),
        ),
    });
  });

  return (
    <Section
      id="account"
      title="Your details"
      description="Who we contact about your store. Buyers don't see these."
    >
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex max-w-xl flex-col gap-6"
      >
        <FormAlert message={formError} />
        <div className="grid gap-6 sm:grid-cols-2">
          <TextField
            label="First name"
            autoComplete="given-name"
            {...register("firstName")}
            isInvalid={Boolean(errors.firstName)}
            errorMessage={errors.firstName?.message}
          />
          <TextField
            label="Last name"
            autoComplete="family-name"
            {...register("lastName")}
            isInvalid={Boolean(errors.lastName)}
            errorMessage={errors.lastName?.message}
          />
        </div>
        <TextField
          label="Phone"
          type="tel"
          autoComplete="tel"
          {...register("phone")}
          isInvalid={Boolean(errors.phone)}
          errorMessage={errors.phone?.message}
        />
        <TextField
          label="Email"
          value={user.email}
          isReadOnly
          description="Your login. Contact support to change it."
          classNames={{ inputWrapper: "bg-brand-white-400" }}
        />
        <SaveButton isLoading={update.isPending} isDirty={isDirty} />
      </form>
    </Section>
  );
}

function PasswordForm() {
  const change = useChangePassword();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isDirty },
  } = useForm<PasswordChangeInput>({
    resolver: zodResolver(PasswordChangeInput),
    defaultValues: { currentPassword: "", newPassword: "" },
  });

  const onSubmit = handleSubmit((values) => {
    setFormError(null);
    change.mutate(values, {
      onSuccess: () => {
        reset();
        toast.success("Password changed. Use it next time you log in.");
      },
      onError: (err) =>
        setFormError(
          applyApiError(err, setError, ["currentPassword", "newPassword"]),
        ),
    });
  });

  return (
    <Section id="password" title="Password">
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex max-w-xl flex-col gap-6"
      >
        <FormAlert message={formError} />
        <PasswordField
          label="Current password"
          autoComplete="current-password"
          {...register("currentPassword")}
          isInvalid={Boolean(errors.currentPassword)}
          errorMessage={errors.currentPassword?.message}
        />
        <PasswordField
          label="New password"
          autoComplete="new-password"
          description="At least 8 characters, with a number or symbol."
          {...register("newPassword")}
          isInvalid={Boolean(errors.newPassword)}
          errorMessage={errors.newPassword?.message}
        />
        <div className="pt-2">
          <Button
            type="submit"
            radius="sm"
            className={button.ink}
            isLoading={change.isPending}
            isDisabled={!isDirty}
          >
            Change password
          </Button>
        </div>
      </form>
    </Section>
  );
}

function DemoReset({ onReset }: { onReset: () => void }) {
  const resetDemo = useResetDemo();
  const [confirming, setConfirming] = useState(false);

  const onConfirm = () =>
    resetDemo.mutate(undefined, {
      onSuccess: () => {
        setConfirming(false);
        onReset();
        toast.success("The demo store is back to how it started.");
      },
      onError: () => {
        setConfirming(false);
        toast.error("We couldn't reset the demo. Try again.");
      },
    });

  return (
    <Section
      id="demo"
      title="Demo data"
      description="This is a demo store with sample data. Reset it to undo everything you've changed: products, orders, coupons and these settings."
    >
      <Button
        radius="sm"
        variant="bordered"
        className={button.outline}
        onPress={() => setConfirming(true)}
      >
        Reset demo data
      </Button>
      <ConfirmDialog
        isOpen={confirming}
        title="Reset the demo store?"
        body="Your changes to products, orders, coupons and settings will be replaced with the original sample data."
        confirmLabel="Reset demo data"
        cancelLabel="Keep my changes"
        isDestructive
        isLoading={resetDemo.isPending}
        onConfirm={onConfirm}
        onClose={() => setConfirming(false)}
      />
    </Section>
  );
}

export default function SettingsPage() {
  // The route guard has loaded both before this page renders.
  const { data: user } = useMe();
  const { data: store } = useStore();
  // Bumped after a demo reset so the forms start again from the new data.
  const [generation, setGeneration] = useState(0);
  if (!user || !store) return null;

  return (
    <>
      <PageHeader
        title="Settings"
        description="Your store's public details and your own account."
      />
      <StoreForm key={`store-${generation}`} store={store} />
      <AccountForm key={`account-${generation}`} user={user} />
      <PasswordForm />
      {user.isDemo && <DemoReset onReset={() => setGeneration((n) => n + 1)} />}
    </>
  );
}
