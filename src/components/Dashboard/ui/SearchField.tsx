import { useEffect, useState } from "react";
import { Input } from "@heroui/react";
import { LuSearch } from "react-icons/lu";

/** A search box that reports what was typed after a short pause. */
export default function SearchField({
  value,
  onSearch,
  label,
  placeholder,
}: {
  value: string;
  onSearch: (value: string) => void;
  label: string;
  placeholder: string;
}) {
  const [text, setText] = useState(value);

  // Follow outside changes, such as "Clear filters" or the back button.
  useEffect(() => setText(value), [value]);

  useEffect(() => {
    if (text.trim() === value) return;
    const timer = setTimeout(() => onSearch(text.trim()), 300);
    return () => clearTimeout(timer);
  }, [text, value, onSearch]);

  return (
    <Input
      type="search"
      aria-label={label}
      placeholder={placeholder}
      value={text}
      onValueChange={setText}
      isClearable
      onClear={() => onSearch("")}
      variant="bordered"
      radius="sm"
      startContent={
        <LuSearch aria-hidden className="size-4 shrink-0 text-brand-grey" />
      }
      classNames={{ inputWrapper: "border-1 bg-brand-white-100" }}
      className="sm:max-w-xs"
    />
  );
}
