import { buildGuide } from "@/lib/serviceGuide";
import type { ServiceItem } from "./data/servicesData";
import { ICON } from "./serviceIcons";
import ServicePage from "./ServicePage";

/*
 * /services/office-interior-designers-in-hyderabad/. The long text and questions come from servicesData.ts;
 * the short copy here reuses its wording. Few office photos exist, so office types show an icon.
 */
const VILLA = "/projectsImg/bougainvillea-villa";
const FOODS = "/projectsImg/banali";
/** Zooms in from the bottom left, which leaves the watermark at the top right outside the frame. */
const CROP = "object-left-bottom origin-bottom-left scale-130";

export default function OfficeInteriorPage({ service }: { service: ServiceItem }) {
  const guide = buildGuide(service, "How a workplace is judged", [
    ["Planning the workplace", [0, 1, 2, 9, 25, 12]],
    ["Types of office", [3, 23, 5, 6, 16, 24]],
    ["Rooms, walls and decor", [8, 7, 11, 10, 26, 17, 15]],
    ["Budget, renovation and fit-out", [4, 13, 14, 19, 20]],
    ["Choosing a designer", [18, 27, 21, 22]],
    ["Working with Bright Arena", [28, 29]],
  ]);
  const { at } = guide;

  return (
    <ServicePage
      service={service}
      hero={{
        pill: "Startups · Corporate · Executive",
        h1: <>Office Interior Designer <em>in Hyderabad</em></>,
        images: [
          { src: "/office-spaces.webp", alt: "Open office with two long meeting tables and full-height windows", crop: "object-center!" },
          { src: `${VILLA}/office-room.webp`, alt: "Executive cabin with backlit brass shelving and leather chairs" },
          { src: "/projectsImg/sumadhura-horizon/study-room.webp", alt: "White study with a long desk, open shelf and green chairs" },
          { src: `${VILLA}/office-room-two.webp`, alt: "Office storage wall with file shelves and tall cabinets" },
        ],
        label: "Office interiors by Bright Arena",
        stats: [
          { value: "15+", label: "Years" },
          { value: "6", label: "Office types" },
          { value: "1", label: "Process" },
          { value: "100%", label: "Satisfaction" },
        ],
        text: "Offices planned around your brief, floor area, team size, visitors, storage and growth plans, before any material is selected.",
        points: ["Free consultation", "Turnkey offices", "Clear scope"],
      }}
      types={{
        heading: <>Which office are <em>you planning?</em></>,
        hint: "Pick your office to see how we plan it.",
        label: "Office type",
        items: [
          {
            name: "Small office",
            note: "Every metre counts",
            icon: ICON.desk,
            plan: "small office",
            heading: "Small offices without the clutter",
            text: "A large reception desk or oversized cabin can take workspace from a compact office. We share out the area by what the business needs, with good lighting and built-in storage.",
            plansFor: ["Correctly scaled furniture", "Integrated storage", "Consistent finishes"],
            guide: at(3),
          },
          {
            name: "Startup",
            note: "Room to grow",
            icon: ICON.growth,
            plan: "startup office",
            heading: "Startups: protect cash, leave room",
            text: "Flexible furniture, efficient storage and sensible infrastructure give longer value than features that stop mattering after the next expansion or move.",
            plansFor: ["Room for growth", "Credible, not costly", "Adaptable workstations"],
            guide: at(23),
          },
          {
            name: "Modern",
            note: "Flexible and focused",
            icon: ICON.video,
            plan: "modern office",
            heading: "Modern offices with a purpose",
            text: "Quiet areas, collaboration zones, video-call rooms and lighting suited to screens. A room can host a meeting in the morning and training later in the day.",
            plansFor: ["Rooms that change use", "Planned power points", "Screen-friendly lighting"],
            guide: at(5),
          },
          {
            name: "Corporate",
            note: "Many teams, one floor",
            icon: ICON.building,
            plan: "corporate office",
            heading: "Corporate offices planned for growth",
            text: "Management areas, open workstations, meeting rooms and visitor spaces share one floor without extra walking across the office or losing privacy.",
            plansFor: ["Acoustic privacy", "Clear visitor routes", "Subtle branding"],
            guide: at(6),
          },
          {
            name: "Industrial",
            note: "Raw but deliberate",
            icon: ICON.factory,
            plan: "industrial office",
            heading: "Industrial style, professionally finished",
            text: "Metal, timber and exposed textures should look deliberate rather than unfinished. We balance darker tones with proper light, sound control and comfort for long hours.",
            plansFor: ["Suitable lighting", "Sound control", "Coordinated services"],
            guide: at(16),
          },
          {
            name: "Executive",
            note: "Cabins and boardrooms",
            icon: ICON.chair,
            plan: "executive office",
            heading: "Executive spaces, quietly luxurious",
            text: "Luxury comes from proportion and workmanship rather than quantity. Boardrooms, cabins and reception get more detail while everyday work zones stay practical.",
            plansFor: ["Durable premium materials", "Detailed joinery", "Visual restraint"],
            guide: at(24),
          },
        ],
      }}
      design={{
        heading: <>Interior design for <em>every workspace</em></>,
        text: "Reception to storage, planned as one connected floor.",
        rooms: [
          { name: "Meetings and workstations", src: "/office-spaces.webp", alt: "Two long office tables with chairs beside tall windows", crop: "" },
          { name: "Storage walls", src: `${VILLA}/office-room-two.webp`, alt: "File shelves and tall white cabinets in an office", crop: CROP },
          { name: "Lounges", src: `${VILLA}/25.Office Room-3.webp`, alt: "Office lounge with a white sofa under a large wall clock", crop: "object-[80%_100%] origin-bottom scale-130" },
          { name: "Focus rooms", src: "/projectsImg/sumadhura-horizon/study-room.webp", alt: "Quiet room with a long white desk and green chairs", crop: CROP },
        ],
        elements: [
          { name: "Workstations", icon: ICON.desk },
          { name: "Cabins & partitions", icon: ICON.partition },
          { name: "Meeting rooms", icon: ICON.screen },
          { name: "Lighting & electrical", icon: ICON.lighting },
          { name: "Storage", icon: ICON.storage },
          { name: "Circulation", icon: ICON.route },
        ],
        link: { label: "How we plan an office floor", guide: at(1) },
      }}
      projectsHeading={<>Interiors we have <br /><em>planned and delivered</em></>}
      styles={{
        heading: <>From the front desk <br />to <em>every wall</em></>,
        text: "The spaces that shape how an office feels.",
        styles: [
          {
            tag: "Reception",
            image: { src: `${FOODS}/bf-img2.png`, alt: "Reception desk at the end of a timber-ceiling entrance", crop: CROP },
            heading: "Reception: clarity before drama",
            text: "Visitors should know where to wait, whom to approach and how to reach a meeting room.",
            more: "Read more about reception design",
            guide: at(8),
          },
          {
            tag: "Cabins",
            image: { src: `${VILLA}/office-room.webp`, alt: "Executive cabin with backlit brass shelving and leather chairs", crop: CROP },
            heading: "Cabins with the right privacy",
            text: "Sized for meetings, furniture and actual use, with glass or solid partitions to suit.",
            more: "Read more about cabin design",
            guide: at(7),
          },
          {
            tag: "Rooms",
            image: { src: "/office-spaces.webp", alt: "Meeting space with two long tables", crop: "" },
            heading: "Rooms for each way of working",
            text: "Boardrooms, focus rooms and interview rooms, each planned for its own purpose.",
            more: "Read more about office rooms",
            guide: at(11),
          },
          {
            tag: "Walls",
            image: { src: `${VILLA}/office-room-two.webp`, alt: "Office wall with file shelves, cabinets and brass handles", crop: CROP },
            heading: "Walls that do double duty",
            text: "Brand, acoustics and writable surfaces on selected walls, with calm ones in between.",
            more: "Read more about office wall design",
            guide: at(10),
          },
          {
            tag: "Decor",
            image: { src: `${VILLA}/25.Office Room-3.webp`, alt: "Office lounge with a large wall clock and white sofa", crop: "object-bottom origin-bottom scale-130" },
            heading: "Decor with a clear identity",
            text: "Colour, artwork, plants and graphics, each in the right place and at the right scale.",
            more: "Read more about office decor",
            guide: at(17),
          },
        ],
      }}
      process={{
        heading: <>From floor plan <em>to first day</em></>,
        text: "Seven clear stages, so nothing is decided too late.",
        scene: "office",
        stages: [
          { name: "Site & brief", note: "Team, area, services" },
          { name: "Space planning", note: "Zones & circulation" },
          { name: "Design development", note: "Direction approved" },
          { name: "Material selection", note: "Durable finishes" },
          { name: "Documentation", note: "Detailed drawings" },
          { name: "Procurement & installation", note: "Trades in sequence" },
          { name: "Final finishing", note: "Ready to move in" },
        ],
      }}
      turnkey={{
        heading: <>One process from <em>site to installation</em></>,
        text: "Office projects have many moving parts. One coordinated team gives every decision a clear place and finds conflicts before they reach the site.",
        link: { label: "Read about our one process", guide: at(19) },
        scopeTitle: "What should be clear before execution",
        scope: ["Inclusions", "Exclusions", "Materials", "Timeline", "Deliverables", "Responsibilities", "Changes", "Cost decisions"],
      }}
      budget={{
        heading: <>What decides <em>your office budget</em></>,
        text: "Spend on what gets used every day, and simplify the rest.",
        factors: [
          { name: "Floor area", icon: ICON.area },
          { name: "Workstations", icon: ICON.desk },
          { name: "Furniture", icon: ICON.furniture },
          { name: "Electrical work", icon: ICON.electrical },
          { name: "Lighting", icon: ICON.lighting },
          { name: "Partitions", icon: ICON.partition },
          { name: "Flooring", icon: ICON.floor },
          { name: "Hardware", icon: ICON.hardware },
          { name: "Finishing", icon: ICON.finishes },
        ],
        quote: {
          title: "Two similar quotes can differ in",
          text: "Check that each one is specified before you compare totals.",
          rows: [
            ["Furniture", "specified"],
            ["Electrical work", "specified"],
            ["Partitions", "specified"],
            ["Hardware & finishing", "specified"],
            ["Exclusions", "stated upfront"],
          ],
        },
        link: { label: "Full guide to office budgets", guide: at(4) },
      }}
      stories={{ heading: <>Hear it from <em>our Hyderabad clients</em></> }}
      consultation={{
        text: "Share a basic floor plan, location, approximate area, employee count and expected timeline. That is enough for a first discussion.",
        image: { src: `${VILLA}/office-room.webp`, alt: "Executive cabin with backlit shelving and leather chairs", crop: "object-[30%_100%] origin-bottom-left scale-130" },
      }}
      faq={{ text: "Still deciding? Share the office details and a floor plan if you have one, and we will talk it through.", faqs: service.faqs! }}
      guide={{ heading: <>Office interior design in Hyderabad: <em>the complete guide</em></>, summary: guide.summary, chapters: guide.chapters }}
    />
  );
}
