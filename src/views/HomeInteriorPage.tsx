import Link from "next/link";
import type { ReactNode } from "react";
import BudgetGuide from "@/components/BudgetGuide";
import ClientStories from "@/components/ClientStories";
import CompleteGuide from "@/components/CompleteGuide";
import ConsultationCta from "@/components/ConsultationCta";
import FaqList from "@/components/FaqList";
import HomeTypePicker, { type HomeType } from "@/components/HomeTypePicker";
import ImageCarousel from "@/components/ImageCarousel";
import JsonLd from "@/components/JsonLd";
import ProcessStages from "@/components/ProcessStages";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import SmoothScroll from "@/components/SmoothScroll";
import StyleCards, { type StyleCard } from "@/components/StyleCards";
import TalkNowButton from "@/components/TalkNowButton";
import TrustedCommunities from "@/components/TrustedCommunities";
import TurnkeyScope from "@/components/TurnkeyScope";
import WhatWeDesign from "@/components/WhatWeDesign";
import { serviceJsonLd } from "@/lib/serviceJsonLd";
import { HOME_INTERIOR_GUIDE } from "./data/homeInteriorGuide";
import { projectsData } from "./data/ProjectsData";
import type { ServiceItem } from "./data/servicesData";

// Souhithi's own cover is the bedroom already shown in WhatWeDesign, right above the projects.
const PROJECTS = projectsData.map(({ slug, title, shortDescription, heroImage }) => ({
  slug,
  title,
  shortDescription,
  heroImage: slug.startsWith("souhithi") ? "/projectsImg/souhithi-svr-mansion/breakfast-counter.webp" : heroImage,
}));

const HERO_IMAGES = [
  { src: "/hall-area.webp", alt: "Living room with a backlit marble TV wall" },
  { src: "/Bed-room.webp", alt: "Bedroom with a padded headboard and fitted wardrobe" },
  { src: "/projectsImg/bougainvillea-villa/kitchen.webp", alt: "Open kitchen with marble backsplash and dining table" },
  { src: "/hom-interiors-service.webp", alt: "Living and dining area with a decorative partition and staircase" },
];

const STATS = [
  { value: "350+", label: "Luxury homes" },
  { value: "30+", label: "Communities" },
  { value: "15+", label: "Years" },
  { value: "100%", label: "Satisfaction" },
];

const POINTS = ["Free consultation", "Turnkey homes", "Clear scope"];

const HOME_TYPES: HomeType[] = [
  {
    name: "Every property",
    note: "Apartments, homes, villas",
    plan: "home",
    image: { src: "/projectsImg/sumadhura-horizon/hall-area-three.webp", alt: "Hall with a carved ceiling, TV wall and painted folding screen" },
    heading: "Every property, planned its own way",
    text: "Apartments, independent homes and villas each need a different plan. We start with how your rooms need to function, then shape storage, lighting and finishes so the whole home feels connected.",
    plansFor: ["Apartment efficiency", "Independent-home coordination", "Villa architecture"],
    guide: "#guide-1-3",
  },
  {
    name: "2BHK",
    note: "Smart, compact living",
    plan: "2BHK",
    image: { src: "/projectsImg/rajapushpa/rp-img2.webp", alt: "Living room with a curved mustard sofa and leaf mural" },
    heading: "2BHK: smart use of every square foot",
    text: "A 2BHK depends on careful use of floor area: a streamlined living space, efficient kitchen storage, well-organised wardrobes and flexible furniture that still suits your future needs.",
    plansFor: ["Storage in every wall", "Multi-use rooms", "Light, open feel"],
    guide: "#guide-1-4",
  },
  {
    name: "3BHK & Villa",
    note: "Room for every routine",
    plan: "3BHK or villa",
    image: { src: "/projectsImg/bougainvillea-villa/living-room.webp", alt: "Villa living room with a lift, dining area and staircase" },
    heading: "3BHK & villas: space with intent",
    text: "More space still needs planning. In 3BHKs and villas we balance larger rooms and varying ceiling heights with clear zoning, layered lighting and room-by-room personalisation.",
    plansFor: ["Zoned family spaces", "Custom furniture", "Stronger architecture"],
    guide: "#guide-1-5",
  },
  {
    name: "Apartments",
    note: "Planned within the layout",
    plan: "apartment",
    image: { src: "/projectsImg/kollur/kl-img1.webp", alt: "Apartment living room with a corner sofa and metal wall art" },
    heading: "Apartments: working with fixed layouts",
    text: "Apartments come with fixed conditions that cannot always be changed. We plan around them with built-in storage and visual continuity, so the flat feels larger and calmer.",
    plansFor: ["Builder & site rules", "Fixed-layout planning", "Society timelines"],
    guide: "#guide-1-6",
  },
  {
    name: "Complete homes",
    note: "One connected design",
    plan: "complete home",
    image: { src: "/projectsImg/souhithi-svr-mansion/breakfast-counter-straight-view.webp", alt: "Blue and white kitchen with a breakfast counter beside the pooja doors" },
    heading: "Complete homes, planned as one",
    text: "A complete home is more than decorative styling: layouts, storage, lighting and finishes planned together, around your family’s routines and easy maintenance.",
    plansFor: ["Every room together", "One material story", "One execution plan"],
    guide: "#guide-1-7",
  },
];

