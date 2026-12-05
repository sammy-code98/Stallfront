import { FaStore, FaRocket } from "react-icons/fa";
import { IoSparklesSharp } from "react-icons/io5";
import { BsX } from "react-icons/bs";

type BannerVariant = "red" | "blue" | "grey";

interface BannerAction {
  text: string;
  href?: string;
  onClick?: () => void;
}

interface BannerProps {
  variant?: BannerVariant;
  title: string;
  description: string;
  actions?: BannerAction[];
  timeEstimate?: string;
  actionText?: string;
  onAction?: () => void;
  onClose?: () => void;
}

const variantStyles: Record<
  BannerVariant,
  { bg: string; border: string; icon: React.ReactNode; iconBorder?: string }
> = {
  red: {
    bg: "bg-[#FFF2F1]",
    border: "border-[#FFA29D]",
    iconBorder: "bg-white border",
    icon: <FaStore className="text-brand-red text-xl" />,
  },
  blue: {
    bg: "bg-[#EDFAFF]",
    border: "border-[#D6F1FF]",
    iconBorder: "bg-white border",
    icon: <FaRocket className="text-blue-500 text-xl" />,
  },
  grey: {
    bg: "bg-[#F5F7F9]",
    border: "border-[#E0E6EB]",
    iconBorder: "",
    icon: <IoSparklesSharp size={30} className="text-brand-black text-xl" />,
  },
};

export default function Banner({
  variant = "red",
  title,
  description,
  actions,
  timeEstimate,
  actionText,
  onAction,
  onClose,
}: BannerProps) {
  const { bg, border, icon, iconBorder } = variantStyles[variant];

  return (
    <div
      className={`flex flex-col md:flex-row items-start justify-between rounded-lg border p-4 ${bg} ${border}`}
    >
      <div className="flex items-start gap-3 rounded-xl flex-1">
        <div className="flex-1 space-y-4">
          <div className="flex gap-2 items-center">
            <div
              className={`${iconBorder} w-12 h-12 flex justify-center items-center rounded-full flex-shrink-0`}
            >
              {icon}
            </div>
            <div>
              <h3 className="font-medium text-[15px] mb-1">{title}</h3>
              <p className="text-xs md:text-sm text-[#757575] ">
                {description}
              </p>
            </div>
          </div>

          {actions && actions.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-xs md:text-sm mb-2">
                What You Can Do In The Meantime:
              </h4>
              <ul className="space-y-2">
                {actions.map((action, index) => (
                  <li key={index} className="flex items-start">
                    <span className=" mr-2 mt-0.5">•</span>
                    {action.href ? (
                      <a
                        href={action.href}
                        className="text-xs md:text-sm  hover:text-blue-600 underline"
                      >
                        {action.text}
                      </a>
                    ) : action.onClick ? (
                      <button
                        onClick={action.onClick}
                        className="text-xs md:text-sm  hover:text-blue-600 underline text-left"
                      >
                        {action.text}
                      </button>
                    ) : (
                      <span className="text-xs md:text-sm ">{action.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {timeEstimate && (
            <div className="border-l-4 bg-white border-brand-red rounded-tl-lg rounded-bl-lg pl-3 py-2">
              <p className="text-xs md:text-sm font-medium text-gray-800">
                {timeEstimate}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-1 md:mt-0 flex-shrink-0">
        {actionText && (
          <button
            onClick={onAction}
            className="text-xs md:text-sm ml-14  md:ml-0 font-medium text-brand-black hover:underline"
          >
            {actionText} → |
          </button>
        )}
        {onClose && (
          <button onClick={onClose}>
            <BsX size={22} className="rounded bg-white text-black border" />
          </button>
        )}
      </div>
    </div>
  );
}

interface CardProps {
  children: React.ReactNode;
  bgColor?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  bgColor = "bg-white",
}) => {
  return (
    <div
      className={`${bgColor} rounded-lg shadow-sm md:border border-gray-200 md:p-4`}
    >
      {children}
    </div>
  );
};
