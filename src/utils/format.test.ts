import { describe, expect, it } from "vitest";
import { formatDay, formatNaira, koboToInput, nairaToKobo } from "./format";

describe("money", () => {
  it("formats kobo as naira", () => {
    expect(formatNaira(1_850_000)).toBe("₦18,500");
    expect(formatNaira(1_850_050)).toBe("₦18,500.50");
    expect(formatNaira(-25_000)).toBe("-₦250");
  });

  it("reads what a seller types", () => {
    expect(nairaToKobo("18,500")).toBe(1_850_000);
    expect(nairaToKobo("₦ 18500.25")).toBe(1_850_025);
    expect(nairaToKobo("12.345")).toBeNull();
    expect(nairaToKobo("abc")).toBeNull();
    expect(koboToInput(1_850_050)).toBe("18500.5");
  });
});

describe("dates", () => {
  it("names recent days", () => {
    const now = new Date(2026, 5, 10, 15);
    expect(formatDay(new Date(2026, 5, 10, 1).toISOString(), now)).toBe(
      "Today",
    );
    expect(formatDay(new Date(2026, 5, 9, 23).toISOString(), now)).toBe(
      "Yesterday",
    );
    expect(formatDay(new Date(2026, 5, 2).toISOString(), now)).toBe("2 Jun");
  });
});
