import { describe, expect, it } from "vitest";

import { ROUTE_SHAPES, buildRoute, routeShapeFor } from "@/components/scroll-car";

type Segment = { c1: [number, number]; c2: [number, number]; end: [number, number] };

/** Reads the road back out of the SVG path so the tests can measure it. */
function parseRoad(d: string): { start: [number, number]; segments: Segment[] } {
  const [head, ...rest] = d.split(" C ");
  const start = head!.replace("M ", "").split(" ").map(Number) as [number, number];
  const segments = rest.map((chunk) => {
    const [c1, c2, end] = chunk.split(", ");
    return {
      c1: c1!.split(" ").map(Number) as [number, number],
      c2: c2!.split(" ").map(Number) as [number, number],
      end: end!.split(" ").map(Number) as [number, number],
    };
  });
  return { start, segments };
}

const SCREEN = { w: 1200, h: 800 };
const LOGO = { x: 58, y: 82 };

describe("each page drives its own road shape", () => {
  const pages = [
    "/",
    "/learners",
    "/instructors",
    "/accompanying-drivers",
    "/how-it-works",
    "/safety",
    "/faq",
    "/contact",
  ];

  it("gives every page a different route shape", () => {
    const shapes = pages.map(routeShapeFor);
    expect(new Set(shapes).size).toBe(pages.length);
  });

  it("keeps each page on the road it was given", () => {
    expect(routeShapeFor("/")).toBe("loop");
    expect(routeShapeFor("/instructors")).toBe("sweep");
    expect(routeShapeFor("/learners")).toBe("wave");
    expect(routeShapeFor("/safety")).toBe("hairpin");
  });

  it("picks a steady shape for pages that are not listed, like the legal pages", () => {
    const terms = routeShapeFor("/terms");
    expect(terms).toBe(routeShapeFor("/terms"));
    expect(Object.keys(ROUTE_SHAPES)).toContain(terms);
    expect(routeShapeFor("/privacy")).not.toBe(terms);
  });
});

describe("the road stays smooth and inside the page", () => {
  for (const shape of Object.keys(ROUTE_SHAPES)) {
    it(`${shape} bends without a kink and never leaves the screen`, () => {
      const d = buildRoute(shape, SCREEN.w, SCREEN.h, LOGO);
      const { start, segments } = parseRoad(d);

      expect(start).toEqual([LOGO.x, LOGO.y]);
      expect(segments.length).toBe(ROUTE_SHAPES[shape]!.length);

      let anchor = start;
      let incoming: [number, number] | null = null;
      for (const segment of segments) {
        const [x, y] = segment.end;
        expect(x).toBeGreaterThanOrEqual(-SCREEN.w * 0.06);
        expect(x).toBeLessThanOrEqual(SCREEN.w * 1.06);
        expect(y).toBeGreaterThanOrEqual(LOGO.y);
        expect(y).toBeLessThanOrEqual(SCREEN.h + 40);

        // The road must leave a corner in the same direction it arrived: no jerk.
        if (incoming) {
          const inX = anchor[0] - incoming[0];
          const inY = anchor[1] - incoming[1];
          const outX = segment.c1[0] - anchor[0];
          const outY = segment.c1[1] - anchor[1];
          const cross = inX * outY - inY * outX;
          const scale = Math.hypot(inX, inY) * Math.hypot(outX, outY) || 1;
          // Path numbers are rounded to 0.1px, so allow that much wobble:
          // anything above this is a visible kink (about half a degree).
          expect(Math.abs(cross) / scale).toBeLessThan(0.01);
        }

        incoming = segment.c2;
        anchor = segment.end;
      }
    });
  }

  it("falls back to a real shape instead of an empty road", () => {
    const d = buildRoute("not-a-shape", SCREEN.w, SCREEN.h, LOGO);
    expect(d.startsWith("M ")).toBe(true);
    expect(d).toContain(" C ");
  });
});
