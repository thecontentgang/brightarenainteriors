import type { ReactNode } from "react";
import { projectsData } from "../../data/ProjectsData";
import type { LandingConfig } from "../ServiceLandingPage";

/*
 * Landing page config for /services/2d-3d-interior-design-services-in-hyderabad/.
 * Long-form copy comes from servicesData.ts (the 2D and 3D PDF); short labels here reuse its wording.
 * Every project photo on the site is a Bright Arena 3D render, so they double as visualization examples.
 */

const ic = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;

const P = "/projectsImg";

export const design2d3dConfig: LandingConfig = {
  banner: {
    img: `${P}/etna/sr-img1.webp`,
    pill: ["Hyderabad", "Floor plans · 3D views · Elevations · Drawings"],
    h1Tail: "Hyderabad",
    sub: "2D design establishes the practical layout first, while 3D design helps assess how that planned space will actually look and feel, before materials are purchased or site work begins.",
    ticks: ["2D floor plans, 3D views and elevations", "Homes, villas, offices and commercial spaces", "Drawings that carry into execution"],
    stats: [["15+", "Years exp"], ["350+", "Luxury homes"], ["2D+3D", "One process"], ["100%", "Satisfaction"]],
  },
  tiles: {
    h: ["What do you", "need designed?"],
    lede: "Pick one and share your floor plan. Our experts call you back.",
    items: [
      { t: "2D floor plans", s: "Dimensions, furniture and circulation", img: `${P}/rajapushpa/rp-img1.webp` },
      { t: "3D visualization", s: "Materials, colours and lighting", img: `${P}/sumadhura-horizon/hall-area.webp` },
      { t: "Elevations", s: "Kitchens, wardrobes and feature walls", img: `${P}/sumadhura-horizon/kitchen.webp` },
      { t: "Apartments", s: "Scale for compact homes", img: `${P}/forest-edge/fe-img1.webp` },
      { t: "Villas", s: "Proportion, zoning and lighting", img: `${P}/bougainvillea-villa/living-room.webp` },
      { t: "Offices & commercial", s: "Work zones and brand presence", img: "/office-spaces.webp" },
    ],
  },
  intro: {
    img: `${P}/bougainvillea-villa/master-bedroom.webp`,
    alt: "3D bedroom render by Bright Arena in Hyderabad",
    cap: ["Layout first, then visual clarity", "Dimensions · Furniture · Circulation · Finishes"],
    pull: ["Not simply a realistic image,", "a clearer design direction."],
  },
  chips: [["start", "Start here"], ["services", "2D + 3D"], ["projects", "Projects"], ["deliverables", "Deliverables"], ["spaces", "Spaces"], ["finder", "Find your fit"], ["turnkey", "Planning"], ["process", "Workflow"], ["compare", "Our approach"], ["cost", "Cost"], ["choose", "Choosing a designer"], ["near", "Consultation"], ["why", "Why us"], ["quote", "Get started"], ["faq", "FAQ"]],
  services: {
    match: /^Why 2D and 3D/,
    tail: "Work Better Together",
    img: `${P}/kollur/kl-img1.webp`,
    alt: "3D living room render by Bright Arena",
    items: [
      ["Floor plans", "Rooms, walls and doors", ic(<><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M3 12h8M11 3v13M15 12h6" /></>)],
      ["Furniture layouts", "Positions and clearances", ic(<><rect x="4" y="10" width="16" height="7" rx="1" /><path d="M6 17v3M18 17v3M6 10V7h12v3" /></>)],
      ["Circulation", "Movement paths", ic(<path d="M4 12h16M14 6l6 6-6 6" />)],
      ["3D views", "Proportion and balance", ic(<><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" /></>)],
      ["Material palettes", "Finishes viewed together", ic(<><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><circle cx="12" cy="15" r="3" /></>)],
      ["Lighting", "Ambient and task light", ic(<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.5 1 2.5h6c0-1 .4-1.9 1-2.5A6 6 0 0 0 12 3z" />)],
      ["Elevations", "Cabinetry and feature walls", ic(<><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M12 3v18M4 12h16" /></>)],
      ["Electrical coordination", "Points and fixtures", ic(<path d="M13 2L4 14h7l-1 8 9-12h-7z" />)],
      ["Drawings", "For execution", ic(<><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4M9 12h7M9 16h7" /></>)],
    ],
  },
  gallery: {
    h: ["Designs we’ve", "visualized"],
    cards: projectsData.map((p) => ({ href: `/portfolio/${p.slug}/`, img: p.heroImage, small: p.shortDescription.split(",")[0], title: p.title })),
  },
  tabs: {
    id: "deliverables",
    eyebrow: "What you get",
    h: ["From the floor plan", "to the final render"],
    label: "Deliverable",
    items: [
      [/^2D Floor Plan Design/, "2D floor plan", null, "2D · Floor plan", "The working foundation for interior planning.", "Walls · doors · windows · furniture · circulation", ["Accurate dimensions", "Door-swing conflicts found", "Clearances checked"]],
      [/^Interior Layout Design/, "Layout", null, "Layout · Real use", "Interior layout design should start with function.", "Seating · wardrobes · kitchen work zones", ["Comfortable movement", "Future flexibility", "Not maximum density"]],
      [/^3D Interior Visualization/, "3D visualization", `${P}/sumadhura-horizon/hall-area-two.webp`, "3D · Visualization", "A visual bridge between a technical drawing and the finished environment.", "Ceiling height · furniture scale · materials", ["Earlier decisions", "Material combinations", "Changes before manufacturing"]],
      [/^Home Interior 3D Rendering/, "3D rendering", `${P}/souhithi-svr-mansion/master-bed-room.webp`, "3D · Materials", "Evaluate the complete palette instead of isolated samples.", "Wood tones · laminates · stone · fabrics · lighting", ["Palette viewed together", "Proportion", "Visual hierarchy"]],
      [/^2D Floor Plan and 3D/, "Elevations", `${P}/sumadhura-horizon/open-kitchen.webp`, "2D + 3D · Elevations", "How walls, cabinetry and furniture appear vertically.", "Kitchens · wardrobes · TV units · feature walls", ["Panel divisions", "Coordinated drawing set", "Clear for execution teams"]],
      [/^Interior Design Drawings/, "Drawings", null, "Drawings · Execution", "Information that a 3D render alone cannot provide.", "Dimensions · positions · elevations · material details", ["Coordination", "Reliable spatial reference", "Ready for manufacturing"]],
    ],
  },
  cards: {
    id: "spaces",
    eyebrow: "Every kind of space",
    h: ["Homes, villas and", "commercial spaces in 3D"],
    items: [
      [/^3D Home Interior/, "Homes", `${P}/bougainvillea-villa/family-lounge.webp`, ["#4A1C13", "#FF7043", "#E6D8BF", "#F7F4EE"], ["Compare styles", "Actual room proportions", "From your floor plan"]],
      [/^3D Room Design/, "Rooms", `${P}/sumadhura-horizon/master-bedroom-one.webp`, ["#4F5B47", "#D9CDB8", "#9A6B3F", "#F2ECE2"], ["Proportion", "Furniture scale", "Sightlines"]],
      [/^3D House Design/, "Whole house", `${P}/kollur/kl-img2.webp`, ["#C9A57D", "#EDE5D8", "#8B7A66", "#F7F3EC"], ["One design language", "Calmer bedrooms", "Controlled choices"]],
      [/^Residential 2D/, "Residential", `${P}/etna/sr-img3.webp`, ["#1D1A16", "#B08A57", "#E8E1D6", "#5A4B3C"], ["Existing conditions first", "Columns and beams", "Realistic changes"]],
      [/^Apartment Interior 3D/, "Apartments", `${P}/rajapushpa/rp-img3.webp`, ["#7A5230", "#C9A57D", "#EDE5D8", "#3A342D"], ["Scale over features", "Integrated storage", "Restrained palette"]],
      [/^Villa Interior 3D/, "Villas", `${P}/bougainvillea-villa/famil-lounge-two.webp`, ["#D7B8A0", "#F7F3EC", "#8F9A84", "#C9A57D"], ["Zoning without walls", "Furniture grouping", "Practical luxury"]],
      [/^Commercial 2D/, "Commercial", "/projectsImg/banali/bf-img5.png", ["#4A1C13", "#C9A57D", "#F2ECE2", "#8B7A66"], ["Work zones and counters", "Brand presence", "Stakeholder clarity"]],
      [/^3D Interior Design Company/, "Multi-room", `${P}/forest-edge/fe-img3.webp`, ["#4F5B47", "#EDE5D8", "#B08A57", "#F7F4EE"], ["Consistent visualization", "One agreed direction", "Room-to-room coherence"]],
      [/^Professional 3D/, "Realistic renders", `${P}/kollur/kl-img5.webp`, ["#9A6B3F", "#E6D8BF", "#8F9A84", "#F7F3EC"], ["Design accuracy", "Honest materials", "Better decisions"]],
    ],
  },
  mid: {
    h: ["Have a floor plan?", "See it in 3D before work begins."],
    p: "A project can begin with basic information: property type, approximate area, floor plan, location, required rooms and the intended scope.",
    img: `${P}/forest-edge/fe-img5.webp`,
  },
  finder: {
    h: ["Find the right", "deliverables for your project"],
    lede: "Three quick taps to find whether you need a 2D layout, 3D visualization, drawings or the complete design.",
    qs: [
      { q: "What are you designing?", opts: [["Apartment", "▤", "An apartment", "Compact, scale-sensitive", "apartment"], ["Villa or independent home", "⌂", "A villa or independent home", "Larger rooms and zoning", "home"], ["Single room", "◫", "A single room", "Kitchen, bedroom or living", "room"], ["Office or commercial", "◎", "Office or commercial", "Operational needs", "space"]] },
      { q: "What do you have now?", opts: [["Floor plan only", "◐", "A floor plan", "Ready for layouts"], ["Nothing yet", "○", "Nothing yet", "Start with a consultation"], ["Existing design", "◑", "An existing design", "Needs visual checks"]] },
      { q: "What do you need most?", opts: [["plan", "▦", "A workable layout", "Floor plan and furniture"], ["visual", "◈", "To see it before it’s built", "3D views and materials"], ["drawings", "✎", "Drawings for execution", "Elevations and details"], ["complete", "✦", "Everything, connected", "2D, 3D and drawings"]] },
    ],
    routes: {
      plan: { t: "A 2D layout first", x: "Walls, doors, windows, furniture, circulation paths and functional zones arranged and reviewed before detailed visualisation begins.", read: "#deliverables", tags: ["Accurate dimensions", "Clearances", "Circulation"] },
      visual: { t: "3D visualization", x: "Ceiling height, furniture scale, wall treatment and material combinations become more tangible, while changes are still easy.", read: "#deliverables", tags: ["Material palette", "Proportion", "Lighting"] },
      drawings: { t: "Execution drawings", x: "Dimensions, furniture positions, elevations and material details documented as the design moves toward implementation.", read: "#process", tags: ["Elevations", "Coordination", "Measurable drawings"] },
      complete: { t: "Complete 2D and 3D design", x: "Layout, visual appearance and practical requirements developed together as one coordinated design direction.", read: "#services", tags: ["One design direction", "Controlled revisions", "Room-wise design"] },
    },
  },
  turnkey: {
    match: /^Interior Design Planning/,
    eyebrow: "Plan before you draw",
    tail: "Before Final Drawings",
    seq: ["Budget", "Room priorities", "Furniture", "Storage", "Electrical", "Lighting", "Style"],
    scopeH: "Expensive decisions to identify early",
    scopeP: "Known before visualisation is finalised, so a beautiful design stays financially practical.",
    scope: ["Custom joinery", "False ceilings", "Electrical changes", "Premium materials", "Storage needs", "Furniture requirements", "Room priorities", "Preferred style"],
  },
  process: {
    match: /^Interior Design Studio/,
    eyebrow: "How the work flows",
    tail: "With a Clear Workflow",
    steps: [["Site information", "Requirements"], ["Space planning", "2D layout"], ["Design development", "Direction"], ["Material decisions", "Palette"], ["Visualization", "3D views"], ["Revisions", "Controlled"], ["Documentation", "Final drawings"]],
    phases: ["Workflow", "Revisions", "Consistency"],
  },
  compare: {
    h: ["Renders alone vs.", "connected 2D and 3D"],
    cols: ["Renders only", "Bright Arena approach"],
    rows: [
      ["Starting point", "Inspiration images", "Site information and requirements"],
      ["Layout", "Furniture fits in the picture", "Clearances, door swings and circulation checked"],
      ["Materials", "Each finish chosen alone", "The complete palette reviewed together"],
      ["Lighting", "Dramatic render lighting", "Practical task and ambient light"],
      ["Revisions", "New images each time", "Controlled changes from one 2D plan"],
      ["Execution", "Pictures only", "Measurable drawings and elevations"],
    ],
  },
  cost: {
    match: /^Affordable 2D/,
    tail: "Interior Design Hyderabad",
    drivers: ["Project size", "Design complexity", "Number of rooms", "Layouts", "Key elevations", "3D views", "Documentation", "Revisions"],
    quote: [["Floor plans", "defined"], ["Elevations", "listed"], ["3D views", "agreed"], ["Revisions", "planned"], ["Drawings", "for execution"]],
    early: ["Invest in detail", "Where it reduces future uncertainty."],
    flexible: ["Keep it focused", "Essential layouts, key elevations and selected 3D views for smaller projects."],
  },
  choose: {
    h: ["What to look for in", "a 2D and 3D designer"],
    items: [
      [/^3D Interior Designer Hyderabad/, "3D designer", "A 3D Interior Designer Hyderabad service should provide more than attractive perspective images."],
      [/^Best 2D/, "Best designers", "Choosing the Best 2D and 3D Interior Designer in Hyderabad should involve more than comparing rendered images."],
    ],
  },
  near: {
    match: /Consultation Hyderabad Before Hiring/,
    tail: "Before Hiring",
    img: `${P}/bougainvillea-villa/guest-bedroom.webp`,
    alt: "3D guest bedroom render by Bright Arena in Hyderabad",
    siteH: "What a consultation should uncover",
    siteP: "These details can change the appropriate design approach.",
    site: ["Existing furniture to keep", "Structural limits", "Building rules", "Work in stages", "Budget direction and timeline"],
  },
  why: { match: /^Turn Design Ideas/, tail: "Clear Project Direction", pillars: [["i", "Confidence"], ["ii", "Honest about site variables"], ["iii", "Better decisions before execution"]] },
  quote: {
    match: /^Start 2D and 3D/,
    tail: "in Hyderabad",
    p: "Ready to move from ideas to a defined design?",
    ticks: ["Property type, area and location", "Floor plan and required rooms", "Existing photographs or drawings"],
  },
  faqLede: "A project-specific discussion can establish the right deliverables, design direction and next steps before work begins.",
  final: {
    img: "/hall-area.webp",
    h: ["Move from ideas", "to a defined design."],
    p: "Contact Bright Arena Interiors for an Interior Design Consultation in Hyderabad.",
  },
};
