import { useEffect, useRef, useState } from "react";

const phrases = ["Build skills.", "Gain confidence.", "Drive safely."] as const;

export function sloganStep(scroll: number, distance: number) {
  return Math.round(Math.min(1, Math.max(0, scroll / Math.max(1, distance))) * 2);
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
      // Complete the sequence while the slogan is still below the sticky header.
      setActive(sloganStep(window.scrollY, Math.max(100, top - headerBottom - 80)));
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
      <span className="slogan-free">Free</span>
      <span className="sr-only">Build skills. Gain confidence. Drive safely.</span>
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