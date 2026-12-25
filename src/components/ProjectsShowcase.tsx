"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import ArrowButtons from "@/components/ArrowButtons";
import { responsiveImage } from "@/lib/responsiveImage";
import type { Project } from "@/views/data/ProjectsData";

export type ShowcaseProject = Pick<Project, "slug" | "title" | "shortDescription" | "heroImage">;

const HOLD_MS = 3200;

/**
 * "Portfolio": an endless row of project cards running off the right edge, sized so half of the last one shows.
 * The list is there twice; a finished move past either copy lands on the same card in the other one.
 */
export default function ProjectsShowcase({ heading, projects }: { heading: ReactNode; projects: ShowcaseProject[] }) {
  const row = useRef<HTMLUListElement>(null);
  const [held, setHeld] = useState(false);
  const [presses, setPresses] = useState(0);
  const inView = useInView(row, { amount: 0.5 });

  const sizes = () => {
    const cards = row.current!.children as HTMLCollectionOf<HTMLElement>;
    return { card: cards[1].offsetLeft - cards[0].offsetLeft, list: cards[projects.length].offsetLeft - cards[0].offsetLeft };
  };
  const loop = () => {
    const el = row.current!;
    const { list } = sizes();
    if (el.scrollLeft < 1) el.scrollTo({ left: list, behavior: "instant" });
    else if (el.scrollLeft > list + 1) el.scrollTo({ left: el.scrollLeft - list, behavior: "instant" });
  };
  // A pause in scrolling stands in for `scrollend`, which older iPhones lack and Lenis blocks.
  const pause = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touching = useRef(false);
  const loopOncePaused = () => {
    clearTimeout(pause.current);
    pause.current = setTimeout(() => { if (row.current && !touching.current) loop(); }, 120);
  };
  const touch = (on: boolean) => {
    touching.current = on;
    setHeld(on);
    if (!on) loopOncePaused();
  };
  const move = useCallback((step: 1 | -1) => {
    const el = row.current!;
    const { card } = sizes();
    const at = Math.round(el.scrollLeft / card);
    const from = at > projects.length ? at - projects.length : step < 0 && at === 0 ? projects.length : at;
    if (from !== at) el.scrollTo({ left: from * card, behavior: "instant" });
    el.scrollTo({ left: (from + step) * card, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [projects.length]);

  useEffect(() => {
    if (!inView || held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => move(1), HOLD_MS);
    return () => clearInterval(timer);
  }, [held, inView, move, presses]); // an arrow press restarts the wait

  return (
    <section
      id="projects"
      aria-labelledby="projects-h"
      className="@container mt-16 scroll-mt-[86px] px-0! sm:mt-24"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onTouchStart={() => touch(true)}
      onTouchEnd={() => touch(false)}
      onTouchCancel={() => touch(false)}
      onFocus={(e) => setHeld(e.target.matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
    >
      {/* --edge lines the row up with the page's content column. */}
      <div className="relative grid justify-items-center gap-y-4 [--edge:max(12px,calc(50cqw-544px))] sm:gap-y-8 sm:[--edge:max(32px,calc(50cqw-544px))] md:grid-cols-[1fr_auto] md:items-end">
        <div className="px-(--edge) text-center md:justify-self-start md:pr-0 md:text-left">
          <h2 id="projects-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
        </div>

        <ul
          ref={row}
          onScroll={loopOncePaused}
          className="flex w-full snap-x snap-mandatory scroll-px-(--edge) gap-3 overflow-x-auto px-(--edge) [--fit:1.5] [scrollbar-width:none] sm:gap-4 sm:[--fit:2.5] md:col-span-2 md:row-start-2 lg:[--fit:3.5] [&::-webkit-scrollbar]:hidden"
        >
          {[...projects, ...projects].map((p, i) => {
            const repeat = i >= projects.length;
            return (
              <li key={i} aria-hidden={repeat || undefined} className="w-[calc((100cqw-var(--edge)-(var(--fit)-0.5)*1rem)/var(--fit))] shrink-0 snap-start sm:even:mt-9">
                <Link
                  href={`/portfolio/${p.slug}/`}
                  tabIndex={repeat ? -1 : undefined}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-3xl text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
                >
                  {/* The zoom keeps the black strips of some photos outside the card; the portrait crop already loses the corner watermark. */}
                  <img {...responsiveImage(p.heroImage, "(min-width: 1024px) 900px, 640px")} alt={`${p.title} project by Bright Arena Interiors`} loading="lazy" draggable={false} className="size-full scale-125 object-cover transition-transform duration-700 group-hover:scale-130 motion-reduce:transition-none" />
                  <span className="absolute inset-0 bg-linear-to-b from-transparent from-55% to-[#2a110b]/85" />
                  <span className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
                    <span className="block text-[11.5px] leading-tight text-white/90 sm:text-[13px]">{p.shortDescription}</span>
                    <span className="mt-1 block font-primary text-[21px] leading-[1.1] sm:text-[27px]">{p.title}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3 px-(--edge) max-md:contents md:col-start-2 md:row-start-1 md:pl-0">
          {/* On phones the arrows sit over the left and right edge of the card row, which is the grid's second row. */}
          <ArrowButtons
            items="project"
            onMove={(step) => { move(step); setPresses(presses + 1); }}
            className="max-md:pointer-events-none max-md:absolute max-md:inset-x-2 max-md:inset-y-0 max-md:row-[2/3] max-md:items-center max-md:justify-between max-md:*:pointer-events-auto max-md:*:w-11 max-md:*:border-transparent max-md:*:bg-[#f7f4ee] max-md:*:shadow-md"
          />
          <Link href="/portfolio/" className="btn btn-accent">Full portfolio</Link>
        </div>
      </div>
    </section>
  );
}
