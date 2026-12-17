import React from "react";
import { Facebook, Mail, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import Logo from "./Logo.jsx";
import { href } from "../lib/router.js";
import { BRAND, EMAIL, PHONE, SOCIALS, LOCATION, waLink } from "../config.js";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo size={64} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/60">{BRAND.tagline}. Modern, fast and easy to manage, built for small businesses across South Africa.</p>
          <a href={href("book")} className="btn-sun mt-6 !py-3">Request a quote or WhatsApp us <ArrowUpRight size={15} /></a>
        </div>
        <div>
          <p className="eyebrow text-bone/40">Explore</p>
          <ul className="mt-4 space-y-3 text-sm">
            {[["services", "Services & pricing"], ["work", "Our work"], ["about", "About"], ["book", "Request a quote"], ["contact", "Contact"], ["admin", "Owner login"]].map(([to, l]) => (
              <li key={to}><a href={href(to)} className="text-bone/75 transition hover:text-white">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-bone/40">Talk to us</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={waLink()} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-bone/75 hover:text-white"><MessageCircle size={16} className="text-sun" /> WhatsApp {PHONE}</a></li>
            <li><a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 text-bone/75 hover:text-white"><Phone size={16} className="text-sun" /> {PHONE}</a></li>
            <li><a href={SOCIALS.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-bone/75 hover:text-white"><Facebook size={16} className="text-sun" /> Kwangs Digital on Facebook</a></li>
            <li><a href={SOCIALS.email} className="flex items-center gap-3 break-all text-bone/75 hover:text-white"><Mail size={16} className="shrink-0 text-sun" /> {EMAIL}</a></li>
          </ul>
          <p className="mt-5 text-xs text-bone/40">{LOCATION}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-bone/40 sm:flex-row md:px-8">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved. <span className="opacity-40">· build {typeof __BUILD__ !== "undefined" ? __BUILD__ : "dev"}</span></p>
          <p>Designed &amp; built by {BRAND.owner}</p>
        </div>
      </div>
    </footer>
  );
}
