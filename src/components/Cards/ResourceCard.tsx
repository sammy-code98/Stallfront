import React from "react";
import img from "@/assets/dashboard/empty-state-img.png";
import type { ResourceCardProps } from "@/components/data/dashboard";
import { Image } from "@heroui/react";

export const ResourceCard: React.FC<ResourceCardProps> = ({
  title,
  description,
  onClick,
}) => {
  return (
    <div
      className="bg-white rounded-xl border  p-4 cursor-pointer transition-all duration-200 hover:shadow-md  group"
      onClick={onClick}
    >
      <div className="flex flex-col space-y-4">
        <div className="w-full h-32 rounded-lg flex items-center justify-start  overflow-hidden">
          <Image
            src={img}
            alt="Dashboard illustration"
            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
          />
        </div>

        <div className="space-y-2">
          <h3 className="md:font-medium text-lg leading-tight">{title}</h3>
          <p className="text-[#757575] font-light text-[15px] md:text-base leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
