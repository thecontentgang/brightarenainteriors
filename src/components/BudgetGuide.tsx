import type { ReactNode } from "react";

export interface BudgetProps {
  heading: ReactNode;
  text: string;
  factors: { name: string; icon: string }[];
  quote: { title: string; text: string; rows: [string, string][] };
  link: { label: string; guide: string };
}

const icon = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/** "Cost & budget": what moves the price, and what a good quotation lists. */
export default function BudgetGuide({ heading, text, factors, quote, link }: BudgetProps) {
  return (
    <section id="budget" aria-labelledby="budget-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <h2 id="budget-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
        <p className="mt-2 text-[13px] leading-normal text-current/75 text-balance sm:mt-3 sm:text-[16px]">{text}</p>
      </div>

      <div className="mt-6 grid gap-6 sm:mt-9 sm:gap-8 lg:grid-cols-2 lg:gap-14">
        <ul className="grid grid-cols-3 gap-y-5 text-center text-[12px] font-medium sm:gap-y-7 sm:text-[15px] lg:content-between lg:py-3 lg:text-[16px]">
          {factors.map((f) => (
            <li key={f.name} className="grid justify-items-center gap-1.5 sm:gap-2.5">
              <svg {...icon} strokeWidth="1.25" className="size-7 text-(--accent) sm:size-9 lg:size-12"><path d={f.icon} /></svg>
              {f.name}
            </li>
          ))}
        </ul>

        <div className="rounded-2xl bg-white px-4 py-5 text-[#4a1c13] sm:rounded-3xl sm:p-8">
          <h3 className="font-primary text-[20px] leading-tight sm:text-[28px]">{quote.title}</h3>
          <p className="mt-1 text-[11.5px] tracking-tight text-current/75 sm:mt-1.5 sm:text-[15px] sm:tracking-normal">{quote.text}</p>
          <dl className="mt-3 divide-y divide-current/12 text-[13px] sm:mt-4 sm:text-[16px]">
            {quote.rows.map(([item, state]) => (
              <div key={item} className="flex items-center gap-2 py-2 sm:gap-3 sm:py-3">
                <svg {...icon} strokeWidth="3" className="size-4 shrink-0 rounded-full bg-[#ff7043] p-[3px] text-white sm:size-5 sm:p-1"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                <dt className="font-semibold">{item}</dt>
                <dd className="ml-auto text-right text-current/80">{state}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="text-center">
        <a href={link.guide} className="mt-3 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent) sm:mt-5 sm:text-[15px]">{link.label}</a>
      </div>
    </section>
  );
}
