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

/** "Cost & budget": what moves the price, what a good quotation lists, and what to settle first. */
export default function BudgetGuide() {
  return (
    <section id="budget" aria-labelledby="budget-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-[#bf4720] sm:text-[15px]">Cost &amp; budget</p>
        <h2 id="budget-h" className="mt-0.5 font-primary text-[clamp(16px,5.2vw,32px)] leading-[1.1] tracking-tight sm:mt-2 sm:text-heading sm:leading-[1.05]">What decides your interior budget</h2>
        <p className="mt-1 text-[13px] leading-snug text-[#4a1c13]/75 text-balance sm:mt-3 sm:text-[16px]">There is no single price. These are the factors that shape your quotation.</p>
      </div>

      <div className="mt-3 grid gap-3 sm:mt-9 sm:gap-8 lg:grid-cols-2 lg:gap-14">
        <ul className="grid grid-cols-3 gap-y-1.5 text-center text-[12px] font-medium sm:gap-y-7 sm:text-[15px] lg:content-between lg:py-3 lg:text-[16px]">
          {FACTORS.map((f) => (
            <li key={f.name} className="grid justify-items-center gap-0.5 sm:gap-2.5">
              <svg {...icon} strokeWidth="1.25" className="size-5.5 text-[#bf4720] sm:size-9 lg:size-12"><path d={f.icon} /></svg>
              {f.name}
            </li>
          ))}
        </ul>

        <div className="rounded-2xl bg-white px-4 py-3 sm:rounded-3xl sm:p-8">
          <h3 className="font-primary text-[20px] leading-tight sm:text-[28px]">A good quotation shows</h3>
          <p className="mt-0.5 text-[11.5px] tracking-tight text-[#4a1c13]/75 sm:mt-1.5 sm:text-[15px] sm:tracking-normal">Compare quotes on what they include, not just the total.</p>
          <dl className="mt-1.5 divide-y divide-[#4a1c13]/12 text-[13px] sm:mt-4 sm:text-[16px]">
            {QUOTATION.map(([item, state]) => (
              <div key={item} className="flex items-center gap-2 py-[3px] sm:gap-3 sm:py-3">
                <svg {...icon} strokeWidth="3" className="size-4 shrink-0 rounded-full bg-[#ff7043] p-[3px] text-white sm:size-5 sm:p-1"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                <dt className="font-semibold">{item}</dt>
                <dd className="ml-auto text-right text-[#4a1c13]/80">{state}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Solid is settled; the dashed outline can still move. */}
      <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-5">
        <div className="rounded-2xl bg-[#4a1c13] px-3 py-2.5 text-white sm:flex sm:gap-5 sm:rounded-3xl sm:p-7">
          <svg {...icon} strokeWidth="1.25" className="hidden size-9 shrink-0 text-[#ffb199] sm:block"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 14.5v2" /></svg>
          <div>
            <h3 className="font-primary text-[clamp(16px,4.8vw,18px)] leading-tight sm:text-[24px]">Decide early</h3>
            <p className="mt-1 text-[12px] leading-snug text-white/85 sm:mt-2 sm:text-[15px] sm:leading-normal">Kitchens, wardrobes, electrical work and high-use surfaces are expensive to change later.</p>
          </div>
        </div>
        <div className="rounded-2xl border-2 border-dashed border-[#ff7043]/70 px-2.5 py-2 sm:flex sm:gap-5 sm:rounded-3xl sm:p-7">
          <svg {...icon} strokeWidth="1.25" className="hidden size-9 shrink-0 text-[#bf4720] sm:block"><path d="M4 9h15M15 5l4 4-4 4M20 16H5M9 12l-4 4 4 4" /></svg>
          <div>
            <h3 className="font-primary text-[clamp(16px,4.8vw,18px)] leading-tight sm:text-[24px]">Keep flexible</h3>
            <p className="mt-1 text-[12px] leading-snug text-[#4a1c13]/80 sm:mt-2 sm:text-[15px] sm:leading-normal">Decorative elements can be simplified or introduced later.</p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <a href="#guide-4" className="mt-0.5 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:outline-[#bf4720] sm:mt-5 sm:text-[15px]">Full cost and budget guide</a>
      </div>
    </section>
  );
}
