"use client";

import { useState } from "react";

const links = [
  ["About", "about"],
  ["Expertise", "expertise"],
  ["Work", "work"],
  ["Journey", "journey"],
  ["Insights", "insights"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-cloud/95 backdrop-blur">
      <div className="container-shell flex h-[4.5rem] items-center justify-between">
        <a aria-label="Regius Goodlive, home" className="font-heading text-lg font-extrabold tracking-tight" href="#home" onClick={() => setOpen(false)}>
          RG<span className="text-royal">.</span>
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {links.map(([label, target]) => (
            <a className="text-sm font-medium text-slate-700 transition-colors hover:text-royal" href={`#${target}`} key={target}>{label}</a>
          ))}
          <a className="rounded-sm bg-graphite px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-royal" href="#contact">Let’s connect</a>
        </nav>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="flex size-11 flex-col items-center justify-center gap-1.5 rounded-sm border border-slate-300 md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className="h-0.5 w-5 bg-graphite" />
          <span className="h-0.5 w-5 bg-graphite" />
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="border-t border-slate-200 bg-white px-4 py-3 md:hidden" id="mobile-navigation">
          {[...links, ["Contact", "contact"]].map(([label, target]) => (
            <a className="block border-b border-slate-100 py-3 text-sm font-semibold text-graphite last:border-0" href={`#${target}`} key={target} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
