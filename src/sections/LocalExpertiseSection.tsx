"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { responsiveImage } from "@/lib/responsiveImage";
import { projectsData } from "@/views/data/ProjectsData";
import { localAreasData } from "@/views/data/localAreasData";
import { SERVICE_LINKS } from "@/views/data/internalLinks";

// Area pages come from the local SEO data, so new areas show up here automatically.
const AREAS = localAreasData.map((a) => ({ label: a.area, href: a.path, title: `Interior designer in ${a.area}` }));

// Featured projects come from the portfolio data, so names, images and links stay in sync.
const PROJECTS = [
  "forest-edge-interior-design-project-hyderabad",
  "rajapushpa-interior-design-project-hyderabad",
  "sumadhura-horizon-interior-design-project-hyderabad",
].flatMap((slug) => {
  const p = projectsData.find((x) => x.slug === slug);
  return p ? [{ slug, name: p.title.replace(/ Project$/, ""), type: p.shortDescription, image: p.heroImage }] : [];
});

const listVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const LocalExpertiseSection: React.FC = () => {
  return (
    <section className="relative bg-[#FAF9F6] antialiased py-14 md:py-20">
      <div className="max-w-[1400px] mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-center">
        {/* Copy and neighbourhood links */}
        <div>
          <h2 className="text-[#2a120c] font-primary text-heading leading-[1.05] tracking-tight">
            Interior design across Hyderabad.
          </h2>
          <p className="mt-4 md:mt-6 max-w-md text-[#4a1c13]/75 text-lead leading-relaxed">
            Discover relevant services and portfolio projects across Hyderabad&apos;s residential and commercial
            neighborhoods.
          </p>

          <ul className="mt-6 md:mt-8 flex flex-wrap gap-2.5" aria-label="Neighborhoods we work in">
            {AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  title={area.title}
                  className="inline-flex items-center gap-2 rounded-[0.8rem] border border-[#4a1c13]/15 bg-white px-4 py-2.5 text-sm text-[#4a1c13] transition-colors duration-300 hover:border-[#ff7043] hover:text-[#ff7043] focus-visible:border-[#ff7043] focus-visible:text-[#ff7043]"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 text-[#ff7043]" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
                    <circle cx="12" cy="10" r="2.3" />
                  </svg>
                  {area.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Interior design services">
            {SERVICE_LINKS.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="text-[#4a1c13]/70 underline decoration-[#ff7043]/40 underline-offset-4 transition-colors hover:text-[#ff7043] hover:decoration-[#ff7043]"
                >
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/portfolio/" className="btn btn-primary mt-8 w-full sm:w-auto">
            View All Projects
          </Link>
        </div>

        {/* Featured projects: a swipeable row of cards on phones, three across from tablet up */}
        <motion.ul
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:gap-5"
        >
          {PROJECTS.map((project) => (
            <motion.li key={project.slug} variants={itemVariants} className="w-[72vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <Link
                href={`/portfolio/${project.slug}/`}
                className="group block outline-none"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-[#e9e2d8] shadow-[0_20px_40px_-24px_rgba(42,18,12,0.45)]">
                  <img
                    {...responsiveImage(project.image, "(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 72vw")}
                    loading="lazy"
                    decoding="async"
                    alt={`${project.name} interior design project in Hyderabad by Bright Arena Interiors`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-3">
                  <h3 className="font-primary text-[#2a120c] text-lg md:text-xl tracking-tight transition-colors group-hover:text-[#ff7043] group-focus-visible:text-[#ff7043]">
                    {project.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4a1c13]/60">{project.type}</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default LocalExpertiseSection;
