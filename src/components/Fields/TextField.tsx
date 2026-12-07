import { forwardRef } from "react";
import { Input, type InputProps } from "@heroui/react";

/** HeroUI input with the app's field defaults (label above, 48px, bordered). */
const TextField = forwardRef<HTMLInputElement, InputProps>(
  function TextField(props, ref) {
    return (
      <Input
        ref={ref}
        labelPlacement="outside"
        placeholder=" "
        size="lg"
        variant="bordered"
        radius="sm"
        {...props}
      />
    );
  },
);

export default TextField;
