import React from "react";
import { FiBarChart2 } from "react-icons/fi";
import { Button } from "@heroui/react";

interface ButtonConfig {
  text: string;
  icon: React.ReactNode;
}

type HeaderVariant = "default" | "products" | "minimal";

interface HeaderProps {
  title: string;
  subtitle?: string;
  showAnalytics?: boolean;
  primaryButton?: ButtonConfig;
  secondaryButton?: ButtonConfig;
  variant?: HeaderVariant;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showAnalytics = false,
  primaryButton,
  secondaryButton,
  variant = "default",
}) => {
  const variantStyles = {
    default: "bg-white",
    products: "bg-white border-b border-gray-200",
    minimal: "bg-gray-50",
  } as const;

  const headerClasses = variantStyles[variant];

  return (
    <div className={`${headerClasses} px-4 md:px-6 py-8`}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-2 md:space-y-0">
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <div>
              {subtitle && (
                <p className="text-sm text-[#757575] mt-1">{subtitle}</p>
              )}
              <h1 className="text-[26px] md:text-[22px] lg:text-[26px] font-medium ">
                {title}
              </h1>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-2">
          {showAnalytics && (
            <Button
              variant="ghost"
              startContent={<FiBarChart2 size={18} />}
              className="bg-[#21211E0D] text-[#21211E] border  rounded-lg px-4 w-full md:w-fit font-medium border-brand-black/20"
            >
              Analytics
            </Button>
          )}

          {secondaryButton && (
            <Button
              variant="bordered"
              startContent={secondaryButton.icon}
              className="bg-[#21211E0D] text-[#21211E] border hidden md:flex rounded-lg px-4 font-medium border-brand-black/20"
            >
              {secondaryButton.text}
            </Button>
          )}

          {primaryButton && (
            <Button
              color="primary"
              startContent={primaryButton.icon}
              className="bg-black text-white hidden md:flex rounded-lg px-4"
            >
              {primaryButton.text}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
