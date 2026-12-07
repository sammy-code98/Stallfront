import { useState } from "react";
import { Button, Form, Input } from "@heroui/react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom, useSetAtom } from "jotai";
import { authApi } from "@/api/endpoints";
import { useDemoLogin } from "@/auth/useDemoLogin";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import { LoginSchema } from "@/schema/auth.schema";
import { lastEmailAtom, loginChallengeAtom } from "@/store/auth.atom";
import { PasswordField } from "@/components/PasswordField";
import FormAlert from "@/components/FormAlert";
import { applyApiError } from "@/utils/errors";

export default function LoginPage() {
  const navigate = useNavigate();
  const demo = useDemoLogin();
  const [lastEmail, setLastEmail] = useAtom(lastEmailAtom);
  const setChallenge = useSetAtom(loginChallengeAtom);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: lastEmail, password: "" },
  });

  const onSubmit = async (data: LoginSchema) => {
    setFormError(null);
    try {
      const challenge = await authApi.login(data);
      setLastEmail(challenge.email);
      setChallenge(challenge);
      navigate(AuthRoutes.TwoFA);
    } catch (err) {
      setFormError(applyApiError(err, setError, ["email", "password"]));
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          Log in to your account
        </h1>
        <p className="text-brand-grey">
          Welcome back. Enter your details to continue.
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
        <div className="w-full space-y-2">
          <PasswordField
            label="Password"
            autoComplete="current-password"
            placeholder="Your password"
            {...register("password")}
            isInvalid={Boolean(errors.password)}
            errorMessage={errors.password?.message}
          />
          <div className="flex justify-end">
            <Link
              to={OtherAuthRoutes.forgotPassword}
              className="rounded text-sm text-brand-grey underline-offset-4 hover:text-brand-black hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>
        <Button
          type="submit"
          size="lg"
          radius="sm"
          className="w-full bg-brand-black font-semibold text-brand-white-100"
          isLoading={isSubmitting}
        >
          Log in
        </Button>
      </Form>

      <div className="space-y-3 text-center text-sm text-brand-grey">
        <p>
          New to Stallfront?{" "}
          <Link
            to={AuthRoutes.createAccount}
            className="rounded font-semibold text-brand-black hover:underline"
          >
            Create an account
          </Link>
        </p>
        <p>
          Just looking?{" "}
          <button
            type="button"
            className="rounded font-semibold text-brand-black hover:underline disabled:opacity-50"
            onClick={demo.start}
            disabled={demo.isLoading}
          >
            {demo.isLoading ? "Opening the demo…" : "Open the demo store"}
          </button>
        </p>
      </div>
    </div>
  );
}
