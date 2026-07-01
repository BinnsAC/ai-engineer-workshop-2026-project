import { describe, it, expect } from "vitest";
import { formatPrice, formatDuration } from "./utils";

describe("formatPrice", () => {
  it("returns 'Free' for 0 cents", () => {
    expect(formatPrice(0)).toBe("Free");
  });

  it("returns 'Free' for null", () => {
    expect(formatPrice(null)).toBe("Free");
  });

  it("returns 'Free' for undefined", () => {
    expect(formatPrice(undefined)).toBe("Free");
  });

  it("formats a whole-dollar amount", () => {
    expect(formatPrice(100)).toBe("$1.00");
  });

  it("formats an amount with cents", () => {
    expect(formatPrice(4999)).toBe("$49.99");
  });

  it("formats a sub-dollar amount", () => {
    expect(formatPrice(1)).toBe("$0.01");
  });

  it("formats large amounts", () => {
    expect(formatPrice(150000)).toBe("$1500.00");
  });
});

describe("formatDuration", () => {
  // ─── Zero / negative durations ───

  it("returns '0m' for zero minutes without padding", () => {
    expect(formatDuration(0, false, false, false)).toBe("0m");
  });

  it("returns '00m' for zero minutes with padding", () => {
    expect(formatDuration(0, false, false, true)).toBe("00m");
  });

  it("treats negative durations as zero", () => {
    expect(formatDuration(-5, true, true, false)).toBe("0m");
  });

  // ─── Minutes only ───

  it("formats minutes under an hour", () => {
    expect(formatDuration(45, false, false, false)).toBe("45m");
  });

  it("pads single-digit minutes when padZeros is set", () => {
    expect(formatDuration(5, false, false, true)).toBe("05m");
  });

  it("does not roll into hours when showHours is false", () => {
    expect(formatDuration(90, false, false, false)).toBe("90m");
  });

  it("stays in minutes when under 60 even if showHours is true", () => {
    expect(formatDuration(45, true, false, false)).toBe("45m");
  });

  // ─── Hours and minutes ───

  it("formats hours and minutes when showHours is set", () => {
    expect(formatDuration(90, true, false, false)).toBe("1h 30m");
  });

  it("omits minutes when they are zero", () => {
    expect(formatDuration(120, true, false, false)).toBe("2h");
  });

  it("pads hours and minutes when padZeros is set", () => {
    expect(formatDuration(90, true, false, true)).toBe("01h 30m");
  });

  // ─── Seconds ───

  it("appends '00s' for minute-only durations", () => {
    expect(formatDuration(45, false, true, false)).toBe("45m 00s");
  });

  it("appends '00s' for hour-and-minute durations", () => {
    expect(formatDuration(90, true, true, false)).toBe("1h 30m 00s");
  });

  it("pads all fields with seconds when padZeros is set", () => {
    expect(formatDuration(90, true, true, true)).toBe("01h 30m 00s");
  });
});
