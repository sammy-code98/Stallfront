import { useState } from "react";
import newPasswordImg from "@/assets/auth/newPassword.svg";
import { Button, Checkbox, Form, Image, Input } from "@heroui/react";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SetNewPasswordSchema } from "@/schema/auth.schema";
import { useNavigate } from "react-router";
import { AuthRoutes } from "@/types/routes";

export default function NewPasswordPage() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<SetNewPasswordSchema>({
    resolver: zodResolver(SetNewPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const password = useWatch({ control, name: "newPassword", defaultValue: "" });
  const hasMinChars = password.length >= 8;
  const hasSpecialChar = /[!@#$%^&*]/.test(password);

  const onSubmit = (_data: SetNewPasswordSchema) => {
    navigate(AuthRoutes.logIn);
  };
  return (
    <div className="space-y-6 w-full md:w-1/2">
      <div>
        <Image
          src={newPasswordImg}
          alt="newPasswordImg"
          className="rounded-none"
        />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-black">
          Set a new password
        </h1>
        <p className="text-base text-brand-grey">Change your password below.</p>
      </div>

      <Form className="py-4 space-y-2 w-full" onSubmit={handleSubmit(onSubmit)}>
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
            label="New Password"
            placeholder="Set password"
            type={isVisible ? "text" : "password"}
            variant="bordered"
            size="lg"
            labelPlacement="outside"
            radius="sm"
            {...register("newPassword")}
            isInvalid={!!errors?.newPassword?.message}
            errorMessage={errors?.newPassword?.message}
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
            label="Confirm new password"
            placeholder="Set password"
            type={isVisible ? "text" : "password"}
            variant="bordered"
            size="lg"
            labelPlacement="outside"
            radius="sm"
            {...register("confirmPassword")}
            isInvalid={!!errors?.confirmPassword?.message}
            errorMessage={errors?.confirmPassword?.message}
          />
        </div>

        <div className="pt-4 space-y-1 flex flex-col">
          <Checkbox
            radius="full"
            size="sm"
            color="success"
            isSelected={hasMinChars}
          >
            <span className="text-sm text-brand-grey">
              Minimum of 8 characters
            </span>
          </Checkbox>

          <Checkbox
            radius="full"
            size="sm"
            color="success"
            isSelected={hasSpecialChar}
          >
            <span className="text-sm text-brand-grey">
              A mix of letters, numbers and symbols (!@#$%^&*)
            </span>
          </Checkbox>
        </div>

        <div className="py-2 w-full">
          <Button
            type="submit"
            variant="solid"
            size="lg"
            className="bg-brand-black text-brand-white-100 font-semibold w-full"
            radius="sm"
          >
            Change Password
          </Button>
        </div>
      </Form>
    </div>
  );
}
