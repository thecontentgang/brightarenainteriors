import Link from "next/link";
import AreaList from "@/components/AreaList";
import BudgetGuide from "@/components/BudgetGuide";
import ClientStories from "@/components/ClientStories";
import CompleteGuide from "@/components/CompleteGuide";
import ConsultationCta from "@/components/ConsultationCta";
import DesignerChecks from "@/components/DesignerChecks";
import FaqJsonLd from "@/components/FaqJsonLd";
import FaqList from "@/components/FaqList";
import PlanCompare from "@/components/PlanCompare";
import ProcessStages from "@/components/ProcessStages";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ServiceHero from "@/components/ServiceHero";
import { Band, ServiceShell } from "@/components/ServiceShell";
import TalkNowButton from "@/components/TalkNowButton";
import TypePicker from "@/components/TypePicker";
import WhatWeDesign from "@/components/WhatWeDesign";
import WhyUs from "@/components/WhyUs";
import { buildGuide } from "@/lib/serviceGuide";
import { whatsappUrl } from "@/lib/whatsapp";
import { CHECKS, REASONS, TOP_DESIGNER_FAQS, TOP_DESIGNER_TEXT } from "./data/topDesignerContent";
import { ICON } from "./serviceIcons";
import { PROJECTS } from "./ServicePage";

/** Zooms in from the bottom left, which leaves the watermark at the top right outside the frame. */
const CROP = "object-left-bottom origin-bottom-left scale-130";
const REASON_ICONS = [ICON.route, ICON.scope, ICON.cube, ICON.materials, ICON.video];
const WHATSAPP = whatsappUrl("Hi Bright Arena, I'd like to discuss an interior design project in Hyderabad.");

const guide = buildGuide({ slug: "top-interior-designer-in-hyderabad", content: TOP_DESIGNER_TEXT }, "Interior designers in Hyderabad", [
  ["Choosing a designer", [0, 2, 1]],
  ["Homes and luxury interiors", [3, 4, 5, 6, 7]],
  ["Offices and showrooms", [8, 9, 10]],
  ["How we work", [11, 12, 13]],
  ["Cost and scope", [14, 15]],
  ["Working with Bright Arena", [16, 17, 18]],
]);

