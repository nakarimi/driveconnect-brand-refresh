import { useEffect, useRef, useState } from "react";

export const phrases = ["Build skills.", "Gain confidence.", "Drive safely.", "Pass the test."] as const;

/** How long a phrase stays lit before the highlight is allowed to move on. */
export const PHRASE_DWELL_MS = 600;

export function sloganStep(scroll: number, distance: number) {
  return Math.round(Math.min(1, Math.max(0, scroll / Math.max(1, distance))) * (phrases.length - 1));
}

/**
 * One phrase at a time toward the target, so a long flick walks the slogan
 * through every phrase instead of jumping straight to the last one.
 */
export function nextStep(shown: number, target: number) {
  if (shown === target) return shown;
  return shown + (target > shown ? 1 : -1);
}

/**
 * Scroll pixels the slogan can stay parked under the header before it is
 * released. Measured from layout only, so it holds whether or not the element
 * is currently stuck.
 */
export function sloganTravel(element: HTMLElement, container: HTMLElement) {
  const top = element.offsetParent === container ? element.offsetTop : element.offsetTop - container.offsetTop;
  const span = container.offsetHeight - top - element.offsetHeight;
  return Math.max(200, Math.round(span * 0.85));
}

export function ScrollSlogan() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shown = { current: 0 };
    const target = { current: 0 };
    let timer = 0;
    let frame = 0;

    const walk = () => {
      timer = 0;
      const step = nextStep(shown.current, target.current);
      if (step === shown.current) return;
      shown.current = step;
      setActive(step);
      timer = window.setTimeout(walk, PHRASE_DWELL_MS);
    };

    const aim = (step: number) => {
      if (step === target.current) return;
      target.current = step;
      if (!timer) walk();
    };

    const update = () => {
      frame = 0;
      const element = ref.current;
      const container = element?.parentElement;
      if (!element || !container) return;

      if (reducedMotion.matches) {
        window.clearTimeout(timer);
        timer = 0;
        setActive(-1);
        setPinned(false);
        return;
      }

      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 80;
      const stickyTop = headerBottom + 12;
      element.style.setProperty("--slogan-top", `${stickyTop}px`);
      setPinned(element.getBoundingClientRect().top <= stickyTop + 1);
      aim(sloganStep(window.scrollY, sloganTravel(element, container)));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={ref} className="scroll-slogan mb-6" data-step={active} data-pinned={pinned}>
      <span className="sr-only">Build skills. Gain confidence. Drive safely. Pass the test.</span>
      <span className="slogan-phrases" aria-hidden="true">
        {phrases.map((phrase, index) => (
          <span key={phrase} className="slogan-phrase" data-active={active === index}>
            {phrase}
          </span>
        ))}
      </span>
    </div>
  );
}
