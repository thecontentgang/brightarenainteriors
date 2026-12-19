"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { responsiveImage } from "@/lib/responsiveImage";

const services = [
  {
    id: "01",
    title: "Home Interiors",
    href: "/services/home-interior-designs-hyderabad/",
    image: "/hom-interiors-service.webp",
  },
  {
    id: "02",
    title: "Luxury & Villa Interiors",
    href: "/luxury-interior-designers-in-hyderabad/",
    image: "/projectsImg/etna/sr-img1.webp",
  },
  {
    id: "03",
    title: "Commercial Interiors",
    href: "/services/commercial-interior-designers-in-hyderabad/",
    image: "/projectsImg/banali/bf-img3.png",
  },
  {
    id: "04",
    title: "Office Interiors",
    href: "/services/office-interior-designers-in-hyderabad/",
    image: "/office-spaces.webp",
  },
  {
    id: "05",
    title: "2D & 3D Interior Design",
    href: "/services/2d-3d-interior-design-services-in-hyderabad/",
    image: "/projectsImg/varaprasad/vp-img15.png",
  },
];

const N = services.length;
// Extra scroll (in cards) to rest on the last card before the section releases.
const HOLD = 0.35;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// Each card travels one diagonal: in from the bottom-right, a beat at the centre, out to the top-left.
// The first card starts centred and the last one ends centred.
// Neighbouring cards overlap, so one leaves as the next arrives and their paths cross.
function ServiceCard({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const s = services[index];
  // The first card is already in place when the section pins; the last one stays put until it releases.
  const at = (i: number) => i / (N - 1 + HOLD);
  const first = index === 0;
  const last = index === N - 1;
  const range = [...(first ? [] : [at(index - 1)]), at(index), ...(last ? [] : [at(index + 1)])];
  const pick = <T,>(enter: T, centre: T, exit: T) => [...(first ? [] : [enter]), centre, ...(last ? [] : [exit])];
  const x = useTransform(progress, range, pick("55vw", "0vw", "-55vw"), { ease: easeInOut });
  const y = useTransform(progress, range, pick("75vh", "0vh", "-75vh"), { ease: easeInOut });
  const rotate = useTransform(progress, range, pick(9, 0, -9), { ease: easeInOut });
  const scale = useTransform(progress, range, pick(0.82, 1, 0.82), { ease: easeInOut });

  return (
    <motion.div style={{ x, y, rotate, scale, zIndex: index + 1 }} className="absolute inset-0 flex items-center justify-center pt-[16vh] md:pt-[12vh]">
      <Link href={s.href} className="group relative flex flex-col items-center md:block outline-none">
        <span className="relative block h-[36vh] w-[58vw] overflow-hidden rounded-[1.25rem] bg-[#e9e2d8] shadow-[0_30px_60px_-30px_rgba(42,18,12,0.45)] md:h-[50vh] md:w-[24vw] md:max-w-[360px]">
          <img
            {...responsiveImage(s.image, "(min-width: 768px) 24vw, 58vw")}
            alt={`${s.title} by Bright Arena Interiors in Hyderabad`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </span>
        <h3 className="relative -mt-[0.6em] w-[80vw] text-center font-primary font-light leading-[0.95] tracking-[-0.03em] text-[#ff7043] text-[clamp(2.25rem,5vw,5rem)] md:absolute md:bottom-[6%] md:left-[55%] md:mt-0 md:w-[min(34vw,30rem)] md:text-left group-focus-visible:underline">
          {s.title}
          <sup className="ml-2 align-super text-[0.2em] tracking-normal text-[#ff7043]/80">{s.id}</sup>
        </h3>
      </Link>
    </motion.div>
  );
}

const ServicesSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start start", "end end"] });

  return (
    <section className="relative bg-[#FAF9F6] antialiased">
      {/* Pinned stage: service cards cross the screen diagonally as you scroll */}
      <div ref={stageRef} style={{ height: `${(N - 1 + HOLD) * 100 + 100}vh` }} className="relative">
        <div className="sticky top-0 h-screen overflow-hidden bg-[#FAF9F6]">
          <div className="absolute inset-x-0 top-0 z-0 mx-auto max-w-[1400px] px-5 pt-24 text-center md:px-12 md:pt-28">
            <h2 className="text-[#4a1c13] font-primary text-heading leading-[1.05] tracking-tight">
              Interior design services in Hyderabad
            </h2>
            <p className="mt-3 md:mt-4 mx-auto max-w-2xl text-[#4a1c13]/70 text-lead leading-relaxed">
              From a single vision to a complete interior, discover services suited to your property and aspirations.
            </p>
          </div>

          {services.map((s, i) => (
            <ServiceCard key={s.id} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
