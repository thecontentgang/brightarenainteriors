import Link from "next/link";
import type { ReactNode } from "react";

/** Where each area sits on the drawing, in percent. Rough directions only, not to scale. */
const SPOTS = {
  Hafeezpet: [30, 9],
  Kondapur: [28, 27],
  Kothaguda: [58, 17],
  Whitefields: [50, 33],
  "HITEC City": [54, 48],
  Madhapur: [82, 40],
  "Kavuri Hills": [82, 57],
  "Jubilee Hills": [80, 79],
  Gachibowli: [28, 57],
  Nanakramguda: [50, 68],
  "Financial District": [20, 76],
  Kokapet: [13, 89],
} satisfies Record<string, [number, number]>;

export type AreaName = keyof typeof SPOTS;

/** "Areas we serve": this area and its neighbours as a list and on a drawn map, with the studio's address. */
export default function AreasMap({ heading, text, current, areas, whatsapp }: { heading: ReactNode; text: string; current: AreaName; areas: { name: AreaName; note: string; href?: string }[]; whatsapp: string }) {
  return (
    <section id="areas" aria-labelledby="areas-h" className="mx-auto max-w-6xl scroll-mt-[86px] px-4 sm:px-8 lg:grid lg:grid-cols-2 lg:gap-x-16">
      <div>
        <div className="text-center lg:text-left">
          <h2 id="areas-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
          <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-normal text-current/80 text-balance sm:mt-3 sm:text-[16px] lg:mx-0 lg:text-pretty">{text}</p>
        </div>
        <ul className="mt-4 divide-y divide-current/15 border-y border-current/15 sm:mt-8">
          {areas.map((a, i) => {
            const row = (
              <>
                <span aria-hidden="true" className="w-6 shrink-0 font-primary text-[17px] text-(--accent) sm:w-8 sm:text-[20px]">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-primary text-[18px] leading-tight sm:text-[22px]">{a.name}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-current/80 sm:text-[14.5px]">{a.note}</span>
                </span>
                {a.name === current && <span className="ml-auto shrink-0 rounded-full bg-[#4a1c13] px-3 py-1.5 text-[11.5px] leading-none font-semibold text-white sm:text-[13px]">You are here</span>}
                {a.href && <svg viewBox="0 0 24 24" className="ml-auto size-5 shrink-0 text-[#ff7043] transition-transform group-hover:translate-x-1 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>}
              </>
            );
            const cls = "flex min-h-11 items-center gap-4 py-2 sm:py-3";
            return (
              <li key={a.name}>
                {a.href
                  ? <Link href={a.href} title={`Interior designer in ${a.name}`} className={`group ${cls} transition-colors hover:text-(--accent) focus-visible:outline-2 focus-visible:outline-(--accent)`}>{row}</Link>
                  : <div className={cls}>{row}</div>}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-5 flex flex-col overflow-hidden rounded-3xl bg-white sm:mt-9 lg:mt-0 lg:rounded-[32px]">
        {/* The list says the same in words. */}
        <div aria-hidden="true" className="relative h-[290px] bg-[#ece1d1] sm:h-[380px] lg:h-auto lg:min-h-[340px] lg:flex-1">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="#fbf8f2" strokeLinecap="round">
            <path d="M-5 70C20 62 30 50 54 48S86 40 105 32M30-5C32 20 30 40 28 57S24 85 18 105" strokeWidth="9" vectorEffect="non-scaling-stroke" />
            <path d="M54 48C54 58 52 63 50 68S42 95 40 105M28 27C44 30 62 32 82 40M58 17C54 30 52 40 54 48M82 40C82 60 80 70 80 105" strokeWidth="5" vectorEffect="non-scaling-stroke" />
            <path d="M-5 38C4 66 10 88 40 108" stroke="#ff7043" strokeWidth="2.5" strokeDasharray="1 7" vectorEffect="non-scaling-stroke" />
            <path d="M64 58c4-3 9-2 10 2s-1 8-5 9-8 0-8-4 0-5 3-7z" fill="#b5d3d8" stroke="none" />
          </svg>
          <span className="absolute top-[45%] left-[5%] text-[11px] font-semibold text-[#a63c19]">ORR</span>
          {areas.map(({ name }) => (
            <span key={name} style={{ left: `${SPOTS[name][0]}%`, top: `${SPOTS[name][1]}%` }} className="absolute grid -translate-x-1/2 -translate-y-[6px] justify-items-center gap-1">
              <span className={`size-3 rounded-full border-2 border-white ${name === current ? "bg-[#ff7043] shadow-[0_0_0_6px_rgb(255_112_67/0.3)]" : "bg-[#4a1c13]"}`} />
              <span className={`rounded-full px-2 py-1 text-[11px] leading-none font-semibold whitespace-nowrap sm:text-[13px] ${name === current ? "bg-[#4a1c13] text-white" : "bg-white"}`}>{name}{name === "Gachibowli" && " · Studio"}</span>
            </span>
          ))}
          <span className="absolute top-3 right-4 text-[10.5px] text-current/75 sm:text-[12px]">Not to scale</span>
        </div>
        <div className="p-5 sm:p-7">
          <h3 className="font-primary text-[20px] leading-tight sm:text-[26px]">Visit our Gachibowli studio</h3>
          <address className="mt-1.5 text-[13px] leading-normal text-current/85 not-italic sm:text-[15px]">4th Floor, 23 Nordwest, P Janardhan Reddy Nagar, Gachibowli, Hyderabad 500032</address>
          <p className="mt-1 text-[13px] font-semibold sm:text-[15px]">Mon – Sat, 10:30 AM – 6 PM</p>
          <div className="mt-3 flex flex-wrap gap-x-6 text-[13px] font-semibold sm:text-[15px] [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:underline [&_a]:decoration-[#ff7043] [&_a]:decoration-2 [&_a]:underline-offset-[5px] [&_a:hover]:text-(--accent)">
            <a href="https://www.google.com/maps/search/?api=1&query=Bright+Arena+Interiors+Gachibowli+Hyderabad" target="_blank" rel="noopener noreferrer">Get directions</a>
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
