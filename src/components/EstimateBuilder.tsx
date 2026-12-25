"use client";

import { useState, type ReactNode } from "react";
import TalkNowButton from "./TalkNowButton";

const PROPERTIES = { "2 BHK": 1, "3 BHK": 2, "4 BHK": 3, Villa: 4 };
const SCOPES = { Essentials: 0, "Selected rooms": 1.5, "Complete home": 3 };
const EXTRAS = { "Premium materials": 1.5, "Custom carpentry": 1, "Civil changes": 1, Appliances: 1, Automation: 1 };
const LEVELS = ["Lean", "Moderate", "Considered", "Premium"];
const MAX = 4 + 3 + 5.5;

const PILL = "flex min-h-9 cursor-pointer items-center rounded-full border border-white/30 px-3 text-[12.5px] font-medium transition-colors hover:border-[#ff7043] has-checked:border-transparent has-checked:bg-[#f7f4ee] has-checked:text-[#4a1c13] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white sm:min-h-11 sm:px-4 sm:text-[14.5px]";

/** "Cost": shows how each choice moves the estimate, as a level. No prices: the page explains why a fixed rate would mislead. */
export default function EstimateBuilder({ heading, text, quote, link }: { heading: ReactNode; text: string; quote: { title: string; items: string[] }; link: { label: string; guide: string } }) {
  const [property, setProperty] = useState<keyof typeof PROPERTIES>("2 BHK");
  const [scope, setScope] = useState<keyof typeof SCOPES>("Essentials");
  const [extras, setExtras] = useState<(keyof typeof EXTRAS)[]>([]);

  const weight = PROPERTIES[property] + SCOPES[scope] + extras.reduce((sum, e) => sum + EXTRAS[e], 0);
  const share = (weight - 1) / (MAX - 1);
  const level = LEVELS[Math.min(LEVELS.length - 1, Math.floor(share * LEVELS.length))];

  const radios = <T extends string>(legend: string, options: Record<T, number>, value: T, set: (v: T) => void) => (
    <fieldset>
      <legend className="text-[13px] font-semibold sm:text-[15px]">{legend}</legend>
      <div className="mt-1.5 flex flex-wrap gap-1.5 sm:mt-2.5 sm:gap-2">
        {(Object.keys(options) as T[]).map((o) => (
          <label key={o} className={PILL}>
            <input type="radio" name={legend} checked={o === value} onChange={() => set(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <section id="budget" aria-labelledby="budget-h" className="mx-auto max-w-6xl scroll-mt-[86px] px-4 sm:px-8">
      <div className="grid rounded-3xl bg-[#4a1c13] px-4 py-7 text-[#f7f4ee] [--em:#ff7043] sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-x-14 lg:rounded-[32px] lg:pl-14">
        <div className="text-center lg:text-left">
          <h2 id="budget-h" className="font-primary text-heading leading-[1.05] tracking-tight text-balance">{heading}</h2>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-normal text-current/85 text-balance sm:mt-4 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:text-pretty">{text}</p>
          <h3 className="mt-4 font-primary text-[18px] leading-tight sm:mt-7 sm:border-t sm:border-current/20 sm:pt-6 sm:text-[22px]">{quote.title}</h3>
          <ul className="mt-2.5 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[12.5px] font-medium sm:mt-4 sm:gap-y-2.5 sm:text-[15px] lg:justify-start">
            {quote.items.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[#ff7043]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>
                {item}
              </li>
            ))}
          </ul>
          <a href={link.guide} className="mt-1 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#ffb199] focus-visible:outline-2 focus-visible:outline-white sm:mt-4 sm:text-[15px]">{link.label}</a>
        </div>
        <div className="mt-3 grid gap-4 rounded-2xl border border-white/20 bg-white/8 p-4 sm:mt-8 sm:gap-6 sm:rounded-3xl sm:p-8 lg:mt-0">
      {radios("Property", PROPERTIES, property, setProperty)}
      {radios("Scope", SCOPES, scope, setScope)}
      <fieldset>
        <legend className="text-[13px] font-semibold sm:text-[15px]">Extras</legend>
        <div className="mt-1.5 flex flex-wrap gap-1.5 sm:mt-2.5 sm:gap-2">
          {(Object.keys(EXTRAS) as (keyof typeof EXTRAS)[]).map((o) => (
            <label key={o} className={PILL}>
              <input type="checkbox" checked={extras.includes(o)} onChange={(e) => setExtras(e.target.checked ? [...extras, o] : extras.filter((x) => x !== o))} className="sr-only" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <p className="flex items-baseline justify-between text-[13px] font-semibold sm:text-[15px]">
          Estimate level
          <output className="font-primary text-[24px] leading-none font-normal text-[#ff8a62] sm:text-[32px]">{level}</output>
        </p>
        <div aria-hidden="true" className="mt-2.5 h-2 overflow-hidden rounded-full bg-current/12">
          <div className="h-full origin-left rounded-full bg-[#ff7043] transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${0.08 + share * 0.92})` }} />
        </div>
        <div className="mt-4 flex items-center gap-2.5 max-sm:flex-col max-sm:text-center sm:mt-5 sm:gap-5">
          <TalkNowButton className="btn btn-accent shrink-0">Get my estimate</TalkNowButton>
          <p className="text-[11.5px] leading-snug text-current/85 sm:text-[13px]">Indicative only. Electrical work and site conditions are checked on the site visit.</p>
        </div>
      </div>
        </div>
      </div>
    </section>
  );
}
