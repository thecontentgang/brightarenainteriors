"use client";

import { useState } from "react";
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

const EASE = "duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/**
 * "Styles & budgets": six photo slices, one of them open. Slices stack on phones and stand side by side on desktop.
 * The photo inside a slice keeps its open size (100cqw is the list's width), so opening uncovers it instead of stretching it.
 */
export default function StyleCards({ styles }: { styles: StyleCard[] }) {
  const [active, setActive] = useState(0);

  return (
    <section id="styles" aria-labelledby="styles-h" className="mx-auto mt-16 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-[#bf4720] sm:text-[15px]">Styles &amp; budgets</p>
        <h2 id="styles-h" className="mt-0.5 font-primary text-[clamp(22px,6.8vw,32px)] leading-[1.05] tracking-tight text-balance sm:mt-2 sm:text-heading sm:leading-[1.05]">From warm modern to quiet luxury</h2>
        <p className="mt-1.5 text-[13px] text-[#4a1c13]/75 sm:mt-3 sm:text-[16px]">Every style can be planned at the right budget.</p>
      </div>

      <div className="@container mt-4 sm:mt-8">
        <ul className="space-y-1.5 lg:flex lg:gap-3 lg:space-y-0">
          {styles.map((s, i) => {
            const open = i === active;
            return (
              <li key={s.tag} className={`relative min-w-0 lg:shrink-0 lg:overflow-hidden lg:transition-[width] ${EASE} ${open ? "lg:w-[calc(100cqw-560px)]" : "lg:w-[100px]"}`}>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`style-${i}`}
                  onClick={() => setActive(i)}
                  className={`group grid w-full items-center text-left transition-[grid-template-columns] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] lg:block ${EASE} ${open ? "grid-cols-[0px_1fr]" : "cursor-pointer grid-cols-[116px_1fr] sm:grid-cols-[180px_1fr]"}`}
                >
                  <span className={`overflow-hidden font-primary text-[18px] whitespace-nowrap transition-[opacity,color] duration-300 group-hover:text-[#bf4720] sm:text-[24px] lg:absolute lg:top-[414px] lg:left-0 lg:text-[16px] ${open ? "opacity-0" : ""}`}>{s.tag}</span>
                  <span className={`relative block overflow-hidden rounded-xl transition-[height] lg:h-[400px] lg:rounded-2xl ${EASE} ${open ? "h-[130px] sm:h-[320px]" : "h-9 sm:h-14"}`}>
                    <span className="absolute top-1/2 left-1/2 h-[130px] w-[100cqw] -translate-1/2 overflow-hidden sm:h-[320px] lg:h-full lg:w-[calc(100cqw-560px)]">
                      {/* `crop` zooms away from the watermark, whose corner differs by photo. */}
                      <img {...responsiveImage(s.image.src, "(min-width: 1024px) 890px, 125vw")} alt={s.image.alt} loading="lazy" decoding="async" className={`size-full object-cover ${s.image.crop}`} />
                    </span>
                  </span>
                </button>

                <div id={`style-${i}`} inert={!open} className={`grid transition-[grid-template-rows,opacity] lg:w-[calc(100cqw-560px)] lg:grid-rows-[1fr] ${EASE} ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden text-center lg:text-left">
                    <h3 className="mt-2.5 font-primary text-[21px] leading-tight sm:text-[30px] lg:mt-4">{s.heading}</h3>
                    <p className="mx-auto mt-1 max-w-md text-[13px] leading-normal text-[#4a1c13]/80 text-balance sm:mt-2 sm:text-[16px] lg:mx-0">{s.text}</p>
                    <a href={s.guide} className="inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] sm:text-[15px]">{s.more}</a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
