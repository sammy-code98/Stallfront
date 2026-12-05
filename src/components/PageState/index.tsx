import { Button, Spinner } from "@heroui/react";

/** Full-height, quiet loading state for route-level waits. */
export function PageLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div
      role="status"
      className="flex min-h-dvh items-center justify-center bg-brand-white-100"
    >
      <Spinner color="default" size="md" aria-label={label} />
    </div>
  );
}

export function PageError({
  title,
  body,
  onRetry,
}: {
  title: string;
  body: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-brand-white-100 px-6">
      <div role="alert" className="max-w-sm text-center">
        <h1 className="text-balance text-xl font-semibold tracking-tight text-brand-black">
          {title}
        </h1>
        <p className="mt-2 text-pretty text-brand-grey">{body}</p>
        {onRetry && (
          <Button
            radius="sm"
            className="mt-6 bg-brand-black font-semibold text-brand-white-100"
            onPress={onRetry}
          >
            Try again
          </Button>
        )}
      </div>
    </div>
  );
}
