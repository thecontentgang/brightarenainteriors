import type { ReactNode } from "react";
import { projectsData } from "../../data/ProjectsData";
import type { LandingConfig } from "../ServiceLandingPage";

// Landing page config for /services/home-interior-designs-hyderabad/.

const ic = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;

export const homeInteriorConfig: LandingConfig = {
  banner: {
    img: "/hall-area.webp",
    pill: ["Hyderabad", "Apartments · Independent homes · Villas"],
    h1Tail: "Modern Homes",
    sub: "Space planning, storage, lighting, materials, comfort, and maintenance, decided before execution begins. From an empty floor plan to a finished home, with greater clarity and control.",
    ticks: ["Free consultation with the design team", "Complete turnkey homes or selected rooms", "Clear scope: materials, finishes, timelines and exclusions"],
    stats: [["350+", "Luxury homes"], ["30+", "Communities"], ["15+", "Years exp"], ["100%", "Satisfaction"]],
  },
  trust: "Trusted in 30+ premium Hyderabad communities",
  tiles: {
    h: ["What are you", "planning?"],
    lede: "Pick one and tell us about your home. Our experts call you back.",
    items: [
      { t: "2BHK interiors", s: "Smart storage for compact homes", img: "/projectsImg/rajapushpa/rp-img1.webp" },
      { t: "3BHK interiors", s: "Zoning for family, guests and work", img: "/projectsImg/sumadhura-horizon/hall-area.webp" },
      { t: "Villa interiors", s: "Custom furniture, proportion, statement lighting", img: "/projectsImg/bougainvillea-villa/living-room.webp" },
      { t: "Modular kitchen", s: "Efficient work zones and storage", img: "/projectsImg/sumadhura-horizon/kitchen.webp" },
      { t: "Bedrooms & wardrobes", s: "Comfort with organised storage", img: "/projectsImg/bougainvillea-villa/master-bedroom.webp" },
      { t: "Turnkey home", s: "One team, design to installation", img: "/projectsImg/forest-edge/fe-img1.webp" },
    ],
  },
  intro: {
    img: "/projectsImg/sumadhura-horizon/hall-area-two.webp",
    alt: "Living room interior designed by Bright Arena in Hyderabad",
    cap: ["Designed for the way a home is used", "Space planning · Storage · Lighting · Materials"],
    pull: ["A home should look refined", "without becoming difficult to maintain."],
  },
  chips: [["start", "Start here"], ["services", "Services"], ["projects", "Projects"], ["homes", "Homes & flats"], ["styles", "Styles & budgets"], ["finder", "Find your fit"], ["turnkey", "Turnkey"], ["process", "Process"], ["compare", "Our approach"], ["cost", "Cost"], ["choose", "Choosing a designer"], ["near", "Near me"], ["why", "Why us"], ["stories", "Client stories"], ["quote", "Get a quote"], ["faq", "FAQ"]],
  services: {
    match: /^Complete Interior/,
    tail: "Hyderabad Homes",
    img: "/projectsImg/sumadhura-horizon/dine-area.webp",
    alt: "Kitchen and dining interior by Bright Arena",
    items: [
      ["Modular kitchens", "Efficient work zones and storage", ic(<><rect x="3" y="10" width="18" height="11" rx="1" /><path d="M3 15h18M9 10v11M6 6h12v4H6z" /></>)],
      ["Wardrobes", "Planned around real household needs", ic(<><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M12 3v18M10 12h0M14 12h0" strokeWidth="2.4" /></>)],
      ["Living rooms", "Social seating and entertainment", ic(<path d="M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6H4zM6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M5 18v2M19 18v2" />)],
      ["Bedrooms", "Comfort with organised storage", ic(<><path d="M3 19v-7h18v7M3 12V6M21 19v-4M3 16h18" /><rect x="5" y="8" width="5" height="4" rx="1" /></>)],
      ["Lighting", "Layered for every time of day", ic(<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />)],
      ["Electrical planning", "Points placed before production", ic(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />)],
      ["False ceilings", "Coordinated with lighting", ic(<path d="M2 6h20M5 6v3h14V6M8 13h.01M12 13h.01M16 13h.01" />)],
      ["Furniture", "Sized for the available space", ic(<path d="M5 11V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v5M3 11h18v4H3zM5 15v4M19 15v4" />)],
      ["Decorative finishes", "The final refined layer", ic(<path d="M12 3l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 15.5 7 18.3l1.2-5.6L4 8.9l5.6-.6z" />)],
    ],
  },
  gallery: {
    h: ["Rooms worth", "walking through"],
    cards: projectsData.filter((p) => !/commercial/i.test(p.slug)).map((p) => ({ href: `/portfolio/${p.slug}/`, img: p.heroImage, small: p.shortDescription.split(",")[0], title: p.title })),
  },
  tabs: {
    id: "homes",
    eyebrow: "Every property type",
    h: ["Interiors planned for", "how your home works"],
    label: "Property type",
    items: [
      [/Every Property Type/, "Every property", "/projectsImg/sumadhura-horizon/hall-area-three.webp", "Apartments · Homes · Villas", "A complete home, not a collection of unrelated rooms.", "Planning strategy changes with every format", ["Apartment efficiency", "Independent-home coordination", "Villa architecture"]],
      [/^2BHK/, "2BHK", "/projectsImg/rajapushpa/rp-img2.webp", "2BHK · Smart spaces", "Every major decision, measured.", "Vertical space · integrated storage · clear circulation", ["Streamlined living", "Efficient kitchen storage", "Flexible spare room"]],
      [/^3BHK/, "3BHK & Villa", "/projectsImg/bougainvillea-villa/family-lounge.webp", "3BHK · Villa", "More space, planned with proportion.", "Zoning · custom furniture · statement lighting", ["Family · guest · work zones", "Varying ceiling heights", "Custom cabinetry"]],
      [/Apartments/, "Apartments", "/projectsImg/kollur/kl-img1.webp", "Apartments · Flats", "Fixed conditions, designed around.", "Builder points · beams · service shafts", ["Accurate site assessment", "Concealed storage", "Zones without partitions"]],
      [/^Residential/, "Complete homes", "/projectsImg/forest-edge/fe-img2.webp", "Complete residences", "Designed as one connected system.", "Layouts · storage · lighting · ceilings · finishes", ["Low-maintenance surfaces", "Usage-based storage", "Family routines"]],
    ],
  },
  cards: {
    id: "styles",
    eyebrow: "Styles & budgets",
    h: ["From warm modern to quiet luxury,", "at the right budget"],
    items: [
      [/^Modern/, "Modern", "/projectsImg/sumadhura-horizon/open-kitchen.webp", ["#C9A57D", "#EDE5D8", "#8B7A66", "#F7F3EC"], ["Wood tones", "Soft neutrals", "Layered light"]],
      [/^Luxury/, "Luxury", "/projectsImg/etna/sr-img3.webp", ["#1D1A16", "#B08A57", "#E8E1D6", "#5A4B3C"], ["Proportion", "Detailing", "Restraint"]],
      [/^Premium/, "Premium", "/projectsImg/bougainvillea-villa/2.living room.webp", ["#4F5B47", "#D9CDB8", "#9A6B3F", "#F2ECE2"], ["Alignment", "Hardware", "Transitions"]],
      [/^Affordable/, "Affordable", "/projectsImg/sumadhura-horizon/master-bedroom-two.webp", ["#E2D5C1", "#FFFDF9", "#B9A48A", "#6E6457"], ["Value first", "Clear scope", "Prioritised spend"]],
      [/^Customized/, "Customised", "/projectsImg/bougainvillea-villa/office-room.webp", ["#7A5230", "#C9A57D", "#EDE5D8", "#3A342D"], ["Awkward corners", "Unique storage", "Purposeful detail"]],
      [/Decoration/, "Decoration", "/projectsImg/souhithi-svr-mansion/child-bedroom-one.webp", ["#D7B8A0", "#F7F3EC", "#8F9A84", "#C9A57D"], ["Curtains & rugs", "Artwork", "Textures"]],
    ],
  },
  mid: {
    h: ["Have a floor plan?", "Let’s talk before decisions become fixed."],
    p: "Share your property details, room requirements and approximate budget. A consultation helps clarify scope before major design or execution decisions are made.",
    img: "/projectsImg/bougainvillea-villa/crockery.webp",
  },
  finder: {
    h: ["Find the right", "route for your home"],
    lede: "Three quick taps. We’ll point you to the right scope and the parts of this page worth reading.",
    qs: [
      { q: "What kind of home is it?", opts: [["2BHK apartment", "▢", "2BHK apartment", "Compact, fixed layout", "2BHK"], ["3BHK apartment", "▣", "3BHK apartment", "Family, guest and work zones", "3BHK"], ["Villa", "⌂", "Villa", "Larger rooms, varied ceilings"], ["Independent home", "▤", "Independent home", "More freedom, more coordination"]] },
      { q: "How much do you want done?", opts: [["Complete home (turnkey)", "◎", "The complete home", "Design, manufacturing, installation"], ["Selected rooms", "◐", "Selected rooms", "Kitchen, wardrobes, living or bedrooms"]] },
      { q: "What matters most to you?", opts: [["value", "₹", "Value for budget", "Spend where it matters"], ["premium", "✦", "A premium finish", "Detailing, materials, lighting"], ["custom", "✎", "Built around us", "Custom storage and furniture"], ["time", "◷", "Less hassle", "One team to coordinate"]] },
    ],
    routes: {
      value: { t: "Value-first interiors", x: "Focus investment on kitchens, wardrobes, electrical work and high-use surfaces, and simplify lower-priority decorative elements. A controlled palette, good lighting and strong storage can still look refined.", read: "#cost", tags: ["Prioritised spend", "Clear scope", "Itemised quotation"] },
      premium: { t: "Premium & luxury interiors", x: "Proportion, detailing, lighting, material coordination and execution quality matter more than expensive finishes alone. Restraint keeps a premium home composed rather than overloaded.", read: "#styles", tags: ["Layered lighting", "Custom furniture", "Careful detailing"] },
      custom: { t: "Customised interiors", x: "Custom wardrobes, kitchens and units can use awkward corners and irregular walls better than off-the-shelf products, as long as every custom element solves a real requirement.", read: "#styles", tags: ["Custom cabinetry", "Specialised storage", "Consistent materials"] },
      time: { t: "Turnkey, one coordinated team", x: "One project route from design development through execution, with materials, finishes, timelines, payment stages and exclusions documented upfront.", read: "#turnkey", tags: ["Single point of contact", "Defined stages", "Less coordination effort"] },
    },
  },
  turnkey: {
    match: /^Turnkey/,
    tail: "From Start to Finish",
    seq: ["Furniture layout", "Electrical points", "Ceiling & lighting", "Finished walls", "Cabinetry"],
    scopeH: "What a turnkey scope should document",
    scopeP: "One point of contact still needs complete clarity.",
    scope: ["Materials", "Finishes", "Furniture", "Installation", "Timelines", "Payment stages", "Exclusions", "Responsibilities"],
  },
  process: {
    match: /Process/,
    eyebrow: "How it works",
    tail: "From Planning to Handover",
    steps: [["Consultation", "Site understanding"], ["Space planning", "Layout & circulation"], ["Design development", "Direction approved"], ["Material selection", "Finishes & hardware"], ["Execution planning", "Detailed specifications"], ["Production & installation", "Coordinated trades"], ["Inspection & handover", "Every detail reviewed"]],
    phases: ["Start", "Plan & build", "Handover"],
  },
  compare: {
    h: ["Generic package vs.", "a planned interior"],
    cols: ["Generic package", "Bright Arena approach"],
    rows: [
      ["Starting point", "Standard room packages", "Accurate site assessment of your property and floor plan"],
      ["Scope", "The same combination of products for every home", "Developed around the actual property, lifestyle and budget"],
      ["Quotation", "A headline number that hides exclusions", "Brands or grades, quantities, hardware, finishes, installation and exclusions"],
      ["Coordination", "Separate carpenters, electricians and suppliers", "One coordinated route from design to installation"],
      ["Site changes", "Problems discovered during installation", "Furniture, electrical points and lighting coordinated before production"],
      ["Handover", "Done when the furniture is installed", "Inspection of hardware, alignment, finishing and functional details"],
    ],
  },
  cost: {
    match: /Cost/,
    tail: "Budget Planning Hyderabad",
    drivers: ["Property size", "Scope", "Materials", "Customisation", "Hardware", "Furniture", "Lighting", "Electrical work", "Execution"],
    quote: [["Material brands or grades", "identified"], ["Quantities", "listed"], ["Hardware & finishes", "specified"], ["Installation", "included or not"], ["Exclusions", "stated upfront"]],
    early: ["Decide early", "Items that are expensive to change later: kitchens, wardrobes, electrical work, high-use surfaces."],
    flexible: ["Keep flexible", "Decorative elements that can be simplified or introduced later."],
  },
  choose: {
    h: ["What to look for in", "interior designers in Hyderabad"],
    items: [
      [/for Residential Projects/, "Residential projects", "Clear explanations and realistic recommendations are stronger indicators than exaggerated promises."],
      [/^Professional/, "Professional designers", "The goal of professional service is not to make every decision complicated. It is to make important decisions easier."],
      [/Company/, "End-to-end company", "Design, production and installation should communicate, not work as unrelated services."],
      [/^Best/, "Best companies for quality", "A good portfolio creates the first impression, but the working process determines the finished home."],
      [/^Top/, "Top designers", "A home has to work every day, not only during handover photography."],
    ],
  },
  near: {
    match: /Near Me/,
    tail: "for Hyderabad Projects",
    img: "/projectsImg/rajapushpa/rp-img3.webp",
    alt: "Apartment interior executed by Bright Arena in Hyderabad",
    siteP: "They rarely appear in photographs or online floor plans.",
    site: ["Apartment access", "Parking", "Service lift timings", "Society permissions", "Builder handover conditions"],
  },
  why: { match: /^Why Bright Arena/, tail: "Hyderabad Home Interiors", pillars: [["i", "Property first"], ["ii", "Honest trade-offs"], ["iii", "Clarity to handover"]] },
  stories: {
    h: ["Homes we’ve handed over.", "In their words."],
    lede: "Video walkthroughs and reviews from Hyderabad homeowners.",
    items: [["Somi Reddy", "Watch video"], ["Kavya Ketha", "Google review"], ["Anjani & Praveen", "Watch video"], ["Rajesh Shankar Pandey", "Google review"], ["Haseeb Mohammed", "Watch video"], ["Ashrita Patro", "Google review"], ["Naga Sreenu", "Watch video"], ["Hema & Ramu", "Watch video"], ["Gowthami & Naz", "Watch video"]],
  },
  quote: {
    match: /^Get a Quote/,
    tail: "in Hyderabad",
    p: "Speak directly with our experts and receive personalised guidance.",
    ticks: ["Free consultation with the design team", "Property type, scope, area and budget in one short form", "Our experts call you back Mon – Sat"],
  },
  faqLede: "Still deciding? A consultation helps clarify scope before major design or execution decisions are made.",
  final: {
    img: "/Luxurious Hyderabad Open-Plan Living Space.webp",
    h: ["Spaces that tell", "your story."],
    p: "Every exceptional interior starts with a conversation. Share your floor plan and requirements, and plan your home with Bright Arena.",
  },
};
