"use client";

import React, { useState } from "react";
import Link from "next/link";
import { preload } from "react-dom";
import { motion, type Variants } from "framer-motion";
import ProjectModal, { talkNowIntent } from "../components/LazyProjectModal";
import { responsiveImage } from "@/lib/responsiveImage";
import { useSmoothScroll } from "@/lib/smoothScroll";

const HERO_IMG = responsiveImage("/Luxurious Hyderabad Open-Plan Living Space.webp", "100vw");

const HIGHLIGHTS = [
  { icon: "⌂", label: "Hyderabad-based studio" },
  { icon: "◇", label: "Personalized design" },
  { icon: "▧", label: "2D & 3D visualization" },
  { icon: "✓", label: "Turnkey execution" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

// Full-bleed background image with centered copy. The original video hero lives on in HeroSection.tsx.
const HeroImageSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Homepage smooth scroll (the old hero started it; keep it on).
  useSmoothScroll();

  // The background image is the homepage's LCP element: fetch it early.
  preload(HERO_IMG.src, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: HERO_IMG.srcSet,
    imageSizes: HERO_IMG.sizes,
  });

  return (
    <>
      <section
        aria-label="Hero Section"
        className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden bg-[#2a120c] antialiased"
      >
        {/* Background image with a slow zoom-out */}
        <motion.img
          {...HERO_IMG}
          alt="Luxurious open-plan living space designed by Bright Arena Interiors in Hyderabad"
          fetchPriority="high"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />

        {/* Overlays: warm tint, vertical fade, and a vignette that darkens the edges */}
        <div aria-hidden="true" className="absolute inset-0 bg-[#2a120c]/35 mix-blend-multiply" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/80" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.55)_100%)]"
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 w-full max-w-5xl px-5 md:px-8 pt-28 pb-24 text-center"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 text-eyebrow font-semibold uppercase tracking-[0.3em] text-white/90">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff7043]" />
              Bright Arena Interiors
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-7 font-primary text-white text-display leading-[1.05] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
          >
            Interior designers in Hyderabad, for spaces that{" "}
            <span className="text-[#ffb08f]">feel like you.</span>
          </motion.h1>

          <motion.div variants={fadeUp} aria-hidden="true" className="mx-auto mt-7 h-px w-24 bg-gradient-to-r from-transparent via-[#ff7043] to-transparent" />

          <motion.p
            variants={fadeUp}
            className="mt-7 mx-auto max-w-2xl text-white/85 text-lead leading-relaxed"
          >
            Personalized home, villa and commercial interiors — from thoughtful space planning and 3D design to the
            finishing details.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              {...talkNowIntent}
              onClick={() => setIsModalOpen(true)}
              className="group btn btn-accent w-full sm:w-auto"
            >
              Book a Free Consultation
            </button>
            <Link
              href="/portfolio/"
              className="btn btn-ghost w-full sm:w-auto"
            >
              Explore Our Projects
            </Link>
          </motion.div>

          {/* Highlights */}
          <motion.ul
            variants={fadeUp}
            className="mt-12 md:mt-14 mx-auto grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-2.5 md:gap-3 max-w-md md:max-w-none"
          >
            {HIGHLIGHTS.map(({ icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2.5 rounded-full border border-white/20 bg-black/25 backdrop-blur-md pl-1.5 pr-4 py-1.5 text-left text-[11px] md:text-sm text-white/90"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 md:h-8 md:w-8 shrink-0 items-center justify-center rounded-full bg-[#ff7043]/90 text-white text-sm md:text-base leading-none"
                >
                  {icon}
                </span>
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex h-10 w-6 items-start justify-center rounded-full border border-white/40 p-1.5"
        >
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-white/80"
          />
        </motion.div>
      </section>

      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default HeroImageSection;
