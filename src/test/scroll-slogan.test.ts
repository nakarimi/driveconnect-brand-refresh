import { describe, expect, it } from "vitest";
import { sloganStep } from "../components/scroll-slogan";

describe("scroll slogan sequence", () => {
  it("starts with Build skills", () => {
    expect(sloganStep(0, 200)).toBe(0);
  });
  it("highlights Gain confidence halfway through", () => {
    expect(sloganStep(100, 200)).toBe(1);
  });
  it("finishes with Drive safely and reverses when scrolling back", () => {
    expect(sloganStep(200, 200)).toBe(2);
    expect(sloganStep(500, 200)).toBe(2);
    expect(sloganStep(0, 200)).toBe(0);
  });
});