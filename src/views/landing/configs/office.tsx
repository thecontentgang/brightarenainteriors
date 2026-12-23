import type { ReactNode } from "react";
import type { LandingConfig } from "../ServiceLandingPage";

/*
 * Landing page config for /services/office-interior-designers-in-hyderabad/.
 * Long-form copy comes from servicesData.ts (the office PDF); short labels here reuse its wording.
 * Few office photos exist, so most tab panels and every card use the plain panel / swatch styling.
 */

const ic = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;

const IMG = {
  office: "/office-spaces.webp",
  cabin: "/projectsImg/bougainvillea-villa/office-room.webp",
  wall: "/projectsImg/bougainvillea-villa/office-room-two.webp",
  study: "/projectsImg/sumadhura-horizon/study-room.webp",
};
const VILLA = "/portfolio/bougainvillea-villas-interior-design-project-hyderabad/";
const BANALI = "/portfolio/banali-foods-commercial-interior-design-project-hyderabad/";

export const officeConfig: LandingConfig = {
  banner: {
    img: IMG.office,
    pill: ["Hyderabad", "Startups · Corporate · Small offices · Executive"],
    h1Tail: "Hyderabad",
    sub: "Bright Arena Interiors plans offices around the brief, floor area, team size, visitor movement, storage and growth plans, before materials are selected.",
    ticks: ["New layout, renovation or fit-out", "Planned around the actual floor plate", "Clear scope, materials and timeline"],
    stats: [["15+", "Years exp"], ["6", "Office types"], ["1", "Process"], ["100%", "Satisfaction"]],
  },
  tiles: {
    h: ["What are you", "planning?"],
    lede: "Share the floor plan, area and team size. Our experts call you back.",
    items: [
      { t: "Corporate & startup offices", s: "Workstations, meeting rooms and reception", img: IMG.office },
      { t: "Cabins & executive spaces", s: "Privacy the floor plan can afford", img: IMG.cabin },
      { t: "Walls, storage & decor", s: "Identity, acoustics and organised storage", img: IMG.wall },
    ],
  },
  intro: {
    img: IMG.cabin,
    alt: "Executive cabin interior designed by Bright Arena in Hyderabad",
    cap: ["Designed for how the office operates", "Reception · Workstations · Cabins · Storage"],
    pull: ["Not to make every office look fashionable,", "but to make it function better."],
  },
  chips: [["start", "Start here"], ["services", "Planning"], ["projects", "Projects"], ["types", "Office types"], ["spaces", "Rooms & details"], ["finder", "Find your fit"], ["turnkey", "One process"], ["process", "Fit-out"], ["compare", "Our approach"], ["cost", "Budget"], ["choose", "Choosing a designer"], ["near", "Near me"], ["why", "Why us"], ["quote", "Get a quote"], ["faq", "FAQ"]],
  services: {
    match: /Starts With Planning/,
    tail: "Starts With Planning",
    img: IMG.wall,
    alt: "Office storage wall designed by Bright Arena",
    items: [
      ["Reception", "Clarity for visitors", ic(<><path d="M3 20h18M5 20v-7h14v7" /><circle cx="12" cy="7" r="3" /></>)],
      ["Workstations", "Power, storage, circulation", ic(<><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M8 20h8M12 16v4" /></>)],
      ["Cabins", "Privacy, right-sized", ic(<><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M14 12h.01" /></>)],
      ["Meeting rooms", "Sized for real meetings", ic(<><rect x="5" y="9" width="14" height="6" rx="1" /><path d="M7 9V6M17 9V6M7 15v3M17 15v3" /></>)],
      ["Collaboration", "Breakout and shared areas", ic(<><circle cx="8" cy="9" r="3" /><circle cx="16" cy="9" r="3" /><path d="M3 20c0-3 2-5 5-5s5 2 5 5M11 20c0-3 2-5 5-5s5 2 5 5" /></>)],
      ["Pantry", "Shared facilities", ic(<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9" />)],
      ["Storage", "Integrated, not an afterthought", ic(<><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M4 9h16M4 15h16M11 6h2M11 12h2M11 18h2" /></>)],
      ["Lighting & electrical", "Resolved with furniture", ic(<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.5 1 2.5h6c0-1 .4-1.9 1-2.5A6 6 0 0 0 12 3z" />)],
      ["Circulation", "Clear routes, no crossings", ic(<path d="M4 12h16M14 6l6 6-6 6" />)],
    ],
  },
  gallery: {
    h: ["Workspaces", "we’ve designed"],
    cards: [
      { href: VILLA, img: IMG.cabin, small: "Executive cabin", title: "Bougainvillea Villas" },
      { href: VILLA, img: IMG.wall, small: "Office storage", title: "Bougainvillea Villas" },
      { href: "/portfolio/sumadhura-horizon-interior-design-project-hyderabad/", img: IMG.study, small: "Study room", title: "Sumadhura Horizon" },
      { href: BANALI, img: "/projectsImg/banali/bf-img5.png", small: "Commercial", title: "Banali Foods" },
      { href: BANALI, img: "/projectsImg/banali/bf-img2.png", small: "Commercial", title: "Banali Foods" },
    ],
  },
  tabs: {
    id: "types",
    eyebrow: "Every kind of office",
    h: ["Office interiors for", "every kind of business"],
    label: "Office type",
    items: [
      [/^Small Office/, "Small offices", null, "Small offices", "Every square metre has an opportunity cost.", "Reception · storage · correctly scaled furniture", ["Correctly scaled furniture", "Integrated storage", "No copied corporate plan"]],
      [/for Startups/, "Startups", null, "Startups", "Protect cash flow while leaving room for growth.", "Flexible workstations · controlled reception · spare power", ["Room for growth", "Credibility without luxury", "Adaptable workstations"]],
      [/^Modern Office/, "Modern", null, "Modern workplaces", "Quiet areas, collaboration zones and video-conference capability.", "Flexible rooms · planned power · restraint", ["Rooms that change use", "Planned power", "Limited material palette"]],
      [/^Corporate Office/, "Corporate", IMG.office, "Corporate offices", "Several departments may share one floor with different working patterns.", "Management · workstations · meetings · visitors", ["Acoustic privacy", "Visibility where it helps", "Subtle branding"]],
      [/^Industrial Office/, "Industrial", null, "Industrial offices", "An industrial appearance should look deliberate rather than unfinished.", "Metal · timber · exposed textures · practical lighting", ["Suitable illumination", "Sound control", "Restraint"]],
      [/^Luxury Office/, "Luxury & executive", IMG.cabin, "Executive spaces", "Luxury through proportion and workmanship rather than quantity.", "Executive areas · boardrooms · reception", ["Durable premium materials", "Detailed joinery", "Visual restraint"]],
    ],
  },
  cards: {
    id: "spaces",
    eyebrow: "Rooms, walls and details",
    h: ["From reception to cabins,", "every space planned"],
    items: [
      [/^Why Professional Office/, "Planning", null, ["#4A1C13", "#FF7043", "#E6D8BF", "#F7F4EE"], ["Glare and circulation", "One planning conversation", "The busy-Tuesday test"]],
      [/^Office Space Interior/, "Flow", null, ["#4F5B47", "#D9CDB8", "#9A6B3F", "#F2ECE2"], ["Clear routes", "Circulation carries people", "Real furniture proportions"]],
      [/^Office Workspace/, "Workspaces", null, ["#C9A57D", "#EDE5D8", "#8B7A66", "#F7F3EC"], ["Power and storage access", "Balanced density", "Informal collaboration"]],
      [/^Office Cabin/, "Cabins", null, ["#1D1A16", "#B08A57", "#E8E1D6", "#5A4B3C"], ["Right-sized cabins", "Glass or solid partitions", "Part of the floor plan"]],
      [/^Reception Area/, "Reception", null, ["#7A5230", "#C9A57D", "#EDE5D8", "#3A342D"], ["Clarity before drama", "Scale over size", "Built for daily use"]],
      [/^Office Room Interior/, "Rooms", null, ["#D7B8A0", "#F7F3EC", "#8F9A84", "#C9A57D"], ["Purpose-led rooms", "Right-sized meeting rooms", "Screens and power resolved"]],
      [/^Office Interior Wall Design/, "Wall design", null, ["#4A1C13", "#C9A57D", "#F2ECE2", "#8B7A66"], ["Brand and acoustics", "Selected feature walls", "Walls that do double duty"]],
      [/^Office Wall Interior Design/, "Functional walls", null, ["#4F5B47", "#EDE5D8", "#B08A57", "#F7F4EE"], ["Define departments", "Durable, writable surfaces", "No visual fatigue"]],
      [/^Office Interior Decor/, "Decor", null, ["#9A6B3F", "#E6D8BF", "#8F9A84", "#F7F3EC"], ["Colour, art and plants", "Subtle branding", "Practical placement"]],
      [/^Customized Office/, "Customized", null, ["#3A342D", "#FF7043", "#EDE5D8", "#D9CDB8"], ["Adapted to the business", "How people actually work", "Assumptions questioned"]],
      [/^Commercial Office Interior/, "Real properties", null, ["#5A4B3C", "#C9A57D", "#F2ECE2", "#1D1A16"], ["Columns, shafts and services", "Early site verification", "Deadline-aware"]],
      [/^Office Renovation/, "Renovation", null, ["#7A5230", "#E8E1D6", "#4F5B47", "#C9A57D"], ["Reuse what still works", "Phased around staff", "Hidden infrastructure checked"]],
    ],
  },
  mid: {
    h: ["Have a floor plan?", "Let’s plan the office before it is built."],
    p: "A basic floor plan, property location, approximate area, employee count, required rooms, existing-condition photographs, and expected timeline can provide enough information for an initial discussion.",
    img: IMG.cabin,
  },
  finder: {
    h: ["Find the right", "approach for your office"],
    lede: "Three quick taps to find whether the office needs a new layout, renovation, fit-out or a complete interior solution.",
    qs: [
      { q: "What kind of office is it?", opts: [["Small office", "▤", "Small office", "Every square metre counts", "small office"], ["Startup", "◎", "Startup", "Room for growth", "startup office"], ["Corporate office", "◫", "Corporate office", "Several departments, one floor", "corporate office"], ["Executive or luxury", "✦", "Executive or luxury", "Boardrooms and cabins", "executive office"]] },
      { q: "What’s the starting point?", opts: [["Bare shell (fit-out)", "◐", "A bare shell", "Unfinished commercial space"], ["Existing office (renovation)", "◑", "An existing office", "Reuse what still works"], ["Design only", "✎", "Design only", "We have a contractor"]] },
      { q: "What matters most to you?", opts: [["value", "₹", "A budget that lasts", "Priorities, not cost-cutting"], ["premium", "✦", "A premium feel", "Proportion and workmanship"], ["time", "◷", "Moving in on time", "Sequenced fit-out"], ["turnkey", "⚑", "One coordinated process", "Site to installation"]] },
    ],
    routes: {
      value: { t: "Value-first interiors", x: "A practical specification assigns investment according to visibility, usage, durability and business importance rather than applying one finish across every zone.", read: "#cost", tags: ["Priorities, not cost-cutting", "Restrained palette", "Comparable quotations"] },
      premium: { t: "Premium interiors", x: "Luxury comes through proportion and workmanship rather than quantity: high-quality flooring, detailed joinery, refined lighting and well-scaled furniture.", read: "#types", tags: ["Detailed joinery", "Refined lighting", "Durable premium materials"] },
      time: { t: "A sequenced fit-out", x: "Poor sequencing creates rework, while proper coordination reduces unnecessary disruption and cost.", read: "#process", tags: ["Defined scope", "Trade sequencing", "Changes handled clearly"] },
      turnkey: { t: "One coordinated process", x: "The process typically starts with understanding the site and business requirements, followed by space planning, design development, material selection, documentation, procurement, and installation.", read: "#turnkey", tags: ["Site to installation", "Dependencies identified early", "Clear inclusions"] },
    },
  },
  turnkey: {
    match: /With One Process/,
    tail: "With One Process",
    seq: ["Site & brief", "Space planning", "Design", "Materials", "Documentation", "Procurement", "Installation"],
    scopeH: "What should be clear before execution",
    scopeP: "What is included, what is excluded, and which decisions affect cost.",
    scope: ["Inclusions", "Exclusions", "Materials specified", "Timeline", "Responsibilities", "Deliverables", "Change handling", "Cost decisions"],
  },
  process: {
    match: /^Office Fit Out/,
    eyebrow: "How a fit-out works",
    tail: "From Shell to Workplace",
    steps: [["Site check", "Shell & services"], ["Electrical", "Before ceilings"], ["Partitions", "Around AC routes"], ["Ceilings", "Lighting resolved"], ["Flooring", "After heavy work"], ["Furniture", "Final positions"], ["Finishing", "Ready to move in"]],
    phases: ["Scope", "Sequencing", "Responsibilities"],
  },
  compare: {
    h: ["A decorated office vs.", "a planned workplace"],
    cols: ["Decoration first", "Bright Arena approach"],
    rows: [
      ["Starting point", "A colour selection", "Zoning: reception, workstations, cabins, meetings"],
      ["Small offices", "A copied corporate floor plan", "Furniture scaled to the actual area"],
      ["Cabins", "Sized by seniority", "Sized for the privacy the floor can afford"],
      ["Walls", "A feature on every wall", "Selected walls that do double duty"],
      ["Circulation", "Cut to fit one more desk", "Kept for people, chairs and deliveries"],
      ["Growth", "Fixed for today’s team", "Flexibility for six or twelve months later"],
    ],
  },
  cost: {
    match: /^Low Budget Small Office/,
    tail: "That Lasts",
    drivers: ["Floor area", "Flooring", "Electrical infrastructure", "Workstations", "Lighting", "Partitions", "Hardware", "Furniture", "Finishing"],
    quote: [["Furniture", "specified"], ["Electrical work", "specified"], ["Partitions", "specified"], ["Hardware", "specified"], ["Finishing", "specified"]],
    early: ["Invest more", "Flooring, electrical infrastructure, workstations, lighting and frequently touched hardware."],
    flexible: ["Keep simpler", "Neutral base materials with selective brand colours."],
  },
  choose: {
    h: ["What to look for in", "an office interior designer"],
    items: [
      [/^Best Office/, "Best designers", "The phrase Best Office Interior Designer in Hyderabad is easy to use and difficult to prove through marketing alone."],
      [/^Office Interior Design Services/, "Service levels", "Services can range from design-only support to complete execution, depending on the agreed scope."],
      [/^Office Interior Contractor/, "Execution", "Execution capability deserves the same attention as design quality."],
      [/^Interior Design Office Near Me/, "Local relevance", "Bright Arena Interiors focuses on the actual office rather than copying a design developed for a different property."],
    ],
  },
  near: {
    match: /^Office Interior Designers Near Me/,
    tail: "With Local Understanding",
    img: IMG.study,
    alt: "Study room interior by Bright Arena in Hyderabad",
    siteP: "Site coordination, commercial-building access, material movement and project scheduling all depend on the property.",
    site: ["Floor plate", "Handover condition", "Building access rules", "Existing services", "Material movement"],
  },
  why: { match: /^Why Bright Arena/, tail: "Office Projects", pillars: [["i", "A business environment"], ["ii", "Investment where it matters"], ["iii", "Startups to corporate teams"]] },
  quote: {
    match: /^Get a Professional Office/,
    tail: "in Hyderabad",
    p: "Ready to plan the next workplace?",
    ticks: ["A basic floor plan and location", "Approximate area and employee count", "Required rooms and expected timeline"],
  },
  faqLede: "The first step does not need to be complicated. Share the office details and current floor plan where available.",
  final: {
    img: IMG.wall,
    h: ["An office that looks considered", "because its planning is sound."],
    p: "Contact Bright Arena Interiors for a consultation and project-specific quote for your next workplace.",
  },
};
