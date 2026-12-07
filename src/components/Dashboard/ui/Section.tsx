import type { ReactNode } from "react";

/** A titled block on a detail or settings page, ruled off from the next. */
export default function Section({
  title,
  description,
  actions,
  children,
  id,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className="border-t border-brand-white-200 py-8 first:border-t-0 first:pt-0"
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id={id ? `${id}-title` : undefined}
            className="text-lg font-semibold tracking-tight text-brand-black"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-1 max-w-xl text-pretty text-sm text-brand-grey">
              {description}
            </p>
          )}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}
