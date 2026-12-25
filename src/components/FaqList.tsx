import FaqJsonLd from "./FaqJsonLd";
import TalkNowButton from "./TalkNowButton";

/** "FAQ": one question open at a time (the shared `name` does that natively). Also emits the FAQ schema for what it shows. */
export default function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section id="faq" aria-labelledby="faq-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-x-20">
      <FaqJsonLd faqs={faqs} />
      <div className="text-center lg:sticky lg:top-32 lg:self-start lg:text-left">
        <p className="text-[13px] font-semibold text-[#bf4720] sm:text-[15px]">FAQ</p>
        <h2 id="faq-h" className="mt-0.5 font-primary text-[clamp(18px,6vw,32px)] leading-[1.1] tracking-tight sm:mt-2 sm:text-heading sm:leading-[1.05]">Frequently <em>Asked Questions</em></h2>
        <p className="mx-auto mt-1.5 max-w-md text-[13px] leading-normal text-[#4a1c13]/75 text-balance sm:mt-3 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:mt-5 lg:text-pretty">Still deciding? A consultation helps clarify scope before major design or execution decisions are made.</p>
        <TalkNowButton className="btn btn-primary mt-3.5 sm:mt-6 lg:mt-8">Start a consultation</TalkNowButton>
      </div>

      <div className="mt-4 divide-y divide-[#4a1c13]/15 border-y border-[#4a1c13]/15 sm:mt-10 lg:mt-0">
        {faqs.map((f) => (
          <details
            key={f.q}
            name="faq"
            className="group [interpolate-size:allow-keywords] [&::details-content]:h-0 [&::details-content]:overflow-clip [&::details-content]:transition-[height,content-visibility] [&::details-content]:duration-400 [&::details-content]:transition-discrete open:[&::details-content]:h-auto motion-reduce:[&::details-content]:transition-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-[14.5px] leading-snug font-semibold transition-colors group-open:text-[#bf4720] hover:text-[#bf4720] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bf4720] sm:py-5 sm:text-[18px] [&::-webkit-details-marker]:hidden">
              <h3>{f.q}</h3>
              <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-[#ff7043] transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none sm:size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
            </summary>
            <p className="pr-9 pb-4 text-[13.5px] leading-relaxed text-[#4a1c13]/85 sm:pb-6 sm:text-[16px] sm:leading-[1.7]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
