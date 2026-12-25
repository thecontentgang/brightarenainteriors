import type { AreaName } from "@/components/AreasMap";

type Photo = { src: string; alt: string; crop?: string };
type CroppedPhoto = Required<Photo>;
/** Heading, text and three planning points of one property type. */
type Plan = [heading: string, text: string, points: [string, string, string]];
export type PropertyType = "2 BHK" | "3 BHK" | "4 BHK" | "Villa" | "Office";

export interface LocalAreaCopy {
  hero: { text: string; images: Photo[] };
  types: Record<PropertyType, { image: Photo; plan: Plan }>;
  /** Kitchen, bedroom, living room, TV unit: the order of the tiles in WhatWeDesign. */
  rooms: [CroppedPhoto, CroppedPhoto, CroppedPhoto, CroppedPhoto];
  turnkey: string;
  budget: string;
  why: string;
  areas: { text: string; list: { name: AreaName; note: string; href?: string }[] };
  consultation: { text: string; image: CroppedPhoto };
}

const BOUG = "/projectsImg/bougainvillea-villa";
const ETNA = "/projectsImg/etna";
const EDGE = "/projectsImg/forest-edge";
const KOLLUR = "/projectsImg/kollur";
const RAJ = "/projectsImg/rajapushpa";
const SOUH = "/projectsImg/souhithi-svr-mansion";
const SUMA = "/projectsImg/sumadhura-horizon";

/** Zooms in from the bottom left, which leaves the watermark at the top right outside the frame. */
const CROP = "object-left-bottom origin-bottom-left scale-130";
/** These photos have black bars above and below as well. */
const EDGE_CROP = "object-left! origin-left scale-130";

const link = {
  hitec: "/interior-designer-hitec-city/",
  madhapur: "/interior-designer-madhapur/",
  kondapur: "/interior-designer-kondapur/",
  gachibowli: "/interior-designer-gachibowli/",
};

