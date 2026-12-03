import React from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "../config.js";

export default function WhatsAppFloat() {
  return (
    <a href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-110">
      <span className="pulse-dot absolute inset-0 rounded-full" />
      <MessageCircle size={26} fill="currentColor" />
    </a>
  );
}
