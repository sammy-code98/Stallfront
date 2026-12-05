import { useState } from "react";
import { Button, Checkbox, Form, Input } from "@heroui/react";
import { Link, useNavigate } from "react-router";
import PhoneInput from "react-phone-input-2";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";
import { useSetAtom } from "jotai";
import "react-phone-input-2/lib/style.css";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createAccountEmailAtom } from "@/store/auth.atom";
import { AuthRoutes } from "@/types/routes";
import { CreateAccountSchema } from "@/schema/auth.schema";

export default function CreateAccountPage() {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [phone, setPhone] = useState<string>("");
  const toggleVisibility = () => setIsVisible(!isVisible);
  const setUserEmail = useSetAtom(createAccountEmailAtom);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    control,
  } = useForm<CreateAccountSchema>({
    resolver: zodResolver(CreateAccountSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phone: "",
    },
  });

  const password = useWatch({ control, name: "password", defaultValue: "" });
  const hasMinChars = password.length >= 8;
  const hasSpecialChar = /[!@#$%^&*]/.test(password);

  const onSubmit = (data: CreateAccountSchema) => {
    setUserEmail(data.email);
    navigate(AuthRoutes.verifyOtp);
  };

  return (
    <div className="w-full">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-brand-black">
          Create a seller account
        </h1>
        <p className="text-base text-brand-grey">
          Enter your information to get started
        </p>
      </div>

      <Form className="py-6 space-y-2" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex items-center gap-x-4 w-full">
          <div className="pb-2 w-full">
            <Input
              label="First Name"
              type="text"
              placeholder="John"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              {...register("firstName")}
              isInvalid={!!errors?.firstName?.message}
              errorMessage={errors?.firstName?.message}
            />
          </div>

          <div className="pb-2 w-full">
            <Input
              label="Last Name"
              type="text"
              placeholder="Doe"
              labelPlacement="outside"
              size="lg"
              variant="bordered"
              radius="sm"
              {...register("lastName")}
              isInvalid={!!errors?.lastName?.message}
              errorMessage={errors?.lastName?.message}
            />
          </div>
        </div>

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

        <div className="pb-2 w-full z-30">
          <p className="text-brand-black pb-2">Phone Number</p>
          <PhoneInput
            country={"ng"}
            enableSearch
            placeholder="XXX XXX XXXX"
            value={phone}
            onChange={(value) => {
              setPhone(value);
              setValue("phone", value, { shouldValidate: true });
            }}
            inputStyle={{
              width: "100%",
              height: "44px",
              border: "2px solid #e4e4e7",
              borderRadius: "8px",
            }}
            dropdownStyle={{
              backgroundColor: "#ffffff",
              border: "1px solid #d1d5db",
            }}
            containerClass={errors?.phone?.message ? "border-red-500" : ""}
          />
          <p className="text-red-500 text-sm mt-1">{errors?.phone?.message}</p>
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
          />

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
        </div>

        <div className="w-full">
          <p className="text-sm text-brand-grey text-center">
            By continuing, you agree to Stallfront’s{" "}
            <Link
              to={AuthRoutes.home}
              className="text-brand-black font-semibold hover:underline"
            >
              Terms of use
            </Link>{" "}
            and{" "}
            <Link
              to={AuthRoutes.home}
              className="text-brand-black font-semibold hover:underline"
            >
              Privacy Policy.
            </Link>
          </p>
        </div>

        <div className="py-2 w-full">
          <Button
            type="submit"
            variant="solid"
            size="lg"
            className="bg-brand-black text-brand-white-100 font-semibold w-full"
            radius="sm"
          >
            Sign up
          </Button>
        </div>
      </Form>

      <div className="w-full">
        <p className="text-sm text-brand-grey text-center">
          Already have an account?{" "}
          <Link
            to={AuthRoutes.logIn}
            className="text-brand-black font-semibold hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
