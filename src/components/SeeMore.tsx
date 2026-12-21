"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * Shows the first paragraph clamped to 3 lines (or 2 with lines={2}); "See more" reveals the full text.
 * All paragraphs are server-rendered, so the full text stays in the HTML for search engines.
 * Pass open/onToggle to control it from a parent (e.g. a card that changes layout when open).
 */
export default function SeeMore({
  paras,
  className = "",
  open: controlled,
  onToggle,
  lines = 3,
  dark = false,
}: {
  paras: ReactNode[];
  className?: string;
  open?: boolean;
  onToggle?: () => void;
  lines?: 2 | 3;
  /** Light text for dark backgrounds. */
  dark?: boolean;
}) {
  const [own, setOwn] = useState(false);
  const open = controlled ?? own;
  const id = useId();
  const pCls = dark ? "text-[15px] sm:text-[16px] leading-[1.75] text-[#f7f4ee]/80" : "text-[15px] leading-[1.7] text-[#4a1c13]/75";
  return (
    <div className={className}>
      <div id={id} className="space-y-3">
        {paras.map((p, i) => (
          <p key={i} className={`${pCls} ${!open && i === 0 ? (lines === 2 ? "line-clamp-2" : "line-clamp-3") : ""} ${!open && i > 0 ? "hidden" : ""}`}>
            {p}
          </p>
        ))}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={onToggle ?? (() => setOwn(!own))}
        className={`mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold transition-colors ${dark ? "text-[#ffc107] hover:text-white" : "text-[#c2502c] hover:text-[#ff7043]"}`}
      >
        {open ? "See less" : "See more"}
        <span aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}>&darr;</span>
      </button>
    </div>
  );
}
