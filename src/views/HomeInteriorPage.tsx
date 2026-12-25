import FaqJsonLd from "@/components/FaqJsonLd";
import type { StyleCard } from "@/components/StyleCards";
import type { TypeOption } from "@/components/TypePicker";
import { HOME_INTERIOR_GUIDE } from "./data/homeInteriorGuide";
import type { ServiceItem } from "./data/servicesData";
import { ICON } from "./serviceIcons";
import ServicePage from "./ServicePage";

const HERO_IMAGES = [
  { src: "/hall-area.webp", alt: "Living room with a backlit marble TV wall" },
  { src: "/Bed-room.webp", alt: "Bedroom with a padded headboard and fitted wardrobe" },
  { src: "/projectsImg/bougainvillea-villa/kitchen.webp", alt: "Open kitchen with marble backsplash and dining table" },
  { src: "/hom-interiors-service.webp", alt: "Living and dining area with a decorative partition and staircase" },
];

const HOME_TYPES: TypeOption[] = [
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

export default function HomeInteriorPage({ service }: { service: ServiceItem }) {
  return (
    <>
      {/* This page's questions are here and not in servicesData, so the route cannot add their schema. */}
      <FaqJsonLd faqs={FAQS} />
      <ServicePage
        service={service}
        hero={{
          pill: "Apartments · Independent homes · Villas",
          h1: <>Home Interior Design in Hyderabad for <em>Modern Homes</em></>,
          images: HERO_IMAGES,
          label: "Home interiors by Bright Arena",
          stats: [
            { value: "350+", label: "Luxury homes" },
            { value: "30+", label: "Communities" },
            { value: "15+", label: "Years" },
            { value: "100%", label: "Satisfaction" },
          ],
          text: "From an empty floor plan to a finished home: kitchens, wardrobes, living spaces and complete turnkey interiors, planned around how your family actually lives.",
          points: ["Free consultation", "Turnkey homes", "Clear scope"],
        }}
        types={{ heading: <>Which home are you <em>planning?</em></>, hint: "Pick your home type to see how we plan it.", label: "Home type", items: HOME_TYPES }}
        design={{
          heading: <>Interior design for <em>every room</em></>,
          text: "Complete interiors or selected rooms, planned as one connected home.",
          rooms: [
            { name: "Bedrooms", src: "/projectsImg/souhithi-svr-mansion/master-bed-room.webp", alt: "Bedroom with fitted wardrobes, an arched wall mural and a green bed", crop: "" },
            { name: "Modular kitchens", src: "/projectsImg/etna/sr-img16.webp", alt: "Green modular kitchen with patterned backsplash", crop: "object-left-bottom origin-bottom-left scale-115 sm:scale-100" },
            { name: "Living rooms", src: "/projectsImg/varaprasad/vp-img1.png", alt: "Living room with a long grey sofa and round wall art", crop: "object-left-bottom origin-bottom-left scale-115 sm:scale-100" },
            { name: "Home theatres", src: "/projectsImg/varaprasad/vp-img15.png", alt: "Home theatre with a starlit ceiling and floor seating", crop: "object-right-top origin-top-right scale-115 sm:scale-100" },
          ],
          elements: [
            { name: "Wardrobes", icon: ICON.storage },
            { name: "Lighting", icon: ICON.lighting },
            { name: "Electrical planning", icon: ICON.electrical },
            { name: "False ceilings", icon: ICON.ceiling },
            { name: "Furniture", icon: ICON.furniture },
            { name: "Decorative finishes", icon: ICON.finishes },
          ],
          link: { label: "How we plan a complete home", guide: "#guide-1-7" },
        }}
        projectsHeading={<>Homes we have <br /><em>handed over</em></>}
        styles={{ heading: <>From warm modern <br />to <em>quiet luxury</em></>, text: "Every style can be planned at the right budget.", styles: STYLES }}
        process={{
          heading: <>From first meeting <em>to handover</em></>,
          text: "Seven clear stages, so every decision stays connected.",
          scene: "living",
          stages: [
            { name: "Consultation", note: "Site understanding" },
            { name: "Space planning", note: "Layout & circulation" },
            { name: "Design development", note: "Direction approved" },
            { name: "Material selection", note: "Finishes & hardware" },
            { name: "Execution planning", note: "Detailed specs" },
            { name: "Production & installation", note: "Coordinated trades" },
            { name: "Inspection & handover", note: "Every detail reviewed" },
          ],
        }}
        turnkey={{
          heading: <>One team from <em>design to handover</em></>,
          text: "One point of contact for design, materials, production and installation, with every item written into the scope.",
          link: { label: "Read about turnkey and our process", guide: "#guide-3" },
          scopeTitle: "What a turnkey scope should document",
          scope: ["Materials", "Finishes", "Furniture", "Installation", "Timelines", "Payment stages", "Exclusions", "Responsibilities"],
        }}
        budget={{
          heading: <>What decides <em>your interior budget</em></>,
          text: "There is no single price. These are the factors that shape your quotation.",
          factors: [
            { name: "Property size", icon: ICON.home },
            { name: "Scope", icon: ICON.scope },
            { name: "Materials", icon: ICON.materials },
            { name: "Customisation", icon: ICON.custom },
            { name: "Hardware", icon: ICON.hardware },
            { name: "Furniture", icon: ICON.furniture },
            { name: "Lighting", icon: ICON.lighting },
            { name: "Electrical work", icon: ICON.electrical },
            { name: "Execution", icon: ICON.tools },
          ],
          quote: {
            title: "A good quotation shows",
            text: "Compare quotes on what they include, not just the total.",
            rows: [
              ["Material brands or grades", "identified"],
              ["Quantities", "listed"],
              ["Hardware & finishes", "specified"],
              ["Installation", "included or not"],
              ["Exclusions", "stated upfront"],
            ],
          },
          link: { label: "Full cost and budget guide", guide: "#guide-4" },
        }}
        stories={{ heading: <>Hear it from <em>Hyderabad homeowners</em></> }}
        consultation={{
          text: "Share your property details, room requirements and approximate budget. A consultation helps clarify scope before major design or execution decisions are made.",
          image: { src: "/projectsImg/rajapushpa/rp-img2.webp", alt: "Living room with a curved mustard sofa under a backlit leaf mural", crop: "origin-bottom-left scale-125 object-[35%_100%]" },
        }}
        faq={{ text: "Still deciding? A consultation helps clarify scope before major design or execution decisions are made.", faqs: FAQS }}
        guide={{
          heading: <>Home interior design in Hyderabad: <em>the complete guide</em></>,
          summary: "6 chapters, 24 topics, about 17 minutes of reading",
          chapters: HOME_INTERIOR_GUIDE,
        }}
      />
    </>
  );
}
