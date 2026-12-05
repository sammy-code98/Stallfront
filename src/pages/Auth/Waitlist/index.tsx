import { Button, Form, Image, Input } from "@heroui/react";
import AccountTypeImg from "@/assets/auth/accountType.svg";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WaitlistSchema } from "@/schema/auth.schema";

export default function WaitlistPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistSchema>({
    resolver: zodResolver(WaitlistSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (_data: WaitlistSchema) => {};

  return (
    <div className="space-y-6 flex justify-center items-center flex-col  max-w-xl ">
      <div>
        <Image
          src={AccountTypeImg}
          alt="AccountTypeImg"
          className="rounded-none"
        />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-black text-center">
          Stallfront is coming to your region soon!
        </h1>
        <p className="text-base text-brand-grey text-center">
          It looks like you're currently outside Nigeria. Unfortunately, we only
          service regions within Nigeria at the moment.
        </p>
      </div>

      <div>
        <p className="text-base text-brand-grey text-center">
          You can join the waitlist or{" "}
          <span className="text-brand-black font-medium cursor-pointer underline">
            change your region to continue.
          </span>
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
            Join Waitlist
          </Button>
        </div>
      </Form>
    </div>
  );
}
