import { RiErrorWarningLine } from "react-icons/ri";

/** A form-level error, announced to screen readers when it appears. */
export default function FormAlert({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex w-full items-start gap-2 rounded-lg bg-brand-red/10 px-3 py-2.5 text-sm text-brand-black"
    >
      <RiErrorWarningLine
        aria-hidden
        className="mt-0.5 shrink-0 text-base text-brand-red"
      />
      <p className="text-pretty">{message}</p>
    </div>
  );
}
