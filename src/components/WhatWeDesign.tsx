import type { ReactNode } from "react";
import { responsiveImage } from "@/lib/responsiveImage";

/** `crop` keeps the photo's watermark corner outside the tile. */
export type RoomPhoto = { name: string; src: string; alt: string; crop: string };
export type RoomElement = { name: string; icon: string };

// The four photos fill one grid: a large one, two small ones and a wide one.
const TILES = ["sm:col-span-2 sm:row-span-2", "", "", "sm:col-span-2"];

/** "What we design": four photos in one grid, then the elements we plan in every room. */
export default function WhatWeDesign({ heading, text, rooms, elements, link }: { heading: ReactNode; text: string; rooms: RoomPhoto[]; elements: RoomElement[]; link: { label: string; guide: string } }) {
  return (
    <section id="what-we-design" aria-labelledby="what-we-design-h" className="mx-auto mt-16 grid max-w-6xl scroll-mt-[86px] px-4 text-center sm:mt-24 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-x-10 lg:text-left">
      <div className="lg:row-span-2 lg:self-end">
        <h2 id="what-we-design-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
      </div>
      <p className="mx-auto mt-1.5 max-w-[300px] text-[13px] leading-normal text-[#4a1c13]/75 text-balance sm:mt-3 sm:max-w-md sm:text-[16px] lg:mx-0 lg:mt-0 lg:max-w-[300px] lg:self-end lg:text-[15px]">{text}</p>

      <ul className="mt-3 grid auto-rows-[clamp(88px,28vw,170px)] grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-4 sm:gap-3 lg:col-span-2 lg:mt-6 lg:auto-rows-[196px]">
        {rooms.map((room, i) => (
          <li key={room.name} className={`relative overflow-hidden rounded-2xl sm:rounded-3xl ${TILES[i]}`}>
            <img {...responsiveImage(room.src, TILES[i] ? "(min-width: 1152px) 540px, 60vw" : "(min-width: 1152px) 360px, 60vw")} alt={room.alt} loading="lazy" decoding="async" className={`size-full object-cover ${room.crop}`} />
            <p className="absolute bottom-1.5 left-1.5 rounded-[10px] bg-[#f7f4ee] px-2.5 py-1 text-[12px] font-medium leading-tight sm:bottom-3 sm:left-3 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-[15px]">{room.name}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-3.5 grid grid-cols-3 gap-y-2.5 text-[12px] leading-tight sm:mt-7 sm:grid-cols-6 sm:gap-x-3 sm:text-[14px] lg:col-span-2">
        {elements.map((e) => (
          <li key={e.name} className="grid content-start justify-items-center gap-1 text-center sm:gap-2.5">
            <svg viewBox="0 0 24 24" className="size-5.5 text-[#bf4720] sm:size-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={e.icon} /></svg>
            {e.name}
          </li>
        ))}
      </ul>

      <a href={link.guide} className="group mx-auto mt-1 inline-flex min-h-11 w-fit items-center gap-2 text-[13px] font-medium transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bf4720] sm:mt-4 sm:gap-3 sm:text-[14px] lg:col-start-2 lg:row-start-2 lg:mx-0 lg:-mb-3 lg:mt-0">
        {link.label}
        <svg viewBox="0 0 28 12" className="h-2.5 w-6 text-[#ff7043] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:h-3 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h26M22 1l5 5-5 5" /></svg>
      </a>
    </section>
  );
}
