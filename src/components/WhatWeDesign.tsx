import { responsiveImage } from "@/lib/responsiveImage";

// `crop` zooms from the corner opposite the watermark on phones, so the watermark stays outside the tile.
const ROOMS = [
  { name: "Bedrooms", src: "/projectsImg/souhithi-svr-mansion/master-bed-room.webp", alt: "Bedroom with fitted wardrobes, an arched wall mural and a green bed", tile: "sm:col-span-2 sm:row-span-2", crop: "" },
  { name: "Modular kitchens", src: "/projectsImg/etna/sr-img16.webp", alt: "Green modular kitchen with patterned backsplash", tile: "", crop: "object-left-bottom origin-bottom-left scale-115 sm:scale-100" },
  { name: "Living rooms", src: "/projectsImg/varaprasad/vp-img1.png", alt: "Living room with a long grey sofa and round wall art", tile: "", crop: "object-left-bottom origin-bottom-left scale-115 sm:scale-100" },
  { name: "Home theatres", src: "/projectsImg/varaprasad/vp-img15.png", alt: "Home theatre with a starlit ceiling and floor seating", tile: "sm:col-span-2", crop: "object-right-top origin-top-right scale-115 sm:scale-100" },
];

const ELEMENTS = [
  { name: "Wardrobes", icon: "M5 3h14v16H5zM12 3v16M10 10v3M14 10v3M7 19v2M17 19v2" },
  { name: "Lighting", icon: "M12 2v6M5 15a7 7 0 0 1 14 0zM10 18a2 2 0 0 0 4 0" },
  { name: "Electrical planning", icon: "M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5" },
  { name: "False ceilings", icon: "M2 4h20M5 4v4h14V4M8 8v3h8V8M9 15l-1 3M12 15v3M15 15l1 3" },
  { name: "Furniture", icon: "M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 11a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v7H3zM5 18v2M19 18v2" },
  { name: "Decorative finishes", icon: "M4 3h13v6H4zM17 6h3v6h-9v3M9.5 15h3v6h-3z" },
];

/** "What we design": four room photos in one grid, then the elements we plan in every room. */
export default function WhatWeDesign() {
  return (
    <section id="what-we-design" aria-labelledby="what-we-design-h" className="mx-auto mt-16 grid max-w-6xl scroll-mt-[86px] px-4 text-center sm:mt-24 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-x-10 lg:text-left">
      <div className="lg:row-span-2 lg:self-end">
        <p className="text-[13px] font-semibold text-[#bf4720] sm:text-[15px]">What we design</p>
        <h2 id="what-we-design-h" className="mt-0.5 font-primary text-[clamp(18px,6vw,32px)] leading-[1.1] tracking-tight sm:mt-2 sm:text-heading sm:leading-[1.05]">Interior design for every room</h2>
      </div>
      <p className="mx-auto mt-1.5 max-w-[300px] text-[13px] leading-normal text-[#4a1c13]/75 text-balance sm:mt-3 sm:max-w-md sm:text-[16px] lg:mx-0 lg:mt-0 lg:max-w-[300px] lg:self-end lg:text-[15px]">Complete interiors or selected rooms, planned as one connected home.</p>

      <ul className="mt-3 grid auto-rows-[clamp(88px,28vw,170px)] grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-4 sm:gap-3 lg:col-span-2 lg:mt-6 lg:auto-rows-[196px]">
        {ROOMS.map((room) => (
          <li key={room.name} className={`relative overflow-hidden rounded-2xl rounded-bl-none sm:rounded-3xl sm:rounded-bl-none ${room.tile}`}>
            <img {...responsiveImage(room.src, room.tile ? "(min-width: 1152px) 540px, 60vw" : "(min-width: 1152px) 360px, 60vw")} alt={room.alt} loading="lazy" decoding="async" className={`size-full object-cover ${room.crop}`} />
            <p className="absolute bottom-0 left-0 rounded-tr-xl bg-[#f7f4ee] pr-2.5 pt-1 text-[12px] font-medium leading-tight sm:rounded-tr-2xl sm:pr-4 sm:pt-2 sm:text-[15px]">{room.name}</p>
          </li>
        ))}
      </ul>

      <ul className="mt-3.5 grid grid-cols-3 gap-y-2.5 text-[12px] leading-tight sm:mt-7 sm:grid-cols-6 sm:gap-x-3 sm:text-[14px] lg:col-span-2">
        {ELEMENTS.map((e) => (
          <li key={e.name} className="grid content-start justify-items-center gap-1 text-center sm:gap-2.5">
            <svg viewBox="0 0 24 24" className="size-5.5 text-[#bf4720] sm:size-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={e.icon} /></svg>
            {e.name}
          </li>
        ))}
      </ul>

      <a href="#guide-1-7" className="group mx-auto mt-1 inline-flex min-h-11 w-fit items-center gap-2 text-[13px] font-medium transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bf4720] sm:mt-4 sm:gap-3 sm:text-[14px] lg:col-start-2 lg:row-start-2 lg:mx-0 lg:-mb-3 lg:mt-0">
        How we plan a complete home
        <svg viewBox="0 0 28 12" className="h-2.5 w-6 text-[#ff7043] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none sm:h-3 sm:w-7" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h26M22 1l5 5-5 5" /></svg>
      </a>
    </section>
  );
}
