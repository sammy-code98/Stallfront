import { useState, type FormEvent } from "react";
import { Button } from "@heroui/react";
import { useNavigate } from "react-router";
import { BiStoreAlt } from "react-icons/bi";
import { PiUserFocusLight } from "react-icons/pi";
import type { AccountType } from "@/api/contracts";
import { useSetAccountType } from "@/api/queries";
import { onboardingRoutes } from "@/types/routes";
import FormAlert from "@/components/FormAlert";
import { errorMessage } from "@/utils/errors";

const options: {
  value: AccountType;
  label: string;
  body: string;
  Icon: typeof BiStoreAlt;
}[] = [
  {
    value: "business",
    label: "Registered business",
    body: "You have a CAC registration. We'll ask for your business details and documents.",
    Icon: BiStoreAlt,
  },
  {
    value: "individual",
    label: "Individual seller",
    body: "You sell under your own name. You'll skip the business steps.",
    Icon: PiUserFocusLight,
  },
];

export default function AccountTypePage() {
  const navigate = useNavigate();
  const setAccountType = useSetAccountType();
  const [selected, setSelected] = useState<AccountType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selected) {
      setError("Choose how you sell to continue.");
      return;
    }
    setError(null);
    setAccountType.mutate(selected, {
      onSuccess: () => navigate(onboardingRoutes.start, { replace: true }),
      onError: (err) => setError(errorMessage(err)),
    });
  };

  return (
    <form className="w-full space-y-6" onSubmit={onSubmit} noValidate>
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          How do you sell?
        </h1>
        <p className="text-pretty text-brand-grey">
          This decides which details we ask for when you set up your store.
        </p>
      </div>

      <FormAlert message={error} />

      <fieldset className="space-y-3">
        <legend className="sr-only">Account type</legend>
        {options.map(({ value, label, body, Icon }) => (
          <label
            key={value}
            className="flex cursor-pointer items-start gap-4 rounded-lg border-2 border-[#E4E4E7] p-4 transition-colors hover:border-brand-black/40 has-[:checked]:border-brand-black has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-black has-[:focus-visible]:ring-offset-2"
          >
            <Icon
              aria-hidden
              className="mt-0.5 shrink-0 text-2xl text-brand-grey"
            />
            <span className="flex-1">
              <span className="block font-semibold text-brand-black">
                {label}
              </span>
              <span className="mt-1 block text-pretty text-sm text-brand-grey">
                {body}
              </span>
            </span>
            <input
              type="radio"
              name="accountType"
              value={value}
              checked={selected === value}
              onChange={() => {
                setSelected(value);
                setError(null);
              }}
              className="mt-1 size-4 shrink-0 accent-brand-black focus-visible:outline-none"
            />
          </label>
        ))}
      </fieldset>

      <Button
        type="submit"
        size="lg"
        radius="sm"
        className="w-full bg-brand-black font-semibold text-brand-white-100"
        isLoading={setAccountType.isPending}
      >
        Continue
      </Button>
    </form>
  );
}
