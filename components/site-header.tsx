"use client";

import { useState } from "react";

const links = [
  ["About", "about"],
  ["Areas", "areas"],
  ["Work", "work"],
  ["Skills", "skills"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 bg-cloud">
      <div className="container-shell flex h-[4.5rem] items-center justify-between">
        <a aria-label="Regius Goodlive, home" className="font-heading text-lg font-extrabold tracking-tight" href="#home" onClick={() => setOpen(false)}>
          RG<span className="text-royal">.</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {links.map(([label, target]) => (
            <a className="text-sm font-medium text-slate-700 transition-colors hover:text-royal" href={`#${target}`} key={target}>{label}</a>
          ))}
          <a className="btn-dark px-5 py-3 text-sm font-semibold" href="#contact">Let&apos;s Connect</a>
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle flex size-11 flex-col items-center justify-center gap-1.5 border border-slate-300 md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className="h-0.5 w-5 bg-graphite" />
          <span className="h-0.5 w-5 bg-graphite" />
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-4 py-3 md:hidden" id="mobile-navigation">
          {[...links, ["Let's Connect", "contact"]].map(([label, target]) => (
            <a className="block border-b border-slate-100 py-3 text-sm font-semibold text-graphite last:border-0" href={`#${target}`} key={target} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