/*
 * /services/home-interior-designs-hyderabad/. All page copy is written here, section by section;
 * servicesData.ts only holds the /services card and SEO fields.
 */
const FAQS = [
  {
    q: "What services are included in home interior design in Hyderabad?",
    a: "Home interiors can include space planning, modular kitchens, wardrobes, living room and bedroom interiors, furniture, lighting, electrical coordination, ceilings, finishes, and installation. The exact scope depends on the property and requirements. Bright Arena can discuss complete or selected-room solutions during a consultation.",
  },
  {
    q: "How can the best interior designers in Hyderabad be selected?",
    a: "Compare portfolio relevance, material transparency, design process, project coordination, workmanship, communication and after-sales support. The cheapest quotation is not always the best value. A detailed consultation can reveal whether the designer understands the property's layout, lifestyle requirements, budget and expected level of customisation.",
  },
  {
    q: "How much does Home Interior Design in Hyderabad cost?",
    a: "There is no single suitable price because costs depend on property size, materials, furniture, kitchen and wardrobe scope, hardware, lighting, electrical work and customisation. A site-specific quotation provides a more realistic figure. Bright Arena can assess the project requirements before preparing a tailored scope and quote.",
  },
  {
    q: "Is turnkey home interior design suitable for apartments?",
    a: "Yes. Turnkey Home Interior Design Hyderabad can suit homeowners who prefer one team to coordinate design, manufacturing and installation. It can reduce the effort involved in managing separate vendors. The scope, materials, payment stages, timelines, exclusions and responsibilities should be clearly documented before work begins.",
  },
  {
    q: "Can affordable home interior design still look premium?",
    a: "Yes. A refined result depends on proportion, colour, lighting, storage and material coordination rather than using expensive finishes everywhere. Affordable Home Interior Design Hyderabad can focus investment on high-use areas while simplifying lower-priority decorative elements. Smart specification decisions can protect the budget without making the home look basic.",
  },
  {
    q: "How can a consultation with Bright Arena be started?",
    a: "Share the property details, floor plan if available, number of rooms, broad design preference, storage requirements, and approximate budget. Bright Arena can then discuss suitable options for the residence. A consultation helps clarify scope before major design or execution decisions are made.",
  },
];

const STYLES: StyleCard[] = [
  {
    tag: "Modern",
    image: { src: "/projectsImg/forest-edge/fe-img2.webp", alt: "Living room with a grey sectional sofa, rust cushions and a gold sunburst wall panel", crop: "object-left origin-left scale-130" },
    heading: "Modern with character",
    text: "Warm, comfortable minimalism with disciplined proportions and room for personality.",
    more: "Read more about modern interiors",
    guide: "#guide-2-1",
  },
  {
    tag: "Luxury",
    image: { src: "/projectsImg/etna/sr-img1.webp", alt: "Living room with a brass chandelier, panelled walls and a white marble table", crop: "object-left-bottom origin-bottom-left scale-125" },
    heading: "Luxury for premium spaces",
    text: "Custom furniture, layered lighting and refined surfaces, chosen with upkeep in mind.",
    more: "Read more about luxury interiors",
    guide: "#guide-2-2",
  },
  {
    tag: "Premium",
    image: { src: "/hom-interiors-service.webp", alt: "Living and dining space with a gold screen partition and framed marble art", crop: "object-left-bottom origin-bottom-left scale-125" },
    heading: "Premium, elevated detail",
    text: "Sophisticated materials and custom elements, specified with restraint for real households.",
    more: "Read more about premium interiors",
    guide: "#guide-2-3",
  },
  {
    tag: "Affordable",
    image: { src: "/projectsImg/kollur/kl-img10.webp", alt: "Soft pink bedroom with a padded headboard and simple wall panels", crop: "object-left-bottom origin-bottom-left scale-125" },
    heading: "Affordable, with real value",
    text: "Clear priorities and a complete scope, not just the lowest quotation.",
    more: "Read more about affordable interiors",
    guide: "#guide-2-4",
  },
  {
    tag: "Customised",
    image: { src: "/projectsImg/varaprasad/vp-img15.png", alt: "Home theatre with a starlit ceiling and floor seating", crop: "object-right-top origin-top-right scale-125" },
    heading: "Customised to your needs",
    text: "Built-ins that use awkward corners, unusual dimensions and specific storage needs.",
    more: "Read more about customised interiors",
    guide: "#guide-2-5",
  },
  {
    tag: "Decoration",
    image: { src: "/Bed-room.webp", alt: "Bedroom with a cream channelled headboard, mustard throw and abstract art", crop: "object-left-bottom origin-bottom-left scale-125" },
    heading: "Decoration with a refined finish",
    text: "The final layer of personality, kept consistent from room to room.",
    more: "Read more about home decoration interiors",
    guide: "#guide-2-6",
  },
];

