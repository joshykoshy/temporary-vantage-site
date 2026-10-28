"use client";

import { useEffect, useRef } from "react";

const WORDS = ["Vantage", "Vision", "Halo"];
// Same type as the intro eyebrow, so a scaled-up word is exactly the eyebrow word, bigger.
const word = "inline-block font-medium leading-[calc(1.25/0.875)] tracking-[0.2em] whitespace-nowrap uppercase";

/**
 * Full-screen brand title in front of the intro. Scrolling flies each word down and shrinks it onto
 * the matching word of the intro's "Vantage Vision Halo" eyebrow ([data-brand-word]), landing exactly
 * on it. Without JS or with reduced motion it is just a static title.
 */
export function Splash() {
  const section = useRef<HTMLElement>(null);
  const big = useRef<HTMLParagraphElement>(null);
  const fly = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = [...big.current!.children] as HTMLElement[];
    const flying = [...fly.current!.children] as HTMLElement[];
    const to = [...document.querySelectorAll<HTMLElement>("[data-brand-word]")];
    if (to.length !== WORDS.length) return;

    let raf = 0;
    const draw = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, scrollY / section.current!.offsetHeight));
      const done = p >= 1;
      fly.current!.style.visibility = done ? "hidden" : "visible";
      fly.current!.style.color = `color-mix(in oklab, var(--color-amber) ${p * 100}%, var(--color-fg))`;
      to.forEach((t) => (t.style.opacity = done ? "" : "0"));
      if (done) return;
      flying.forEach((el, i) => {
        const a = from[i].getBoundingClientRect(), b = to[i].getBoundingClientRect();
        const ay = a.top + scrollY; // start is pinned to where the title sits at the top of the page
        const s = a.width / b.width + (1 - a.width / b.width) * p; // linear like the position, so the words stay together
        el.style.transform = `translate(${a.left + (b.left - a.left) * p}px,${ay + (b.top - ay) * p}px) scale(${s})`;
      });
    };
    const queue = () => (raf ||= requestAnimationFrame(draw));

    big.current!.style.opacity = "0";
    draw();
    document.fonts.ready.then(queue);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      to.forEach((t) => (t.style.opacity = ""));
    };
  }, []);

  return (
    <section ref={section} aria-hidden="true" className="relative grid h-svh min-h-[30rem] place-items-center overflow-hidden bg-stage px-4 text-fg">
      <p ref={big} className="flex flex-col items-center text-[13.5vw] sm:flex-row sm:gap-[0.3em] sm:text-[5vw]">
        {WORDS.map((w) => (
          <span key={w} className={`${word} max-sm:-my-[0.12em]`}>{w}</span>
        ))}
      </p>
      <div ref={fly} className="pointer-events-none invisible fixed inset-0 z-40">
        {WORDS.map((w) => (
          <span key={w} className={`${word} absolute top-0 left-0 origin-top-left text-sm [text-shadow:0_1px_3px_rgb(0_0_0/0.7)]`}>{w}</span>
        ))}
      </div>
      <p className="absolute inset-x-0 bottom-8 text-center text-xs tracking-[0.3em] text-muted uppercase">Scroll</p>
    </section>
  );
}
