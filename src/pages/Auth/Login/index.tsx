import { useState } from "react";
import { Button, Form, Input } from "@heroui/react";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import { LoginSchema } from "@/schema/auth.schema";
import { loginEmailAtom } from "@/store/auth.atom";
import { useAtom } from "jotai";

export default function LoginPage() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [email, setEmail] = useAtom(loginEmailAtom);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email,
      password: "",
    },
  });

  const onSubmit = (data: LoginSchema) => {
    setEmail(data.email);
    navigate(AuthRoutes.TwoFA);
  };

  return (
    <div className="w-full">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-brand-black">
          Log in to your account
        </h1>
        <p className="text-base text-brand-grey">
          Welcome back. Enter your details to continue.
        </p>
      </div>

      <Form className="py-6" onSubmit={handleSubmit(onSubmit)}>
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

        <div className="pb-2 w-full">
          <Input
            endContent={
              <button
                aria-label="toggle password visibility"
                className="focus:outline-none"
                type="button"
                onClick={toggleVisibility}
              >
                {isVisible ? (
                  <IoEyeOffOutline className="text-2xl text-default-400 pointer-events-none" />
                ) : (
                  <IoEyeOutline className="text-2xl text-default-400 pointer-events-none" />
                )}
              </button>
            }
            label="Password"
            placeholder="Enter password"
            type={isVisible ? "text" : "password"}
            variant="bordered"
            size="lg"
            labelPlacement="outside"
            radius="sm"
            {...register("password")}
            isInvalid={!!errors?.password?.message}
            errorMessage={errors?.password?.message}
          />
        </div>
        <div className="w-full flex">
          <Link
            to={OtherAuthRoutes.forgotPassword}
            className="text-brand-black text-sm ml-auto hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <div className="py-6 w-full">
          <Button
            type="submit"
            variant="solid"
            size="lg"
            className="bg-brand-black text-brand-white-100 font-semibold w-full"
            radius="sm"
          >
            Sign in
          </Button>
        </div>
      </Form>
      <div className="w-full">
        <p className="text-sm text-brand-grey text-center">
          Don’t have an account?{" "}
          <Link
            to={AuthRoutes.createAccount}
            className="text-brand-black font-semibold hover:underline"
          >
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
