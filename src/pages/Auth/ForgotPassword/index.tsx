import { Button, Form, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { useSetAtom } from "jotai";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { ForgotPasswordSchema } from "@/schema/auth.schema";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import { forgotPasswordEmailAtom } from "@/store/auth.atom";

export default function ForgotPasswordPage() {
  const setEmail = useSetAtom(forgotPasswordEmailAtom);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: ForgotPasswordSchema) => {
    setEmail(data.email);
    navigate(OtherAuthRoutes.verifyEmailPassword);
  };

  return (
    <div className="py-12 space-y-6 flex justify-center items-center flex-col  max-w-xl ">
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-black">
          Forgot password
        </h1>
        <p className="text-base text-brand-grey">
          Enter the email address associated with your account and we’ll send
          you an OTP to reset your password.
        </p>
      </div>

      <Form className="py-6 space-y-6 w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="pb-2 w-full">
          <Input
            label="Email"
            type="email"
            placeholder="you@email.com"
            labelPlacement="outside"
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("email")}
            isInvalid={!!errors?.email?.message}
            errorMessage={errors?.email?.message}
          />
        </div>

        <div className="w-full">
          <Button
            type="submit"
            variant="solid"
            size="lg"
            className="bg-brand-black text-brand-white-100 font-semibold w-full"
            radius="sm"
          >
            Get OTP
          </Button>
        </div>
      </Form>

      <div>
        <p className="text-base text-brand-grey text-center">
          Remember your password?{" "}
          <Link
            to={AuthRoutes.logIn}
            className="text-brand-black font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
