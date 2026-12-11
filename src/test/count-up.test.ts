import { describe, expect, it } from "vitest";

import { easeOutCubic, figureAtProgress, parseFigure } from "@/lib/count-up";

describe("statistic figures count up to their real value", () => {
  it("lands on the exact figure the page authors wrote", () => {
    for (const figure of ["389,000+", "2,700+", "27 of 34"]) {
      expect(figureAtProgress(parseFigure(figure), 1)).toBe(figure);
    }
  });

  it("keeps the words around a number in place while it counts", () => {
    expect(parseFigure("27 of 34")).toEqual([
      { kind: "number", value: 27, grouped: false, decimals: 0 },
      { kind: "text", text: " of " },
      { kind: "number", value: 34, grouped: false, decimals: 0 },
    ]);
  });

  it("counts the learner-permit figure from zero up, separator kept", () => {
    const segments = parseFigure("389,000+");

    expect(figureAtProgress(segments, 0)).toBe("0+");
    expect(figureAtProgress(segments, 0.5)).toBe("194,500+");
    expect(figureAtProgress(segments, 0.25)).toBe("97,250+");
  });

  it("counts both sides of the collision figure together", () => {
    const segments = parseFigure("27 of 34");

    expect(figureAtProgress(segments, 0)).toBe("0 of 0");
    expect(figureAtProgress(segments, 0.5)).toBe("14 of 17");
  });

  it("starts still and ends exactly at the target", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875);
    expect(easeOutCubic(2)).toBe(1);
  });
});