/** Background of one section: a brown card with curved corners, or the plain cream page. Sections take their text, line and accent colours from it, so any section can sit on either. */
function Band({ dark = false, className = "", children }: { dark?: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={`py-14 sm:py-24 [&_:is(h1,h2)_em]:text-(--em) [&>section]:mt-0 ${dark ? "mx-2 rounded-[28px] bg-[#4a1c13] max-sm:[&>section]:px-3 sm:mx-4 sm:rounded-[40px] text-[#f7f4ee] [--accent:#ffb199] [--em:#ff7043]" : "[--accent:#bf4720] [--em:#e8582b]"} ${className}`}>
      {children}
    </div>
  );
}

export default function HomeInteriorPage({ service }: { service: ServiceItem }) {
  return (
    <div data-dark-bands className="[--text-heading:clamp(1.5rem,0.95rem+2.9vw,3.25rem)] flow-root min-h-screen bg-[#f7f4ee] font-secondary text-[#4a1c13] antialiased">
      <JsonLd data={serviceJsonLd(service)} />
      <SmoothScroll />

      {/* Brown cards and cream space take turns down the page. */}
      {/* HERO. The top padding clears the fixed navbar, and from md the breadcrumb; the image crops hide the photos' top right watermark. */}
      <Band dark className="mt-2 pt-[78px]! sm:mt-4 sm:pt-[70px]! md:pt-[140px]! lg:pt-[94px]! xl:pt-[72px]!">
        <section aria-labelledby="hero-h" className="mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-[#f7f4ee] p-1.5 pr-2.5 text-[#4a1c13] text-[clamp(9px,2.8vw,11px)] font-semibold whitespace-nowrap sm:gap-2.5 sm:pr-4 sm:text-[13px]">
            <span className="rounded-full bg-[#ff7043] px-2 py-1.5 text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] text-white sm:px-3 sm:py-2 sm:text-[11px]">Hyderabad</span>
            Apartments · Independent homes · Villas
          </p>
          <div className="relative mt-3 sm:mt-4">
            {/* Dark on the photos' bright ceilings, with a soft light edge for the darker spots. Swipes pass through. */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-3 pt-4 text-[#4a1c13] [--em:#bf4720] [text-shadow:0_0_3px_#fff,0_0_10px_#fff,0_0_26px_#fff] sm:px-8 sm:pt-5">
              <h1 id="hero-h" className="mx-auto max-w-5xl font-primary text-[5.3vw] leading-[0.98] tracking-tight text-balance md:text-[clamp(38px,4.6vw,60px)]">
                Home Interior Design in Hyderabad for <em>Modern Homes</em>
              </h1>
            </div>
            <ImageCarousel
              images={HERO_IMAGES}
              label="Home interiors by Bright Arena"
              sizes="(min-width: 1152px) 1088px, 100vw"
              imgClassName="aspect-[4/3] object-left lg:aspect-[21/10] lg:object-bottom"
            />
          </div>
          <dl className="mt-6 grid grid-cols-4 divide-x divide-current/15 sm:mt-10">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 px-0.5 sm:gap-2">
                <dt className="text-[clamp(9px,2.8vw,14px)] leading-tight text-current/75">{s.label}</dt>
                <dd className="font-primary text-[clamp(24px,4vw,44px)] leading-none tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-current/80 text-balance sm:mt-10">
            From an empty floor plan to a finished home: kitchens, wardrobes, living spaces and complete turnkey interiors, planned around how your family actually lives.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <TalkNowButton className="btn btn-accent w-full sm:w-auto">Get My Free Quote</TalkNowButton>
            <Link href="/portfolio/" className="btn btn-ghost w-full sm:w-auto">See Projects</Link>
          </div>
          <ul className="mt-8 flex justify-center gap-[clamp(8px,3vw,32px)] text-[clamp(9.5px,2.9vw,15px)] font-semibold whitespace-nowrap">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-1 sm:gap-2.5">
                <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 rounded-full bg-[#ff7043] p-[3px] text-white sm:size-5 sm:p-1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {point}
              </li>
            ))}
          </ul>
        </section>
      </Band>

      <Band>
        <TrustedCommunities />
      </Band>

      <Band dark>
        <HomeTypePicker homes={HOME_TYPES} />
      </Band>

      <Band>
        <WhatWeDesign />
      </Band>

      <Band dark>
        <ProjectsShowcase projects={PROJECTS} />
      </Band>

      <Band>
        <StyleCards styles={STYLES} />
      </Band>

      <Band dark>
        <ProcessStages />
      </Band>

      <Band>
        <TurnkeyScope />
      </Band>

      <Band dark>
        <BudgetGuide />
      </Band>

      <Band>
        <ClientStories />
      </Band>

      {/* Three cream sections in a row: only the first keeps its top space, so every gap is the same. */}
      <Band className="pt-0!">
        <ConsultationCta />
      </Band>

      <Band className="pt-0!">
        <FaqList faqs={FAQS} />
      </Band>

      <Band dark>
        <CompleteGuide
          heading={<>Home interior design in Hyderabad: <em>the complete guide</em></>}
          summary="6 chapters, 24 topics, about 17 minutes of reading"
          chapters={HOME_INTERIOR_GUIDE}
        />
      </Band>
    </div>
  );
}
