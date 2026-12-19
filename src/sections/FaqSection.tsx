"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import JsonLd from "../components/JsonLd";
import ProjectModal, { talkNowIntent } from "../components/LazyProjectModal";

const FAQS: [string, string][] = [
  [
    "What interior design services do you offer?",
    "We design home interiors, luxury and villa interiors, commercial interiors and office interiors in Hyderabad. Our work covers space planning, 2D layouts, 3D visualization, material and finish selection, and coordination of execution on site.",
  ],
  [
    "Can you design apartments and villas?",
    "Yes. We design apartments of every size as well as independent homes and villas. Each layout is planned around the property and how your household lives in it.",
  ],
  [
    "Do you provide turnkey interior execution?",
    "Yes. We can plan the design and execution scope together and coordinate the work on site through to handover. The agreed scope is confirmed in writing before work begins.",
  ],
  [
    "Can I see 3D designs before execution?",
    "Yes. Once the 2D layout is approved, we prepare 3D visuals so you can review proportions, materials and lighting before execution starts.",
  ],
  [
    "How much do home interiors cost in Hyderabad?",
    "Cost depends on property size, scope, materials, custom furniture, kitchen and wardrobe requirements, and site conditions. We share a project-specific estimate after reviewing your floor plan, scope and preferred finish level.",
  ],
  [
    "How long does an interior project take?",
    "Timelines depend on scope, design approvals, material lead times and site readiness. After reviewing your property and requirements, we share a confirmed timeline in the proposal.",
  ],
  [
    "Where is your studio located?",
    "Our studio is at 4th Floor, 23 Nordwest, P Janardhan Reddy Nagar, Gachibowli, Hyderabad, Telangana 500032.",
  ],
  [
    "How do I book a design consultation?",
    "Use the “Ask Our Designers” button on this page or call +91 8978 222 980. Share a few details about your property and we will get in touch to plan the next step.",
  ],
];

// Built from the same array as the visible FAQs so the markup always matches the page word for word.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const FaqSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="relative bg-[#FAF9F6] antialiased py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12">
          {/* Header: heading left, short note and CTA right */}
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
            <h2 className="text-[#2a120c] font-primary text-heading leading-[1.05] tracking-tight">
              Frequently asked questions
            </h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:flex-col md:items-end lg:flex-row lg:items-center">
              <p className="max-w-xs text-[#4a1c13]/70 text-[15px] leading-relaxed md:text-right lg:text-left">
                Something specific in mind? Speak with our design team.
              </p>
              <button
                type="button"
                {...talkNowIntent}
                onClick={() => setIsModalOpen(true)}
                className="btn btn-accent w-full shrink-0 sm:w-auto"
              >
                Ask Our Designers
              </button>
            </div>
          </div>

          {/* Two columns of hairline-divided questions on desktop; native <details> works without JS */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 md:mt-12 grid grid-cols-1 items-start md:grid-cols-2 md:gap-x-12 border-b border-[#4a1c13]/10 md:border-b-0"
          >
            {FAQS.map(([q, a]) => (
              <details key={q} className="group border-t border-[#4a1c13]/10 md:[&:nth-last-child(-n+2)]:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 md:py-5 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-primary text-[#2a120c] text-[17px] md:text-lg leading-snug transition-colors group-hover:text-[#ff7043] group-open:text-[#ff7043]">
                    {q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="relative h-7 w-7 shrink-0 rounded-full border border-[#4a1c13]/15 transition-colors duration-300 group-open:border-[#ff7043] group-open:bg-[#ff7043]"
                  >
                    <span className="absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 bg-[#4a1c13] transition-colors group-open:bg-white" />
                    <span className="absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 bg-[#4a1c13] transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <p className="-mt-1 pb-5 pr-11 text-[#4a1c13]/75 text-sm md:text-[15px] leading-relaxed">{a}</p>
              </details>
            ))}
          </motion.div>
        </div>
      </section>

      <ProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default FaqSection;
