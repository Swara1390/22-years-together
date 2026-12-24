import { describe, expect, it } from "vitest";
import { formatTime } from "@/lib/format-time";

describe("formatTime", () => {
  it("shows seconds as m:ss", () => {
    expect(formatTime(32)).toBe("0:32");
    expect(formatTime(221)).toBe("3:41");
  });

  it("shows 0:00 when the length is not known yet", () => {
    expect(formatTime(Number.NaN)).toBe("0:00");
  });
});
