import React, { useRef } from "react";

/** 3D tilt + moving spotlight that follow the pointer (desktop only). */
export default function Tilt({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const fine = typeof window !== "undefined" && window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
  const move = (e) => {
    const el = ref.current; if (!el || !fine) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.classList.remove("leaving");
  };
  const leave = () => { const el = ref.current; if (!el) return; el.classList.add("leaving"); el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); };
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`tilt spot ${className}`}>{children}</div>;
}
