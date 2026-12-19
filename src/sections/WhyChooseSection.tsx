"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* ── Card visuals ─────────────────────────────────────────── */

// Overlapping material swatches: wood, marble, linen, brass, terracotta.
const SWATCHES = [
  { name: "Walnut", bg: "repeating-linear-gradient(100deg,#6b3f24 0 6px,#7a4a2c 6px 11px,#5e351d 11px 15px)" },
  { name: "Marble", bg: "radial-gradient(circle at 30% 30%,#f4f1ec,#d9d3ca 60%,#c9c1b6), linear-gradient(135deg,transparent 45%,#a9a196 47%,transparent 50%)" },
  { name: "Linen", bg: "repeating-linear-gradient(0deg,#e6dccb 0 2px,#ddd1bd 2px 4px), repeating-linear-gradient(90deg,#e6dccb 0 2px,#d8ccb7 2px 4px)" },
  { name: "Brass", bg: "linear-gradient(135deg,#f3d58a,#b9893a 55%,#7d5a1f)" },
  { name: "Terracotta", bg: "linear-gradient(135deg,#e08a63,#b9583a 60%,#8a3b24)" },
];
function SwatchesVisual() {
  return (
    <div className="flex items-center justify-center">
      {SWATCHES.map((s, i) => (
        <span
          key={s.name}
          title={s.name}
          style={{ background: s.bg, zIndex: SWATCHES.length - i }}
          className="-ml-3 first:ml-0 h-14 w-14 md:h-16 md:w-16 rounded-full ring-[3px] ring-[#3b160e] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:-translate-y-1"
        />
      ))}
    </div>
  );
}

function ChatVisual() {
  return (
    <div className="flex flex-col items-start gap-2 text-[12px] md:text-[13px]">
      <div className="flex items-center gap-2 text-[#FAF9F6]/50 text-[11px]">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff7043] text-[10px] font-semibold text-white">BA</span>
        Your designer, 10:15 AM
      </div>
      <p className="rounded-[0.8rem] border border-white/10 bg-white/[0.06] px-3 py-2 text-[#FAF9F6]/90">
        Your living room 3D draft is ready.
      </p>
      <p className="rounded-[0.8rem] border border-white/10 bg-white/[0.06] px-3 py-2 text-[#FAF9F6]/90">
        Shall we walk through it this week?
      </p>
      <p aria-hidden="true" className="flex gap-1 rounded-[0.8rem] border border-white/10 bg-white/[0.06] px-3 py-2.5">
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
            className="h-1.5 w-1.5 rounded-full bg-[#FAF9F6]/80"
          />
        ))}
      </p>
    </div>
  );
}

