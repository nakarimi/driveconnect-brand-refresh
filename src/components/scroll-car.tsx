import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";

type Point = { x: number; y: number };
/** A shape is a list of [fraction of width, fraction of the drive] turns. */
type Turn = [number, number];

export const ROUTE_SHAPES: Record<string, Turn[]> = {
  // Long open S-bends, the shape the homepage has always had.
  sweep: [
    [0.86, 0.1],
    [0.8, 0.3],
    [0.16, 0.5],
    [0.24, 0.68],
    [0.9, 0.85],
    [0.55, 1],
  ],
  // Three gentle crests, like a calm country road.
  wave: [
    [0.28, 0.1],
    [0.62, 0.2],
    [0.3, 0.36],
    [0.68, 0.5],
    [0.28, 0.66],
    [0.62, 0.82],
    [0.45, 1],
  ],
  // Tight switchbacks down the page.
  zigzag: [
    [0.88, 0.12],
    [0.12, 0.28],
    [0.88, 0.44],
    [0.12, 0.6],
    [0.88, 0.76],
    [0.45, 1],
  ],
  // A full loop before carrying on.
  loop: [
    [0.72, 0.1],
    [0.86, 0.26],
    [0.52, 0.32],
    [0.24, 0.22],
    [0.34, 0.44],
    [0.8, 0.58],
    [0.26, 0.74],
    [0.55, 1],
  ],
  // Turns that keep tightening towards the middle.
  spiral: [
    [0.88, 0.08],
    [0.9, 0.3],
    [0.34, 0.36],
    [0.3, 0.58],
    [0.72, 0.62],
    [0.68, 0.8],
    [0.42, 0.9],
    [0.5, 1],
  ],
  // Down one side, round a hairpin, back up the other.
  hairpin: [
    [0.14, 0.2],
    [0.1, 0.6],
    [0.34, 0.86],
    [0.62, 0.7],
    [0.66, 0.36],
    [0.86, 0.56],
    [0.72, 0.86],
    [0.52, 1],
  ],
  // One long sweeping arc across the page.
  arc: [
    [0.24, 0.14],
    [0.52, 0.34],
    [0.78, 0.56],
    [0.86, 0.8],
    [0.62, 0.94],
    [0.4, 1],
  ],
  // Out, around and back.
  boomerang: [
    [0.72, 0.12],
    [0.84, 0.4],
    [0.56, 0.58],
    [0.22, 0.5],
    [0.2, 0.74],
    [0.52, 0.9],
    [0.46, 1],
  ],
  // Soft figure-of-eight crossings.
  ribbon: [
    [0.8, 0.1],
    [0.3, 0.24],
    [0.2, 0.46],
    [0.62, 0.52],
    [0.82, 0.7],
    [0.36, 0.8],
    [0.48, 1],
  ],
};

const PAGE_ROUTES: Record<string, string> = {
  "/": "loop",
  "/learners": "wave",
  "/instructors": "sweep",
  "/accompanying-drivers": "spiral",
  "/how-it-works": "zigzag",
  "/safety": "hairpin",
  "/faq": "arc",
  "/contact": "boomerang",
};

const UNMAPPED_ROUTES = ["ribbon", "arc", "spiral", "boomerang", "zigzag", "loop", "wave", "sweep"];

/** Which road this page drives, so every page gets its own shape. */
export function routeShapeFor(pathname: string): string {
  const exact = PAGE_ROUTES[pathname];
  if (exact) return exact;
  let hash = 0;
  for (let i = 0; i < pathname.length; i += 1) {
    hash = (hash * 31 + pathname.charCodeAt(i)) >>> 0;
  }
  return UNMAPPED_ROUTES[hash % UNMAPPED_ROUTES.length] ?? "sweep";
}

/** Turns a list of points into one continuous, kink-free road. */
function smoothPath(points: Point[]): string {
  if (points.length < 2) return "";
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))] ?? points[0]!;
  const r = (n: number) => Math.round(n * 10) / 10;
  const parts = [`M ${r(at(0).x)} ${r(at(0).y)}`];
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    parts.push(`C ${r(c1x)} ${r(c1y)}, ${r(c2x)} ${r(c2y)}, ${r(p2.x)} ${r(p2.y)}`);
  }
  return parts.join(" ");
}

/** The road for one page, in screen pixels, starting at the given point. */
export function buildRoute(shape: string, w: number, h: number, origin: Point): string {
  const turns = ROUTE_SHAPES[shape] ?? ROUTE_SHAPES["sweep"]!;
  const span = h + 40 - origin.y;
  const points: Point[] = [{ x: origin.x, y: origin.y }];
  for (const [fx, fy] of turns) {
    points.push({ x: fx * w, y: origin.y + fy * span });
  }
  return smoothPath(points);
}

/** A faint car that drives along a curved road as the page scrolls. Decorative only. */
export function ScrollCar() {
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const shape = routeShapeFor(pathname);

  useEffect(() => {
    const path = pathRef.current;
    const car = carRef.current;
    if (!path || !car) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const road = path.parentElement?.querySelectorAll("path") ?? [];
    const headerBar = document.querySelector("header [data-header-bar]");
    let total = 0;

    const layout = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // The menu expands the header, but must not move the road's starting point.
      // Measure the fixed logo circle rather than its animated car image.
      const logo = headerBar?.querySelector(".logo-orb")?.getBoundingClientRect();
      const bar = headerBar?.getBoundingClientRect();
      const origin = {
        x: logo ? logo.left + logo.width / 2 : w * 0.08,
        y: (bar?.bottom ?? 70) + 6,
      };
      path.ownerSVGElement?.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const d = buildRoute(shape, w, h, origin);
      road.forEach((el) => el.setAttribute("d", d));
      total = path.getTotalLength();
    };

    layout();
    let current = -1;
    let frame = 0;

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const place = (t: number) => {
      const len = t * total;
      const p = path.getPointAtLength(len);
      const q = path.getPointAtLength(Math.min(total, len + 1));
      const angle = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
      car.style.transform = `translate(${p.x}px, ${p.y}px) translate(-50%, -50%) rotate(${angle}deg)`;
    };

    const tick = () => {
      const goal = target();
      current = current < 0 || reduce ? goal : current + (goal - current) * 0.12;
      place(current);
      frame = Math.abs(goal - current) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", request, { passive: true });
    const onResize = () => {
      layout();
      place(current);
    };
    window.addEventListener("resize", onResize);
    const barObserver = new ResizeObserver(onResize);
    if (headerBar) barObserver.observe(headerBar);
    return () => {
      cancelAnimationFrame(frame);
      barObserver.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
    };
  }, [shape]);

  return (
    <div aria-hidden className="scroll-car pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
        <path ref={pathRef} d="" fill="none" stroke="var(--primary)" strokeWidth="22" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.05" />
        <path d="" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="10 12" vectorEffect="non-scaling-stroke" opacity="0.14" />
      </svg>
      <div ref={carRef} className="absolute left-0 top-0 opacity-[0.22] will-change-transform">
        <svg width="46" height="24" viewBox="0 0 46 24">
          <rect x="2" y="4" width="40" height="16" rx="6" fill="var(--primary)" />
          <rect x="22" y="6.5" width="11" height="11" rx="2.5" fill="#fff" opacity="0.7" />
          <rect x="8" y="6.5" width="8" height="11" rx="2" fill="#fff" opacity="0.45" />
          <circle cx="42" cy="7.5" r="1.6" fill="#FFD8D8" />
          <circle cx="42" cy="16.5" r="1.6" fill="#FFD8D8" />
        </svg>
      </div>
    </div>
  );
}
