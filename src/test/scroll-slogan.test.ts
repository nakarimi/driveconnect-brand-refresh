import { describe, expect, it } from "vitest";
import { nextStep, phrases, sloganStep, sloganTravel } from "../components/scroll-slogan";

const box = (offsetTop: number, offsetHeight: number, offsetParent: unknown = null) =>
  ({ offsetTop, offsetHeight, offsetParent }) as unknown as HTMLElement;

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

describe("slogan highlight walking", () => {
  it("moves one phrase at a time toward the target", () => {
    expect(nextStep(0, 3)).toBe(1);
    expect(nextStep(1, 3)).toBe(2);
    expect(nextStep(2, 3)).toBe(3);
    expect(nextStep(3, 3)).toBe(3);
  });
  it("walks back down one phrase at a time", () => {
    expect(nextStep(3, 0)).toBe(2);
    expect(nextStep(2, 0)).toBe(1);
    expect(nextStep(1, 0)).toBe(0);
  });
  it("passes through every phrase when one flick aims at the last", () => {
    const lit: number[] = [];
    let shown = 0;
    while (shown !== 3) {
      shown = nextStep(shown, 3);
      lit.push(shown);
    }
    expect(lit).toEqual([1, 2, 3]);
  });
});

describe("slogan parked run length", () => {
  it("gives the slogan the whole distance it can stay under the header", () => {
    expect(sloganTravel(box(200, 60), box(0, 600))).toBe(289);
  });
  it("measures against the container when the container is the offset parent", () => {
    const container = box(0, 600);
    expect(sloganTravel(box(200, 60, container), container)).toBe(289);
  });
  it("never runs shorter than one readable phrase", () => {
    expect(sloganTravel(box(90, 60), box(0, 100))).toBe(200);
  });
});
