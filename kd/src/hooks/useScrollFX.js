import { useEffect } from "react";

/** Scroll progress bar value + parallax for any element with data-speed="0.1" (positive = slower). */
export function useScrollFX() {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const bar = document.getElementById("scroll-progress");
    const run = () => {
      raf = 0;
      const y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      document.querySelectorAll("[data-speed]").forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        el.style.transform = `translate3d(0, ${(-y * parseFloat(el.dataset.speed)).toFixed(1)}px, 0)`;
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    run();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
}
