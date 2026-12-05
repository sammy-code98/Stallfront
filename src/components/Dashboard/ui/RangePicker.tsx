import type { Range } from "@/api/contracts";

const RANGES: { key: Range; label: string }[] = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
];

/** Three-way choice of reporting window. */
export default function RangePicker({
  value,
  onChange,
}: {
  value: Range;
  onChange: (range: Range) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Period"
      className="inline-flex rounded-md bg-brand-white-300 p-0.5"
    >
      {RANGES.map((r) => (
        <button
          key={r.key}
          type="button"
          role="radio"
          aria-checked={value === r.key}
          onClick={() => onChange(r.key)}
          className={`rounded px-3 py-1 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-black3 ${
            value === r.key
              ? "bg-brand-white-100 text-brand-black shadow-[0_1px_2px_rgba(2,6,23,0.08)]"
              : "text-brand-grey hover:text-brand-black"
          }`}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
