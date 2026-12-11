import { describe, expect, it } from "vitest";
import { phrases, sloganStep } from "../components/scroll-slogan";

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
  it("ends the slogan on Pass the test", () => {
    expect(phrases).toEqual(["Build skills.", "Gain confidence.", "Drive safely.", "Pass the test."]);
    expect(phrases[phrases.length - 1]).toBe("Pass the test.");
  });
});
