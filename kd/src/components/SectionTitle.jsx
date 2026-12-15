import React from "react";

export default function SectionTitle({ eyebrow, children, sub, center = false }) {
  return (
    <div className={`reveal ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <p className="eyebrow text-sun">{eyebrow}</p>}
      <h2 className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">{children}</h2>
      {sub && <p className="mt-4 text-bone/65 md:text-lg">{sub}</p>}
    </div>
  );
}
