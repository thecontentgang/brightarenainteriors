"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import TalkNowButton from "@/components/TalkNowButton";
import { responsiveImage } from "@/lib/responsiveImage";

export interface TypeOption {
  name: string;
  /** One short line under the name on the photo card. */
  note: string;
  image?: { src: string; alt: string };
  /** Line drawing (an SVG path on a 24px grid) for a card we have no matching photo of. */
  icon?: string;
  heading: string;
  text: string;
  plansFor: string[];
  /** Ends the button label "Plan my ...". */
  plan: string;
  /** Link to the matching topic in CompleteGuide, or to a page of its own with its label in `more`. */
  guide: string;
  more?: string;
}

/** "Which home are you planning?": a card per type picks the plan shown in the panel below. All copy is in the server HTML. */
export default function TypePicker({ heading, hint, label, items: homes }: { heading: ReactNode; hint: string; label: string; items: TypeOption[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const pick = (i: number) => {
    setActive(i);
    // Phones scroll the cards sideways: bring the picked one to the middle.
    const card = tabs.current[i]!;
    const row = card.parentElement!;
    row.scrollTo({ left: card.offsetLeft - row.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + homes.length) % homes.length;
    tabs.current[next]?.focus({ preventScroll: true });
    pick(next);
  };

  return (
    <section id="types" aria-labelledby="types-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-20 sm:px-8 md:scroll-mt-28">
      <div className="text-center md:flex md:items-end md:justify-between md:gap-8 md:text-left">
        <div>
          <h2 id="types-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
        </div>
        <p className="mt-1 text-[13px] text-current/75 sm:mt-3 sm:text-[16px] md:shrink-0 md:pb-1">{hint}</p>
      </div>

      {/* The padding leaves room for the picked card's outline. */}
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="-mx-3 mt-2.5 flex gap-2.5 overflow-x-auto p-1 px-3 [scrollbar-width:none] sm:-mx-1 sm:mt-7 sm:px-1 md:grid md:auto-cols-fr md:grid-flow-col md:gap-3 [&::-webkit-scrollbar]:hidden">
        {homes.map((home, i) => (
          <button
            key={home.name}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`type-tab-${i}`}
            aria-controls={`type-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => pick(i)}
            className={`group relative aspect-[3/4] w-[36%] shrink-0 cursor-pointer overflow-hidden rounded-[20px] text-left text-white transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent) sm:w-[27%] md:w-auto lg:rounded-[22px] ${i === active ? "shadow-[0_0_0_3px_#ff7043]" : ""}`}
          >
            {home.image
              ? <img {...responsiveImage(home.image.src, "(min-width: 768px) 520px, 420px")} alt={home.image.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
              : <span className="grid size-full place-items-center bg-[#6b3326] pb-10 text-[#ffb199]"><svg viewBox="0 0 24 24" className="size-12 lg:size-18" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={home.icon} /></svg></span>}
            <span className="absolute inset-0 bg-linear-to-b from-transparent from-40% to-[#2a110b]/85" />
            {i === active && <svg viewBox="0 0 24 24" className="absolute top-2.5 right-2.5 size-6 rounded-full bg-[#ff7043] p-1.5 lg:top-3.5 lg:right-3.5 lg:size-7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
            <span className="absolute inset-x-3 bottom-2.5 lg:inset-x-4 lg:bottom-4">
              <span className="block font-primary text-[17px] leading-[1.1] lg:text-[23px]">{home.name}</span>
              <span className="mt-1 block text-[10.5px] leading-tight text-white/90 lg:text-[12.5px]">{home.note}</span>
            </span>
          </button>
        ))}
      </div>

      {/* All homes share one grid cell, so switching never makes the page jump. */}
      <div className="mt-2.5 grid rounded-3xl bg-[#f7f4ee] text-[#4a1c13] [--accent:#bf4720] sm:mt-6 lg:rounded-[28px]">
        {homes.map((home, i) => (
          <div
            key={home.name}
            role="tabpanel"
            id={`type-${i}`}
            aria-labelledby={`type-tab-${i}`}
            className={`grid gap-3 p-4 transition-[opacity,visibility] duration-500 [grid-area:1/1] motion-reduce:transition-none sm:p-7 md:grid-cols-[1.3fr_0.7fr] md:gap-8 lg:gap-14 lg:p-10 ${i === active ? "" : "invisible opacity-0"}`}
          >
            <div>
              <h3 className="font-primary text-[20px] leading-[1.1] tracking-tight text-balance sm:text-[30px]">{home.heading}</h3>
              <p className="mt-1.5 max-w-xl text-[13px] leading-normal text-current/85 sm:mt-4 sm:text-[16px] sm:leading-[1.7]">{home.text}</p>
              <a href={home.guide} className="mt-0.5 inline-flex min-h-11 items-center text-[13px] font-semibold text-(--accent) underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#4a1c13] focus-visible:outline-2 focus-visible:outline-(--accent) sm:mt-3 sm:text-[15px]">{home.more ?? `Read the full guide: ${home.name}`}</a>
            </div>
            <div className="border-t border-current/15 pt-3 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <h4 className="section-label text-(--accent)">What we plan for</h4>
              <ul className="mt-1.5 grid gap-1 text-[13px] font-medium sm:mt-4 sm:gap-2.5 sm:text-[15px]">
                {home.plansFor.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[#ff7043] sm:size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <TalkNowButton className="btn btn-primary mt-3 max-md:w-full sm:mt-6">Plan my {home.plan}</TalkNowButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
