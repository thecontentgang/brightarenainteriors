"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import TalkNowButton from "./TalkNowButton";

export type GuideChapter = { title: string; topics: { heading: string; text: string[] }[] };

const LINK = "min-h-11 cursor-pointer text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent) sm:text-[15px]";

/** Long read laid out like a book: a contents list and the opening lines, then every chapter once opened. All text is in the HTML either way. */
export default function CompleteGuide({ heading, summary, chapters }: { heading: ReactNode; summary: string; chapters: GuideChapter[] }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);

  // Links to #guide-<chapter> or #guide-<chapter>-<topic>, on this page or shared, open the guide at that spot.
  useEffect(() => {
    const openFromHash = () => {
      if (!/^#guide-\d+(-\d+)?$/.test(location.hash)) return;
      // Opened synchronously, so the target is at its final position when scrolled to.
      flushSync(() => setOpen(true));
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    };
    const frame = requestAnimationFrame(openFromHash);
    addEventListener("hashchange", openFromHash);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("hashchange", openFromHash);
    };
  }, []);

  // The current chapter is the one crossing a line 35-40% down the screen.
  useEffect(() => {
    if (!open || !text.current) return;
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(Number(e.target.id.slice("guide-".length)) - 1)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const chapter of text.current.children) seen.observe(chapter);
    return () => seen.disconnect();
  }, [open]);

  const close = () => {
    flushSync(() => setOpen(false));
    // Without the old hash, following the same link again still counts as a change.
    history.replaceState(null, "", location.pathname + location.search);
    section.current?.scrollIntoView();
  };

  return (
    <section ref={section} id="guide" aria-labelledby="guide-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-(--accent) sm:text-[15px]">The complete guide</p>
        <h2 id="guide-h" className="mx-auto mt-0.5 max-w-4xl font-primary text-[clamp(22px,7vw,32px)] leading-[1.1] tracking-tight text-balance sm:mt-2 sm:text-heading sm:leading-[1.05]">{heading}</h2>
        <p className="mt-1.5 text-[clamp(11.5px,3.5vw,13px)] text-current/75 sm:mt-3 sm:text-[16px]">{summary}</p>
      </div>

      <div className="mt-4 sm:mt-10 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-x-20">
        <nav id="guide-chapters" aria-label="Guide chapters" className="scroll-mt-[86px] lg:sticky lg:top-32 lg:self-start">
          <ol className="grid gap-1.5 sm:grid-cols-2 sm:gap-2.5 lg:grid-cols-1">
            {chapters.map((c, i) => (
              <li key={c.title}>
                <a
                  href={`#guide-${i + 1}`}
                  aria-current={open && i === current ? "true" : undefined}
                  className="group flex min-h-11 items-center gap-2.5 rounded-full border border-current/25 bg-current/8 px-4 py-1.5 text-[clamp(12.5px,3.7vw,14px)] leading-tight font-medium transition-colors hover:border-[#ff7043] hover:bg-[#ff7043]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) sm:min-h-12 lg:aria-[current]:border-transparent lg:aria-[current]:bg-[#f7f4ee] lg:aria-[current]:text-[#4a1c13]"
                >
                  <span className="shrink-0 font-semibold text-(--accent) lg:group-aria-[current]:text-[#bf4720]">{i + 1}</span>
                  {c.title}
                  <span className="ml-auto shrink-0 text-[11.5px] font-normal text-current/75 sm:text-[13px]">{c.topics.length} {c.topics.length === 1 ? "topic" : "topics"}</span>
                </a>
              </li>
            ))}
          </ol>
          {open && <button type="button" onClick={close} className={`${LINK} mt-3 hidden lg:block`}>Close the guide</button>}
        </nav>

        <div className="mt-5 sm:mt-10 lg:mt-0">
          <div ref={text} id="guide-text" className={open ? "" : "max-h-44 overflow-clip mask-[linear-gradient(#000_35%,transparent)] sm:max-h-64 lg:max-h-[20.5rem]"}>
            {chapters.map((c, i) => (
              <section key={c.title} id={`guide-${i + 1}`} aria-labelledby={`guide-${i + 1}-h`} className="scroll-mt-[100px] not-first:mt-12 not-first:border-t not-first:border-current/15 not-first:pt-10 sm:not-first:mt-16 sm:not-first:pt-14">
                <p className="text-[13px] font-semibold text-(--accent) sm:text-[15px]">Chapter {i + 1}</p>
                <h3 id={`guide-${i + 1}-h`} className="mt-0.5 font-primary text-[28px] leading-[1.1] tracking-tight sm:text-[40px]">{c.title}</h3>
                {c.topics.map((t, j) => (
                  <div key={t.heading} id={`guide-${i + 1}-${j + 1}`} className="scroll-mt-[100px] mt-5 max-w-[68ch] sm:mt-8 sm:not-first-of-type:mt-11">
                    <h4 className="font-primary text-[20px] leading-tight text-balance sm:text-[25px]">{t.heading}</h4>
                    {t.text.map((p) => <p key={p} className="mt-2.5 text-[15px] leading-[1.7] text-current/85 sm:mt-4 sm:text-[16.5px] sm:leading-[1.75]">{p}</p>)}
                  </div>
                ))}
                {open && (
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-10">
                    <TalkNowButton className="btn btn-accent">Get my free quote</TalkNowButton>
                    <a href="#guide-chapters" className={`${LINK} inline-flex items-center lg:hidden`}>Back to chapters</a>
                    <a href="#guide" className={`${LINK} hidden items-center lg:inline-flex`}>Back to chapters</a>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Phones and tablets have no side list, so this stays in reach while reading; it stops short of the chat button. */}
          {open && (
            <div className="sticky bottom-6 z-10 mt-8 flex w-fit divide-x divide-current/20 rounded-xl bg-[#f7f4ee] text-[13px] font-semibold text-[#4a1c13] shadow-lg lg:hidden">
              <a href="#guide-chapters" className="flex min-h-12 items-center px-4">Chapter {current + 1} of {chapters.length}</a>
              <button type="button" onClick={close} aria-label="Close the guide" className="min-h-12 cursor-pointer px-4">Close</button>
            </div>
          )}

          <div className={`mt-3 text-center sm:mt-6 lg:text-left ${open ? "max-lg:hidden lg:mt-12" : ""}`}>
            <button type="button" aria-expanded={open} aria-controls="guide-text" onClick={open ? close : () => setOpen(true)} className="btn btn-ghost">{open ? "Close the guide" : "Read the full guide"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
