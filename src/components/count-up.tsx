import { useEffect, useLayoutEffect, useRef, useState } from "react";

import {
  easeOutCubic,
  figureAtProgress,
  figureHasNumber,
  parseFigure,
} from "@/lib/count-up";

const DEFAULT_DURATION_MS = 1600;

// Server rendering has no window; React also warns when useLayoutEffect runs there.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Shows a statistic counting up from zero to its real value the first time it
 * scrolls into view. The finished value is in the markup from the start, so
 * visitors without JavaScript, and assistive tech, always read the real number.
 */
export function CountUpText({ value, duration = DEFAULT_DURATION_MS }: { value: string; duration?: number }) {
  const segments = parseFigure(value);
  const shouldAnimate = figureHasNumber(segments) && !prefersReducedMotion();
  const [progress, setProgress] = useState(1);
  const nodeRef = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    if (!shouldAnimate) return;

    const node = nodeRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    let frame = 0;
    let running = false;

    const count = () => {
      if (running) return;
      running = true;
      const startedAt = performance.now();

      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - startedAt) / duration);
        setProgress(easeOutCubic(elapsed));
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          count();
        }
      },
      { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    setProgress(0);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [shouldAnimate, duration, value]);

  return (
    <span ref={nodeRef}>
      <span aria-hidden="true">{figureAtProgress(segments, progress)}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
