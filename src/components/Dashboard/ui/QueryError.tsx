import { Button } from "@heroui/react";
import { errorMessage } from "@/utils/errors";
import { button } from "./styles";

/** Inline failure for a section of a page that couldn't load. */
export default function QueryError({
  error,
  onRetry,
  what,
}: {
  error: unknown;
  onRetry: () => void;
  what: string;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-lg border border-brand-white-200 p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-medium text-brand-black">We couldn't load {what}.</p>
        <p className="text-sm text-brand-grey">{errorMessage(error)}</p>
      </div>
      <Button
        size="sm"
        radius="sm"
        variant="bordered"
        className={button.outline}
        onPress={onRetry}
      >
        Try again
      </Button>
    </div>
  );
}
