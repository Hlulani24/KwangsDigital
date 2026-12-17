import { waLink } from "../config.js";
import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo.jsx";
import { href } from "../lib/router.js";

const LINKS = [["", "Home"], ["services", "Services"], ["work", "Work"], ["about", "About"], ["contact", "Contact"]];

export default function NavBar({ path }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${solid || open ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo size={54} />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map(([to, label]) => (
            <a key={to} href={href(to)} aria-current={path === to ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-medium transition ${path === to ? "bg-white/10 text-white" : "text-bone/65 hover:text-white"}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={href("book")} className="btn-sun hidden !px-5 !py-2.5 md:inline-flex">Request a quote <ArrowUpRight size={15} /></a>
          <button onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 md:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-ink/95 px-5 pb-6 pt-3 md:hidden" aria-label="Mobile">
          {LINKS.map(([to, label]) => (
            <a key={to} href={href(to)} className="block border-b border-white/10 py-4 font-display text-2xl font-bold">{label}</a>
          ))}
          <a href={href("book")} className="btn-sun mt-5 w-full">Request a free quote</a>
          <a href={waLink()} target="_blank" rel="noreferrer" className="btn-ghost mt-3 w-full">Or message us on WhatsApp</a>
        </nav>
      )}
    </header>
  );
}
