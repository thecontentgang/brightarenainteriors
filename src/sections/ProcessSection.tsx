"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import ProjectModal, { talkNowIntent } from "../components/LazyProjectModal";

const STEPS = [
  { title: "Consultation", text: "Understand your property, lifestyle, design preferences and budget." },
  { title: "Concept & planning", text: "Develop a layout and design direction for your space." },
  { title: "3D & selections", text: "Review visuals, finishes and material options." },
  { title: "Execution", text: "Confirm the work scope and coordinate the implementation." },
  { title: "Review & handover", text: "Review the completed work and discuss final details." },
];

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const stepVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const ProcessSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="relative bg-[#f7f4ee] antialiased py-16 md:py-24 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 md:px-12">
          <div className="text-center mb-12 md:mb-16">
            <p className="inline-flex items-center gap-2 text-eyebrow font-semibold uppercase tracking-[0.3em] text-[#8c6b63] mb-3 md:mb-4">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff7043]" />
              From concept to completion
            </p>
            <h2 className="text-[#4a1c13] font-primary text-heading leading-[1.05] tracking-tight">
              Our interior design <span className="text-[#ff7043] italic">process.</span>
            </h2>
            <p className="mt-3 md:mt-4 mx-auto max-w-2xl text-[#4a1c13]/70 text-lead leading-relaxed">
              Know what to discuss and expect as we plan your space together.
            </p>
          </div>

          {/* Timeline: vertical on phones/tablets, horizontal on desktop */}
          <motion.ol
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6"
          >
            {/* Connecting line */}
            <li
              aria-hidden="true"
              className="absolute left-7 top-7 bottom-7 w-px lg:left-[10%] lg:right-[10%] lg:top-7 lg:bottom-auto lg:w-auto lg:h-px bg-gradient-to-b lg:bg-gradient-to-r from-[#ff7043]/60 via-[#4a1c13]/20 to-[#ff7043]/60"
            />

            {STEPS.map((step, i) => (
              <motion.li
                key={step.title}
                variants={stepVariants}
                className="group relative flex lg:flex-col items-start lg:items-center gap-5 lg:gap-6 lg:text-center"
              >
                <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#4a1c13] text-[#f7f4ee] font-primary text-lg ring-8 ring-[#f7f4ee] transition-colors duration-300 group-hover:bg-[#ff7043]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-2 lg:pt-0">
                  <h3 className="text-[#4a1c13] font-primary text-title leading-tight tracking-tight mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[#4a1c13]/70 text-sm md:text-base leading-relaxed lg:max-w-[230px] lg:mx-auto">
                    {step.text}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <div className="mt-12 md:mt-16 flex justify-center">
            <button
              type="button"
              {...talkNowIntent}
              onClick={() => setIsModalOpen(true)}
              className="group btn btn-accent w-full sm:w-auto"
            >
              Start Your Interior Journey
            </button>
          </div>
        </div>
      </section>

      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default ProcessSection;
