import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, isoLocal, parseISO, todayISO } from "../lib/dates.js";
import { BOOK_DAYS_AHEAD, CLOSED_WEEKDAYS } from "../config.js";

const DOW = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Calendar({ value, onChange, isFull = () => false }) {
  const today = todayISO();
  const last = addDays(today, BOOK_DAYS_AHEAD);
  const [view, setView] = useState(() => {
    const d = value ? parseISO(value) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const cells = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    return [...Array(lead).fill(null), ...Array.from({ length: days }, (_, i) => new Date(view.getFullYear(), view.getMonth(), i + 1))];
  }, [view]);
  const canPrev = isoLocal(new Date(view.getFullYear(), view.getMonth(), 0)) >= today;
  const canNext = isoLocal(new Date(view.getFullYear(), view.getMonth() + 1, 1)) <= last;

  return (
    <div className="card p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))} disabled={!canPrev} aria-label="Previous month" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-bone disabled:opacity-25"><ChevronLeft size={18} /></button>
        <p className="font-display text-base font-bold tracking-wide">{view.toLocaleDateString("en-ZA", { month: "long", year: "numeric" })}</p>
        <button type="button" onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))} disabled={!canNext} aria-label="Next month" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-bone disabled:opacity-25"><ChevronRight size={18} /></button>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.65rem] font-bold uppercase tracking-wider text-bone/40">{DOW.map((d) => <span key={d}>{d}</span>)}</div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const iso = isoLocal(d);
          const off = iso < today || iso > last || CLOSED_WEEKDAYS.includes(d.getDay()) || isFull(iso);
          const on = iso === value;
          return (
            <button key={iso} type="button" disabled={off} onClick={() => onChange(iso)} aria-pressed={on}
              aria-label={d.toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" })}
              className={`aspect-square rounded-full text-sm font-semibold transition ${on ? "bg-gradient-to-br from-[#3d6bff] to-[#8b5cff] text-white shadow-[0_0_0_3px_rgb(var(--sun)/0.25)]" : off ? "cursor-not-allowed text-bone/20" : "text-bone hover:bg-sun/20 hover:text-white"} ${iso === today && !on ? "ring-1 ring-sun/60" : ""}`}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
