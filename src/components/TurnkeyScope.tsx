const SCOPE = ["Materials", "Finishes", "Furniture", "Installation", "Timelines", "Payment stages", "Exclusions", "Responsibilities"];

/** "Turnkey interiors": the promise on the left, the scope on a pane of frosted glass on the right. */
export default function TurnkeyScope() {
  return (
    <section id="turnkey" aria-labelledby="turnkey-h" className="mx-auto mt-10 max-w-6xl scroll-mt-[86px] px-4 sm:mt-16 sm:px-8">
      <div className="grid gap-x-14 rounded-3xl bg-[#4a1c13] px-5 py-7 text-white [--em:#ff7043] sm:px-10 sm:py-12 lg:grid-cols-2 lg:rounded-[32px] lg:pl-14">
        <div className="text-center lg:self-center lg:text-left">
          <p className="text-[13px] font-semibold text-[#ffb199] sm:text-[15px]">Turnkey interiors</p>
          <h2 id="turnkey-h" className="mt-1 font-primary text-[clamp(24px,7.6vw,32px)] leading-[1.05] tracking-tight text-balance sm:mt-2 sm:text-heading">One team from <em>design to handover</em></h2>
          <p className="mx-auto mt-2.5 max-w-md text-[13.5px] leading-normal text-white/85 text-balance sm:mt-4 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:text-pretty">One point of contact for design, materials, production and installation, with every item written into the scope.</p>
          <a href="#guide-3" className="mt-1 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#ffb199] focus-visible:outline-2 focus-visible:outline-white sm:mt-3 sm:text-[15px]">Read about turnkey and our process</a>
        </div>

        <div className="relative mx-auto mt-4 w-full max-w-md self-center sm:mt-8 lg:mt-0">
          {/* Something for the glass to blur. */}
          <span aria-hidden="true" className="absolute -top-5 -right-4 size-32 rounded-full bg-[#bf4720] sm:-top-8 sm:-right-8 sm:size-48" />
          <span aria-hidden="true" className="absolute -bottom-4 -left-4 size-24 rounded-full bg-[#bf4720] sm:-bottom-7 sm:-left-8 sm:size-36" />
          <div className="relative rounded-2xl border border-white/25 bg-white/10 px-5 pt-5 pb-3 backdrop-blur-xl sm:rounded-3xl sm:px-8 sm:pt-8 sm:pb-6">
            <h3 className="font-primary text-[19px] leading-tight text-balance sm:text-[26px]">What a turnkey scope should document</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-5 text-[13px] font-medium sm:mt-5 sm:gap-x-8 sm:text-[15px]">
              {SCOPE.map((item) => (
                <li key={item} className="flex items-center justify-between border-t border-white/20 py-2 sm:py-3">
                  {item}
                  <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-[#ffb199] sm:size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2.5 8.5 3.5 3.5L13.5 4" /></svg>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
