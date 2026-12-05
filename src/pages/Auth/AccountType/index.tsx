import { Button, Image, useDisclosure } from "@heroui/react";
import { FaArrowRightLong } from "react-icons/fa6";
import AccountTypeImg from "@/assets/auth/accountType.svg";
import { BiStoreAlt } from "react-icons/bi";
import { IoIosArrowForward } from "react-icons/io";
import { PiUserFocusLight } from "react-icons/pi";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ProfileRoutes } from "@/types/routes";
import IndividualAccountModal from "@/components/Modals/IndividualAccountModal";

export default function AccountTypePage() {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const navigate = useNavigate();

  const handleItemSelect = (item: string) => {
    setSelectedItem((prev) => (prev === item ? null : item));
  };

  const items = [
    {
      id: "registered-business",
      icon: <BiStoreAlt className="text-xl text-brand-grey" />,
      label: "Registered business",
    },
    {
      id: "individual",
      icon: <PiUserFocusLight className="text-xl text-brand-grey" />,
      label: "Individual registration",
    },
  ];

  const onSubmit = () => {
    if (selectedItem === "registered-business") {
      navigate(ProfileRoutes.personalInfo);
    } else {
      onOpen();
    }
  };
  return (
    <>
      <div className="space-y-6">
        <div>
          <Image
            src={AccountTypeImg}
            alt="AccountTypeImg"
            className="rounded-none"
          />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-semibold text-brand-black">
            Choose your account type
          </h1>
          <p className="text-base text-brand-grey">
            Next, complete your business setup to list your products and start
            reaching buyers worldwide.
          </p>
        </div>

        <div className="py-4 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className={`p-4 border rounded-lg flex justify-between items-center cursor-pointer ${
                selectedItem === item.id
                  ? "border-brand-primary-100 bg-brand-primary-300"
                  : "border-brand-blue bg-brand-white-100"
              }`}
              onClick={() => handleItemSelect(item.id)}
            >
              <div className="flex items-center space-x-2">
                {item.icon}
                <p
                  className={`text-base  font-semibold ${selectedItem === item.id ? "text-brand-black" : "text-brand-grey/40"}`}
                >
                  {item.label}
                </p>
              </div>
              <IoIosArrowForward />
            </div>
          ))}
        </div>
        <div className="w-full py-4">
          <Button
            type="submit"
            variant="solid"
            size="lg"
            className="bg-brand-black text-brand-white-100 font-semibold w-full"
            radius="sm"
            endContent={<FaArrowRightLong />}
            onPress={onSubmit}
          >
            Complete Profile
          </Button>
        </div>
      </div>
      <IndividualAccountModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        onClose={onClose}
      />
    </>
  );
}
