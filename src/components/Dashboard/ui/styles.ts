/** Shared class names so buttons look the same on every dashboard screen. */
export const button = {
  /** Market Marigold: the one main action on a view. */
  primary: "bg-brand-primary-100 font-semibold text-brand-black",
  /** Solid ink: form submits and secondary-but-firm actions. */
  ink: "bg-brand-black font-semibold text-brand-white-100",
  /** Use with variant="bordered". */
  outline:
    "border-1 border-brand-black/15 bg-brand-white-100 font-medium text-brand-black data-[hover=true]:!bg-brand-white-300",
  /** Use with variant="bordered"; for destructive actions. */
  danger:
    "border-1 border-[#B42F0A]/30 bg-brand-white-100 font-medium text-[#B42F0A] data-[hover=true]:!bg-[#FFF1EC]",
  /** Solid, for confirming something destructive. */
  dangerSolid: "bg-[#B42F0A] font-semibold text-brand-white-100",
} as const;
