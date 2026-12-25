"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import TalkNowButton from "@/components/TalkNowButton";
import { responsiveImage } from "@/lib/responsiveImage";

export interface HomeType {
  name: string;
  image: { src: string; alt: string };
  heading: string;
  text: string;
  plansFor: string[];
  /** Link to the matching topic in CompleteGuide. */
  guide: string;
}

/** "Find your home type": a row of home names picks the plan (left) and square photo (right) below it.
 *  Below md everything is centred and compact, to fit one phone screen under the navbar. All copy is in the server HTML. */
export default function HomeTypePicker({ homes }: { homes: HomeType[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + homes.length) % homes.length;
    tabs.current[next]?.focus();
    setActive(next);
  };

  return (
    <section id="home-types" aria-labelledby="home-types-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 md:scroll-mt-28 text-center sm:mt-20 sm:px-8">
      <h2 id="home-types-h" className="font-primary text-heading leading-[1.05] tracking-tight">Find your home type</h2>
      <p className="mt-3 hidden text-[16px] text-[#4a1c13]/75 md:block">Choose one to see how we plan it.</p>

      <div role="tablist" aria-label="Home type" onKeyDown={onKeyDown} className="mt-3 flex flex-wrap justify-center gap-1.5 md:mt-6 lg:gap-2.5">
        {homes.map((home, i) => (
          <button
            key={home.name}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`home-type-tab-${i}`}
            aria-controls={`home-type-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-8 cursor-pointer rounded-full border px-2.5 text-[12px] md:min-h-11 md:px-4 md:text-[15px] lg:px-[22px] font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bf4720] ${i === active ? "border-[#4a1c13] bg-[#4a1c13] text-white" : "border-[#4a1c13]/20 bg-white hover:border-[#ff7043] hover:text-[#bf4720]"}`}
          >
            {home.name}
          </button>
        ))}
      </div>

      {/* All homes share one grid cell, so switching never makes the page jump. */}
      <div className="mt-3.5 grid md:mt-10">
        {homes.map((home, i) => (
          <div
            key={home.name}
            role="tabpanel"
            id={`home-type-${i}`}
            aria-labelledby={`home-type-tab-${i}`}
            className={`grid scroll-mt-[230px] content-start gap-3.5 [grid-area:1/1] md:content-normal md:grid-cols-2 md:gap-10 lg:gap-16 transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${i === active ? "" : "invisible opacity-0"}`}
          >
            {/* The crops leave the photo's corner watermark out. */}
            <img
              {...responsiveImage(home.image.src, "(min-width: 1152px) 910px, (min-width: 768px) 85vw, 135vw")}
              alt={home.image.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[21/10] w-full self-start rounded-2xl object-cover object-bottom md:order-last md:rounded-[28px] md:aspect-[3/4] md:object-center lg:aspect-square"
            />
            <div className="md:self-center md:text-left">
              <h3 className="font-primary text-[21px] md:text-[clamp(24px,2.8vw,38px)] leading-[1.1] tracking-tight text-balance">{home.heading}</h3>
              <p className="mx-auto mt-1.5 max-w-md text-[13.5px] leading-normal text-[#4a1c13]/75 md:mx-0 md:mt-3 md:text-[15px] md:leading-[1.7] lg:mt-4 lg:text-[16px]">{home.text}</p>

              <h4 className="sr-only text-[13px] text-[#4a1c13]/70 md:not-sr-only md:mt-6 lg:mt-8">What we plan for</h4>
              <ul className="mt-2.5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px] font-medium md:mt-2 md:block md:divide-y md:divide-[#4a1c13]/12 md:border-y md:border-[#4a1c13]/12 md:text-[15px] md:font-normal">
                {home.plansFor.map((item) => (
                  <li key={item} className="flex flex-row-reverse items-center gap-1 md:flex-row md:justify-between md:gap-4 md:py-3">
                    {item}
                    <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 md:size-[18px] text-[#ff7043]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  </li>
                ))}
              </ul>

              <div className="mt-3.5 flex items-center justify-center gap-x-4 gap-y-2 md:mt-6 md:flex-wrap md:justify-start md:gap-x-7">
                <TalkNowButton className="btn btn-primary max-md:px-4 max-md:text-[11px]">Plan My Home</TalkNowButton>
                <a
                  href={home.guide}
                  className="group inline-flex min-h-11 cursor-pointer items-center gap-2 text-[13px] font-medium whitespace-nowrap md:gap-3 md:text-[14px] transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bf4720]"
                >
                  <span>Read the full guide<span className="sr-only">: {home.name}</span></span>
                  <svg viewBox="0 0 28 12" className="h-2.5 w-6 text-[#ff7043] md:h-3 md:w-7 transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h26M22 1l5 5-5 5" /></svg>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
