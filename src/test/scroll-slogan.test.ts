import { describe, expect, it } from "vitest";
import { sloganStep, sloganTravel } from "../components/scroll-slogan";

describe("scroll slogan sequence", () => {
  it("starts with Build skills", () => {
    expect(sloganStep(0, 300)).toBe(0);
  });
  it("highlights Gain confidence then Drive safely as the scroll deepens", () => {
    expect(sloganStep(100, 300)).toBe(1);
    expect(sloganStep(200, 300)).toBe(2);
  });
  it("finishes with Pass the test and reverses when scrolling back", () => {
    expect(sloganStep(300, 300)).toBe(3);
    expect(sloganStep(500, 300)).toBe(3);
    expect(sloganStep(0, 300)).toBe(0);
  });
  it("follows the current scroll directly, including fast jumps and reversals", () => {
    expect([0, 300, 100, 0].map(scroll => sloganStep(scroll, 300))).toEqual([0, 3, 1, 0]);
  });
});

describe("non-sticky slogan travel", () => {
  it("finishes forty pixels below the header without pinning the slogan", () => {
    expect(sloganTravel(300, 80)).toBe(180);
    expect(sloganStep(180, sloganTravel(300, 80))).toBe(3);
  });
  it("keeps a positive distance when there is no remaining room", () => {
    expect(sloganTravel(90, 80)).toBe(1);
  });
});
