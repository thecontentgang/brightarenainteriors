import { buildGuide } from "@/lib/serviceGuide";
import type { ServiceItem } from "./data/servicesData";
import { ICON } from "./serviceIcons";
import ServicePage from "./ServicePage";

/*
 * /services/2d-3d-interior-design-services-in-hyderabad/. The long text and questions come from servicesData.ts;
 * the short copy here reuses its wording. The project photos are Bright Arena 3D renders, so they show the service itself.
 */
const P = "/projectsImg";
/** Zooms in from the bottom left, which leaves the watermark at the top right outside the frame. */
const CROP = "object-left-bottom origin-bottom-left scale-130";
/** The same for photos whose subject stands right of the middle. */
const CROP_RIGHT = "object-[70%_100%] origin-bottom-left scale-130";

export default function Design2d3dPage({ service }: { service: ServiceItem }) {
  const guide = buildGuide(service, "Why the layout comes first", [
    ["2D and 3D together", [0, 1, 9, 14]],
    ["Plans, layouts and drawings", [2, 5, 19]],
    ["3D views and renders", [3, 6, 8, 22]],
    ["Homes, villas and businesses", [4, 7, 10, 11, 12, 13, 21]],
    ["Cost, workflow and hiring", [16, 18, 15, 17, 20]],
    ["Starting your project", [23, 24]],
  ]);
  const { at } = guide;

  return (
    <ServicePage
      service={service}
      hero={{
        pill: "Floor plans · 3D views · Drawings",
        h1: <>2D and 3D Interior Design <em>in Hyderabad</em></>,
        images: [
          { src: `${P}/bougainvillea-villa/famil-lounge-two.webp`, alt: "3D view of a family lounge with a corner sofa and round wall clock" },
          { src: `${P}/sumadhura-horizon/kitchen.webp`, alt: "3D view of a green modular kitchen opening to the dining area" },
          { src: `${P}/souhithi-svr-mansion/master-bed-room.webp`, alt: "3D view of a bedroom with a green bed and arched wall mural" },
          { src: `${P}/rajapushpa/rp-img3.webp`, alt: "3D view of a living room with a mustard sofa and glass partition" },
        ],
        label: "3D interior views by Bright Arena",
        stats: [
          { value: "350+", label: "Luxury homes" },
          { value: "15+", label: "Years" },
          { value: "2D+3D", label: "One process" },
          { value: "100%", label: "Satisfaction" },
        ],
        text: "2D sets the practical layout first. 3D then shows how that space will look and feel, before materials are bought or site work begins.",
        points: ["Free consultation", "2D and 3D views", "Clear scope"],
      }}
      types={{
        heading: <>What would you like <em>to see first?</em></>,
        hint: "Pick your space to see how we draw it.",
        label: "Type of space",
        items: [
          {
            name: "Apartments",
            note: "Scale for compact homes",
            image: { src: `${P}/kollur/kl-img2.webp`, alt: "Apartment TV wall in marble with a glass display unit" },
            plan: "apartment",
            heading: "Apartments: get the scale right",
            text: "Storage, furniture and decoration compete within limited rooms. A 3D view shows whether a TV unit, wardrobe or sofa takes too much space before anything is made.",
            plansFor: ["Scale over features", "Integrated storage", "A calm palette"],
            guide: at(11),
          },
          {
            name: "Villas",
            note: "Zoning and proportion",
            image: { src: `${P}/bougainvillea-villa/family-lounge.webp`, alt: "Villa family lounge with a lift and curved sofa" },
            plan: "villa",
            heading: "Villas: make large rooms feel complete",
            text: "Big rooms can make furniture look lost. We test conversation seating, media zones and lighting in 3D before expensive pieces are ordered.",
            plansFor: ["Zones without walls", "Furniture grouping", "Layered lighting"],
            guide: at(12),
          },
          {
            name: "Whole homes",
            note: "One design language",
            image: { src: `${P}/sumadhura-horizon/hall-area.webp`, alt: "Hall with a carved ceiling, grey sofa and folding screen" },
            plan: "home",
            heading: "Whole homes in one language",
            text: "Bedrooms can be calmer and living areas more expressive, yet materials, colours and details should still connect. Seeing every room in 3D keeps the choices controlled.",
            plansFor: ["Room-to-room continuity", "Compared styles", "Actual proportions"],
            guide: at(7),
          },
          {
            name: "Single rooms",
            note: "Kitchen, bedroom, living",
            image: { src: `${P}/bougainvillea-villa/guest-bedroom.webp`, alt: "Guest bedroom with a yellow bed and geometric painted wall" },
            plan: "room",
            heading: "Single rooms, proportion first",
            text: "A wardrobe that looks fine on plan may dominate a narrow bedroom, and a feature wall may overwhelm a small living room. 3D shows both before construction.",
            plansFor: ["Furniture scale", "Balanced feature walls", "Clear sightlines"],
            guide: at(6),
          },
          {
            name: "Commercial",
            note: "Offices, shops, clinics",
            image: { src: `${P}/banali/bf-img5.png`, alt: "Sweet shop with display counters and wooden tables" },
            plan: "space",
            heading: "Commercial: function and brand",
            text: "The 2D plan sets work zones, counters, cabins, displays and waiting areas. The 3D view then shows what your customers will see.",
            plansFor: ["Work zones and counters", "Brand presence", "Easy team approval"],
            guide: at(13),
          },
        ],
      }}
      design={{
        heading: <>From a flat plan <em>to the finished room</em></>,
        text: "Plans, views and drawings developed from one design direction.",
        rooms: [
          { name: "Living rooms in 3D", src: `${P}/sumadhura-horizon/hall-area-two.webp`, alt: "3D view of a living room with a wood and green TV wall", crop: CROP_RIGHT },
          { name: "Kitchen elevations", src: `${P}/sumadhura-horizon/open-kitchen.webp`, alt: "3D view of an open green kitchen behind an arched opening", crop: CROP },
          { name: "Bedroom views", src: `${P}/etna/sr-img3.webp`, alt: "3D view of a bedroom with a tufted headboard", crop: CROP },
          { name: "Material palettes", src: `${P}/kollur/kl-img5.webp`, alt: "3D view of a dining area in black, marble and brass", crop: CROP },
        ],
        elements: [
          { name: "2D floor plans", icon: ICON.plan },
          { name: "Furniture layouts", icon: ICON.furniture },
          { name: "Elevations", icon: ICON.elevation },
          { name: "3D views", icon: ICON.cube },
          { name: "Material palettes", icon: ICON.materials },
          { name: "Site drawings", icon: ICON.drawing },
        ],
        link: { label: "Why 2D and 3D work together", guide: at(1) },
      }}
      projectsHeading={<>Designs we have <br /><em>brought to life</em></>}
      styles={{
        heading: <>See every choice <br /><em>before it is built</em></>,
        text: "What each drawing and view helps you decide.",
        styles: [
          {
            tag: "Layout",
            image: { src: `${P}/rajapushpa/rp-img1.webp`, alt: "Living room with a long TV unit and clear space to walk", crop: CROP },
            heading: "Layouts based on real use",
            text: "Comfortable movement around seating, wardrobes and kitchen work zones, with room for change.",
            more: "Read more about interior layouts",
            guide: at(5),
          },
          {
            tag: "3D views",
            image: { src: `${P}/bougainvillea-villa/living-room.webp`, alt: "Villa living room with a lift, dining area and staircase", crop: CROP },
            heading: "3D views before execution",
            text: "Ceiling height, furniture scale and wall treatments you can judge at a glance.",
            more: "Read more about 3D visualization",
            guide: at(3),
          },
          {
            tag: "Materials",
            image: { src: `${P}/etna/sr-img1.webp`, alt: "Living room with a brass chandelier, panelled walls and marble table", crop: CROP },
            heading: "Materials seen together",
            text: "Wood tones, stone, fabric and light in one palette instead of separate samples.",
            more: "Read more about 3D rendering",
            guide: at(8),
          },
          {
            tag: "Elevations",
            image: { src: `${P}/bougainvillea-villa/kitchen.webp`, alt: "Open kitchen with a marble backsplash and tall units", crop: CROP },
            heading: "Elevations for every wall",
            text: "Kitchens, wardrobes and feature walls with their dimensions and panel divisions.",
            more: "Read more about elevation design",
            guide: at(9),
          },
          {
            tag: "Drawings",
            image: { src: `${P}/bougainvillea-villa/master-bedroom.webp`, alt: "Bedroom with a panelled wall, dressing desk and fitted wardrobe", crop: CROP },
            heading: "Drawings the site can build from",
            text: "Dimensions, positions and material details that a 3D render alone cannot give.",
            more: "Read more about design drawings",
            guide: at(19),
          },
          {
            tag: "Realism",
            image: { src: `${P}/sumadhura-horizon/master-bedroom-one.webp`, alt: "Bedroom with a cane bed and a tropical wall panel", crop: CROP },
            heading: "Realistic, and accurate too",
            text: "Renders are most useful when furniture and proportions match the actual layout.",
            more: "Read more about professional 3D design",
            guide: at(22),
          },
        ],
      }}
      process={{
        heading: <>From measurements <em>to final drawings</em></>,
        text: "Watch one room go from a bare site to drawings.",
        scene: "living",
        stages: [
          { name: "Site information", note: "Measured & recorded" },
          { name: "Space planning", note: "The 2D layout" },
          { name: "Design development", note: "Direction approved" },
          { name: "Material decisions", note: "One palette" },
          { name: "Visualization", note: "The first 3D views", look: 6 },
          { name: "Revisions", note: "Controlled changes", look: 7 },
          { name: "Documentation", note: "Final drawings", look: 5 },
        ],
      }}
      turnkey={{
        heading: <>Settle the big costs <em>before final drawings</em></>,
        text: "Budget, storage, electrical needs, lighting and style all influence one another. Planning them first keeps a beautiful design affordable.",
        link: { label: "Read about design planning", guide: at(14) },
        scopeTitle: "Decisions to make early",
        scope: ["Custom joinery", "False ceilings", "Electrical", "Materials", "Storage", "Furniture", "Room priorities", "Style"],
      }}
      budget={{
        heading: <>What decides <em>your design cost</em></>,
        text: "Changing a drawing is easy. Changing finished cabinetry is expensive.",
        factors: [
          { name: "Project size", icon: ICON.area },
          { name: "Complexity", icon: ICON.custom },
          { name: "Number of rooms", icon: ICON.home },
          { name: "Layouts", icon: ICON.plan },
          { name: "Elevations", icon: ICON.elevation },
          { name: "3D views", icon: ICON.cube },
          { name: "Level of detail", icon: ICON.scope },
          { name: "Revisions", icon: ICON.refresh },
          { name: "Documentation", icon: ICON.drawing },
        ],
        quote: {
          title: "Ask what you will receive",
          text: "Compare the deliverables, not only the pictures.",
          rows: [
            ["Floor plans", "defined"],
            ["Elevations", "listed"],
            ["3D views", "agreed"],
            ["Revisions", "planned"],
            ["Drawings", "ready for site"],
          ],
        },
        link: { label: "Full guide to 2D and 3D costs", guide: at(16) },
      }}
      stories={{ heading: <>Hear it from <em>our Hyderabad clients</em></> }}
      consultation={{
        text: "Share the property type, area, floor plan and the rooms you need. We will suggest the right plans, views and drawings for your project.",
        image: { src: `${P}/sumadhura-horizon/hall-area.webp`, alt: "3D view of a hall with a grey sofa, wall art and folding screen", crop: CROP_RIGHT },
      }}
      faq={{ text: "Still deciding? A short discussion can settle the right deliverables and next steps before work begins.", faqs: service.faqs! }}
      guide={{ heading: <>2D and 3D interior design in Hyderabad: <em>the complete guide</em></>, summary: guide.summary, chapters: guide.chapters }}
    />
  );
}
