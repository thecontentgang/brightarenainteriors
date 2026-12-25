import type { ReactNode } from "react";
import SmoothScroll from "./SmoothScroll";

/** Page colours, heading size and smooth scrolling shared by /services/ and the pages under it. */
export function ServiceShell({ children }: { children: ReactNode }) {
  return (
    <div data-dark-bands className="[--text-heading:clamp(1.5rem,0.95rem+2.9vw,3.25rem)] flow-root min-h-screen bg-[#f7f4ee] font-secondary text-[#4a1c13] antialiased">
      <SmoothScroll />
      {children}
    </div>
  );
}

/** Top space of a page's first Band: clears the fixed navbar. */
export const HERO_TOP = "mt-2 pt-[78px]! sm:mt-4 sm:pt-[70px]! md:pt-[94px]! xl:pt-[72px]!";

/** Background of one section: a soft beige strip across the full width, or the plain cream page. Sections take their text, line and accent colours from it, so any section can sit on either. */
export function Band({ tinted = false, className = "", children }: { tinted?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`py-14 sm:py-24 [&_:is(h1,h2)]:capitalize [&_:is(h1,h2)_em]:text-(--em) [&>section]:mt-0 ${tinted ? "bg-[#ece1d1] [--accent:#a63c19] [--em:#d64a1e]" : "[--accent:#bf4720] [--em:#e8582b]"} ${className}`}>
      {children}
    </div>
  );
}
