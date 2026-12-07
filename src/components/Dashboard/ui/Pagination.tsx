import { Button } from "@heroui/react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { button } from "./styles";

/** "21–40 of 143" with previous and next. */
export default function Pagination({
  page,
  pageSize,
  total,
  noun,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  noun: string;
  onChange: (page: number) => void;
}) {
  if (total === 0) return null;
  const first = (page - 1) * pageSize + 1;
  const last = Math.min(total, page * pageSize);
  const pages = Math.ceil(total / pageSize);

  return (
    <nav
      aria-label="Pages"
      className="flex items-center justify-between gap-4 pt-4"
    >
      <p className="text-sm tabular-nums text-brand-grey">
        {first.toLocaleString()}–{last.toLocaleString()} of{" "}
        {total.toLocaleString()} {noun}
      </p>
      {pages > 1 && (
        <div className="flex gap-2">
          <Button
            isIconOnly
            size="sm"
            radius="sm"
            variant="bordered"
            className={button.outline}
            aria-label="Previous page"
            isDisabled={page <= 1}
            onPress={() => onChange(page - 1)}
          >
            <LuChevronLeft className="size-4" />
          </Button>
          <Button
            isIconOnly
            size="sm"
            radius="sm"
            variant="bordered"
            className={button.outline}
            aria-label="Next page"
            isDisabled={page >= pages}
            onPress={() => onChange(page + 1)}
          >
            <LuChevronRight className="size-4" />
          </Button>
        </div>
      )}
    </nav>
  );
}
