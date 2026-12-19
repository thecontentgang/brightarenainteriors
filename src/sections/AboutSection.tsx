"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type Variants } from "framer-motion";
import Link from "next/link";
import { responsiveImage } from "@/lib/responsiveImage";

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Chapter {
  // Typographic headline: two big words with a small connector between them, like "space shapes you".
  words: [string, string, string];
  body: string;
  image: string;
  alt: string;
  cta?: { label: string; href: string };
}

const CHAPTERS: Chapter[] = [
  {
    words: ["space", "shapes", "you"],
    body: "The rooms you wake up in, gather with family, or focus on your work should never feel like someone else's template. They should fit your routine effortlessly.",
    image: "/hall-area.webp",
    alt: "Bright and comfortable living area designed by Bright Arena Interiors",
  },
  {
    words: ["listen", "before we", "draw"],
    body: "Before picking a single color, light fixture, or tile, we take time to understand how you actually live and work in Hyderabad. What feels cluttered? Where does the morning light fall? What makes a room feel like home to you?",
    image: "/Bed-room.webp",
    alt: "Calm bedroom interior shaped around how the client lives",
  },
  {
    words: ["plans", "to the final", "cushion"],
    body: "Great design falls apart when planning, sourcing, and site work are disconnected. Bright Arena brings space planning, personalized 3D design, material selection, and turnkey execution together under one team so nothing gets lost between the idea and the finished room.",
    image: "/home-interiors.webp",
    alt: "Finished home interior delivered end to end by Bright Arena Interiors",
  },
  {
    words: ["considered", "and", "yours"],
    body: "No rushed decisions, no generic lookbooks. Just thoughtful interiors built around your life and finished with care.",
    image: "/hom-interiors-service.webp",
    alt: "Thoughtfully finished interior by Bright Arena Interiors in Hyderabad",
    cta: { label: "Meet Bright Arena", href: "/about/" },
  },
];

const imgAttrs = (src: string, sizes: string) => responsiveImage(src, sizes);

// Scroll runway: the first slice raises the dark panel, the rest is split evenly between the chapters.
const RISE_END = 0.14;

const wordsVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.1 } },
  exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};
// Each word emerges from behind a mask, unblurring as it lands.
const wordVariants: Variants = {
  hidden: { y: "115%", rotate: 3, opacity: 0, filter: "blur(10px)" },
  show: { y: "0%", rotate: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 0.9, ease: smoothEase } },
  exit: { y: "-115%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } },
};
const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.5, ease: smoothEase } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3 } },
};
const connectorVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: smoothEase } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};
// The photo opens like a window between the type and the description.
const imageVariants: Variants = {
  hidden: { clipPath: "inset(50% 50% 50% 50% round 1.25rem)", opacity: 0 },
  show: {
    clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
    opacity: 1,
    transition: { duration: 1.1, delay: 0.35, ease: [0.76, 0, 0.24, 1] },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const riseY = useTransform(scrollYProgress, [0, RISE_END], ["135%", "0%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["10%", "-25%"]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setReady(p > RISE_END * 0.6);
    const idx = Math.min(CHAPTERS.length - 1, Math.max(0, Math.floor(((p - RISE_END) / (1 - RISE_END)) * CHAPTERS.length)));
    setCurrent(idx);
  });

  const chapter = CHAPTERS[current];

  return (
    <section ref={sectionRef} className="relative z-10 -mt-[5vh] w-full" style={{ height: `${100 + CHAPTERS.length * 110}vh` }}>
      <div className="pointer-events-none sticky top-0 h-screen overflow-hidden">
        {/* Dark accent panel rising from the bottom */}
        <motion.div style={{ y: riseY }} className="pointer-events-auto absolute inset-0 bg-[#4a1c13]">
          {/* Feathered leading edge: fades from clear into the exact panel colour, no seam */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[32vh] bg-gradient-to-b from-transparent via-[#4a1c13]/60 to-[#4a1c13] backdrop-blur-sm"
          />
          <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
            <motion.div
              style={{ y: glowY }}
              className="absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-[#ff7043]/15 blur-3xl"
            />
            <div className="absolute -bottom-48 -right-32 h-[30rem] w-[30rem] rounded-full bg-[#ff7043]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto flex h-full w-full max-w-[1400px] flex-col items-center justify-center px-5 pt-16 pb-12 text-center md:px-12 lg:px-20">
            <AnimatePresence mode="wait">
              {/* Always rendered so the chapter text ships in the HTML; it animates in once the panel is up */}
                <motion.div
                  key={current}
                  variants={wordsVariants}
                  initial="hidden"
                  animate={ready ? "show" : "hidden"}
                  exit="exit"
                  className="flex w-full flex-col items-center"
                >
                  {/* Big words with a small connector, set on one baseline */}
                  <h2 className="flex flex-wrap items-baseline justify-center gap-x-[0.35em] font-primary text-[#FAF9F6] text-[clamp(2.75rem,min(10.5vw,14vh),9.5rem)] leading-[0.95] tracking-[-0.035em]">
                    {[chapter.words[0], chapter.words[2]].map((word, i) => (
                      <React.Fragment key={word}>
                        {i === 1 && (
                          <motion.span
                            variants={connectorVariants}
                            className="inline-block px-[0.6em] text-[0.2em] leading-none tracking-normal text-[#FAF9F6]/70"
                          >
                            {chapter.words[1]}
                          </motion.span>
                        )}
                        <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                          <motion.span variants={wordVariants} className="inline-block will-change-transform">
                            {word}
                          </motion.span>
                        </span>
                      </React.Fragment>
                    ))}
                  </h2>

                  <motion.div
                    variants={imageVariants}
                    className="relative mt-6 md:mt-8 aspect-[16/9] w-full max-w-[min(38rem,100%)] max-h-[30vh] overflow-hidden rounded-[1.25rem] bg-[#2a120c] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)]"
                  >
                    <img
                      {...imgAttrs(chapter.image, "(min-width: 768px) 608px, 100vw")}
                      alt={chapter.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </motion.div>

                  <motion.p
                    variants={fadeVariants}
                    className="mt-6 md:mt-8 max-w-2xl text-[#FAF9F6]/75 text-[15px] md:text-lead leading-relaxed [text-wrap:pretty]"
                  >
                    {chapter.body}
                  </motion.p>
                  {chapter.cta && (
                    <motion.div variants={fadeVariants}>
                      <Link href={chapter.cta.href} className="btn btn-accent mt-6 md:mt-8 w-full sm:w-auto">
                        {chapter.cta.label}
                      </Link>
                    </motion.div>
                  )}
                </motion.div>
            </AnimatePresence>
          </div>

          {/* Chapter progress */}
          <div aria-hidden="true" className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {CHAPTERS.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${i === current ? "w-10 bg-[#ff7043]" : "w-4 bg-white/30"}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
