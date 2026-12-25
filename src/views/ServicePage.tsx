import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import BudgetGuide from "@/components/BudgetGuide";
import ClientStories from "@/components/ClientStories";
import CompleteGuide from "@/components/CompleteGuide";
import ConsultationCta from "@/components/ConsultationCta";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import ProcessStages from "@/components/ProcessStages";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ServiceHero from "@/components/ServiceHero";
import { Band, ServiceShell } from "@/components/ServiceShell";
import StyleCards from "@/components/StyleCards";
import TalkNowButton from "@/components/TalkNowButton";
import TurnkeyScope from "@/components/TurnkeyScope";
import TypePicker from "@/components/TypePicker";
import WhatWeDesign from "@/components/WhatWeDesign";
import { serviceJsonLd } from "@/lib/serviceJsonLd";
import { projectsData } from "./data/ProjectsData";
import type { ServiceItem } from "./data/servicesData";

// Every service and local area page shows all projects, under its own heading. Souhithi's own cover is the bedroom already shown in WhatWeDesign, right above the projects.
export const PROJECTS = projectsData.map(({ slug, title, shortDescription, heroImage }) => ({
  slug,
  title,
  shortDescription,
  heroImage: slug.startsWith("souhithi") ? "/projectsImg/souhithi-svr-mansion/breakfast-counter.webp" : heroImage,
}));

interface Props {
  service: ServiceItem;
  hero: Omit<ComponentProps<typeof ServiceHero>, "tag" | "children">;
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

/** Layout shared by the pages under /services/; each page passes its own copy and photos. */
export default function ServicePage({ service, hero, types, design, projectsHeading, styles, process, turnkey, budget, stories, consultation, faq, guide }: Props) {
  return (
    <ServiceShell>
      <JsonLd data={serviceJsonLd(service)} />

      {/* A cream section right after another one drops its top space (pt-0), so the gaps match; the photo rows around the portfolio get 15px more. */}
      <ServiceHero {...hero} tag="Hyderabad">
        <TalkNowButton className="btn btn-accent w-full sm:w-auto">Get My Free Quote</TalkNowButton>
        <Link href="/portfolio/" className="btn btn-outline w-full sm:w-auto">See Projects</Link>
      </ServiceHero>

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
    </ServiceShell>
  );
}
