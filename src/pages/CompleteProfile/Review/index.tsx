import { useState } from "react";
import { useNavigate } from "react-router";
import { Avatar, Button } from "@heroui/react";
import { FaCircleCheck, FaFaceGrinStars } from "react-icons/fa6";
import { LuPencilLine } from "react-icons/lu";
import { ProfileRoutes } from "@/types/routes";
import ReviewCard from "@/components/ReviewCard";
import Loader from "@/components/Loader";
import Paye from "@/assets/paye.png";

export default function Review() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleConfirm = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate(ProfileRoutes.onboard);
    }, 30 * 1000);
  };

  if (isLoading) {
    return (
      <Loader
        title={"Setting Up Profile"}
        subText="Checking that your submission is complete..."
      />
    );
  }

  return (
    <>
      <section className="p-2 w-full md:w-1/2 relative h-full">
        <div className="w-full">
          <div className="flex md:justify-center w-full">
            <h1 className="text-2xl font-semibold text-brand-black">Review</h1>
          </div>
        </div>

        <div className="py-4 space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-semibold text-brand-black">
                  Personal Information
                </h3>
                <FaCircleCheck className="text-brand-primary-400 text-lg" />
              </div>
              <div>
                <Button
                  className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
                  variant="faded"
                  size="sm"
                  radius="sm"
                  type="button"
                  endContent={<LuPencilLine />}
                >
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <ReviewCard
                avatarUrl={"https://i.pravatar.cc/150?u=a04258114e29026302d"}
                name={"Idris Zainab"}
                email={"IZainab@gmail.com"}
                country="Nigeria"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-semibold text-brand-black">
                  Business Information
                </h3>
                <FaCircleCheck className="text-brand-primary-400 text-lg" />
              </div>
              <div>
                <Button
                  className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
                  variant="faded"
                  size="sm"
                  radius="sm"
                  type="button"
                  endContent={<LuPencilLine />}
                >
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <ReviewCard
                avatarUrl={"https://i.pravatar.cc/150?u=a04258114e29026302d"}
                name={"Deezeecorp"}
                email={"sales@deezeecorps.com"}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-semibold text-brand-black">
                  Store Setup
                </h3>
                <FaCircleCheck className="text-brand-primary-400 text-lg" />
              </div>
              <div>
                <Button
                  className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
                  variant="faded"
                  size="sm"
                  radius="sm"
                  type="button"
                  endContent={<LuPencilLine />}
                >
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <ReviewCard
                avatarUrl={"https://i.pravatar.cc/150?u=a04258114e29026302d"}
                name={"Deezeecorp"}
                email={"sales@deezeecorps.com"}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-semibold text-brand-black">
                  Subscription
                </h3>
                <FaCircleCheck className="text-brand-primary-400 text-lg" />
              </div>
              <div>
                <Button
                  className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
                  variant="faded"
                  size="sm"
                  radius="sm"
                  type="button"
                  endContent={<LuPencilLine />}
                >
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <div className="p-4 bg-brand-primary-300 border border-brand-primary-200 rounded-xl">
                <div className="space-y-3">
                  <div className="flex justify-between items-center flex-wrap gap-4">
                    <div className="flex items-center space-x-3">
                      <Avatar size="lg" src={Paye} />

                      <div>
                        <h3 className="text-lg font-semibold text-brand-black3">
                          Pay-as-you-go
                        </h3>
                        <p className="text-sm text-brand-grey">
                          No monthly fees, only pay when you sell!
                        </p>
                      </div>
                    </div>

                    <div>
                      <Button
                        className="bg-tranparent border border-brand-primary-200 text-base font-medium text-brand-orange"
                        variant="faded"
                        size="sm"
                        radius="sm"
                        type="button"
                        startContent={
                          <FaFaceGrinStars className="text-base text-brand-orange" />
                        }
                      >
                        ₦0 - No Credit card required
                      </Button>
                    </div>
                  </div>
                  <div>
                    <p className="text-base text-brand-black3 leading-relaxed">
                      Sell at your own pace and pay{" "}
                      <span className="font-semibold text-brand-orange">
                        ₦1,500 per item sold
                      </span>
                      . Perfect for small businesses and occasional sellers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full flex justify-between items-center  pt-6  px-4">
            <Button
              className="bg-brand-white-100 border border-brand-black2 font-medium text-brand-grey"
              variant="faded"
              size="md"
              radius="sm"
              isDisabled
              type="button"
              onProgress={() => navigate(ProfileRoutes.storeSetup)}
            >
              Previous
            </Button>
            <Button
              className="bg-brand-black text-brand-white-100 font-medium"
              size="md"
              radius="sm"
              type="button"
              onPress={handleConfirm}
            >
              Confirm Information
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
