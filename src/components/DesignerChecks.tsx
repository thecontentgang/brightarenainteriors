"use client";

import { useState, type ReactNode } from "react";
import TalkNowButton from "./TalkNowButton";

/** "How to choose": a checklist to tick off while comparing designers. All text is in the server HTML. */
export default function DesignerChecks({ heading, text, checks, link }: { heading: ReactNode; text: string; checks: { name: string; text: string }[]; link: { label: string; guide: string } }) {
  const [passed, setPassed] = useState<string[]>([]);
  return (
    <section id="checks" aria-labelledby="checks-h" className="mx-auto max-w-6xl scroll-mt-[86px] px-4 sm:px-8 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14">
      <div className="text-center lg:sticky lg:top-32 lg:self-start lg:text-left">
        <h2 id="checks-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-normal text-current/80 text-balance sm:mt-4 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:text-pretty">{text}</p>
        <a href={link.guide} className="mt-1 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent) sm:mt-3 sm:text-[15px]">{link.label}</a>
      </div>

      <div className="mt-3 overflow-hidden rounded-3xl bg-white sm:mt-8 lg:mt-0 lg:rounded-[32px]">
        <ul className="divide-y divide-current/12 px-4 sm:px-8">
          {checks.map((c) => (
            <li key={c.name}>
              <label className="group flex cursor-pointer gap-3 py-3 sm:gap-5 sm:py-5">
                <input type="checkbox" checked={passed.includes(c.name)} onChange={(e) => setPassed(e.target.checked ? [...passed, c.name] : passed.filter((n) => n !== c.name))} className="peer sr-only" />
                <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 border-[#4a1c13]/35 text-transparent transition-colors group-hover:border-[#ff7043] peer-checked:border-[#ff7043] peer-checked:bg-[#ff7043] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--accent) sm:size-7">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                </span>
                <span>
                  <span className="block font-primary text-[18px] leading-tight sm:text-[23px]">{c.name}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-normal text-current/80 text-pretty sm:mt-1.5 sm:text-[15px] sm:leading-relaxed">{c.text}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-4 bg-[#4a1c13] px-4 py-3.5 text-white sm:px-8 sm:py-5">
          <p aria-live="polite" className="text-[13px] font-semibold sm:text-[16px]">
            <span className="mr-1.5 whitespace-nowrap font-primary text-[24px] leading-none font-normal text-[#ff8a62] sm:text-[32px]">{passed.length} of {checks.length}</span>{" "}
            passed
          </p>
          <TalkNowButton className="btn btn-accent shrink-0">Ask us</TalkNowButton>
        </div>
      </div>
    </section>
  );
}
