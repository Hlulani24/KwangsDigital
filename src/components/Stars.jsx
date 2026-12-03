import React from "react";
import { Star } from "lucide-react";

export default function Stars({ n = 5 }) {
  return (
    <span className="flex gap-0.5 text-amber" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} size={14} fill={i < n ? "currentColor" : "none"} />)}
    </span>
  );
}
