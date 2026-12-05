export type Tone =
  | "attention"
  | "neutral"
  | "info"
  | "success"
  | "muted"
  | "alert";

const tones: Record<Tone, { chip: string; dot: string }> = {
  attention: {
    chip: "bg-brand-primary-300 text-[#6B4300]",
    dot: "bg-brand-primary-400",
  },
  neutral: {
    chip: "bg-brand-white-400 text-brand-black3",
    dot: "bg-brand-black3",
  },
  info: { chip: "bg-[#EEF3FF] text-[#1E3A8A]", dot: "bg-[#2563EB]" },
  success: { chip: "bg-[#ECF7EF] text-[#14532D]", dot: "bg-[#16A34A]" },
  muted: {
    chip: "bg-brand-white-300 text-brand-grey",
    dot: "bg-brand-grey/50",
  },
  alert: { chip: "bg-[#FFF1EC] text-[#9A2C0B]", dot: "bg-brand-red" },
};

/** A small status label: a coloured dot and a word, never colour alone. */
export default function StatusChip({
  tone,
  children,
}: {
  tone: Tone;
  children: string;
}) {
  const style = tones[tone];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-sm font-medium ${style.chip}`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${style.dot}`} />
      {children}
    </span>
  );
}
