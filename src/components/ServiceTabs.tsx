"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/**
 * Accessible segmented tabs. Every panel is server-rendered; inactive panels only get `hidden`, so all text stays in the HTML.
 */
export default function ServiceTabs({ label, tabs, tone = "cream" }: { label: string; tone?: "cream" | "white"; tabs: { id: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (j: number, focus = false) => {
    const i = (j + tabs.length) % tabs.length;
    setActive(tabs[i].id);
    const b = btns.current[i];
    if (focus) b?.focus();
    // Scroll only the tab strip so the chosen tab is visible on phones.
    const strip = b?.parentElement;
    if (b && strip) strip.scrollTo({ left: b.offsetLeft - (strip.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next, true);
  };

  return (
    <div className={`rounded-[2rem] p-2.5 sm:p-3 ${tone === "white" ? "bg-white" : "bg-[#f7f4ee]"}`}>
      <div role="tablist" aria-label={label} className={`relative flex gap-1.5 overflow-x-auto rounded-full p-1.5 ${tone === "white" ? "bg-[#f7f4ee]" : "bg-[#efe8dc]"} [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}>
        {tabs.map((t, i) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => { btns.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => go(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex shrink-0 grow items-center justify-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-[13px] sm:text-sm font-semibold transition-all duration-300 ${
                on ? "bg-white text-[#2a120c] shadow-[0_6px_18px_-10px_rgba(42,18,12,0.45)]" : "text-[#4a1c13]/60 hover:text-[#2a120c]"
              }`}
            >
              <span className={`text-[11px] tabular-nums ${on ? "text-[#ff7043]" : "text-[#4a1c13]/35"}`}>{String(i + 1).padStart(2, "0")}</span>
              {t.label}
            </button>
          );
        })}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={t.id !== active} className="hero-fade p-3 pt-5 sm:p-5 sm:pt-6">
          {t.content}
          {tabs.length > 1 && (
            <div className="mt-6 flex justify-end border-t border-[#4a1c13]/10 pt-4">
              <button type="button" onClick={() => go(i + 1)} className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#4a1c13]/70 hover:text-[#ff7043] transition-colors">
                Next: {tabs[(i + 1) % tabs.length].label}
                <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full border border-current transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
