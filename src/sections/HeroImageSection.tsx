"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { preload } from "react-dom";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import ProjectModal, { talkNowIntent } from "../components/LazyProjectModal";
import { responsiveImage } from "@/lib/responsiveImage";
import { useSmoothScroll } from "@/lib/smoothScroll";

const HERO_IMG = responsiveImage("/Luxurious Hyderabad Open-Plan Living Space.webp", "(min-width: 1432px) 1336px, 96vw");

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const HIGHLIGHTS = [
  {
    label: "Hyderabad-based studio",
    svg: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></>,
  },
  {
    label: "Personalized design",
    svg: <><path d="M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /><path d="M14 7l3 3" /></>,
  },
  {
    label: "2D & 3D visualization",
    svg: <><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></>,
  },
  {
    label: "Turnkey execution",
    svg: <><circle cx="8" cy="15" r="4" /><path d="M11 12l8-8M16 7l2 2M14 9l2 2" /></>,
  },
];

const HEADLINE = ["Interior designers in", "Hyderabad, for spaces that", "feel like you."];

// Light hero: centered copy above a framed photo with a facts strip docked on its lower edge. The original video hero lives on in HeroSection.tsx.
const HeroImageSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Homepage smooth scroll (the old hero started it; keep it on).
  useSmoothScroll();

  // Scroll-driven motion: text drifts, spreads and blurs; the image zooms, skews and ripples with scroll speed.
  const sectionRef = useRef<HTMLElement>(null);
  const displaceRef = useRef<SVGFEDisplacementMapElement>(null);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const textY = useTransform(scrollYProgress, [0, 0.6], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.25]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imgSkew = useTransform(speed, [-3000, 3000], [-4, 4]);
  const imgFilter = useTransform(speed, (v) => (Math.abs(v) > 80 ? "url(#hero-distort)" : "none"));
  useMotionValueEvent(speed, "change", (v) => {
    displaceRef.current?.setAttribute("scale", String(Math.min(Math.abs(v) / 40, 60)));
  });

  // No skew/ripple distortion on phones.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // The screen-bottom warp is GPU-heavy: start it only after the intro has played.
  const [warpOn, setWarpOn] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setWarpOn(true), 2800);
    return () => window.clearTimeout(t);
  }, []);

  // Pin: the hero stays put while the About panel rises over it. If the hero is taller than the
  // screen (phones), it pins by its bottom edge so nothing is cut off.
  const [pinTop, setPinTop] = useState(0);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const update = () => setPinTop(Math.min(0, window.innerHeight - el.offsetHeight));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  // The hero image is the homepage's LCP element: fetch it early.
  preload(HERO_IMG.src, {
    as: "image",
    fetchPriority: "high",
    imageSrcSet: HERO_IMG.srcSet,
    imageSizes: HERO_IMG.sizes,
  });

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Hero Section"
        style={{ top: pinTop }}
        className="sticky w-full overflow-hidden bg-[#FAF9F6] antialiased pt-28 md:pt-36 pb-12 md:pb-16 lg:min-h-[100dvh] lg:flex lg:flex-col lg:pt-24 lg:pb-6"
      >
        {/* Accent fog: soft orange at the top fading into the page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#ff7043]/15 via-[#ff7043]/5 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[28rem] w-[60rem] max-w-[140%] -translate-x-1/2 rounded-full bg-[#ff7043]/10 blur-3xl"
        />
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="hero-distort" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" result="noise" />
            <feDisplacementMap ref={displaceRef} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        {/* Entrance runs in CSS (globals.css .hero-*) so it plays on first paint, not after hydration */}
        <div
          className="relative z-10 mx-auto w-full max-w-[1400px] px-3 sm:px-5 md:px-8 text-center lg:flex-1 lg:flex lg:flex-col lg:min-h-0"
        >
          <motion.div style={reduce ? undefined : { y: textY, opacity: textOpacity }}>
            <h1
              className="mx-auto max-w-4xl font-primary text-[#2a120c] text-[7vw] whitespace-nowrap sm:whitespace-normal sm:text-display leading-[1.06]"
            >
              {HEADLINE.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                  <span className="hero-rise block" style={{ animationDelay: `${0.1 + i * 0.14}s` }}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p
              className="hero-fade mt-6 mx-auto max-w-[36rem] text-[#4a1c13]/75 text-lead leading-relaxed [text-wrap:pretty]"
              style={{ animationDelay: "0.45s" }}
            >
              Personalized home, villa and commercial interiors, from thoughtful space planning and 3D design to the
              finishing details.
            </p>
          </motion.div>

          <div className="hero-fade mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4" style={{ animationDelay: "0.6s" }}>
            <button
              type="button"
              {...talkNowIntent}
              onClick={() => setIsModalOpen(true)}
              className="btn btn-accent w-full sm:w-auto"
            >
              Book a Free Consultation
            </button>
            <Link href="/portfolio/" className="btn btn-outline w-full sm:w-auto">
              Explore Our Projects
            </Link>
          </div>

          {/* Framed photo: the homepage's LCP element */}
          <figure
            style={{ animationDelay: "0.55s" }}
            className="hero-window relative mt-10 md:mt-12 lg:mt-8 lg:flex-1 lg:min-h-[300px] overflow-hidden rounded-[1.25rem] bg-[#e9e2d8] shadow-[0_40px_80px_-40px_rgba(42,18,12,0.45)]"
          >
            <motion.div className="h-full" style={reduce || isMobile ? undefined : { skewY: imgSkew, filter: imgFilter }}>
              <motion.img
                {...HERO_IMG}
                alt="Luxurious open-plan living space designed by Bright Arena Interiors in Hyderabad"
                fetchPriority="high"
                style={reduce ? undefined : { scale: imgScale, y: imgY }}
                className="block w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[16/7] lg:aspect-auto lg:h-full object-cover will-change-transform"
              />
            </motion.div>
            {/* Mount line, like a framed print */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-3 md:inset-4 rounded-[0.8rem] ring-1 ring-inset ring-white/35" />

            {/* Facts strip, docked on the photo from tablet up */}
            <figcaption className="hidden md:block absolute inset-x-4 bottom-4 lg:inset-x-6 lg:bottom-6">
              <ul
                style={{ animationDelay: "1.8s" }}
                className="hero-fade mx-auto flex w-fit items-stretch divide-x divide-white/20 rounded-[0.8rem] border border-white/25 bg-[#2a120c]/35 text-[#FAF9F6] backdrop-blur-xl"
              >
                {HIGHLIGHTS.map(({ label, svg }) => (
                  <li key={label} className="flex items-center gap-2.5 px-5 py-3 text-sm whitespace-nowrap">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] text-[#ff9a76]" {...icon}>
                      {svg}
                    </svg>
                    {label}
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>

          {/* Facts on phones: a quiet two-column list under the photo */}
          <ul
            style={{ animationDelay: "1.2s" }}
            className="hero-fade md:hidden mt-5 grid grid-cols-2 gap-x-4 gap-y-3 px-1 text-left text-[13px] text-[#4a1c13]"
          >
            {HIGHLIGHTS.map(({ label, svg }) => (
              <li key={label} className="flex items-center gap-2">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#ff7043]" {...icon}>
                  {svg}
                </svg>
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Screen-bottom distortion: fixed to the viewport, always on, warps whatever scrolls beneath it */}
      {warpOn && !reduce && !isMobile && (
        <>
          <svg aria-hidden="true" width="0" height="0" className="absolute">
            <filter id="screen-warp" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.004 0.014" numOctaves="2" result="noise">
                <animate
                  attributeName="baseFrequency"
                  dur="9s"
                  values="0.004 0.014;0.009 0.024;0.004 0.014"
                  repeatCount="indefinite"
                />
              </feTurbulence>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="25" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[7vh] [mask-image:linear-gradient(to_top,#000,transparent)] [-webkit-mask-image:linear-gradient(to_top,#000,transparent)]"
            style={{ backdropFilter: "blur(3px)", background: "linear-gradient(to top, rgba(255,112,67,0.55), rgba(255,112,67,0.15) 60%, rgba(255,112,67,0))" }}
          />
          {/* Chromium only: real displacement of the backdrop; other browsers keep the blur above */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[7vh] [mask-image:linear-gradient(to_top,#000,transparent)] [-webkit-mask-image:linear-gradient(to_top,#000,transparent)]"
            style={{ backdropFilter: "url(#screen-warp)" }}
          />
        </>
      )}

      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default HeroImageSection;
