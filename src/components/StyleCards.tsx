"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "framer-motion";
import ArrowButtons from "@/components/ArrowButtons";
import { responsiveImage } from "@/lib/responsiveImage";

export type StyleCard = {
  tag: string;
  image: { src: string; alt: string; crop: string };
  heading: string;
  text: string;
  more: string;
  /** Link to the matching topic in CompleteGuide. */
  guide: string;
};

const HOLD_MS = 2000;
/** Where the pinned section stops, in px from the top: clear of the navbar. */
const PIN_TOP = 100;
const DESKTOP = "(min-width: 1024px)";
const EASE = "duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/**
 * "Styles & budgets": photo slices, one of them open. Slices stack on phones and stand side by side on desktop.
 * Desktop opens the next slice every two seconds. On phones and tablets the section stays pinned while scrolling opens them in turn.
 * --closed is the width of the closed slices: 100px and a 12px gap each.
 * The photo inside a slice keeps its open size (100cqw is the list's width), so opening uncovers it instead of stretching it,
 * and has a layer of its own (will-change), so it is not repainted on every frame of that.
 */
export default function StyleCards({ heading, text, styles }: { heading: ReactNode; text: string; styles: StyleCard[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const inView = useInView(section, { amount: 0.5 });
  const count = styles.length;

  useEffect(() => {
    if (!inView || held || !matchMedia(DESKTOP).matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % count), HOLD_MS);
    return () => clearTimeout(timer);
  }, [active, count, held, inView]);

  // Pinned under the navbar, or higher when the screen is too short to show the whole section.
  // clientHeight, unlike innerHeight, stays put while a phone's address bar slides in and out.
  const pinTop = useRef(PIN_TOP);
  useEffect(() => {
    const desktop = matchMedia(DESKTOP);
    let runwayHeight = 1;
    const onScroll = () => {
      if (desktop.matches) return;
      const passed = (pinTop.current - track.current!.getBoundingClientRect().top) / runwayHeight;
      setActive(Math.min(count - 1, Math.max(0, Math.floor(passed * count))));
    };
    // Measured here and not while scrolling, so that scrolling never waits for a layout.
    const measure = () => {
      if (!section.current || desktop.matches) return;
      pinTop.current = Math.min(PIN_TOP, document.documentElement.clientHeight - section.current.offsetHeight - 8);
      section.current.style.top = `${pinTop.current}px`;
      runwayHeight = runway.current!.offsetHeight;
      onScroll();
    };
    measure();
    document.fonts.ready.then(measure);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", measure);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", measure);
    };
  }, [count]);

  const open = (i: number) => {
    if (matchMedia(DESKTOP).matches) return setActive(i);
    // Where scrolling opens the slices, go to the scroll position that opens this one.
    scrollTo({ top: scrollY + track.current!.getBoundingClientRect().top - pinTop.current + ((i + 0.5) / count) * runway.current!.offsetHeight });
  };

  return (
    <div ref={track}>
    <section
      ref={section}
      id="styles"
      aria-labelledby="styles-h"
      className="mx-auto max-w-6xl scroll-mt-[86px] px-4 max-lg:sticky sm:px-8"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
    >
      <div className="text-center md:flex md:items-end md:justify-between md:text-left">
        <div>
          <h2 id="styles-h" className="font-primary text-heading leading-[1.05] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
          <p className="mt-1.5 text-[13px] text-[#4a1c13]/75 sm:mt-3 sm:text-[16px]">{text}</p>
        </div>
        <ArrowButtons items="style" onMove={(step) => open((active + step + count) % count)} className="max-md:hidden" />
      </div>

      <div className="@container mt-4 sm:mt-8" style={{ "--closed": `${(count - 1) * 112}px` } as CSSProperties}>
        <ul className="space-y-1.5 lg:flex lg:gap-3 lg:space-y-0">
          {styles.map((s, i) => {
            const isOpen = i === active;
            return (
              <li key={s.tag} className={`relative min-w-0 lg:shrink-0 lg:overflow-hidden lg:transition-[width] ${EASE} ${isOpen ? "lg:w-[calc(100cqw-var(--closed))]" : "lg:w-[100px]"}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`style-${i}`}
                  onClick={() => open(i)}
                  className={`group grid w-full items-center text-left transition-[grid-template-columns] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] lg:block ${EASE} ${isOpen ? "grid-cols-[0px_1fr]" : "cursor-pointer grid-cols-[116px_1fr] sm:grid-cols-[180px_1fr]"}`}
                >
                  <span className={`overflow-hidden font-primary text-[18px] whitespace-nowrap transition-[opacity,color] duration-300 group-hover:text-[#bf4720] sm:text-[24px] lg:absolute lg:top-[414px] lg:left-0 lg:text-[16px] ${isOpen ? "opacity-0" : ""}`}>{s.tag}</span>
                  <span className={`relative block overflow-hidden rounded-xl transition-[height] lg:h-[400px] lg:rounded-2xl ${EASE} ${isOpen ? "h-[130px] sm:h-[320px]" : "h-9 sm:h-14"}`}>
                    <span className="absolute top-1/2 left-1/2 h-[130px] w-[100cqw] -translate-1/2 overflow-hidden will-change-transform sm:h-[320px] lg:h-full lg:w-[calc(100cqw-var(--closed))]">
                      {/* `crop` zooms away from the watermark, whose corner differs by photo. */}
                      <img {...responsiveImage(s.image.src, "(min-width: 1024px) 890px, 125vw")} alt={s.image.alt} loading="lazy" decoding="async" className={`size-full object-cover ${s.image.crop}`} />
                    </span>
                  </span>
                </button>

                <div id={`style-${i}`} inert={!isOpen} className={`grid transition-[grid-template-rows,opacity] lg:w-[calc(100cqw-var(--closed))] lg:grid-rows-[1fr] ${EASE} ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden text-center lg:text-left">
                    <h3 className="mt-2.5 font-primary text-[21px] leading-tight sm:text-[30px] lg:mt-4">{s.heading}</h3>
                    <p className="mx-auto mt-1 min-h-[3em] max-w-md text-[13px] leading-normal text-[#4a1c13]/80 text-balance sm:mt-2 sm:text-[16px] lg:mx-0">{s.text}</p>
                    <a href={s.guide} className="inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] sm:text-[15px]">{s.more}</a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
    <div ref={runway} aria-hidden="true" className="lg:hidden" style={{ height: `${count * 40}svh` }} />
    </div>
  );
}
