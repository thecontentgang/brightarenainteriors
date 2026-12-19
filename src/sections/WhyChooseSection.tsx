"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";

const REASONS = [
  {
    icon: "◇",
    title: "Designed around your lifestyle",
    text: "Space planning starts with your habits, preferences and everyday requirements.",
  },
  {
    icon: "◎",
    title: "Personalized designer guidance",
    text: "Discuss your needs with a design team and make informed choices.",
  },
  {
    icon: "▧",
    title: "Visualize before execution",
    text: "Explore layouts and 3D design concepts before finalizing the direction.",
  },
  {
    icon: "◈",
    title: "Considered materials and finishes",
    text: "Balance appearance, practicality and maintenance in material decisions.",
  },
  {
    icon: "⌂",
    title: "Coordinated execution",
    text: "Plan the design and execution scope together for a more cohesive result.",
  },
  {
    icon: "✓",
    title: "Clarity at every stage",
    text: "Discuss requirements, selections, scope and approvals as your project evolves.",
  },
];

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative bg-[#4a1c13] antialiased py-14 md:py-20 overflow-hidden">
      {/* Soft accent glows */}
      <div aria-hidden="true" className="absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-[#ff7043]/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#ffc107]/10 blur-3xl" />

      {/* Desktop: heading on the left, compact 2x3 grid on the right, sized to fit one screen */}
      <div className="relative max-w-[1400px] mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-eyebrow font-semibold uppercase tracking-[0.3em] text-[#ffb08f] mb-3 md:mb-4">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff7043]" />
            The Bright Arena approach
          </p>
          <h2 className="text-[#f7f4ee] font-primary text-heading leading-[1.05] tracking-tight">
            Why choose <span className="text-[#ff7043] italic">Bright Arena Interiors?</span>
          </h2>
          <div aria-hidden="true" className="hidden lg:block mt-8 h-px w-24 bg-gradient-to-r from-[#ff7043] to-transparent" />
        </div>

        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4"
        >
          {REASONS.map((reason, i) => (
            <motion.li
              key={reason.title}
              variants={cardVariants}
              className="group relative flex gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-500 hover:bg-white/[0.08] hover:border-[#ff7043]/40"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#ff7043] text-white text-lg leading-none shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-transform duration-500 group-hover:-translate-y-0.5"
              >
                {reason.icon}
              </span>
              <div className="min-w-0 pr-6">
                <h3 className="text-[#f7f4ee] font-primary text-lg md:text-xl leading-tight tracking-tight mb-1.5">
                  {reason.title}
                </h3>
                <p className="text-[#f7f4ee]/65 text-sm leading-relaxed">{reason.text}</p>
              </div>
              <span aria-hidden="true" className="absolute top-4 right-5 text-[#f7f4ee]/20 text-xs font-semibold tracking-[0.2em]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default WhyChooseSection;
