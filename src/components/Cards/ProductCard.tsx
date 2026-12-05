import React from "react";
import { BsFillPlusSquareFill } from "react-icons/bs";
import { Button } from "@heroui/react";
import { BiUserCheck } from "react-icons/bi";

interface TipItemProps {
  text: string;
  isCompleted?: boolean;
}

interface NextStepSectionProps {
  onAddProductClick?: () => void;
  className?: string;
}

const TipItem: React.FC<TipItemProps> = ({ text, isCompleted = false }) => {
  return (
    <div className="flex items-center space-x-3 py-2">
      <div
        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
          isCompleted
            ? "bg-blue-500 border-blue-500"
            : "border-gray-300 bg-white"
        }`}
      >
        {isCompleted && <div className="w-2 h-2 bg-white rounded-full" />}
      </div>
      <span
        className={`text-sm ${
          isCompleted ? "text-gray-500 line-through" : "text-gray-700"
        }`}
      >
        {text}
      </span>
    </div>
  );
};

export const NextStepSection: React.FC<NextStepSectionProps> = ({
  //   onAddProductClick,
  className = "",
}) => {
  const tips: string[] = [
    "Upload High-Quality Photos",
    "Set Clear Prices & Variants",
    "Write Clear And Accurate Descriptions",
  ];

  //   const handleAddProductClick = (): void => {
  //     if (onAddProductClick) {
  //       onAddProductClick();
  //     } else {
  //       console.log("Add Products clicked");
  //     }
  //   };

  return (
    <section className={`bg-brand-white-400 mt-4 rounded-lg p-6 ${className}`}>
      <div className="">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 border bg-white text-blue-500 rounded-full flex items-center justify-center">
              <BiUserCheck className="w-6 h-6 " />
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Next Step</p>
              <h2 className="text-lg font-medium ">Add a Product</h2>
            </div>
          </div>

          <Button
            variant="bordered"
            startContent={<BsFillPlusSquareFill />}
            className="bg-black text-white border hidden md:flex rounded-lg px-4 font-medium"
          >
            Add Product
          </Button>
        </div>

        <div className="space-y-1">
          <h3 className="text-lg font-medium  mb-2">
            Tips For Adding Products
          </h3>

          <div className="space-y-2">
            {tips.map((tip: string, index: number) => (
              <TipItem key={index} text={tip} isCompleted={false} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
