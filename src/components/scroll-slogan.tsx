import { useEffect, useRef, useState } from "react";

export const phrases = ["Build skills.", "Gain confidence.", "Drive safely.", "Pass the test."] as const;

export function sloganStep(scroll: number, distance: number) {
  return Math.round(Math.min(1, Math.max(0, scroll / Math.max(1, distance))) * (phrases.length - 1));
}

export function ScrollSlogan() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const element = ref.current;
      if (!element) return;
      if (reducedMotion.matches) {
        setActive(-1);
        return;
      }
      const top = element.getBoundingClientRect().top + window.scrollY;
      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 80;
      // Use every pixel of travel available before the slogan slips under the sticky header,
      // so each phrase holds for as long as possible.
      const travel = Math.max(160, top - headerBottom - 40);
      setActive(sloganStep(window.scrollY, travel));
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
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={ref} className="scroll-slogan mb-6" data-step={active}>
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