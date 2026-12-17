import { BRAND } from "../config.js";
import { fmtDate, relDay } from "./dates.js";

export const STATUS_LABEL = { new: "New request", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled" };
export const STATUS_STYLE = {
  new: "bg-amber/20 text-amber",
  confirmed: "bg-sun text-white",
  completed: "bg-mint/90 text-ink",
  cancelled: "bg-white/10 text-bone/50 line-through",
};

export const waNumber = (phone = "") => {
  const d = phone.replace(/\D/g, "");
  return d.startsWith("0") ? `27${d.slice(1)}` : d;
};
export const waTo = (phone, text) => `https://wa.me/${waNumber(phone)}?text=${encodeURIComponent(text)}`;

const when = (b) => `${fmtDate(b.booking_date, { weekday: "long", day: "numeric", month: "long" })} at ${b.booking_time}`;

export const MESSAGES = {
  confirm: (b) =>
    `Hi ${b.name}, it's ${BRAND.name}. Thanks for your quote request for the ${b.package || "website"} package${b.business ? ` for ${b.business}` : ""}. Your free call is booked for ${when(b)}. I'll message you here just before. Anything you'd like me to look at beforehand (logos, photos, sites you like) can be sent on this chat.`,
  reminder: (b) =>
    `Hi ${b.name}, a quick reminder from ${BRAND.name}: our call is ${relDay(b.booking_date).toLowerCase()} at ${b.booking_time}. Need another time? Just reply here.`,
  followup: (b) =>
    `Hi ${b.name}, thanks for speaking with me. Here's a summary for ${b.business || "your project"}: ${b.package || "package"}${b.amount ? ` — R${b.amount}` : ""}. Reply "go ahead" and I'll get started.`,
};
