import type { ReactNode } from "react";
import { Link } from "react-router";
import { LuArrowLeft } from "react-icons/lu";
import HelmetHeader from "@/components/HelmetHeader";

/** The heading of a dashboard page, with its actions on the right. */
export default function PageHeader({
  title,
  description,
  actions,
  back,
  meta,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
  /** A link back to the parent list, shown above the title. */
  back?: { to: string; label: string };
  /** Extra detail beside the title, such as a status. */
  meta?: ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <HelmetHeader
        title={title}
        description={typeof description === "string" ? description : title}
      />
      <div className="min-w-0">
        {back && (
          <Link
            to={back.to}
            className="mb-3 inline-flex items-center gap-1.5 rounded text-sm font-medium text-brand-grey underline-offset-4 hover:text-brand-black hover:underline"
          >
            <LuArrowLeft aria-hidden className="size-4" />
            {back.label}
          </Link>
        )}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-balance text-2xl font-semibold tracking-tight text-brand-black md:text-3xl">
            {title}
          </h1>
          {meta}
        </div>
        {description && (
          <p className="mt-1.5 max-w-2xl text-pretty text-brand-grey">
            {description}
          </p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
