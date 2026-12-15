import React from "react";

export default function Marquee({ children, reverse = false, slow = false }) {
  return (
    <div className="marquee overflow-hidden" style={{ WebkitMaskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)" }}>
      <div className={`marquee-track gap-4 ${reverse ? "rev" : ""} ${slow ? "slow" : ""}`}>
        <div className="flex shrink-0 gap-4">{children}</div>
        <div className="flex shrink-0 gap-4" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
