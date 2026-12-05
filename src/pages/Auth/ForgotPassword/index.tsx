import { useState } from "react";
import { Button, Form, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { useAtomValue, useSetAtom } from "jotai";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { authApi } from "@/api/endpoints";
import { EmailOnlySchema } from "@/schema/auth.schema";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import { lastEmailAtom, passwordResetAtom } from "@/store/auth.atom";
import FormAlert from "@/components/FormAlert";
import { applyApiError } from "@/utils/errors";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const lastEmail = useAtomValue(lastEmailAtom);
  const setReset = useSetAtom(passwordResetAtom);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EmailOnlySchema>({
    resolver: zodResolver(EmailOnlySchema),
    defaultValues: { email: lastEmail },
  });

  const onSubmit = async (data: EmailOnlySchema) => {
    setFormError(null);
    try {
      setReset(await authApi.forgotPassword(data));
      navigate(OtherAuthRoutes.verifyEmailPassword);
    } catch (err) {
      setFormError(applyApiError(err, setError, ["email"]));
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          Reset your password
        </h1>
        <p className="text-pretty text-brand-grey">
          Enter the email for your account and we'll send you a code to set a
          new password.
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
          Send code
        </Button>
      </Form>

      <p className="text-center text-sm text-brand-grey">
        Remembered it?{" "}
        <Link
          to={AuthRoutes.logIn}
          className="rounded font-semibold text-brand-black hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
