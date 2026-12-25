import AreasMap, { type AreaName } from "@/components/AreasMap";
import ClientStories from "@/components/ClientStories";
import CompleteGuide from "@/components/CompleteGuide";
import ConsultationCta from "@/components/ConsultationCta";
import EstimateBuilder from "@/components/EstimateBuilder";
import FaqList from "@/components/FaqList";
import PlanCompare from "@/components/PlanCompare";
import ProcessStages from "@/components/ProcessStages";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ServiceHero from "@/components/ServiceHero";
import { Band, ServiceShell } from "@/components/ServiceShell";
import TalkNowButton from "@/components/TalkNowButton";
import TurnkeyScope from "@/components/TurnkeyScope";
import TypePicker from "@/components/TypePicker";
import WhatWeDesign from "@/components/WhatWeDesign";
import WhyUs from "@/components/WhyUs";
import { buildGuide } from "@/lib/serviceGuide";
import { whatsappUrl } from "@/lib/whatsapp";
import { localAreaCopy, type PropertyType } from "./data/localAreaCopy";
import { findLocalArea, type LocalArea } from "./data/localAreasData";
import NotFoundPage from "./NotFoundPage";
import { ICON } from "./serviceIcons";
import { PROJECTS } from "./ServicePage";

const NOTES: Record<PropertyType, string> = {
  "2 BHK": "Compact homes",
  "3 BHK": "Flexible rooms",
  "4 BHK": "Larger homes",
  Villa: "Multiple zones",
  Office: "Workplaces",
};
/** Every area answers the same ten questions in the same order. */
const FAQ_TOPICS = { Cost: [0, 2, 3, 4], Design: [1, 5, 8, 9], Process: [6, 7] };
const ROOMS = ["Modular kitchens", "Bedrooms & wardrobes", "Living rooms", "TV units & ceilings"];

/** The long text comes in two lengths: Gachibowli, HITEC City and Kondapur have 17 sections, Madhapur and Whitefields 11. */
function areaGuide({ slug, area, content, faqIntro }: LocalArea) {
  // Sub-headings become topics of their own, and the introduction to the questions joins the last chapter.
  const text = `${content.replace(/^### /gm, "## ")}\n## Before you ask for a quote\n${faqIntro.join("\n")}`;
  const long = text.includes("\n## Six Steps");
  const intro = `Interior design in ${area}`;
  const guide = buildGuide({ slug, content: text }, intro, long
    ? [
        [`Living in ${area}`, [0, 1, 5]],
        ["Homes, villas and offices", [2, 3, 6, 4]],
        ["Rooms and details", [7, 8, 9]],
        ["From concept to handover", [10, 11]],
        ["What it costs", [12, 13]],
        ["Choosing your designer", [14, 15, 16, 17, 18]],
      ]
    : [
        [`Living in ${area}`, [0, 1, 3]],
        ["Homes, villas and offices", [2, 4]],
        ["Rooms and details", [5]],
        ["From concept to handover", [6, 7]],
        ["What it costs", [8]],
        ["Choosing your designer", [9, 10, 11, 12]],
      ]);
  const section = long
    ? { bhk: 6, villa: 3, office: 4, rooms: 7, handover: 11, cost: 12, why: 14 }
    : { bhk: 4, villa: 2, office: 2, rooms: 5, handover: 7, cost: 8, why: 9 };
  return { ...guide, to: (name: keyof typeof section) => guide.at(section[name]) };
}

