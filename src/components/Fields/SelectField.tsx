import { Select, SelectItem } from "@heroui/react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type Option = { key: string; label: string };

/** A single-choice HeroUI Select bound to react-hook-form, so a saved value
 *  shows as selected when the form loads. */
export default function SelectField<T extends FieldValues>(props: {
  control: Control<T>;
  name: Path<T>;
  label: string;
  options: readonly Option[];
  placeholder?: string;
  description?: string;
}) {
  return (
    <Controller
      name={props.name}
      control={props.control}
      render={({ field, fieldState }) => (
        <Select
          label={props.label}
          labelPlacement="outside"
          placeholder={props.placeholder ?? "Choose one"}
          description={props.description}
          size="lg"
          variant="bordered"
          radius="sm"
          selectedKeys={field.value ? [String(field.value)] : []}
          onSelectionChange={(keys) =>
            field.onChange(String(Array.from(keys)[0] ?? ""))
          }
          onBlur={field.onBlur}
          isInvalid={fieldState.invalid}
          errorMessage={fieldState.error?.message}
        >
          {props.options.map((o) => (
            <SelectItem key={o.key}>{o.label}</SelectItem>
          ))}
        </Select>
      )}
    />
  );
}
