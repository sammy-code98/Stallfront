import { forwardRef, useState } from "react";
import { Input, type InputProps } from "@heroui/react";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa6";

/** HeroUI input with a show/hide toggle. Forwards its ref so
 *  react-hook-form's `register` works on it. */
export const PasswordField = forwardRef<HTMLInputElement, InputProps>(
  function PasswordField(props, ref) {
    const [isVisible, setVisible] = useState(false);
    return (
      <Input
        ref={ref}
        type={isVisible ? "text" : "password"}
        labelPlacement="outside"
        // Without a placeholder HeroUI puts an outside label inside the field.
        placeholder=" "
        size="lg"
        variant="bordered"
        radius="sm"
        endContent={
          <button
            type="button"
            aria-label={isVisible ? "Hide password" : "Show password"}
            aria-pressed={isVisible}
            className="rounded text-xl text-default-400 hover:text-brand-black"
            onClick={() => setVisible((v) => !v)}
          >
            {isVisible ? (
              <IoEyeOffOutline aria-hidden />
            ) : (
              <IoEyeOutline aria-hidden />
            )}
          </button>
        }
        {...props}
      />
    );
  },
);

const passwordRules = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  {
    label: "Includes a number or symbol",
    test: (v: string) => /[\d\W_]/.test(v),
  },
];

/** Live checklist under a new-password field. */
export function PasswordRules({ value }: { value: string }) {
  return (
    <ul className="space-y-1.5" aria-label="Password requirements">
      {passwordRules.map((rule) => {
        const met = rule.test(value);
        return (
          <li
            key={rule.label}
            className={`flex items-center gap-2 text-sm transition-colors ${met ? "text-brand-black" : "text-brand-grey"}`}
          >
            <span
              aria-hidden
              className={`flex size-4 items-center justify-center rounded-full transition-colors ${met ? "bg-brand-black text-brand-white-100" : "border border-brand-black/20"}`}
            >
              {met && <FaCheck className="size-2" />}
            </span>
            {rule.label}
            <span className="sr-only">{met ? "(met)" : "(not met)"}</span>
          </li>
        );
      })}
    </ul>
  );
}
