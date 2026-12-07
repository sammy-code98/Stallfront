import type { Coupon } from "@/api/contracts";
import type { Tone } from "@/components/Dashboard/ui/StatusChip";
import { formatDate, formatNaira } from "@/utils/format";

/** Where a coupon stands today, worked out from its settings. */
export function couponState(
  coupon: Coupon,
  now = Date.now(),
): { label: string; tone: Tone } {
  if (coupon.endsAt && Date.parse(coupon.endsAt) < now) {
    return { label: "Ended", tone: "muted" };
  }
  if (coupon.usageLimit !== null && coupon.timesUsed >= coupon.usageLimit) {
    return { label: "Used up", tone: "muted" };
  }
  if (!coupon.active) return { label: "Paused", tone: "neutral" };
  if (Date.parse(coupon.startsAt) > now) {
    return { label: "Scheduled", tone: "info" };
  }
  return { label: "Active", tone: "success" };
}

/** "15% off orders over ₦20,000" */
export function couponOffer(
  coupon: Pick<Coupon, "type" | "value" | "minSpend">,
) {
  const off =
    coupon.type === "percent"
      ? `${coupon.value}% off`
      : `${formatNaira(coupon.value)} off`;
  return coupon.minSpend
    ? `${off} orders over ${formatNaira(coupon.minSpend)}`
    : `${off} any order`;
}

export function couponDates(coupon: Pick<Coupon, "startsAt" | "endsAt">) {
  return coupon.endsAt
    ? `${formatDate(coupon.startsAt)} to ${formatDate(coupon.endsAt)}`
    : `From ${formatDate(coupon.startsAt)}, no end date`;
}
