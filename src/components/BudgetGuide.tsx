const FACTORS = [
  { name: "Property size", icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6" },
  { name: "Scope", icon: "M6 4h12v17H6zM9 2h6v4H9zM9 11h6M9 15h6" },
  { name: "Materials", icon: "M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5" },
  { name: "Customisation", icon: "M3 7h10M17 7h4M15 5v4M3 17h4M11 17h10M9 15v4" },
  { name: "Hardware", icon: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6" },
  { name: "Furniture", icon: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 11a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v7H3zM5 18v2M19 18v2" },
  { name: "Lighting", icon: "M12 2v6M5 15a7 7 0 0 1 14 0zM10 18a2 2 0 0 0 4 0" },
  { name: "Electrical work", icon: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5" },
  { name: "Execution", icon: "M13 4l7 7-3 3-7-7zM11.5 9.5 4 17l3 3 7.5-7.5" },
];

const QUOTATION = [
  ["Material brands or grades", "identified"],
  ["Quantities", "listed"],
  ["Hardware & finishes", "specified"],
  ["Installation", "included or not"],
  ["Exclusions", "stated upfront"],
];

const icon = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

/** "Cost & budget": what moves the price, and what a good quotation lists. */
export default function BudgetGuide() {
  return (
    <section id="budget" aria-labelledby="budget-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-(--accent) sm:text-[15px]">Cost &amp; budget</p>
        <h2 id="budget-h" className="mt-0.5 font-primary text-[clamp(16px,5.2vw,32px)] leading-[1.1] tracking-tight sm:mt-2 sm:text-heading sm:leading-[1.05]">What decides <em>your interior budget</em></h2>
        <p className="mt-1 text-[13px] leading-snug text-current/75 text-balance sm:mt-3 sm:text-[16px]">There is no single price. These are the factors that shape your quotation.</p>
      </div>

      <div className="mt-3 grid gap-3 sm:mt-9 sm:gap-8 lg:grid-cols-2 lg:gap-14">
        <ul className="grid grid-cols-3 gap-y-1.5 text-center text-[12px] font-medium sm:gap-y-7 sm:text-[15px] lg:content-between lg:py-3 lg:text-[16px]">
          {FACTORS.map((f) => (
            <li key={f.name} className="grid justify-items-center gap-0.5 sm:gap-2.5">
              <svg {...icon} strokeWidth="1.25" className="size-5.5 text-(--accent) sm:size-9 lg:size-12"><path d={f.icon} /></svg>
              {f.name}
            </li>
          ))}
        </ul>

        <div className="rounded-2xl bg-white px-4 py-3 text-[#4a1c13] sm:rounded-3xl sm:p-8">
          <h3 className="font-primary text-[20px] leading-tight sm:text-[28px]">A good quotation shows</h3>
          <p className="mt-0.5 text-[11.5px] tracking-tight text-current/75 sm:mt-1.5 sm:text-[15px] sm:tracking-normal">Compare quotes on what they include, not just the total.</p>
          <dl className="mt-1.5 divide-y divide-current/12 text-[13px] sm:mt-4 sm:text-[16px]">
            {QUOTATION.map(([item, state]) => (
              <div key={item} className="flex items-center gap-2 py-[3px] sm:gap-3 sm:py-3">
                <svg {...icon} strokeWidth="3" className="size-4 shrink-0 rounded-full bg-[#ff7043] p-[3px] text-white sm:size-5 sm:p-1"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                <dt className="font-semibold">{item}</dt>
                <dd className="ml-auto text-right text-current/80">{state}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="text-center">
        <a href="#guide-4" className="mt-0.5 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent) sm:mt-5 sm:text-[15px]">Full cost and budget guide</a>
      </div>
    </section>
  );
}