/** Short copy and photos of each local area page. It restates the area's long text in localAreasData.ts. */
export const localAreaCopy: Record<string, LocalAreaCopy> = {
  gachibowli: {
    hero: {
      text: "Gated apartments, villas and busy workplaces, each planned around your layout, lifestyle and storage needs.",
      images: [
        { src: `${BOUG}/famil-lounge-two.webp`, alt: "Family lounge with a curved white sofa and two dark armchairs" },
        { src: `${BOUG}/kitchen.webp`, alt: "Open kitchen with marble backsplash and dining table" },
        { src: `${EDGE}/fe-img8.webp`, alt: "Living room with a grey sectional sofa and gold sunburst wall panel", crop: EDGE_CROP },
        { src: `${BOUG}/master-bedroom.webp`, alt: "Master bedroom with a dark fluted headboard and study desk" },
      ],
    },
    types: {
      "2 BHK": {
        image: { src: `${RAJ}/rp-img3.webp`, alt: "Apartment living room opening to the dining area" },
        plan: ["What deserves the space?", "A compact workstation, a well-planned wardrobe or extra kitchen storage can all help. Too many large elements make a comfortable apartment feel crowded.", ["Compact storage", "Flexible furniture", "Clear walkways"]],
      },
      "3 BHK": {
        image: { src: `${SUMA}/study-room.webp`, alt: "Study with a long desk and green chairs" },
        plan: ["Give the third room a purpose", "If it will switch between guest room and home office, its electrical points, storage, lighting and furniture should support both uses.", ["Study or guest room", "Children’s space", "Power points for both uses"]],
      },
      "4 BHK": {
        image: { src: `${ETNA}/sr-img14.webp`, alt: "Large living room with brass wall art and a chandelier" },
        plan: ["One thread through every room", "Larger living spaces and several bedrooms bring more decisions, not fewer. Materials, lighting and furniture scale need a common thread.", ["Coherent common areas", "Individual bedrooms", "Furniture scale"]],
      },
      Villa: {
        image: { src: `${BOUG}/living-room.webp`, alt: "Villa living room with a lift and staircase" },
        plan: ["Scale and continuity across levels", "Larger rooms and multiple levels need a different approach: proportion, material coordination, lighting and purposeful detailing.", ["Furniture scale", "Visual continuity", "Purposeful detailing"]],
      },
      Office: {
        image: { src: `${BOUG}/office-room.webp`, alt: "Office cabin with backlit brass shelving" },
        plan: ["People, movement and work", "Workstations, meeting spaces, storage and electrical planning are resolved alongside the visual identity rather than after it.", ["Workstations", "Meeting areas", "Technology and power"]],
      },
    },
    rooms: [
      { src: `${SUMA}/kitchen.webp`, alt: "Sage green modular kitchen with a black fridge", crop: "object-right-bottom origin-bottom-right scale-130" },
      { src: `${BOUG}/master-bed-room-three.webp`, alt: "Bedroom with floor to ceiling wardrobes", crop: CROP },
      { src: `${RAJ}/rp-img2.webp`, alt: "Living room with a curved mustard sofa and leaf mural", crop: "object-bottom origin-bottom scale-140" },
      { src: `${RAJ}/rp-img1.webp`, alt: "TV wall with marble panels and a tall lit shelf", crop: "object-[0%_80%] origin-bottom-left scale-130" },
    ],
    turnkey: "Discussion to site in a logical order. A clearly defined scope makes it easier to understand what will move forward during execution.",
    budget: "Bedroom count alone cannot produce a dependable estimate. See what does.",
    why: "Two similar apartments can belong to people with very different routines, so we plan around yours.",
    areas: {
      text: "Our studio is here, so your site is never far from the team planning it.",
      list: [
        { name: "Gachibowli", note: "Gated apartments, larger homes and workplaces." },
        { name: "Kondapur", note: "Apartments and professional households.", href: link.kondapur },
        { name: "HITEC City", note: "High-rise homes close to work.", href: link.hitec },
        { name: "Financial District", note: "New apartments close to work." },
        { name: "Nanakramguda", note: "Larger residential properties." },
        { name: "Kokapet", note: "Larger residential properties." },
      ],
    },
    consultation: {
      text: "Bring your floor plan and talk about what bothers you, what you need more of, and how you want each room to work.",
      image: { src: `${ETNA}/sr-img4.webp`, alt: "Living room with a pale sofa and brass wall panels", crop: "object-[60%_100%] origin-bottom scale-140" },
    },
  },

  "hitec-city": {
    hero: {
      text: "Floor-plan-first interiors for apartments, villas and offices, shaped around long workdays, hybrid schedules and high-rise layouts.",
      images: [
        { src: `${RAJ}/rp-img2.webp`, alt: "Living room with a curved mustard sofa and backlit leaf mural" },
        { src: `${RAJ}/rp-img8.webp`, alt: "Plum and white modular kitchen with a stone counter" },
        { src: `${RAJ}/rp-img11.webp`, alt: "Bedroom with fitted wardrobes and a work desk" },
        { src: `${RAJ}/rp-img3.webp`, alt: "Living room with a marble TV wall opening to the dining area" },
      ],
    },
    types: {
      "2 BHK": {
        image: { src: `${KOLLUR}/kl-img13.webp`, alt: "Compact bedroom with a window desk and overhead storage" },
        plan: ["Every square foot earns its place", "Storage, workstations and display units are planned so the home still feels open. A visually lighter room is often the more comfortable one.", ["Compact storage", "Multifunctional furniture", "Lighter-looking rooms"]],
      },
      "3 BHK": {
        image: { src: `${SUMA}/parents-bedroom.webp`, alt: "Bedroom with a green arched headboard and painted ceiling panel" },
        plan: ["Give every room a clear role", "Decide early if the third room is for parents, children, guests or work. That guides wardrobes, study furniture, lighting and privacy.", ["Guest or study room", "Wardrobe capacity", "Room-by-room privacy"]],
      },
      "4 BHK": {
        image: { src: `${SUMA}/hall-area.webp`, alt: "Large hall with a carved wooden ceiling and art wall" },
        plan: ["One home, many characters", "More storage and bedrooms, tied together by one design language. Consistency should not mean making every room identical.", ["Extensive storage", "Larger living areas", "Consistent design"]],
      },
      Villa: {
        image: { src: `${BOUG}/living-room.webp`, alt: "Villa living room with a lift and staircase" },
        plan: ["Space, used thoughtfully", "Villas offer more room and more decisions. Materials, lighting and furniture scale stay consistent across every functional zone.", ["Functional zones", "Material consistency", "Furniture scale"]],
      },
      Office: {
        image: { src: "/office-spaces.webp", alt: "Open office with two long meeting tables" },
        plan: ["Offices that support work first", "Seating, meetings, storage and power are planned around how your team works, with enough flexibility for the whole day.", ["Workstations", "Meeting spaces", "Power and technology"]],
      },
    },
    rooms: [
      { src: `${ETNA}/sr-img16.webp`, alt: "Green modular kitchen with patterned backsplash", crop: CROP },
      { src: `${RAJ}/rp-img10.webp`, alt: "Bedroom with a textured feature wall and long wardrobe", crop: "object-[40%_100%] origin-bottom scale-140" },
      { src: `${SUMA}/hall-area-three.webp`, alt: "Hall with a wooden ceiling grid and painted folding screen", crop: CROP },
      { src: `${KOLLUR}/kl-img2.webp`, alt: "Marble TV wall with a glass display unit", crop: "object-[50%_85%] origin-bottom scale-140" },
    ],
    turnkey: "One workflow from consultation to handover, so you don’t coordinate separate design and execution teams yourself.",
    budget: "Not the number of bedrooms alone. See how each choice moves your estimate.",
    why: "Personalised planning and functional design, connected from drawings to handover.",
    areas: {
      text: "One residential and commercial corridor in western Hyderabad, close to our Gachibowli studio.",
      list: [
        { name: "HITEC City", note: "Hybrid work, high-rise apartments, tech-heavy routines." },
        { name: "Madhapur", note: "High-rise homes where furniture size and light matter early.", href: link.madhapur },
        { name: "Kondapur", note: "Family homes with different storage needs.", href: link.kondapur },
        { name: "Gachibowli", note: "Homes and workplaces. Our studio is here.", href: link.gachibowli },
        { name: "Financial District", note: "Apartments and offices in one corridor." },
        { name: "Nanakramguda", note: "Western Hyderabad homes and offices." },
      ],
    },
    consultation: {
      text: "Share your property type, locality and the rooms you want to cover. We will call you back to discuss the scope.",
      image: { src: `${RAJ}/rp-img5.webp`, alt: "Breakfast counter beside a tall display shelf and pooja doors", crop: "object-[30%_100%] origin-bottom-left scale-130" },
    },
  },

  kondapur: {
    hero: {
      text: "A home or workplace that is easier to live in, not just better to photograph, from compact apartments to large gated-community homes.",
      images: [
        { src: `${KOLLUR}/kl-img1.webp`, alt: "Apartment living room with a corner sofa and metal wall art" },
        { src: `${KOLLUR}/kl-img5.webp`, alt: "Kitchen and dining area with glass cabinets and a marble backsplash" },
        { src: `${KOLLUR}/kl-img13.webp`, alt: "Bedroom with a window desk, round shelf and overhead storage" },
        { src: `${SUMA}/open-kitchen.webp`, alt: "Open green kitchen beside a painted folding screen" },
      ],
    },
    types: {
      "2 BHK": {
        image: { src: `${SUMA}/dine-area-two.webp`, alt: "Dining corner with woven pendant lights and cane chairs" },
        plan: ["Lighter where it can be", "A deep wardrobe, oversized TV unit or bulky desk reduces circulation quickly. We ask what is used every day and keep the rest visually light.", ["Efficient storage", "Multifunctional furniture", "Open passages"]],
      },
      "3 BHK": {
        image: { src: `${KOLLUR}/kl-img4.webp`, alt: "Entrance view into a living room with a glass partition" },
        plan: ["Each room with a clear role", "A bedroom that doubles as a home office needs different lighting, electrical points and storage than a guest room. Deciding early avoids costly compromises.", ["Study or guest room", "Children’s storage", "Planned power points"]],
      },
      "4 BHK": {
        image: { src: `${ETNA}/sr-img4.webp`, alt: "Large living room with a chandelier and brass wall panels" },
        plan: ["Personal rooms, connected home", "Larger living areas, several wardrobes and individual bedroom preferences need a common design thread.", ["Visual continuity", "Varied lighting", "Coordinated wardrobes"]],
      },
      Villa: {
        image: { src: `${BOUG}/family-lounge.webp`, alt: "Villa family lounge with a lift and pendant lights" },
        plan: ["Scale across every level", "Larger rooms, multiple levels and broader material choices, planned so scale and continuity stay right throughout.", ["Multiple levels", "Material choices", "Comfortable movement"]],
      },
      Office: {
        image: { src: `${BOUG}/office-room.webp`, alt: "Office cabin with backlit brass shelving" },
        plan: ["An office that flows", "An impressive office still feels inefficient if people constantly cross one another. Desks, meetings and storage are placed around movement.", ["Desks and meetings", "Clear circulation", "Lighting and power"]],
      },
    },
    rooms: [
      { src: `${KOLLUR}/kl-img7.webp`, alt: "Grey modular kitchen with glass cabinets and marble backsplash", crop: "object-[55%_100%] origin-bottom scale-125" },
      { src: `${KOLLUR}/kl-img8.webp`, alt: "Bedroom with a padded wall and glass wardrobe", crop: "object-[60%_100%] origin-bottom scale-140" },
      { src: `${SUMA}/hall-area.webp`, alt: "Hall with a grey sofa under a carved wooden ceiling", crop: CROP },
      { src: `${RAJ}/rp-img1.webp`, alt: "TV wall with marble panels and a tall lit shelf", crop: "object-[0%_80%] origin-bottom-left scale-130" },
    ],
    turnkey: "Each decision affects the next. Clear inclusions and exclusions prevent avoidable confusion once work moves to the site.",
    budget: "One fixed BHK number rarely tells the whole story. See what changes yours.",
    why: "Good design here also means society rules, service-lift timings and site coordination, planned early.",
    areas: {
      text: "Hyderabad’s western residential and business corridor, near our Gachibowli studio.",
      list: [
        { name: "Kondapur", note: "Apartments, gated communities and family homes." },
        { name: "HITEC City", note: "High-rise apartments close to work.", href: link.hitec },
        { name: "Madhapur", note: "New homes and renovations.", href: link.madhapur },
        { name: "Gachibowli", note: "Larger gated-community homes. Our studio is here.", href: link.gachibowli },
        { name: "Kothaguda", note: "Utility balconies and compact passages." },
        { name: "Hafeezpet", note: "New homes and renovations." },
      ],
    },
    consultation: {
      text: "Bring your floor plan, explain the rooms that need attention, and share practical concerns before discussing finishes.",
      image: { src: `${KOLLUR}/kl-img3.webp`, alt: "Dining table under ring lights beside a marble kitchen counter", crop: "object-[35%_100%] origin-bottom-left scale-130" },
    },
  },

  madhapur: {
    hero: {
      text: "Homes close to busy workplaces, planned for family life and work-from-home routines at the same time.",
      images: [
        { src: `${ETNA}/sr-img1.webp`, alt: "Living room with a brass chandelier and panelled walls" },
        { src: `${ETNA}/sr-img16.webp`, alt: "Green modular kitchen with patterned backsplash" },
        { src: `${ETNA}/sr-img13.webp`, alt: "Bedroom with glass-front wardrobes and a tufted headboard" },
        { src: `${ETNA}/sr-img14.webp`, alt: "Living room with brass wall art and a round marble table" },
      ],
    },
    types: {
      "2 BHK": {
        image: { src: `${RAJ}/rp-img4.webp`, alt: "Compact crockery unit with lit shelves" },
        plan: ["Every large unit earns its place", "Deep wardrobes, bulky TV walls and oversized furniture narrow movement fast. We keep breathing room in bedrooms and shared spaces.", ["Useful storage", "Flexible furniture", "Breathing room"]],
      },
      "3 BHK": {
        image: { src: `${SUMA}/study-room.webp`, alt: "Study with a long desk and green chairs" },
        plan: ["One extra room, two jobs", "If it doubles as guest room and workspace, furniture, lighting, storage and power should support both, decided before carpentry begins.", ["Study or guest room", "Children’s space", "Early electrical planning"]],
      },
      "4 BHK": {
        image: { src: `${BOUG}/famil-lounge-two.webp`, alt: "Family lounge with a curved white sofa" },
        plan: ["Individual rooms, one home", "Bedrooms can reflect individual preferences, yet materials, colours, lighting and common areas should still feel connected.", ["Larger living areas", "Private rooms", "Connected materials"]],
      },
      Villa: {
        image: { src: `${BOUG}/living-room.webp`, alt: "Villa living room with a lift and staircase" },
        plan: ["Larger rooms, clear zones", "Larger rooms and several functional zones, with a reason behind every recommendation rather than a trend.", ["Functional zones", "Furniture scale", "Reasons, not trends"]],
      },
      Office: {
        image: { src: "/office-spaces.webp", alt: "Open office with two long meeting tables" },
        plan: ["Planned around your team", "Work areas, meeting spaces, circulation, storage and electrical needs, together with your visual identity.", ["Work areas", "Meeting spaces", "Visual identity"]],
      },
    },
    rooms: [
      { src: `${ETNA}/sr-img6.webp`, alt: "Green kitchen seen from the dining table", crop: "object-[45%_100%] origin-bottom scale-140" },
      { src: `${ETNA}/sr-img3.webp`, alt: "Bedroom with a tall tufted headboard and fitted wardrobe", crop: "object-[45%_100%] origin-bottom scale-140" },
      { src: `${KOLLUR}/kl-img1.webp`, alt: "Living room with a corner sofa and metal wall art", crop: CROP },
      { src: `${SUMA}/hall-area-two.webp`, alt: "TV wall with open shelves and hanging plants", crop: "object-[50%_85%] origin-bottom scale-140" },
    ],
    turnkey: "Design and execution through one connected process. Rooms, materials, approvals and exclusions are understood before site work advances.",
    budget: "Bedroom count helps describe a home. It cannot explain an estimate; these choices can.",
    why: "Society permissions, material movement and service-lift access are part of the plan, not a surprise.",
    areas: {
      text: "Madhapur and the western Hyderabad corridor around it, near our Gachibowli studio.",
      list: [
        { name: "Madhapur", note: "Apartments that balance home, office and hybrid work." },
        { name: "HITEC City", note: "High-rise apartments.", href: link.hitec },
        { name: "Kondapur", note: "Gated-community homes.", href: link.kondapur },
        { name: "Gachibowli", note: "Gated-community homes. Our studio is here.", href: link.gachibowli },
        { name: "Jubilee Hills", note: "Different property sizes and layouts." },
        { name: "Kavuri Hills", note: "Homes with renovation needs of their own." },
      ],
    },
    consultation: {
      text: "Share the property type, location, rooms you want to cover, and the problems you want the design to solve.",
      image: { src: `${SUMA}/dine-area.webp`, alt: "Living and dining hall with a wooden ceiling and long bench", crop: "object-[25%_100%] origin-bottom-left scale-130" },
    },
  },

  whitefields: {
    hero: {
      text: "Start with your floor plan, not a catalogue. Apartments, villas and offices planned around everyday routines and organised storage.",
      images: [
        { src: `${SUMA}/hall-area-two.webp`, alt: "Hall with a wooden ceiling, TV wall and hanging plants" },
        { src: `${SOUH}/breakfast-counter.webp`, alt: "Blue and white kitchen with a curved breakfast counter" },
        { src: `${SUMA}/master-bedroom-one.webp`, alt: "Bedroom with a leaf mural and cane wardrobes" },
        { src: `${SOUH}/master-bed-room-two.webp`, alt: "Bedroom with an arched mural, green bed and study desk" },
      ],
    },
    types: {
      "2 BHK": {
        image: { src: `${RAJ}/rp-img1.webp`, alt: "TV wall with marble panels in an apartment living room" },
        plan: ["Dimensions matter most", "An oversized TV wall or deep wardrobe reduces comfortable movement. We plan what the household genuinely needs and keep rooms open.", ["Compact storage", "Flexible furniture", "Visually open rooms"]],
      },
      "3 BHK": {
        image: { src: `${SOUH}/child-bedroom-one.webp`, alt: "Children’s room with a bunk bed and moon mural" },
        plan: ["Flexible, with a purpose", "A bedroom used partly as a workspace needs its own lighting, storage and electrical planning, resolved before carpentry begins.", ["Study or guest room", "Overlapping uses", "Planned lighting"]],
      },
      "4 BHK": {
        image: { src: `${SUMA}/dine-area.webp`, alt: "Long living and dining hall with a wooden bench" },
        plan: ["Personality without fragments", "Individual rooms can have their own character while materials, colours, lighting and common spaces keep a connecting thread.", ["Larger common areas", "Several bedrooms", "A connecting thread"]],
      },
      Villa: {
        image: { src: `${BOUG}/living-room.webp`, alt: "Villa living room with a lift and staircase" },
        plan: ["More space, more discipline", "Villas bring more space, but still need disciplined planning so rooms do not feel disconnected from one another.", ["Larger rooms", "Varied functions", "Connected rooms"]],
      },
      Office: {
        image: { src: `${BOUG}/office-room.webp`, alt: "Office cabin with backlit brass shelving" },
        plan: ["Built around the people using it", "Practical work areas, meeting zones, lighting, circulation and technology, planned around your team.", ["Work areas", "Meeting zones", "Lighting and technology"]],
      },
    },
    rooms: [
      { src: `${SUMA}/open-kitchen.webp`, alt: "Open green kitchen with a small breakfast counter", crop: "object-[40%_100%] origin-bottom-left scale-130" },
      { src: `${SOUH}/master-bed-room.webp`, alt: "Bedroom with fitted wardrobes, an arched mural and a green bed", crop: "" },
      { src: `${BOUG}/famil-lounge-two.webp`, alt: "Family lounge with a curved white sofa", crop: CROP },
      { src: `${KOLLUR}/kl-img2.webp`, alt: "Marble TV wall with a glass display unit", crop: "object-[50%_85%] origin-bottom scale-140" },
    ],
    turnkey: "The value comes from clarity around rooms, materials, approvals and exclusions, not from the word “turnkey” on a proposal.",
    budget: "The estimate depends on more than the number of bedrooms. See how each choice moves it.",
    why: "Similar apartments can belong to very different households, so the plan starts with yours.",
    areas: {
      text: "Whitefields and Hyderabad’s western corridor around it, near our Gachibowli studio.",
      list: [
        { name: "Whitefields", note: "Apartment communities, villas and workplaces." },
        { name: "Kondapur", note: "Gated-community apartments.", href: link.kondapur },
        { name: "HITEC City", note: "High-rise homes close to the technology district.", href: link.hitec },
        { name: "Madhapur", note: "Apartments and homes near work.", href: link.madhapur },
        { name: "Gachibowli", note: "Apartments and homes. Our studio is here.", href: link.gachibowli },
        { name: "Kothaguda", note: "A mix of apartments and homes." },
      ],
    },
    consultation: {
      text: "Share your property type, location, rooms to be covered, and the everyday problems you want the interior to solve.",
      image: { src: `${SOUH}/master-bed-room-three.webp`, alt: "Bedroom with a window seat, wardrobes and an arched mural", crop: "object-bottom" },
    },
  },
};
