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
    <section className="relative bg-[#f7f4ee] antialiased py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-12">
        {/* Header: title left, intro + link right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-end mb-10 md:mb-14">
          <div>
            <p className="inline-flex items-center gap-2 text-eyebrow font-semibold uppercase tracking-[0.3em] text-[#8c6b63] mb-3 md:mb-4">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff7043]" />
              Design inspiration
            </p>
            <h2 className="text-[#4a1c13] font-primary text-heading leading-[1.05] tracking-tight">
              Design ideas for <span className="text-[#ff7043] italic">every space.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-6 lg:items-start">
            <p className="text-[#4a1c13]/75 text-lead leading-relaxed max-w-lg">
              Explore ideas for apartments, villas and independent homes by the rooms that matter most.
            </p>
            <Link
              href="/designs/"
              className="group btn btn-primary w-full sm:w-auto"
            >
              Explore Design Collections
            </Link>
          </div>
        </div>

        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
        >
          {ROOMS.map((room) => (
            <motion.li key={room.slug} variants={cardVariants}>
              <Link
                href={`/designs/${room.slug}/`}
                className="relative block aspect-[3/4] bg-[#2a110b] rounded-[1.5rem] md:rounded-[1.75rem] overflow-hidden group shadow-xl"
              >
                <img
                  {...responsiveImage(room.image, "(min-width: 640px) 33vw, 100vw")}
                  loading="lazy"
                  decoding="async"
                  alt={`${room.label} interior design`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex items-end justify-between gap-4">
                  <h3 className="text-white text-title font-primary tracking-tight drop-shadow-lg">
                    {room.label}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white transition-all duration-300 group-hover:bg-[#ff7043] group-hover:border-[#ff7043] group-hover:rotate-45"
                  >
                    ↗
                  </span>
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
