import type { ReactNode } from "react";
import TalkNowButton from "./TalkNowButton";

/** "Why Bright Arena": short reasons in panels, then the numbers and a button. */
export default function WhyUs({ heading, text, reasons, stats, link }: { heading: ReactNode; text: string; reasons: { name: string; text: string; icon: string }[]; stats: [value: string, label: string][]; link: { label: string; guide: string } }) {
  return (
    <section id="why" aria-labelledby="why-h" className="mx-auto max-w-6xl scroll-mt-[86px] px-4 sm:px-8">
      <div className="rounded-3xl bg-[#4a1c13] px-4 py-7 text-[#f7f4ee] [--em:#ff7043] sm:px-10 sm:py-12 lg:rounded-[32px] lg:px-14">
      <div className="text-center lg:flex lg:items-end lg:justify-between lg:gap-10 lg:text-left">
      <h2 id="why-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
      <p className="mx-auto mt-2 max-w-xl text-[13.5px] leading-normal text-current/85 text-balance sm:mt-3 sm:text-[16px] lg:mx-0 lg:max-w-[330px] lg:pb-1">{text}</p>
      </div>
      {/* Four in one row; five as three and two; six as three and three. */}
      <ul className={`mt-5 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-4 ${reasons.length === 5 ? "lg:grid-cols-6 lg:*:col-span-2 lg:*:nth-[n+4]:col-span-3" : reasons.length === 6 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {reasons.map((r) => (
          <li key={r.name} className="rounded-2xl border border-white/20 bg-white/8 p-3.5 max-lg:last:odd:col-span-2 sm:rounded-3xl sm:p-6">
            <svg viewBox="0 0 24 24" className="size-9 rounded-xl bg-[#ff7043] p-2 text-white sm:size-11 sm:p-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={r.icon} /></svg>
            <h3 className="mt-3 font-primary text-[18px] leading-tight text-balance sm:mt-4 sm:text-[24px]">{r.name}</h3>
            <p className="mt-1 text-[12.5px] leading-normal text-current/85 text-pretty sm:mt-2.5 sm:text-[15px] sm:leading-relaxed">{r.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:mt-8 lg:justify-between">
        <dl className="flex gap-x-7 max-sm:w-full max-sm:justify-between max-sm:px-3 sm:gap-x-10">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 text-[12px] text-current/85 sm:text-[14px]">{label}</dt>
              <dd className="font-primary text-[26px] leading-none sm:text-[36px]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <a href={link.guide} className="inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#ffb199] focus-visible:outline-2 focus-visible:outline-white max-sm:order-1 sm:text-[15px]">{link.label}</a>
          <TalkNowButton className="btn btn-accent">Book a consultation</TalkNowButton>
        </div>
      </div>
      </div>
    </section>
  );
}