/** /interior-designer-<area>/: the service page design, with the sections only a local page needs. */
export default function LocalAreaPage({ slug }: { slug: string }) {
  const page = findLocalArea(slug);
  if (!page) return <NotFoundPage />;
  const { area } = page;
  const copy = localAreaCopy[slug];
  const guide = areaGuide(page);
  const whatsapp = whatsappUrl(`Hi Bright Arena, I'd like to discuss my floor plan. My property is in ${area}.`);

  return (
    <ServiceShell>
      {/* A cream section right after another one drops its top space (pt-0), so the gaps match. */}
      <ServiceHero
        tag={area}
        pill="Apartments · Villas · Offices"
        h1={<>Interior Designer in <em><span className="whitespace-nowrap">{area},</span> Hyderabad</em></>}
        images={copy.hero.images}
        label="Interiors by Bright Arena"
        stats={[
          { value: "350+", label: "Homes" },
          { value: "30+", label: "Communities" },
          { value: "15+", label: "Years" },
          { value: "2D/3D", label: "Before work" },
        ]}
        text={copy.hero.text}
        points={["Free consultation", "Site visit", "Clear scope"]}
      >
        <TalkNowButton className="btn btn-accent w-full sm:w-auto">Book a Design Consultation</TalkNowButton>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full sm:w-auto">WhatsApp Your Floor Plan</a>
      </ServiceHero>

      <Band tinted>
        <TypePicker
          heading={<>What are <em>you planning?</em></>}
          hint="Pick your property to see how we plan it."
          label="Property type"
          items={(Object.keys(NOTES) as PropertyType[]).map((name) => {
            const { image, plan: [heading, text, plansFor] } = copy.types[name];
            return {
              name,
              note: NOTES[name],
              image,
              heading,
              text,
              plansFor,
              plan: name === "Villa" || name === "Office" ? name.toLowerCase() : name,
              guide: guide.to(name === "Villa" ? "villa" : name === "Office" ? "office" : "bhk"),
            };
          })}
        />
      </Band>

      <Band>
        <WhatWeDesign
          heading={<>Interior design for <em>every room</em></>}
          text="Complete homes or selected rooms, planned as one connected space."
          rooms={copy.rooms.map((photo, i) => ({ name: ROOMS[i], ...photo }))}
          elements={[
            { name: "Work corners", icon: ICON.desk },
            { name: "Kids’ rooms", icon: ICON.bed },
            { name: "Lighting", icon: ICON.lighting },
            { name: "Electrical planning", icon: ICON.electrical },
            { name: "Storage", icon: ICON.storage },
            { name: "Custom furniture", icon: ICON.furniture },
          ]}
          link={{ label: "How the rooms work together", guide: guide.to("rooms") }}
        />
      </Band>

      <Band className="pt-0!">
        <PlanCompare
          heading={<>See your home <em>before it’s built</em></>}
          text="Approve the layout and the look before a single material is ordered. Drag across the picture to compare."
          steps={["Floor plan", "2D layout", "3D view"]}
          image={{ src: "/hall-area.webp", alt: "3D view of a living room with a backlit marble TV wall", crop: "object-left-bottom origin-bottom-left scale-130" }}
        />
      </Band>

      <Band className="pt-0!">
        <ProjectsShowcase heading={<>Homes we have <br /><em>handed over</em></>} projects={PROJECTS} />
      </Band>

      <Band tinted>
        <ProcessStages
          heading={<>From concept <em>to handover</em></>}
          text="Six connected steps, from drawings to site."
          scene="living"
          stages={[
            { name: "Brief", note: "Routines and priorities", look: 0 },
            { name: "Measure", note: "Site visit, exact sizes", look: 1 },
            { name: "Space plan", note: "Furniture and movement", look: 2 },
            { name: "2D / 3D", note: "See every room", look: 3 },
            { name: "Approve", note: "Materials and quotation", look: 5 },
            { name: "Handover", note: "Execution and review", look: 7 },
          ]}
        />
      </Band>

      <Band>
        <TurnkeyScope
          light
          heading={<>One connected team, <em>design to handover</em></>}
          text={copy.turnkey}
          link={{ label: "Read about turnkey and our process", guide: guide.to("handover") }}
          scopeTitle="Before choosing turnkey, confirm"
          scope={["Rooms included", "Materials", "Site work", "Responsibilities", "Approvals", "Changes", "Timeline", "Exclusions"]}
        />
      </Band>

      <Band className="pt-0!">
        <EstimateBuilder
          heading={<>What shapes interior cost <em>in {area}</em></>}
          text={copy.budget}
          quote={{ title: "Every quote should clearly show", items: ["Materials & hardware", "Quantities", "Rooms covered", "Services", "Exclusions"] }}
          link={{ label: `Full cost guide for ${area}`, guide: guide.to("cost") }}
        />
      </Band>

      <Band className="pt-0!">
        <ClientStories heading={<>Hear it from <em>our homeowners</em></>} />
      </Band>

      <Band className="pt-0!">
        <WhyUs
          heading={<>Why choose <em>Bright Arena Interiors</em></>}
          text={copy.why}
          reasons={[
            { name: "Floor plan first", text: "Your layout and routines shape the design before any style is chosen.", icon: ICON.plan },
            { name: "Personalised", text: "Homes with the same BHK label don’t get identical interiors.", icon: ICON.custom },
            { name: "Seen in 2D / 3D", text: "Important decisions are easier to understand before you approve them.", icon: ICON.cube },
            { name: "Coordinated", text: "The agreed concept stays connected to what happens on site.", icon: ICON.route },
          ]}
          stats={[["350+", "Homes"], ["30+", "Communities"], ["15+", "Years"]]}
          link={{ label: "How to compare designers", guide: guide.to("why") }}
        />
      </Band>

      <Band className="pt-0!">
        <AreasMap heading={<>Areas we serve <em>around {area}</em></>} text={copy.areas.text} current={area as AreaName} areas={copy.areas.list} whatsapp={whatsapp} />
      </Band>

      <Band className="pt-0!">
        <ConsultationCta {...copy.consultation} />
      </Band>

      <Band className="pt-0!">
        <FaqList text={`Straight answers for ${area}, tied to your property rather than universal promises.`} faqs={page.faqs} topics={FAQ_TOPICS} whatsapp={whatsapp} />
      </Band>

      <Band className="pt-0! pb-2! md:pb-0!">
        <CompleteGuide heading={<>Interior design in {area}: <em>the complete guide</em></>} summary={guide.summary} chapters={guide.chapters} />
      </Band>
    </ServiceShell>
  );
}
