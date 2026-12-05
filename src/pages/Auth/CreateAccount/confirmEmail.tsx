import { useEffect, useState } from "react";
import TwoFaImg from "@/assets/auth/twoFa.svg";
import { Button, Form, Image, InputOtp } from "@heroui/react";
import { useAtomValue } from "jotai";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formatCountDown } from "@/utils";
import { createAccountEmailAtom } from "@/store/auth.atom";
import { CreateAccountOtpSchema } from "@/schema/auth.schema";
import { AuthRoutes } from "@/types/routes";

export default function ConfirmEmailPage() {
  const email = useAtomValue(createAccountEmailAtom);
  const [value, setValue] = useState<string>("");
  const [timer, setTimer] = useState<number>(60);
  const [, setShowResend] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (timer > 0) {
      const countDown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(countDown);
    } else {
      setShowResend(true);
    }
  }, [timer]);

  const handleResend = () => {
    setTimer(60);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateAccountOtpSchema>({
    resolver: zodResolver(CreateAccountOtpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = (_data: CreateAccountOtpSchema) => {
    navigate(AuthRoutes.accountType);
  };

  return (
    <div className="space-y-6">
      <div>
        <Image src={TwoFaImg} alt="" className="rounded-none" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-brand-black">
          Confirm your email
        </h1>
        <p className="text-base text-brand-grey">
          Enter the 4-digit code we sent to{" "}
          <span className="text-brand-black font-bold">{email}</span>
        </p>
      </div>

      <Form className="py-4 w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col items-start gap-4 pb-2 w-full">
          <InputOtp
            length={4}
            value={value}
            onValueChange={setValue}
            size="lg"
            variant="bordered"
            classNames={{
              segmentWrapper: "gap-x-6 md:gap-x-8",
              segment: ["h-20", "w-20"],
            }}
            {...register("otp")}
            isInvalid={!!errors?.otp?.message}
            errorMessage={errors?.otp?.message}
          />
        </div>
        <div className="w-full py-4">
          <Button
            type="submit"
            variant="solid"
            size="lg"
            className="bg-brand-black text-brand-white-100 font-semibold w-full"
            radius="sm"
          >
            Confirm Email
          </Button>
        </div>
      </Form>

      <div className="w-full flex items-center justify-center">
        <div className="text-sm text-brand-grey text-center flex gap-x-1">
          Didn’t receive code?
          {timer <= 0 ? (
            <Button
              onPress={handleResend}
              variant="light"
              className="text-sm text-brand-black font-semibold -mt-2.5"
            >
              Resend code
            </Button>
          ) : (
            <p className="text-sm text-brand-black font-medium">
              {formatCountDown(timer)} secs
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
