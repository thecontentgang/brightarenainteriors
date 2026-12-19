"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { responsiveImage } from "@/lib/responsiveImage";

const services = [
  {
    id: "01",
    title: "Home Interiors",
    href: "/services/home-interior-designs-hyderabad/",
    description: "Personalized spaces for apartments and independent homes.",
    image: "/hom-interiors-service.webp",
  },
  {
    id: "02",
    title: "Luxury & Villa Interiors",
    href: "/luxury-interior-designers-in-hyderabad/",
    description: "Refined details, thoughtful layouts and tailored finishes.",
    image: "/projectsImg/etna/sr-img1.webp",
  },
  {
    id: "03",
    title: "Commercial Interiors",
    href: "/services/commercial-interior-designers-in-hyderabad/",
    description: "Purposeful interiors for customer-facing businesses.",
    image: "/projectsImg/banali/bf-img3.png",
  },
  {
    id: "04",
    title: "Office Interiors",
    href: "/services/office-interior-designers-in-hyderabad/",
    description: "Functional, considered spaces for modern workplaces.",
    image: "/office-spaces.webp",
  },
  {
    id: "05",
    title: "2D & 3D Interior Design",
    href: "/services/2d-3d-interior-design-services-in-hyderabad/",
    description: "Explore your space and design direction before execution.",
    image: "/projectsImg/varaprasad/vp-img15.png",
  },
];

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const ServicesSection: React.FC = () => {
  return (
    <section className="relative bg-[#f7f4ee] antialiased py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-5 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="inline-flex items-center gap-2 text-eyebrow font-semibold uppercase tracking-[0.3em] text-[#8c6b63] mb-3 md:mb-4">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ff7043]" />
            Our expertise
          </p>
          <h2 className="text-[#4a1c13] font-primary text-heading leading-[1.05] tracking-tight">
            Interior design services{" "}
            <span className="text-[#ff7043] italic">in Hyderabad</span>
          </h2>
          <p className="mt-3 md:mt-4 mx-auto max-w-2xl text-[#4a1c13]/70 text-lead leading-relaxed">
            From a single vision to a complete interior, discover services suited to your property and aspirations.
          </p>
        </div>

        {/* 3x2 grid on desktop: 5 services + a consultation card in the 6th slot; 2 columns on tablets, 1 on phones */}
        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {services.map((service) => (
            <motion.li key={service.id} variants={cardVariants}>
              <Link
                href={service.href}
                className="relative block aspect-[3/4] bg-[#2a110b] rounded-[1.5rem] md:rounded-[1.75rem] overflow-hidden group shadow-xl"
              >
                <img
                  {...responsiveImage(service.image, "(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw")}
                  loading="lazy"
                  decoding="async"
                  alt={`${service.title} interior design by Bright Arena Interiors in Hyderabad`}
                  className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />

                {/* Gradient keeps the text readable */}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                <span aria-hidden="true" className="absolute top-5 left-5 text-white/70 text-xs font-semibold tracking-[0.3em]">
                  {service.id}
                </span>

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white transition-all duration-300 group-hover:bg-[#ff7043] group-hover:border-[#ff7043] group-hover:rotate-45"
                >
                  ↗
                </span>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">
                  <h3 className="text-white text-title font-medium font-primary tracking-tight leading-tight mb-2 drop-shadow-lg">
                    {service.title}
                  </h3>
                  <p className="text-white/80 text-sm md:text-base leading-relaxed font-secondary">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}

          {/* 6th slot: consultation card */}
          <motion.li variants={cardVariants}>
            <Link
              href="/contact/"
              className="relative flex flex-col justify-between aspect-[3/4] bg-[#4a1c13] rounded-[1.5rem] md:rounded-[1.75rem] overflow-hidden group shadow-xl p-6 md:p-8"
            >
              <span aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ff7043]/20 blur-2xl transition-transform duration-700 group-hover:scale-125" />
              <span className="relative text-[#ffb08f] text-xs font-semibold uppercase tracking-[0.3em]">
                Not sure where to start?
              </span>
              <div className="relative">
                <h3 className="text-[#f7f4ee] text-title font-primary leading-tight tracking-tight mb-6">
                  Talk to our designers about your space.
                </h3>
                <span className="btn btn-accent group-hover:bg-[#ffc107] group-hover:border-[#ffd54f] group-hover:text-[#4a1c13]">
                  Book a Free Consultation
                </span>
              </div>
            </Link>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
};

export default ServicesSection;
