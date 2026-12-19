"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { responsiveImage } from "@/lib/responsiveImage";
import { designsData } from "@/views/designsData";

// Cards link to the existing design category pages and reuse their cover images.
const ROOMS = [
  { label: "Living Room", slug: "living-room-interior-design-hyderabad" },
  { label: "Bedroom", slug: "bedroom-interior-design-hyderabad" },
  { label: "Kitchen", slug: "kitchen-interior-design-hyderabad" },
].map((room) => ({ ...room, image: designsData.find((d) => d.slug === room.slug)?.coverImage ?? "" }));

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const DesignInspirationSection: React.FC = () => {
  return (
    <section className="relative bg-[#FAF9F6] antialiased py-16 md:py-24">
      {/* Desktop: copy on the left, three compact cards on the right. Phones: copy, then a swipeable row. */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-16 items-center">
        <div>
          <h2 className="text-[#4a1c13] font-primary text-heading leading-[1.05] tracking-tight">
            Design ideas for every space.
          </h2>
          <p className="mt-4 md:mt-6 text-[#4a1c13]/75 text-lead leading-relaxed max-w-md">
            Explore ideas for apartments, villas and independent homes by the rooms that matter most.
          </p>
          <Link href="/designs/" className="btn btn-primary mt-6 md:mt-8 w-full sm:w-auto">
            Explore Design Collections
          </Link>
        </div>

        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-5"
        >
          {ROOMS.map((room) => (
            <motion.li key={room.slug} variants={cardVariants}>
              <Link href={`/designs/${room.slug}/`} className="group flex items-center gap-4 rounded-[1.25rem] border border-[#4a1c13]/10 bg-white p-2 pr-4 sm:block sm:border-0 sm:bg-transparent sm:p-0 outline-none">
                <div className="relative w-20 shrink-0 aspect-square overflow-hidden rounded-[0.9rem] sm:w-auto sm:aspect-[4/5] sm:rounded-[1.25rem] bg-[#e9e2d8] shadow-[0_20px_40px_-24px_rgba(42,18,12,0.45)]">
                  <img
                    {...responsiveImage(room.image, "(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 80px")}
                    loading="lazy"
                    decoding="async"
                    alt={`${room.label} interior design`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-3 sm:mt-3">
                  <h3 className="font-primary text-[#2a120c] text-lg md:text-xl tracking-tight group-hover:text-[#ff7043] group-focus-visible:text-[#ff7043] transition-colors">
                    {room.label}
                  </h3>
                  <span className="text-sm text-[#4a1c13]/60 transition-colors group-hover:text-[#ff7043]">View ideas</span>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default DesignInspirationSection;
