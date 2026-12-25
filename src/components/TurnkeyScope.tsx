import type { ReactNode } from "react";

export interface TurnkeyProps {
  heading: ReactNode;
  text: string;
  link: { label: string; guide: string };
  scopeTitle: string;
  scope: string[];
  /** White card in place of the dark brown one. */
  light?: boolean;
}

/** "Turnkey interiors": the promise on the left, the scope on a translucent glass card on the right. */
export default function TurnkeyScope({ heading, text, link, scopeTitle, scope, light = false }: TurnkeyProps) {
  return (
    <section id="turnkey" aria-labelledby="turnkey-h" className="mx-auto mt-10 max-w-6xl scroll-mt-[86px] px-4 sm:mt-16 sm:px-8">
      <div className={`grid gap-x-14 rounded-3xl px-5 py-7 ${light ? "bg-white text-[#4a1c13] [--tick:#ff7043]" : "bg-[#4a1c13] text-white [--em:#ff7043] [--tick:#ffb199]"} sm:px-10 sm:py-12 lg:grid-cols-2 lg:rounded-[32px] lg:pl-14`}>
        <div className="text-center lg:self-center lg:text-left">
          <h2 id="turnkey-h" className="font-primary text-heading leading-[1.05] tracking-tight text-balance">{heading}</h2>
          <p className="mx-auto mt-2.5 max-w-md text-[13.5px] leading-normal text-current/85 text-balance sm:mt-4 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:text-pretty">{text}</p>
          <a href={link.guide} className="mt-1 inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-(--tick) focus-visible:outline-2 focus-visible:outline-current sm:mt-3 sm:text-[15px]">{link.label}</a>
        </div>

        <div className={`mx-auto mt-4 w-full max-w-md self-center sm:mt-8 lg:mt-0 rounded-2xl border ${light ? "border-current/10 bg-[#f7f4ee]" : "border-white/25 bg-white/10"} px-5 pt-5 pb-3 sm:rounded-3xl sm:px-8 sm:pt-8 sm:pb-6`}>
          <h3 className="font-primary text-[19px] leading-tight text-balance sm:text-[26px]">{scopeTitle}</h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-5 text-[13px] font-medium sm:mt-5 sm:gap-x-8 sm:text-[15px]">
            {scope.map((item) => (
              <li key={item} className="flex items-center justify-between border-t border-current/20 py-2 sm:py-3">
                {item}
                <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-(--tick) sm:size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m2.5 8.5 3.5 3.5L13.5 4" /></svg>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
