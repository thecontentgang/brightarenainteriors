"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { responsiveImage } from "@/lib/responsiveImage";
import type { Project } from "@/views/data/ProjectsData";

type ShowcaseProject = Pick<Project, "slug" | "title" | "shortDescription" | "heroImage">;

const HOLD_MS = 3200;

// Where a card sits by its distance from the front: front, two waiting behind it, just left, and out of sight at the back.
const FRONT = "z-30";
const WAITING = ["z-20 translate-x-[13%] rotate-3 scale-92", "z-10 translate-x-[25%] rotate-6 scale-84"];
const LEFT = "z-40 -translate-x-[115%] -rotate-12 opacity-0 md:-translate-x-[40%]";
const HIDDEN = "z-0 translate-x-[32%] rotate-6 scale-75 opacity-0";

/** "Portfolio": a deck of project cards. The front card flies off, the next one comes forward, in an endless loop. */
export default function ProjectsShowcase({ projects }: { projects: ShowcaseProject[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const deck = useRef<HTMLDivElement>(null);
  const touch = useRef({ x: 0, y: 0 });
  const count = projects.length;

  useEffect(() => {
    if (!deck.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    seen.observe(deck.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || held) return;
    const timer = setTimeout(() => setActive((active + 1) % count), HOLD_MS);
    return () => clearTimeout(timer);
  }, [active, count, held, inView]);

  const place = (i: number) => {
    const distance = (i - active + count) % count;
    if (distance === 0) return FRONT;
    if (distance === count - 1) return LEFT;
    return WAITING[distance - 1] ?? HIDDEN;
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-h"
      className="mt-16 scroll-mt-[86px] overflow-x-clip sm:mt-24"
      onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
    >
      <div className="mx-auto grid max-w-6xl justify-items-center px-4 text-center sm:px-8 md:grid-cols-2 md:grid-rows-[auto_auto_auto] md:content-center md:justify-items-start md:gap-x-10 md:text-left lg:gap-x-20">
        <div>
          <p className="text-[13px] font-semibold text-[#bf4720] sm:text-[15px]">Portfolio</p>
          <h2 id="projects-h" className="mt-0.5 font-primary text-[clamp(18px,6.6vw,32px)] leading-[1.1] tracking-tight sm:mt-2 sm:text-heading sm:leading-[1.05]">Homes we have handed over</h2>
        </div>

        <div
          ref={deck}
          className="relative mt-5 aspect-[4/5] w-[min(70vw,280px)] -translate-x-[4%] touch-pan-y md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0 md:aspect-square md:w-[84%] md:max-w-[440px] md:translate-x-0 md:self-center"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
          onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) setActive((active + (dx < 0 ? 1 : count - 1)) % count);
          }}
        >
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/portfolio/${p.slug}/`}
              inert={i !== active}
              className={`group absolute inset-0 overflow-hidden rounded-3xl rounded-bl-none bg-[#f7f4ee] text-left transition-[translate,rotate,scale,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] motion-reduce:transition-none ${place(i)}`}
            >
              {/* The zoom keeps the watermark and the blank strips in some photos outside the card. */}
              <img {...responsiveImage(p.heroImage, "(min-width: 768px) 980px, 640px")} alt={`${p.title} project by Bright Arena Interiors`} loading="lazy" className="size-full scale-125 object-cover" />
              <span className="absolute bottom-0 left-0 rounded-tr-2xl bg-[#f7f4ee] pr-4 pt-2">
                <span className="block text-[15px] font-medium leading-tight transition-colors group-hover:text-[#bf4720] md:text-[17px]">{p.title}</span>
                <span className="mt-0.5 block text-[12px] leading-tight text-[#4a1c13]/75 md:text-[13px]">{p.shortDescription}</span>
              </span>
            </Link>
          ))}
        </div>

        {/* Thin lines on phones, project names from tablet up. */}
        <ul className="mt-2 flex md:mt-6 md:block">
          {projects.map((p, i) => (
            <li key={p.slug}>
              <button type="button" onClick={() => setActive(i)} aria-current={i === active} className="group flex h-8 cursor-pointer items-center px-1 focus-visible:outline-2 focus-visible:outline-[#bf4720] md:h-9 md:gap-3 md:px-0">
                <span aria-hidden="true" className={`h-[3px] rounded-full transition-all duration-500 motion-reduce:transition-none md:h-px ${i === active ? "w-7 bg-[#ff7043] md:w-10" : "w-4 bg-[#4a1c13]/25 md:w-4"}`} />
                <span className={`sr-only text-[15px] transition-colors group-hover:text-[#bf4720] md:not-sr-only lg:text-[16px] ${i === active ? "font-medium" : "text-[#4a1c13]/70"}`}>{p.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <Link href="/portfolio/" className="btn btn-primary mt-2 w-fit md:mt-5">Full portfolio</Link>
      </div>
    </section>
  );
}
