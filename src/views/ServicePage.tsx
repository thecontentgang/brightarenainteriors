import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import BudgetGuide from "@/components/BudgetGuide";
import ClientStories from "@/components/ClientStories";
import CompleteGuide from "@/components/CompleteGuide";
import ConsultationCta from "@/components/ConsultationCta";
import FaqList from "@/components/FaqList";
import ImageCarousel from "@/components/ImageCarousel";
import JsonLd from "@/components/JsonLd";
import ProcessStages from "@/components/ProcessStages";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SmoothScroll from "@/components/SmoothScroll";
import StyleCards from "@/components/StyleCards";
import TalkNowButton from "@/components/TalkNowButton";
import TrustedCommunities from "@/components/TrustedCommunities";
import TurnkeyScope from "@/components/TurnkeyScope";
import TypePicker from "@/components/TypePicker";
import WhatWeDesign from "@/components/WhatWeDesign";
import { serviceJsonLd } from "@/lib/serviceJsonLd";
import { projectsData } from "./data/ProjectsData";
import type { ServiceItem } from "./data/servicesData";

// Every service page shows all projects, under its own heading. Souhithi's own cover is the bedroom already shown in WhatWeDesign, right above the projects.
const PROJECTS = projectsData.map(({ slug, title, shortDescription, heroImage }) => ({
  slug,
  title,
  shortDescription,
  heroImage: slug.startsWith("souhithi") ? "/projectsImg/souhithi-svr-mansion/breakfast-counter.webp" : heroImage,
}));

interface Props {
  service: ServiceItem;
  hero: {
    /** Property types beside the "Hyderabad" tag. */
    pill: string;
    h1: ReactNode;
    images: ComponentProps<typeof ImageCarousel>["images"];
    label: string;
    stats: { value: string; label: string }[];
    text: string;
    points: string[];
  };
  types: ComponentProps<typeof TypePicker>;
  design: ComponentProps<typeof WhatWeDesign>;
  projectsHeading: ReactNode;
  styles: ComponentProps<typeof StyleCards>;
  process: ComponentProps<typeof ProcessStages>;
  turnkey: ComponentProps<typeof TurnkeyScope>;
  budget: ComponentProps<typeof BudgetGuide>;
  stories: ComponentProps<typeof ClientStories>;
  consultation: ComponentProps<typeof ConsultationCta>;
  faq: ComponentProps<typeof FaqList>;
  guide: ComponentProps<typeof CompleteGuide>;
}

/** Background of one section: a soft beige strip across the full width, or the plain cream page. Sections take their text, line and accent colours from it, so any section can sit on either. */
function Band({ tinted = false, className = "", children }: { tinted?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`py-14 sm:py-24 [&_:is(h1,h2)]:capitalize [&_:is(h1,h2)_em]:text-(--em) [&>section]:mt-0 ${tinted ? "bg-[#ece1d1] [--accent:#a63c19] [--em:#d64a1e]" : "[--accent:#bf4720] [--em:#e8582b]"} ${className}`}>
      {children}
    </div>
  );
}

/** Layout shared by the pages under /services/; each page passes its own copy and photos. */
export default function ServicePage({ service, hero, types, design, projectsHeading, styles, process, turnkey, budget, stories, consultation, faq, guide }: Props) {
  return (
    <div data-dark-bands className="[--text-heading:clamp(1.5rem,0.95rem+2.9vw,3.25rem)] flow-root min-h-screen bg-[#f7f4ee] font-secondary text-[#4a1c13] antialiased">
      <JsonLd data={serviceJsonLd(service)} />
      <SmoothScroll />

      {/* A cream section right after another one drops its top space (pt-0), so the gaps match; the photo rows around the portfolio get 15px more. */}
      {/* HERO. The top padding clears the fixed navbar; the image crops hide the photos' top right watermark. */}
      <Band className="mt-2 pt-[78px]! sm:mt-4 sm:pt-[70px]! md:pt-[94px]! xl:pt-[72px]!">
        <section aria-labelledby="hero-h" className="mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-white p-1.5 pr-2.5 text-[#4a1c13] text-[clamp(9px,2.8vw,11px)] font-semibold whitespace-nowrap sm:gap-2.5 sm:pr-4 sm:text-[13px]">
            <span className="rounded-full bg-[#ff7043] px-2 py-1.5 font-label text-[10px] font-normal uppercase leading-none tracking-[0.12em] lg:font-bold lg:tracking-[2px] text-white sm:px-3 sm:py-2">Hyderabad</span>
            {hero.pill}
          </p>
          <h1 id="hero-h" className="mx-auto mt-5 sm:mt-7 max-w-5xl font-primary text-[clamp(32px,5vw,64px)] leading-[0.98] tracking-tight text-balance">
            {hero.h1}
          </h1>
          <div className="mt-6 sm:mt-8">
            <ImageCarousel
              images={hero.images}
              label={hero.label}
              sizes="(min-width: 1152px) 1088px, 100vw"
              imgClassName="aspect-[4/3] object-left lg:aspect-[21/10] lg:object-bottom"
            />
          </div>
          <dl className="mt-6 grid grid-cols-4 divide-x divide-current/15 sm:mt-10">
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 px-0.5 sm:gap-2">
                <dt className="text-[clamp(9px,2.8vw,14px)] leading-tight text-current/75">{s.label}</dt>
                <dd className="font-primary text-[clamp(24px,4vw,44px)] leading-none tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-current/80 text-balance sm:mt-10">
            {hero.text}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <TalkNowButton className="btn btn-accent w-full sm:w-auto">Get My Free Quote</TalkNowButton>
            <Link href="/portfolio/" className="btn btn-outline w-full sm:w-auto">See Projects</Link>
          </div>
          <ul className="mt-8 flex justify-center gap-[clamp(8px,3vw,32px)] text-[clamp(9.5px,2.9vw,15px)] font-semibold whitespace-nowrap">
            {hero.points.map((point) => (
              <li key={point} className="flex items-center gap-1 sm:gap-2.5">
                <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 rounded-full bg-[#ff7043] p-[3px] text-white sm:size-5 sm:p-1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {point}
              </li>
            ))}
          </ul>
        </section>
      </Band>

      <Band className="pt-0! [&_.font-secondary]:font-label [&_.font-secondary]:text-[10px] [&_.font-secondary]:font-normal lg:[&_.font-secondary]:leading-[15px] lg:[&_.font-secondary]:font-bold lg:[&_.font-secondary]:tracking-[2px] lg:[&_.font-secondary]:text-[#ff7043]">
        <TrustedCommunities />
      </Band>

      <Band tinted>
        <TypePicker {...types} />
      </Band>

      <Band>
        <WhatWeDesign {...design} />
      </Band>

      <Band className="pt-[15px]!">
        <ProjectsShowcase heading={projectsHeading} projects={PROJECTS} />
      </Band>

      <Band className="pt-[15px]!">
        <StyleCards {...styles} />
      </Band>

      <Band tinted>
        <ProcessStages {...process} />
      </Band>

      <Band>
        <TurnkeyScope {...turnkey} />
      </Band>

      <Band className="pt-0!">
        <BudgetGuide {...budget} />
      </Band>

      <Band className="pt-0!">
        <ClientStories {...stories} />
      </Band>

      <Band className="pt-0!">
        <ConsultationCta {...consultation} />
      </Band>

      <Band className="pt-0!">
        <FaqList {...faq} />
      </Band>

      <Band className="pt-0! pb-2! md:pb-0!">
        <CompleteGuide {...guide} />
      </Band>
    </div>
  );
}
