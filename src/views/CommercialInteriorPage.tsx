import { buildGuide } from "@/lib/serviceGuide";
import type { ServiceItem } from "./data/servicesData";
import { ICON } from "./serviceIcons";
import ServicePage from "./ServicePage";

/*
 * /services/commercial-interior-designers-in-hyderabad/. The long text and questions come from servicesData.ts;
 * the short copy here reuses its wording. Banali Foods is the one commercial project with photos, so business
 * types show an icon: a home photo must not stand in for a gym, hotel or clinic.
 */
const FOODS = "/projectsImg/banali";
/** Zooms in from the bottom left, which leaves the watermark at the top right outside the frame. */
const CROP = "object-left-bottom origin-bottom-left scale-130";
/** The same for the hero, whose wide shape on large screens already cuts the top off. */
const HERO_CROP = "origin-bottom-left scale-115 lg:scale-105";

export default function CommercialInteriorPage({ service }: { service: ServiceItem }) {
  const guide = buildGuide(service, "What a commercial space has to do", [
    ["Planning the space", [0, 1, 2, 15, 16]],
    ["Business types", [3, 4, 5, 6, 7, 8]],
    ["Fit-out and renovation", [9, 10, 11, 14]],
    ["Budget, luxury and decor", [12, 13, 17]],
    ["Choosing a designer", [18, 19, 20, 21]],
    ["Working with Bright Arena", [22, 23]],
  ]);
  const { at } = guide;

  return (
    <ServicePage
      service={service}
      hero={{
        pill: "Offices · Retail · Restaurants · Clinics",
        h1: <>Commercial Interior Designers <em>in Hyderabad</em></>,
        images: [
          { src: `${FOODS}/bf-img5.png`, alt: "Sweet shop with a curved display counter and wooden tables", crop: HERO_CROP },
          { src: "/office-spaces.webp", alt: "Open office with two long meeting tables and full-height windows", crop: "object-center!" },
          { src: `${FOODS}/bf-img1.png`, alt: "Shop seating beside a food display and a painted wall", crop: HERO_CROP },
          { src: `${FOODS}/bf-img2.png`, alt: "Shop entrance with a reception desk and timber screens", crop: HERO_CROP },
        ],
        label: "Commercial interiors by Bright Arena",
        stats: [
          { value: "15+", label: "Years" },
          { value: "7", label: "Business types" },
          { value: "4", label: "Service routes" },
          { value: "100%", label: "Satisfaction" },
        ],
        text: "Commercial spaces planned around function, brand identity, durability, budget and execution, for a finished space that works from opening day.",
        points: ["Free consultation", "Turnkey fit-out", "Clear scope"],
      }}
      types={{
        heading: <>What business are <em>you planning?</em></>,
        hint: "Pick your business to see how we plan it.",
        label: "Business type",
        items: [
          {
            name: "Offices",
            note: "Work, meet, welcome",
            icon: ICON.screen,
            plan: "office",
            heading: "Offices: room for every way of working",
            text: "Focused workstations, meeting rooms, reception, storage and staff facilities may all share one floor. The right mix depends on your organisation, team size and working pattern.",
            plansFor: ["Sensible circulation", "Practical meeting rooms", "Clear visual identity"],
            guide: at(3),
          },
          {
            name: "Retail",
            note: "Stores and showrooms",
            icon: ICON.bag,
            plan: "store",
            heading: "Retail: guide customers without forcing it",
            text: "Product visibility, display height, aisle width, checkout position and entrance sightlines all shape the shopping experience, so we plan them before any decorative feature.",
            plansFor: ["Products in clear view", "Room to move", "Built for public use"],
            guide: at(4),
          },
          {
            name: "Restaurants",
            note: "Dining and service",
            icon: ICON.cutlery,
            plan: "restaurant",
            heading: "Restaurants: two spaces that work as one",
            text: "The dining area and the kitchen behind it have to work together. We plan tables, circulation and service routes at the same time, so guests stay comfortable and staff can move.",
            plansFor: ["Balanced seating", "Staff service routes", "Easy-clean finishes"],
            guide: at(6),
          },
          {
            name: "Gyms",
            note: "Equipment and movement",
            icon: ICON.dumbbell,
            plan: "gym",
            heading: "Gyms: planned around the equipment",
            text: "Machines and training zones need enough clearance, and users should move between areas without awkward crossings. The layout comes first, then lighting and mirrors.",
            plansFor: ["Safe clearances", "Practical visibility", "Durable finishes"],
            guide: at(5),
          },
          {
            name: "Hotels",
            note: "One guest experience",
            icon: ICON.bed,
            plan: "hotel",
            heading: "Hotels: one connected experience",
            text: "Guests move between reception, corridors, rooms and restaurants, so materials, lighting and design language need to feel connected while each area does its own job.",
            plansFor: ["Connected design language", "Practical proportions", "Easy maintenance"],
            guide: at(7),
          },
          {
            name: "Clinics",
            note: "Calm and private",
            icon: ICON.clinic,
            plan: "clinic",
            heading: "Clinics: professional, clean, reassuring",
            text: "Reception, waiting, consultation, treatment and storage are planned around staff and patient movement. Privacy matters as much as how the reception looks.",
            plansFor: ["Privacy and patient flow", "High-touch materials", "Lighting by function"],
            guide: at(8),
          },
        ],
      }}
      design={{
        heading: <>Interior design for <em>every business</em></>,
        text: "From an empty shell or an existing property to a working business.",
        rooms: [
          { name: "Shops and counters", src: `${FOODS}/bf-img5.png`, alt: "Glass food counters and arched shelves in a sweet shop", crop: CROP },
          { name: "Reception", src: `${FOODS}/bf-img2.png`, alt: "Reception desk at the end of a timber-ceiling entrance", crop: CROP },
          { name: "Shopfronts", src: `${FOODS}/bf-img3.png`, alt: "Shopfront with a gabled timber entrance and planters", crop: "object-bottom origin-bottom scale-130" },
          { name: "Offices", src: "/office-spaces.webp", alt: "Office with two long meeting tables and garden views", crop: "" },
        ],
        elements: [
          { name: "Space planning", icon: ICON.plan },
          { name: "Partitions", icon: ICON.partition },
          { name: "Ceilings", icon: ICON.ceiling },
          { name: "Lighting & electrical", icon: ICON.lighting },
          { name: "Furniture & joinery", icon: ICON.furniture },
          { name: "Flooring", icon: ICON.floor },
        ],
        link: { label: "How we plan a commercial space", guide: at(1) },
      }}
      projectsHeading={<>Projects we have <br /><em>brought to life</em></>}
      styles={{
        heading: <>From first layout <br />to <em>brand identity</em></>,
        text: "Pick the kind of help your business needs.",
        styles: [
          {
            tag: "Planning",
            image: { src: "/office-spaces.webp", alt: "Open office with clear routes around two long tables", crop: "" },
            heading: "Space planning that works harder",
            text: "Entry, circulation, storage and service areas planned together, not only the parts customers see.",
            more: "Read more about space planning",
            guide: at(15),
          },
          {
            tag: "Fit-out",
            image: { src: `${FOODS}/bf-img1.png`, alt: "Finished shop with a display counter, seating and a painted wall", crop: CROP },
            heading: "Fit-out, from shell to business",
            text: "Partitions, ceilings, flooring, lighting, furniture and finishing, scoped to what is already on site.",
            more: "Read more about fit-out services",
            guide: at(10),
          },
          {
            tag: "Renovation",
            image: { src: `${FOODS}/bf-img3.png`, alt: "Shopfront with a timber gable and arched windows", crop: "object-bottom origin-bottom scale-130" },
            heading: "Renovation, saving where sensible",
            text: "We check what can be retained, modified or replaced before the new design begins.",
            more: "Read more about renovation",
            guide: at(14),
          },
          {
            tag: "Luxury",
            image: { src: "/projectsImg/bougainvillea-villa/office-room.webp", alt: "Executive cabin with backlit brass shelving and leather chairs", crop: CROP },
            heading: "Luxury with restraint",
            text: "Custom furniture, layered lighting and detailed finishes, balanced with quieter spaces.",
            more: "Read more about luxury commercial interiors",
            guide: at(13),
          },
          {
            tag: "Decor",
            image: { src: `${FOODS}/bf-img4.png`, alt: "Thatched feature display with a wooden cart", crop: CROP },
            heading: "Decor that carries your brand",
            text: "Colour, texture, artwork and lighting that say who you are without large logos everywhere.",
            more: "Read more about commercial decor",
            guide: at(17),
          },
        ],
      }}
      process={{
        heading: <>From first brief <em>to opening day</em></>,
        text: "Seven clear stages, with every trade in sequence.",
        scene: "shop",
        stages: [
          { name: "Brief & site check", note: "Area, services, access" },
          { name: "Space planning", note: "Workflow & support areas" },
          { name: "Design development", note: "Direction approved" },
          { name: "Material selection", note: "Durable finishes" },
          { name: "Drawings & specs", note: "Decisions made early" },
          { name: "Fit-out", note: "Trades in sequence" },
          { name: "Opening", note: "Works from day one" },
        ],
      }}
      turnkey={{
        heading: <>One team from <em>shell to opening</em></>,
        text: "Design, procurement, manufacturing, installation and coordination in one process, with fewer contractors for you to manage.",
        link: { label: "Read about turnkey solutions", guide: at(11) },
        scopeTitle: "What a turnkey scope should document",
        scope: ["Materials", "Deliverables", "Exclusions", "Timelines", "Payment stages", "Responsibilities", "Procurement", "Installation"],
      }}
      budget={{
        heading: <>What decides <em>your project budget</em></>,
        text: "The lowest quotation is not always the lowest overall cost.",
        factors: [
          { name: "Floor area", icon: ICON.area },
          { name: "Site condition", icon: ICON.building },
          { name: "Materials", icon: ICON.materials },
          { name: "Furniture", icon: ICON.furniture },
          { name: "Electrical work", icon: ICON.electrical },
          { name: "Ceilings", icon: ICON.ceiling },
          { name: "Flooring", icon: ICON.floor },
          { name: "Partitions", icon: ICON.partition },
          { name: "Custom joinery", icon: ICON.custom },
        ],
        quote: {
          title: "A good quotation shows",
          text: "Compare quotes on what they include, not just the total.",
          rows: [
            ["Materials", "specified"],
            ["Deliverables", "defined"],
            ["Exclusions", "stated upfront"],
            ["Timelines", "agreed"],
            ["Payment stages", "documented"],
          ],
        },
        link: { label: "Full guide to commercial budgets", guide: at(12) },
      }}
      stories={{ heading: <>Hear it from <em>our Hyderabad clients</em></> }}
      consultation={{
        text: "Share the property location, floor area, business type and target opening date. We will suggest a design, fit-out, renovation or turnkey approach.",
        image: { src: `${FOODS}/bf-img2.png`, alt: "Shop entrance with a timber ceiling and reception desk", crop: CROP },
      }}
      faq={{ text: "Still deciding? The first step is a practical discussion about the property, business goals, budget and timeline.", faqs: service.faqs! }}
      guide={{ heading: <>Commercial interior design in Hyderabad: <em>the complete guide</em></>, summary: guide.summary, chapters: guide.chapters }}
    />
  );
}
