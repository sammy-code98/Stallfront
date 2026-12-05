import type { ReactNode } from "react";

/** What to show when a list has nothing in it, and what to do about it. */
export default function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon?: ReactNode;
  title: string;
  body: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      {icon && (
        <span
          aria-hidden
          className="mb-4 flex size-12 items-center justify-center rounded-lg bg-brand-white-300 text-2xl text-brand-black"
        >
          {icon}
        </span>
      )}
      <h2 className="text-balance text-lg font-semibold text-brand-black">
        {title}
      </h2>
      <p className="mt-1 max-w-sm text-pretty text-brand-grey">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
