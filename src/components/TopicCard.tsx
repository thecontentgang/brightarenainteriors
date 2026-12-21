"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SeeMore from "./SeeMore";

/**
 * Image card with heading and clamped text. When opened it spans the full grid row and, from tablet
 * width up, turns horizontal (image left, text right). On phones it simply grows in place.
 */
export default function TopicCard({ id, n, heading, image, paras }: { id: string; n: number; heading: string; image: ReactNode; paras: ReactNode[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const first = useRef(true);

  // Keep the card in view after it jumps to its own row (or back).
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    ref.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [open]);

  return (
    <article
      ref={ref}
      id={id}
      aria-labelledby={`${id}-h`}
      className={`scroll-mt-28 overflow-hidden rounded-2xl border bg-white transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(42,18,12,0.5)] ${
        open
          ? "sm:col-span-2 lg:col-span-3 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] border-[#ff7043]/40 shadow-[0_20px_40px_-28px_rgba(42,18,12,0.5)]"
          : "border-[#4a1c13]/10"
      }`}
    >
      <div className={`relative overflow-hidden bg-[#e9e3d8] ${open ? "aspect-[16/10] md:aspect-auto md:h-full md:min-h-[320px]" : "aspect-[16/10]"}`}>
        <div className="absolute inset-0 [&>img]:w-full [&>img]:h-full [&>img]:object-cover">{image}</div>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#ff7043]">{String(n).padStart(2, "0")}</span>
      </div>
      <div className={open ? "p-5 sm:p-6 md:p-8 lg:p-10 md:self-center" : "p-5 sm:p-6"}>
        <h2 id={`${id}-h`} className={`font-primary leading-[1.2] text-[#2a120c] text-balance ${open ? "text-[22px] sm:text-[26px] lg:text-[30px]" : "text-[20px] sm:text-[22px]"}`}>
          {heading}
        </h2>
        <SeeMore className="mt-3" paras={paras} open={open} onToggle={() => setOpen(!open)} />
      </div>
    </article>
  );
}
