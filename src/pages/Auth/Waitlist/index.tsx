import { useState } from "react";
import { Button, Form, Input } from "@heroui/react";
import { Link, useLocation } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authApi } from "@/api/endpoints";
import { EmailOnlySchema } from "@/schema/auth.schema";
import { AuthRoutes } from "@/types/routes";
import FormAlert from "@/components/FormAlert";
import { applyApiError } from "@/utils/errors";

export default function WaitlistPage() {
  const location = useLocation();
  const prefill = (location.state as { email?: string } | null)?.email ?? "";
  const [joined, setJoined] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EmailOnlySchema>({
    resolver: zodResolver(EmailOnlySchema),
    defaultValues: { email: prefill },
  });

  const onSubmit = async (data: EmailOnlySchema) => {
    setFormError(null);
    try {
      await authApi.joinWaitlist(data);
      setJoined(data.email);
    } catch (err) {
      setFormError(applyApiError(err, setError, ["email"]));
    }
  };

  if (joined) {
    return (
      <div className="w-full space-y-4" role="status">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          You're on the list
        </h1>
        <p className="text-pretty text-brand-grey">
          We'll email{" "}
          <span className="font-medium text-brand-black">{joined}</span> when
          Stallfront opens to sellers in your region.
        </p>
        <Link
          to={AuthRoutes.home}
          className="inline-block rounded pt-2 text-sm font-semibold text-brand-black hover:underline"
        >
          Back to the home page
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          Stallfront isn't in your region yet
        </h1>
        <p className="text-pretty text-brand-grey">
          For now we only serve sellers in Nigeria. Leave your email and we'll
          tell you when we launch near you.
        </p>
      </div>

      <Form
        className="gap-5"
        validationBehavior="aria"
        onSubmit={handleSubmit(onSubmit)}
      >
        <FormAlert message={formError} />
        <Input
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          labelPlacement="outside"
          size="lg"
          variant="bordered"
          radius="sm"
          {...register("email")}
          isInvalid={Boolean(errors.email)}
          errorMessage={errors.email?.message}
        />
        <Button
          type="submit"
          size="lg"
          radius="sm"
          className="w-full bg-brand-black font-semibold text-brand-white-100"
          isLoading={isSubmitting}
        >
          Join the waitlist
        </Button>
      </Form>
    </div>
  );
}
