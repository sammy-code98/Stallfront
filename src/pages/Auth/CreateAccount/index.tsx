import { useState } from "react";
import { Button, Form, Input } from "@heroui/react";
import { Link, useNavigate } from "react-router";
import PhoneInput, { type CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useSetAtom } from "jotai";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authApi } from "@/api/endpoints";
import { lastEmailAtom, signupAtom } from "@/store/auth.atom";
import { AuthRoutes, OtherAuthRoutes } from "@/types/routes";
import { CreateAccountSchema } from "@/schema/auth.schema";
import { PasswordField, PasswordRules } from "@/components/PasswordField";
import FormAlert from "@/components/FormAlert";
import { applyApiError } from "@/utils/errors";

const FIELDS = ["firstName", "lastName", "email", "phone", "password"] as const;

export default function CreateAccountPage() {
  const navigate = useNavigate();
  const setSignup = useSetAtom(signupAtom);
  const setLastEmail = useSetAtom(lastEmailAtom);
  const [country, setCountry] = useState("ng");
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CreateAccountSchema>({
    resolver: zodResolver(CreateAccountSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const phone = useWatch({ control, name: "phone" });
  const password = useWatch({ control, name: "password" });

  const onSubmit = async (data: CreateAccountSchema) => {
    // Stallfront only serves Nigeria for now; everyone else joins the waitlist.
    if (country !== "ng") {
      navigate(OtherAuthRoutes.waitlist, { state: { email: data.email } });
      return;
    }
    setFormError(null);
    try {
      const sent = await authApi.signup({ ...data, phone: `+${data.phone}` });
      setSignup(sent);
      setLastEmail(sent.email);
      navigate(AuthRoutes.verifyOtp);
    } catch (err) {
      setFormError(applyApiError(err, setError, FIELDS));
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          Create a seller account
        </h1>
        <p className="text-brand-grey">
          It takes a minute. You'll set up your store next.
        </p>
      </div>

      <Form
        className="gap-5"
        validationBehavior="aria"
        onSubmit={handleSubmit(onSubmit)}
      >
        <FormAlert message={formError} />
        <div className="grid w-full gap-5 sm:grid-cols-2">
          <Input
            label="First name"
            autoComplete="given-name"
            labelPlacement="outside"
            placeholder=" "
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("firstName")}
            isInvalid={Boolean(errors.firstName)}
            errorMessage={errors.firstName?.message}
          />
          <Input
            label="Last name"
            autoComplete="family-name"
            labelPlacement="outside"
            placeholder=" "
            size="lg"
            variant="bordered"
            radius="sm"
            {...register("lastName")}
            isInvalid={Boolean(errors.lastName)}
            errorMessage={errors.lastName?.message}
          />
        </div>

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

        <div className="w-full">
          <label
            htmlFor="phone"
            className="block pb-1.5 text-base text-brand-black"
          >
            Phone number
          </label>
          <PhoneInput
            country="ng"
            preferredCountries={["ng"]}
            enableSearch
            value={phone}
            onChange={(value, data: CountryData) => {
              setCountry(data.countryCode);
              setValue("phone", value, {
                shouldValidate: Boolean(errors.phone),
              });
            }}
            inputProps={{
              id: "phone",
              name: "phone",
              autoComplete: "tel",
              "aria-invalid": Boolean(errors.phone),
              "aria-describedby": errors.phone ? "phone-error" : undefined,
            }}
            inputStyle={{
              width: "100%",
              height: "48px",
              fontSize: "16px",
              border: `2px solid ${errors.phone ? "#FF5722" : "#E4E4E7"}`,
              borderRadius: "8px",
            }}
            buttonStyle={{
              border: `2px solid ${errors.phone ? "#FF5722" : "#E4E4E7"}`,
              borderRadius: "8px 0 0 8px",
              background: "#FFFFFF",
            }}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-danger">
              {errors.phone.message}
            </p>
          )}
          {country !== "ng" && (
            <p className="mt-1.5 text-xs text-brand-grey">
              Stallfront is open to sellers in Nigeria for now. You can join the
              waitlist for your region.
            </p>
          )}
        </div>

        <div className="w-full space-y-3">
          <PasswordField
            label="Password"
            autoComplete="new-password"
            placeholder="Create a password"
            {...register("password")}
            isInvalid={Boolean(errors.password)}
            errorMessage={errors.password?.message}
          />
          <PasswordRules value={password} />
        </div>

        <Button
          type="submit"
          size="lg"
          radius="sm"
          className="w-full bg-brand-black font-semibold text-brand-white-100"
          isLoading={isSubmitting}
        >
          {country === "ng" ? "Create account" : "Join the waitlist"}
        </Button>

        <p className="w-full text-center text-xs text-brand-grey">
          By continuing you agree to Stallfront's{" "}
          <Link to={AuthRoutes.home} className="rounded underline">
            Terms of Use
          </Link>{" "}
          and{" "}
          <Link to={AuthRoutes.home} className="rounded underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Form>

      <p className="text-center text-sm text-brand-grey">
        Already have an account?{" "}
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