/** /top-interior-designer-in-hyderabad/: the service page design, built around the six checks for comparing designers. */
export default function TopInteriorDesignerPage() {
  return (
    <ServiceShell>
      <FaqJsonLd faqs={TOP_DESIGNER_FAQS} />

      {/* A cream section right after another one drops its top space (pt-0), so the gaps match. */}
      {/* The heading's words are H1 in ./meta/TopInteriorDesignerPage.meta.ts. */}
      <ServiceHero
        tag="Hyderabad"
        pill="Homes · Offices · Showrooms"
        h1={<>Interior Designers in Hyderabad for Homes Offices and <em>Luxury Spaces</em></>}
        images={[
          { src: "/projectsImg/etna/sr-img14.webp", alt: "Living room with brass wall art, a chandelier and a round marble table" },
          { src: "/projectsImg/bougainvillea-villa/kitchen.webp", alt: "Open kitchen with marble backsplash and dining table" },
          { src: "/office-spaces.webp", alt: "Open office with two long meeting tables and full-height windows", crop: "object-center!" },
          { src: "/projectsImg/souhithi-svr-mansion/master-bed-room-two.webp", alt: "Bedroom with an arched mural, green bed and study desk" },
        ]}
        label="Interiors by Bright Arena"
        stats={[
          { value: "380+", label: "Homes" },
          { value: "30+", label: "Communities" },
          { value: "15+", label: "Years" },
          { value: "2D/3D", label: "Before work" },
        ]}
        text="Thoughtful interior design for apartments, villas, offices and commercial spaces across Hyderabad."
        points={["Free consultation", "Written scope", "Clear process"]}
      >
        <TalkNowButton className="btn btn-accent w-full sm:w-auto">Book a Design Consultation</TalkNowButton>
        <Link href="/portfolio/" className="btn btn-outline w-full sm:w-auto">Explore Our Projects</Link>
      </ServiceHero>

      <Band className="pt-0!">
        <DesignerChecks
          heading={<>How to choose a top interior designer <em>in Hyderabad</em></>}
          text="Compare evidence rather than slogans. Tick off what each designer on your shortlist can show you."
          checks={CHECKS}
          link={{ label: "Read the full guide to choosing", guide: guide.at(2) }}
        />
      </Band>

      <Band tinted>
        <TypePicker
          heading={<>Interior design for <em>every kind of space</em></>}
          hint="Pick the service that matches your project."
          label="Service"
          items={[
            {
              name: "Home",
              note: "Apartments, flats, villas",
              plan: "home",
              image: { src: "/projectsImg/kollur/kl-img1.webp", alt: "Apartment living room with a corner sofa and metal wall art" },
              heading: "Home interiors",
              text: "Complete interiors for apartments, flats and villas, planned around the way your household lives, with storage, lighting and finishes that suit each room.",
              plansFor: ["Storage in every room", "An easy kitchen", "Your daily routine"],
              guide: "/services/home-interior-designs-hyderabad/",
              more: "Home interior design in Hyderabad",
            },
            {
              name: "Luxury",
              note: "Restraint and detail",
              plan: "luxury home",
              image: { src: "/projectsImg/etna/sr-img1.webp", alt: "Living room with a brass chandelier and panelled walls" },
              heading: "Luxury interiors",
              text: "Refined detailing, bespoke furniture and carefully chosen materials for homes that call for a higher level of finish.",
              plansFor: ["Bespoke furniture", "Layered lighting", "Precise joinery"],
              guide: "/luxury-interior-designers-in-hyderabad/",
              more: "View luxury interiors",
            },
            {
              name: "Office",
              note: "Planned for your team",
              plan: "office",
              image: { src: "/office-spaces.webp", alt: "Open office with two long meeting tables" },
              heading: "Office interiors",
              text: "Workplaces planned around team flow, meeting needs and the first impression your brand makes on visitors.",
              plansFor: ["Team flow", "Meeting rooms", "Lighting and acoustics"],
              guide: "/services/office-interior-designers-in-hyderabad/",
              more: "Office interior design",
            },
            {
              name: "Commercial",
              note: "Showrooms and retail",
              plan: "commercial space",
              image: { src: "/projectsImg/banali/bf-img2.png", alt: "Reception desk at the end of a timber-ceiling entrance" },
              heading: "Commercial interiors",
              text: "Customer-facing spaces such as showrooms and retail floors, designed around how visitors move and what your brand wants them to notice.",
              plansFor: ["Display and circulation", "Customer flow", "Service areas"],
              guide: "/services/commercial-interior-designers-in-hyderabad/",
              more: "Commercial interior design",
            },
            {
              name: "2D & 3D",
              note: "See it before work",
              plan: "2D/3D design",
              image: { src: "/projectsImg/rajapushpa/rp-img3.webp", alt: "3D view of a living room opening to the dining area" },
              heading: "2D and 3D design",
              text: "Layouts and visualisations that let you review the plan, proportions and materials before work begins.",
              plansFor: ["Furniture positions", "Materials and lighting", "Changes made on screen"],
              guide: "/services/2d-3d-interior-design-services-in-hyderabad/",
              more: "2D and 3D virtual design",
            },
          ]}
        />
      </Band>

      <Band>
        <ProjectsShowcase heading={<>Featured projects <br /><em>in Hyderabad</em></>} projects={PROJECTS} />
      </Band>

      <Band className="pt-0!">
        <WhatWeDesign
          heading={<>What we plan <em>inside the home</em></>}
          text="Drawn and specified, so every trade works from the same information."
          rooms={[
            { name: "Modular kitchens", src: "/projectsImg/etna/sr-img16.webp", alt: "Green modular kitchen with patterned backsplash", crop: CROP },
            { name: "Wardrobes", src: "/projectsImg/bougainvillea-villa/master-bed-room-three.webp", alt: "Bedroom with floor to ceiling wardrobes", crop: CROP },
            { name: "Bedrooms", src: "/projectsImg/souhithi-svr-mansion/master-bed-room.webp", alt: "Bedroom with fitted wardrobes and an arched mural", crop: "" },
            { name: "TV units", src: "/projectsImg/kollur/kl-img2.webp", alt: "Marble TV wall with a glass display unit", crop: "object-[50%_85%] origin-bottom scale-140" },
          ]}
          elements={[
            { name: "False ceilings", icon: ICON.ceiling },
            { name: "Lighting plans", icon: ICON.lighting },
            { name: "Bathroom finishes", icon: ICON.finishes },
            { name: "Loose furniture", icon: ICON.furniture },
            { name: "Storage", icon: ICON.storage },
            { name: "Study corners", icon: ICON.desk },
          ]}
          link={{ label: "Apartments, villas and homes", guide: guide.at(3) }}
        />
      </Band>

      <Band className="pt-0!">
        <PlanCompare
          heading={<>2D and 3D planning <em>before work begins</em></>}
          text="Changes are discussed on screen rather than on site, where they cost more. Drag across the picture to compare."
          steps={["Floor plan", "2D layout", "3D view"]}
          image={{ src: "/hall-area.webp", alt: "3D view of a living room with a backlit marble TV wall", crop: CROP }}
        />
      </Band>

      <Band tinted>
        <ProcessStages
          heading={<>Our interior <em>design process</em></>}
          text="Eight stages, confirmed in writing before work begins."
          scene="living"
          stages={[
            { name: "Consultation", note: "Brief and priorities", look: 0 },
            { name: "Site understanding", note: "Measured and studied", look: 1 },
            { name: "Design direction", note: "Style and colour", look: 2 },
            { name: "2D layout", note: "Drawn and refined", look: 3 },
            { name: "3D visualisation", note: "Where included", look: 4 },
            { name: "Materials & scope", note: "Written proposal", look: 5 },
            { name: "Execution", note: "Coordinated trades", look: 6 },
            { name: "Handover", note: "Reviewed with you", look: 7 },
          ]}
        />
      </Band>

      <Band>
        <BudgetGuide
          heading={<>What shapes <em>your estimate</em></>}
          text="We review your floor plan or visit the site instead of quoting a generic rate."
          factors={[
            { name: "Size & layout", icon: ICON.area },
            { name: "Civil work", icon: ICON.tools },
            { name: "Materials", icon: ICON.materials },
            { name: "Finish level", icon: ICON.finishes },
            { name: "Custom furniture", icon: ICON.furniture },
            { name: "Kitchen scope", icon: ICON.cutlery },
            { name: "Wardrobes", icon: ICON.storage },
            { name: "Site conditions", icon: ICON.building },
            { name: "Design detail", icon: ICON.custom },
          ]}
          quote={{
            title: "A fair proposal names",
            text: "Your designer should be able to explain every line.",
            rows: [
              ["Inclusions", "listed"],
              ["Exclusions", "listed"],
              ["Brand, finish, thickness", "specified"],
              ["Drawings you receive", "stated"],
              ["What could change it", "explained"],
            ],
          }}
          link={{ label: "Full cost and scope guide", guide: guide.at(14) }}
        />
      </Band>

      <Band className="pt-0!">
        <ClientStories heading={<>Hear it from <em>Hyderabad homeowners</em></>} />
      </Band>

      <Band className="pt-0!">
        <WhyUs
          heading={<>Why clients choose <em>Bright Arena Interiors</em></>}
          text="Clear scope, visible design thinking and steady communication from first drawing to handover."
          reasons={REASONS.map((r, i) => ({ ...r, icon: REASON_ICONS[i] }))}
          stats={[["380+", "Homes"], ["30+", "Communities"], ["15+", "Years"]]}
          link={{ label: "Will the plan hold?", guide: guide.at(16) }}
        />
      </Band>

      <Band className="pt-0!">
        <AreaList
          heading={<>Areas we serve <em>across Hyderabad</em></>}
          areas={[
            { name: "Gachibowli", href: "/interior-designer-gachibowli/" },
            { name: "HITEC City", href: "/interior-designer-hitec-city/" },
            { name: "Madhapur", href: "/interior-designer-madhapur/" },
            { name: "Kondapur", href: "/interior-designer-kondapur/" },
            { name: "Financial District" },
            { name: "Kokapet" },
            { name: "Jubilee Hills" },
            { name: "Banjara Hills" },
          ]}
        />
      </Band>

      <Band className="pt-0!">
        <ConsultationCta
          text="Share your property type and locality, BHK or area, project stage and approximate timeline. A floor plan helps; budget is optional."
          image={{ src: "/projectsImg/rajapushpa/rp-img2.webp", alt: "Living room with a curved mustard sofa under a backlit leaf mural", crop: "origin-bottom-left scale-125 object-[35%_100%]" }}
        />
      </Band>

      <Band className="pt-0!">
        <FaqList
          text="Plain answers for anyone comparing interior designers in Hyderabad."
          faqs={TOP_DESIGNER_FAQS}
          topics={{ Choosing: [0, 7, 8], Scope: [1, 2, 5], "Cost & time": [3, 4, 6] }}
          whatsapp={WHATSAPP}
        />
      </Band>

      <Band className="pt-0! pb-2! md:pb-0!">
        <CompleteGuide heading={<>Interior designers in Hyderabad: <em>the complete guide</em></>} summary={guide.summary} chapters={guide.chapters} />
      </Band>
    </ServiceShell>
  );
}
