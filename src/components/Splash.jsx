import React, { useEffect, useState } from "react";

const SEEN = "kd.splash.seen";
const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export function shouldSplash() {
  try { return sessionStorage.getItem(SEEN) !== "1"; } catch { return true; }
}

/** Intro screen: spinning KD logo + welcome text, then reveals the site. Shown once per visit. */
export default function Splash({ onReady, onDone }) {
  const [out, setOut] = useState(false);
  const total = reduced() ? 1400 : 4400;

  useEffect(() => {
    // warm the hero image while the intro plays
    ["/images/chuks.webp", "/images/kd-mark.png"].forEach((s) => { const i = new Image(); i.src = s; });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => { onReady(); setOut(true); }, total);
    const t2 = setTimeout(() => { try { sessionStorage.setItem(SEEN, "1"); } catch {} onDone(); }, total + 900);
    return () => { clearTimeout(t1); clearTimeout(t2); document.body.style.overflow = prev; };
    // eslint-disable-next-line
  }, []);

  const skip = () => { onReady(); setOut(true); setTimeout(() => { try { sessionStorage.setItem(SEEN, "1"); } catch {} onDone(); }, 700); };
  const word = (text, start) => {
    let n = 0;
    return text.split(" ").map((w, wi) => (
      <span key={wi} className="inline-block whitespace-nowrap">
        {w.split("").map((c, i) => <span key={i} className="splash-letter" style={{ animationDelay: `${start + (n++) * 0.045}s` }}>{c}</span>)}
        {wi === 0 && <span className="splash-letter"> </span>}
      </span>
    ));
  };

  return (
    <div className={`splash ${out ? "out" : ""}`} role="status" aria-label="Loading Kwangs Digital">
      <div className="splash-orb a" /><div className="splash-orb b" />
      {Array.from({ length: 14 }).map((_, i) => (
        <i key={i} className="splash-dot" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * 0.4}s`, animationDuration: `${3 + (i % 4)}s` }} />
      ))}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div className="splash-stage">
          <span className="splash-ring r1" /><span className="splash-ring r2" />
          <span className="splash-halo" />
          <img src="/images/kd-mark.png" alt="" className="splash-logo" />
        </div>
        <p className="mt-9 font-display text-xs font-bold uppercase tracking-[0.45em] text-bone/60 splash-fade" style={{ animationDelay: ".5s" }}>Welcome to</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          <span className="splash-grad">{word("Kwangs Digital", 0.8)}</span>
        </h1>
        <p className="mt-4 max-w-xs text-sm text-bone/55 splash-fade" style={{ animationDelay: "1.9s" }}>Turning ideas into live versions</p>
        <div className="mt-10 h-[3px] w-48 overflow-hidden rounded-full bg-white/10">
          <div className="splash-bar" style={{ animationDuration: `${total}ms` }} />
        </div>
      </div>
      <button onClick={skip} className="absolute bottom-6 right-6 z-10 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-bone/60 transition hover:border-white/40 hover:text-white">Skip</button>
    </div>
  );
}
