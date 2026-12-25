import Link from "next/link";
import type { ReactNode } from "react";

const PILL = "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[14px] leading-none font-semibold sm:min-h-13 sm:px-6 sm:text-[17px]";

/** "Areas we serve": the area names as labels. Those with a page of their own are links. */
export default function AreaList({ heading, current, areas }: { heading: ReactNode; current?: string; areas: { name: string; href?: string }[] }) {
  return (
    <section id="areas" aria-labelledby="areas-h" className="mx-auto max-w-6xl scroll-mt-[86px] px-4 text-center sm:px-8">
      <h2 id="areas-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
      <ul className="mx-auto mt-5 flex max-w-4xl flex-wrap justify-center gap-2 sm:mt-9 sm:gap-3">
        {areas.map((a) => (
          <li key={a.name}>
            {a.href ? (
              <Link href={a.href} title={`Interior designer in ${a.name}`} className={`${PILL} bg-white transition-colors hover:bg-[#4a1c13] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)`}>
                {a.name}
                <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[#ff7043]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
              </Link>
            ) : (
              <span className={`${PILL} ${a.name === current ? "bg-[#4a1c13] text-white" : "bg-white"}`}>{a.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
