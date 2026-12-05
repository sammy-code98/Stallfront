import { Textarea } from "@heroui/react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

/** Textarea with a live character count against a limit. */
export default function TextareaField<T extends FieldValues>(props: {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  maxLength: number;
}) {
  return (
    <Controller
      name={props.name}
      control={props.control}
      render={({ field, fieldState }) => {
        const length = String(field.value ?? "").length;
        return (
          <Textarea
            {...field}
            value={field.value ?? ""}
            label={props.label}
            labelPlacement="outside"
            placeholder={props.placeholder}
            size="lg"
            variant="bordered"
            radius="sm"
            minRows={3}
            isInvalid={fieldState.invalid}
            errorMessage={fieldState.error?.message}
            description={
              <span
                className={`block text-right tabular-nums ${length > props.maxLength ? "text-danger" : ""}`}
              >
                {length}/{props.maxLength}
              </span>
            }
          />
        );
      }}
    />
  );
}
