/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn, Radio } from "@heroui/react";

export const CustomRadio = (props: any) => {
  const { children, ...otherProps } = props;

  return (
    <Radio
      {...otherProps}
      classNames={{
        base: cn(
          "inline-flex m-0 bg-[#F1F5F9] hover:bg-[#F1F5F9] items-center justify-between",
          "flex-row-reverse max-w-full cursor-pointer rounded-lg gap-4 p-4 border-2 border-transparent",
          "data-[selected=true]:border-[#EEEEEE] data-[selected=true]:shadow-sm",
        ),
      }}
    >
      {children}
    </Radio>
  );
};
