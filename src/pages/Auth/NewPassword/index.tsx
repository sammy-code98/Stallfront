import { useState } from "react";
import { Button, Form } from "@heroui/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom, useSetAtom } from "jotai";
import { Navigate, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { authApi } from "@/api/endpoints";
import { SetNewPasswordSchema } from "@/schema/auth.schema";
import { lastEmailAtom, passwordResetAtom } from "@/store/auth.atom";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import { PasswordField, PasswordRules } from "@/components/PasswordField";
import FormAlert from "@/components/FormAlert";
import { applyApiError } from "@/utils/errors";

export default function NewPasswordPage() {
  const navigate = useNavigate();
  const [pending, setPending] = useAtom(passwordResetAtom);
  const setLastEmail = useSetAtom(lastEmailAtom);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SetNewPasswordSchema>({
    resolver: zodResolver(SetNewPasswordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  });
  const password = useWatch({ control, name: "newPassword" });
  const [isDone, setDone] = useState(false);

  if (isDone) return null;
  if (!pending?.resetToken) {
    return <Navigate to={OtherAuthRoutes.forgotPassword} replace />;
  }
  const { resetToken, email } = pending;

  const onSubmit = async (data: SetNewPasswordSchema) => {
    setFormError(null);
    try {
      await authApi.resetPassword({ resetToken, password: data.newPassword });
      setLastEmail(email);
      setDone(true);
      setPending(null);
      toast.success("Password changed. Log in with your new password.");
      navigate(AuthRoutes.logIn, { replace: true });
    } catch (err) {
      const message = applyApiError(err, setError, []);
      setFormError(message);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          Set a new password
        </h1>
        <p className="text-pretty text-brand-grey">
          For <span className="font-medium text-brand-black">{email}</span>.
          You'll be signed out everywhere else.
        </p>
      </div>

      <Form
        className="gap-5"
        validationBehavior="aria"
        onSubmit={handleSubmit(onSubmit)}
      >
        <FormAlert message={formError} />
        <div className="w-full space-y-3">
          <PasswordField
            label="New password"
            autoComplete="new-password"
            placeholder="Create a password"
            {...register("newPassword")}
            isInvalid={Boolean(errors.newPassword)}
            errorMessage={errors.newPassword?.message}
          />
          <PasswordRules value={password} />
        </div>
        <PasswordField
          label="Confirm new password"
          autoComplete="new-password"
          placeholder="Type it again"
          {...register("confirmPassword")}
          isInvalid={Boolean(errors.confirmPassword)}
          errorMessage={errors.confirmPassword?.message}
        />
        <Button
          type="submit"
          size="lg"
          radius="sm"
          className="w-full bg-brand-black font-semibold text-brand-white-100"
          isLoading={isSubmitting}
        >
          Change password
        </Button>
      </Form>
    </div>
  );
}
