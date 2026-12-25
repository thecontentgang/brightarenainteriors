const SCOPE = ["Materials", "Finishes", "Furniture", "Installation", "Timelines", "Payment stages", "Exclusions", "Responsibilities"];

/** "Turnkey interiors": the promise on the left, the scope as a sheet of paper on the right. */
export default function TurnkeyScope() {
  return (
    <section id="turnkey" aria-labelledby="turnkey-h" className="mx-auto mt-10 max-w-6xl scroll-mt-[86px] px-4 sm:mt-16 sm:px-8">
      <div className="grid gap-x-14 rounded-3xl bg-[#4a1c13] px-5 pt-7 text-white sm:px-10 sm:pt-12 lg:grid-cols-2 lg:rounded-[32px] lg:pl-14">
        <div className="text-center lg:self-center lg:pb-12 lg:text-left">
          <p className="text-[13px] font-semibold text-[#ffb199] sm:text-[15px]">Turnkey interiors</p>
          <h2 id="turnkey-h" className="mt-1 font-primary text-[clamp(24px,7.6vw,32px)] leading-[1.05] tracking-tight text-balance sm:mt-2 sm:text-heading">One team from design to handover</h2>
          <p className="mx-auto mt-2.5 max-w-md text-[13.5px] leading-normal text-white/85 text-balance sm:mt-4 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:text-pretty">One point of contact for design, materials, production and installation, with every item written into the scope.</p>
          <a href="#guide-3" className="mt-1 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#ffb199] focus-visible:outline-2 focus-visible:outline-white sm:mt-3 sm:text-[15px]">Read about turnkey and our process</a>
        </div>

        {/* The sheet rises out of the panel's bottom edge, like a document being handed over. */}
        <div className="mx-auto mt-4 w-full max-w-md self-end bg-[#fffdf9] px-5 pt-5 text-[#4a1c13] sm:mt-8 sm:px-8 sm:pt-8 lg:mt-12 rounded-t-2xl pb-3 sm:pb-6">
          <h3 className="font-primary text-[19px] leading-tight text-balance sm:text-[26px]">What a turnkey scope should document</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-5 text-[13px] font-medium sm:mt-5 sm:gap-x-8 sm:text-[15px]">
            {SCOPE.map((item) => (
              <li key={item} className="flex items-center justify-between border-t border-[#4a1c13]/15 py-2 sm:py-3">
                {item}
                <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-[#ff7043] sm:size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2.5 8.5 3.5 3.5L13.5 4" /></svg>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
