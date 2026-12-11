import { useEffect, useRef } from "react";

// Route drawn in a 100 x 1000 box, stretched to the viewport.
const ROUTE = "M 78 -30 C 98 120, 18 220, 24 380 S 92 600, 74 760 S 14 900, 30 1040";

/** A faint car that drives along a curved road as the page scrolls. Decorative only. */
export function ScrollCar() {
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const car = carRef.current;
    if (!path || !car) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = path.getTotalLength();
    let current = -1;
    let frame = 0;

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const place = (t: number) => {
      const w = window.innerWidth / 100;
      const h = window.innerHeight / 1000;
      const len = 0.04 * total + t * 0.92 * total;
      const p = path.getPointAtLength(len);
      const q = path.getPointAtLength(Math.min(total, len + 1));
      const angle = (Math.atan2((q.y - p.y) * h, (q.x - p.x) * w) * 180) / Math.PI;
      car.style.transform = `translate(${p.x * w}px, ${p.y * h}px) translate(-50%, -50%) rotate(${angle}deg)`;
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
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div aria-hidden className="scroll-car pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 1000" preserveAspectRatio="none">
        <path ref={pathRef} d={ROUTE} fill="none" stroke="var(--primary)" strokeWidth="26" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.05" />
        <path d={ROUTE} fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="10 12" vectorEffect="non-scaling-stroke" opacity="0.14" />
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