// Selections signed off, room by room: one bar per item, the current one highlighted.
const BARS = [0.9, 0.95, 0.85, 1, 0.9, 0.95, 0.8, 0.9, 1, 0.55, 0.5, 0.45, 0.5, 0.55, 0.45];
function ProgressVisual() {
  return (
    <div>
      <div className="flex items-center justify-between text-[11px] md:text-xs text-[#FAF9F6]/70">
        <span>Selections approved</span>
        <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px]">This week</span>
      </div>
      <div aria-hidden="true" className="mt-4 flex h-20 items-end gap-[5px]">
        {BARS.map((h, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.03, ease }}
            style={{ height: `${h * 100}%` }}
            className={`flex-1 origin-bottom rounded-full ${
              i === 8 ? "bg-[#ff7043]" : i < 9 ? "bg-[#FAF9F6]/90" : "bg-[#FAF9F6]/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// Hub: the home at the centre, the rooms around it.
const ROOMS = [
  <path key="sofa" d="M4 13v-2a2 2 0 0 1 4 0v1h8v-1a2 2 0 0 1 4 0v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM6 15v2M18 15v2" />,
  <path key="bed" d="M3 18v-7h18v7M3 14h18M6 11V8h5v3" />,
  <path key="kitchen" d="M6 3v8M4 3v4a2 2 0 0 0 4 0V3M15 3c-1.5 1-2 3-2 5s1 3 2 3v10" />,
  <path key="desk" d="M3 10h18M5 10v9M19 10v9M14 6h5v4" />,
  <path key="plant" d="M12 20v-7M12 13c0-3 2-5 5-5 0 3-2 5-5 5ZM12 15c0-2.5-1.7-4-4-4 0 2.3 1.5 4 4 4ZM8 20h8" />,
  <path key="lamp" d="M9 4h6l2 6H7l2-6ZM12 10v8M9 20h6" />,
];
function HubVisual() {
  const r = 68;
  return (
    <div aria-hidden="true" className="relative mx-auto h-[170px] w-[190px]">
      <svg viewBox="0 0 190 170" className="absolute inset-0 h-full w-full text-white/15">
        {ROOMS.map((_, i) => {
          const a = (i / ROOMS.length) * Math.PI * 2 - Math.PI / 2;
          return <line key={i} x1="95" y1="85" x2={95 + Math.cos(a) * r} y2={85 + Math.sin(a) * r} stroke="currentColor" />;
        })}
      </svg>
      <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[0.9rem] border border-white/20 bg-gradient-to-b from-white/25 to-white/5 text-[#FAF9F6] shadow-[0_0_40px_rgba(255,112,67,0.35)]">
        <svg viewBox="0 0 24 24" className="h-7 w-7" {...stroke}>
          <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />
        </svg>
      </span>
      {ROOMS.map((icon, i) => {
        const a = (i / ROOMS.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <span
            key={i}
            style={{ left: 95 + Math.cos(a) * r, top: 85 + Math.sin(a) * r }}
            className="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#3b160e] text-[#FAF9F6]/80"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" {...stroke}>
              {icon}
            </svg>
          </span>
        );
      })}
    </div>
  );
}

// One team, one timeline: each stage hands over to the next.
const STAGES = ["Site measurement", "Space plan", "3D design", "Material selection", "Execution", "Handover"];
function TimelineVisual() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="absolute inset-0 grid grid-cols-6">
        {STAGES.map((s) => (
          <span key={s} className="border-l border-dashed border-white/10" />
        ))}
      </div>
      <ul className="relative space-y-2 py-1">
        {STAGES.map((stage, i) => (
          <motion.li
            key={stage}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.12, ease }}
            style={{ marginLeft: `${(i / STAGES.length) * 82}%` }}
            className={`w-fit whitespace-nowrap rounded-[0.5rem] border px-2.5 py-1 text-[11px] md:text-xs ${
              i === 3
                ? "border-white/20 border-l-2 border-l-[#ff7043] bg-white/10 text-[#FAF9F6]"
                : "border-white/10 bg-white/[0.05] text-[#FAF9F6]/60"
            }`}
          >
            {stage}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/* ── Cards ────────────────────────────────────────────────── */

const CARDS = [
  {
    title: "Considered materials",
    text: "Finishes chosen for how they look, wear and clean, not just for the render.",
    visual: <SwatchesVisual />,
    span: "",
  },
  {
    title: "A designer beside you",
    text: "Talk through every decision with your design team, from first visit to final styling.",
    visual: <ChatVisual />,
    span: "",
  },
  {
    title: "Clarity at every stage",
    text: "See selections, scope and approvals as they happen, so nothing is a surprise.",
    visual: <ProgressVisual />,
    span: "",
  },
  {
    title: "Designed around your life",
    text: "Every room is planned around your habits, routines and the way your family uses it.",
    visual: <HubVisual />,
    span: "",
  },
  {
    title: "One team, start to finish",
    text: "Layouts and 3D concepts are agreed before work begins, then the same team carries them through to handover.",
    visual: <TimelineVisual />,
    span: "md:col-span-2",
  },
];

const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] antialiased py-16 md:py-24">

      <div className="relative mx-auto max-w-[1180px] px-5 md:px-12">
        <h2 className="mx-auto max-w-2xl text-center font-primary text-heading leading-[1.05] tracking-tight text-[#2a120c]">
          Why homeowners choose Bright Arena Interiors
        </h2>

        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {CARDS.map((card) => (
            <motion.li
              key={card.title}
              variants={cardVariants}
              className={`group relative flex min-h-[19rem] flex-col justify-between overflow-hidden rounded-[1.25rem] border border-white/10 bg-gradient-to-b from-[#3d1a11] to-[#2a120c] p-6 md:p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_30px_60px_-30px_rgba(42,18,12,0.5)] transition-colors duration-500 hover:border-[#ff7043]/30 ${card.span}`}
            >
              {/* Soft light behind the visual */}
              <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-40 w-3/4 -translate-x-1/2 rounded-full bg-white/[0.06] blur-2xl" />
              <div className="relative flex flex-1 items-center justify-center pb-6">
                <div className="w-full">{card.visual}</div>
              </div>
              <div className="relative">
                <h3 className="font-primary text-[#FAF9F6] text-xl md:text-2xl leading-tight tracking-tight">{card.title}</h3>
                <p className="mt-2 max-w-md text-sm md:text-[15px] leading-relaxed text-[#FAF9F6]/65">{card.text}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default WhyChooseSection;
