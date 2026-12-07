import { Link, Navigate, useNavigate } from "react-router";
import { Button } from "@heroui/react";
import { toast } from "react-toastify";
import type { OnboardingSection, Upload } from "@/api/contracts";
import { useOnboarding, useSubmitOnboarding } from "@/api/queries";
import { dashboardRoutes, onboardingRoutes } from "@/types/routes";
import FormAlert from "@/components/FormAlert";
import { errorMessage } from "@/utils/errors";
import { groupTitles, sectionTitles } from "./flow";
import { useOnboardingProgress } from "./progress";
import {
  BUSINESS_TYPES,
  DELIVERY_AREAS,
  DISPATCH_TIMES,
  GENDERS,
  ID_TYPES,
  RETURN_POLICIES,
  ROLES,
  labelFor,
} from "./options";

type Data = Record<string, unknown>;

const str = (v: unknown) => (typeof v === "string" ? v : "");
const files = (...uploads: unknown[]) => {
  const n = uploads.filter((u) => (u as Upload | null)?.url).length;
  return n === 0 ? "" : n === 1 ? "1 file attached" : `${n} files attached`;
};
const place = (d: Data) =>
  [str(d.city), str(d.state)].filter(Boolean).join(", ");
const dob = (v: unknown) =>
  str(v)
    ? new Date(`${str(v)}T00:00:00`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

/** A few lines per section: enough to spot a mistake, not a full echo. */
const summaries: Record<OnboardingSection, (d: Data) => string[]> = {
  personalDetails: (d) => [
    str(d.nationality),
    dob(d.dateOfBirth),
    labelFor(GENDERS, d.gender),
  ],
  address: (d) => [str(d.street), place(d)],
  identity: (d) => [
    `${labelFor(ID_TYPES, d.idType)} · ${str(d.idNumber)}`,
    files(d.idFront, d.idBack, d.selfie),
  ],
  businessDetails: (d) => [
    str(d.businessName),
    labelFor(BUSINESS_TYPES, d.businessType),
    str(d.businessCat),
  ],
  businessContact: (d) => [str(d.phoneNumber), str(d.emailAddress)],
  businessAddress: (d) => [str(d.street), place(d)],
  businessRegistration: (d) => [
    `CAC ${str(d.bizRegNumber)} · TIN ${str(d.taxIdNumber)}`,
    labelFor(ROLES, d.role),
    files(d.registrationDoc),
  ],
  storeInfo: (d) => [str(d.storeName), str(d.storeCat)],
  storeContact: (d) => [str(d.storePhone), str(d.storeEmail), place(d)],
  tax: (d) => [
    d.needsNafdac === "yes"
      ? `NAFDAC ${str(d.nafDacReg)}`
      : "No NAFDAC-regulated products",
    d.chargesVat === "yes" ? "Registered for VAT" : "Not registered for VAT",
  ],
  payment: (d) => [
    str(d.bankName),
    `${str(d.bankAcctName)} · ending ${str(d.bankAcct).slice(-4)}`,
  ],
  shipping: (d) => [
    `Dispatch: ${labelFor(DISPATCH_TIMES, d.processTime)}`,
    labelFor(DELIVERY_AREAS, d.deliveryArea),
    labelFor(RETURN_POLICIES, d.returns),
  ],
};

export default function OnboardingReview() {
  const navigate = useNavigate();
  const { data: onboarding } = useOnboarding();
  const progress = useOnboardingProgress();
  const submit = useSubmitOnboarding();

  if (!progress.isComplete) {
    return <Navigate to={onboardingRoutes.start} replace />;
  }

  const onSubmit = () =>
    submit.mutate(undefined, {
      onSuccess: () => {
        toast.success("Submitted. We're reviewing your store now.");
        navigate(dashboardRoutes.home, { replace: true });
      },
    });

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          Check your details
        </h1>
        <p className="text-pretty text-brand-grey">
          Make sure everything is right before you submit. You can't change
          these details while your store is under review.
        </p>
      </div>

      {progress.groups.map(({ group, sections }) => (
        <section key={group} aria-labelledby={`review-${group}`}>
          <h2
            id={`review-${group}`}
            className="text-xl font-semibold tracking-tight text-brand-black"
          >
            {groupTitles[group]}
          </h2>
          <dl className="mt-4 divide-y divide-brand-black/10 border-y border-brand-black/10">
            {sections.map((section) => {
              const lines = summaries[section](
                (onboarding?.sections[section] ?? {}) as Data,
              ).filter(Boolean);
              return (
                <div
                  key={section}
                  className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr_auto] sm:gap-6"
                >
                  <dt className="text-sm font-medium text-brand-black">
                    {sectionTitles[section]}
                  </dt>
                  <dd className="min-w-0 space-y-0.5 text-sm text-brand-grey">
                    {lines.map((line) => (
                      <p key={line} className="truncate">
                        {line}
                      </p>
                    ))}
                  </dd>
                  <dd className="sm:text-right">
                    <Link
                      to={onboardingRoutes.section(section)}
                      className="rounded text-sm font-medium text-brand-black underline underline-offset-4 hover:no-underline"
                      aria-label={`Edit ${sectionTitles[section].toLowerCase()}`}
                    >
                      Edit
                    </Link>
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}

      <div className="space-y-4">
        <p className="text-pretty text-sm text-brand-grey">
          There's no monthly fee. Stallfront keeps 5% of each sale and pays out
          the rest weekly. In this demo, review takes about 30 seconds.
        </p>
        <FormAlert
          message={submit.isError ? errorMessage(submit.error) : null}
        />
        <Button
          size="lg"
          radius="sm"
          className="w-full bg-brand-black font-semibold text-brand-white-100 sm:w-auto"
          isLoading={submit.isPending}
          onPress={onSubmit}
        >
          Submit for review
        </Button>
      </div>
    </div>
  );
}
