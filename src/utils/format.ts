/** Formatting for money and dates, in Nigerian conventions. */

const naira = (digits: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
const wholeNaira = naira(0);
const nairaAndKobo = naira(2);

/** ₦18,500 or ₦18,500.50; kobo are only shown when there are some. */
export function formatNaira(kobo: number) {
  return (kobo % 100 === 0 ? wholeNaira : nairaAndKobo).format(kobo / 100);
}

/** Turns what a seller types ("18,500" or "18500.5") into kobo, or null. */
export function nairaToKobo(input: string): number | null {
  const cleaned = input.replace(/[₦,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  return Math.round(Number(cleaned) * 100);
}

/** The value to put back in a naira input: "18500" or "18500.5". */
export function koboToInput(kobo: number | null | undefined) {
  return kobo == null ? "" : String(kobo / 100);
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** "Today", "Yesterday", or a short date, for lists sorted by time. */
export function formatDay(iso: string, now = new Date()) {
  const day = new Date(iso);
  const startOf = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diff = Math.round((startOf(now) - startOf(day)) / 86_400_000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return day.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    ...(day.getFullYear() !== now.getFullYear() && { year: "numeric" }),
  });
}

export function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export const plural = (n: number, one: string, many = `${one}s`) =>
  `${n.toLocaleString("en-NG")} ${n === 1 ? one : many}`;
