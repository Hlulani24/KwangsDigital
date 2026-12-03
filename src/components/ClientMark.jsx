import React from "react";

const PAIRS = [
  ["#3D6BFF", "#7C4DFF"], ["#7C4DFF", "#FF5FA2"], ["#22D3C5", "#3D6BFF"], ["#FF8A3D", "#FF4F6B"],
  ["#14B8A6", "#84CC16"], ["#6366F1", "#22D3EE"], ["#F43F5E", "#F59E0B"], ["#0EA5E9", "#8B5CF6"],
];
const hash = (s = "") => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
export const pairFor = (name) => PAIRS[hash(name) % PAIRS.length];
export const initials = (name = "") => {
  const w = name.replace(/[^\p{L}\p{N} ]/gu, "").trim().split(/\s+/).filter(Boolean);
  return ((w[0]?.[0] || "?") + (w[1]?.[0] || "")).toUpperCase();
};

/** A client's logo if one was uploaded, otherwise a tidy monogram tile. */
export default function ClientMark({ client, size = 48, rounded = "rounded-2xl" }) {
  const logo = client.logo?.[0]?.src;
  const [a, b] = pairFor(client.name);
  if (logo) {
    return (
      <span className={`grid shrink-0 place-items-center overflow-hidden bg-white ${rounded}`} style={{ width: size, height: size }}>
        <img src={logo} alt={`${client.name} logo`} className="h-full w-full object-contain p-1.5" loading="lazy" />
      </span>
    );
  }
  return (
    <span
      className={`grid shrink-0 place-items-center font-display font-extrabold text-white ${rounded}`}
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(135deg, ${a}, ${b})`, boxShadow: `0 8px 22px -10px ${a}` }}
      aria-label={`${client.name} logo`}
    >
      {initials(client.name)}
    </span>
  );
}
