"use client";

import { useState } from "react";
import TalkNowButton from "./TalkNowButton";

const ROUND = "grid size-11 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white";

/** Beside the questions on wide screens, after them on smaller ones. */
const HelpCard = ({ whatsapp, className }: { whatsapp: string; className: string }) => (
  <div className={`rounded-2xl bg-[#4a1c13] p-5 text-left text-white sm:rounded-3xl sm:p-7 ${className}`}>
    <h3 className="font-primary text-[20px] leading-tight sm:text-[24px]">Still have a question?</h3>
    <p className="mt-1 text-[13px] text-white/85 sm:text-[15px]">Ask us about your floor plan directly.</p>
    <div className="mt-3.5 flex items-center gap-2.5 sm:mt-5">
      <TalkNowButton className="btn btn-accent">Ask an expert</TalkNowButton>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Ask on WhatsApp" className={ROUND}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.5 20.500 5 16a8.500 8.500 0 1 1 3.200 3.100zM9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.700-2.200-1.200-1 .9a5 5 0 0 1-2.300-2.300l.9-1-1.200-2.200z" /></svg>
      </a>
      <a href="tel:+918978222980" aria-label="Call +91 8978 222 980" className={ROUND}>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>
      </a>
    </div>
  </div>
);

/** "FAQ": one question open at a time (the shared `name` does that natively). The page emits the FAQ schema (FaqJsonLd). */
export default function FaqList({ text, faqs, topics, whatsapp }: {
  text: string;
  faqs: { q: string; a: string }[];
  /** Filter buttons: the positions in `faqs` of each topic's questions. */
  topics?: Record<string, number[]>;
  /** WhatsApp link; adds the "Still have a question?" card. */
  whatsapp?: string;
}) {
  const [topic, setTopic] = useState("All");
  const filters: Record<string, number[]> | undefined = topics && { All: faqs.map((_, i) => i), ...topics };
  return (
    <section id="faq" aria-labelledby="faq-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-x-20">
      <div className="text-center lg:sticky lg:top-32 lg:self-start lg:text-left">
        <h2 id="faq-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">Frequently <em>Asked Questions</em></h2>
        <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-normal text-[#4a1c13]/75 text-balance sm:mt-3 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:mt-5 lg:text-pretty">{text}</p>
        {filters && (
          <div role="group" aria-label="Filter the questions" className="mt-3 flex flex-wrap justify-center gap-1.5 sm:mt-6 sm:gap-2 lg:justify-start">
            {Object.entries(filters).map(([name, list]) => (
              <button key={name} type="button" aria-pressed={name === topic} onClick={() => setTopic(name)} className="flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full border border-current/20 bg-white px-3 text-[12.5px] font-semibold transition-colors hover:border-[#ff7043] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bf4720] aria-pressed:border-transparent aria-pressed:bg-[#4a1c13] aria-pressed:text-white sm:text-[14px]">
                {name}
                <span className="font-normal opacity-75">{list.length}</span>
              </button>
            ))}
          </div>
        )}
        {whatsapp && <HelpCard whatsapp={whatsapp} className="mt-6 max-lg:hidden" />}
      </div>

      <div className="mt-4 divide-y divide-[#4a1c13]/15 border-y border-[#4a1c13]/15 sm:mt-10 lg:mt-0">
        {faqs.map((f, i) => (
          <details
            key={f.q}
            name="faq"
            hidden={filters && !filters[topic].includes(i)}
            className="group [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:duration-400 [&::details-content]:transition-discrete open:[&::details-content]:h-auto motion-reduce:[&::details-content]:transition-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-[14.5px] leading-snug font-semibold transition-colors group-open:text-[#bf4720] hover:text-[#bf4720] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] sm:py-5 sm:text-[18px] [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-[#ff7043] transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none sm:size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </summary>
            <div className="grid gap-2.5 pr-9 pb-4 text-[13.5px] leading-relaxed text-[#4a1c13]/85 sm:gap-4 sm:pb-6 sm:text-[16px] sm:leading-[1.7]">
              {f.a.split("\n").map((p) => <p key={p}>{p}</p>)}
            </div>
          </details>
        ))}
      </div>

      {whatsapp
        ? <HelpCard whatsapp={whatsapp} className="mt-5 sm:mt-10 lg:hidden" />
        : (
          <div className="mt-6 text-center sm:mt-10 lg:col-start-2 lg:text-left">
            <TalkNowButton className="btn btn-primary">Start a consultation</TalkNowButton>
          </div>
        )}
    </section>
  );
}
