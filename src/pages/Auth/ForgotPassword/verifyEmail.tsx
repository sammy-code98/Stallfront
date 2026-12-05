import { useEffect, useState } from "react";
import { Button, Form, Image, InputOtp } from "@heroui/react";
import { useNavigate } from "react-router";
import { useAtomValue } from "jotai";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordEmailAtom } from "@/store/auth.atom";
import { useForm } from "react-hook-form";
import { ForgotPasswordOtpSchema } from "@/schema/auth.schema";
import { formatCountDown } from "@/utils";
import { OtherAuthRoutes } from "@/types/routes";
import TwoFaImg from "@/assets/auth/twoFa.svg";

export default function VerifyEmailPassword() {
  const email = useAtomValue(forgotPasswordEmailAtom);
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
  } = useForm<ForgotPasswordOtpSchema>({
    resolver: zodResolver(ForgotPasswordOtpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const onSubmit = (_data: ForgotPasswordOtpSchema) => {
    navigate(OtherAuthRoutes.newPassword);
  };

  return (
    <div className="space-y-6">
      <div>
        <Image src={TwoFaImg} alt="" className="rounded-none" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-brand-black">
          Email Verification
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
            Validate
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
