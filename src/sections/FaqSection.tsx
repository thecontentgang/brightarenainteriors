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
      <section className="relative bg-[#f7f4ee] antialiased py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-start">
          {/* Left: heading + CTA (sticks while the list scrolls on desktop) */}
          <div className="lg:sticky lg:top-28">
            <p className="inline-flex items-center gap-2 text-eyebrow font-semibold uppercase tracking-[0.3em] text-[#8c6b63] mb-3 md:mb-4">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff7043]" />
              Good to know
            </p>
            <h2 className="text-[#4a1c13] font-primary text-heading leading-[1.05] tracking-tight">
              Frequently asked <span className="text-[#ff7043] italic">questions.</span>
            </h2>
            <p className="mt-4 md:mt-6 max-w-md text-[#4a1c13]/70 text-lead leading-relaxed">
              Have something specific in mind? Speak with our design team about your property.
            </p>
            <button
              type="button"
              {...talkNowIntent}
              onClick={() => setIsModalOpen(true)}
              className="group btn btn-primary mt-8 w-full sm:w-auto"
            >
              Ask Our Designers
            </button>
          </div>

          {/* Right: accordion (native <details>, works without JS) */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3"
          >
            {FAQS.map(([q, a], idx) => (
              <details
                key={q}
                open={idx === 0}
                className="group bg-white rounded-2xl border border-[#4a1c13]/5 shadow-sm px-6 py-5 md:px-7 transition-colors open:border-[#ff7043]/30"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[#4a1c13] font-primary text-title leading-tight">{q}</h3>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff7043]/10 text-[#ff7043] text-xl transition-all duration-300 group-open:rotate-45 group-open:bg-[#ff7043] group-open:text-white"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[#4a1c13]/75 text-sm md:text-base leading-relaxed">{a}</p>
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
