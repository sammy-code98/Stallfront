import {
  Button,
  Form,
  Image,
  Input,
  Modal,
  ModalBody,
  ModalContent,
} from "@heroui/react";
import WaitlistImg from "@/assets/auth/waitlist.svg";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { WaitlistSchema } from "@/schema/auth.schema";

type IndividualAccountModalT = {
  isOpen: boolean;
  onOpenChange: () => void;
  onClose: () => void;
};

export default function IndividualAccountModal(props: IndividualAccountModalT) {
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

  const onSubmit = (_data: WaitlistSchema) => {
    props.onClose();
  };

  return (
    <Modal
      size="xl"
      isOpen={props.isOpen}
      onOpenChange={props.onOpenChange}
      onClose={props.onClose}
      isDismissable={false}
      isKeyboardDismissDisabled={true}
    >
      <ModalContent>
        <ModalBody className="py-">
          <div className="flex flex-col justify-center items-center space-y-4">
            <div>
              <Image
                src={WaitlistImg}
                alt="WaitlistImg"
                className="rounded-none"
              />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl md:text-3xl font-semibold text-brand-black text-center">
                Individual Accounts Are Coming Soon!
              </h1>
              <p className="text-sm md:text-base text-brand-grey text-center">
                Want to sell on Stallfront without a registered business? You’re
                in luck — Individual Accounts are on the way! Soon, you'll be
                able to list and sell products as an individual creator or
                vendor.
              </p>
            </div>

            <Form className="py-4 w-full" onSubmit={handleSubmit(onSubmit)}>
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

              <div className="py-6 w-full">
                <Button
                  type="submit"
                  variant="solid"
                  size="lg"
                  className="bg-brand-black text-brand-white-100 font-semibold w-full"
                  radius="sm"
                >
                  Join the waitlist
                </Button>
              </div>
            </Form>

            <Button
              type="submit"
              size="lg"
              variant="light"
              className="bg-transparent text-brand-black font-semibold w-full"
              radius="sm"
              onPress={() => props.onClose()}
            >
              Register as a business instead
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
