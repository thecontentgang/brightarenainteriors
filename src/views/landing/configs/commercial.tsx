import type { ReactNode } from "react";
import type { LandingConfig } from "../ServiceLandingPage";

/*
 * Landing page config for /services/commercial-interior-designers-in-hyderabad/.
 * Only a few commercial photos exist (Banali Foods and one office), so panels and cards without a matching
 * photo use the plain dark panel / swatch-bar styling instead of borrowing residential images.
 */

const ic = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;

const IMG = {
  office: "/office-spaces.webp",
  dining: "/projectsImg/banali/bf-img1.png",
  entry: "/projectsImg/banali/bf-img2.png",
  lounge: "/projectsImg/banali/bf-img3.png",
  front: "/projectsImg/banali/bf-img4.png",
  display: "/projectsImg/banali/bf-img5.png",
};
const BANALI = "/portfolio/banali-foods-commercial-interior-design-project-hyderabad/";

export const commercialConfig: LandingConfig = {
  banner: {
    img: IMG.dining,
    pill: ["Hyderabad", "Offices · Retail · Restaurants · Clinics"],
    h1Tail: "Hyderabad",
    sub: "Bright Arena Interiors plans commercial spaces around function, brand identity, durability, budget, and execution, for a finished space that works from opening day.",
    ticks: ["Design, fit-out, renovation or turnkey", "Planned around the actual property", "Clear scope, exclusions and timelines"],
    stats: [["15+", "Years exp"], ["7", "Business types"], ["4", "Service routes"], ["100%", "Satisfaction"]],
  },
  tiles: {
    h: ["What are you", "planning?"],
    lede: "Share the property location, floor area and business type. Our experts call you back.",
    items: [
      { t: "Office interiors", s: "Workstations, meeting rooms and reception", img: IMG.office },
      { t: "Retail & showrooms", s: "Product visibility, aisles and checkout", img: IMG.display },
      { t: "Restaurants & cafés", s: "Seating, kitchen access and service routes", img: IMG.dining },
      { t: "Fit-out & renovation", s: "Shell or existing property to a working business", img: IMG.front },
      { t: "Turnkey projects", s: "Design, procurement, manufacturing, installation", img: IMG.lounge },
      { t: "Brand & decor", s: "Colour, furniture, artwork and lighting", img: IMG.entry },
    ],
  },
  intro: {
    img: IMG.display,
    alt: "Banali Foods commercial interior by Bright Arena in Hyderabad",
    cap: ["Function, brand identity, durability, budget", "Staff · Customers · Equipment · Storage"],
    pull: ["A commercial space has to do more than", "look impressive."],
  },
  chips: [["start", "Start here"], ["services", "Services"], ["projects", "Projects"], ["spaces", "Business types"], ["expertise", "Expertise"], ["finder", "Find your fit"], ["turnkey", "Turnkey"], ["process", "Fit-out"], ["compare", "Our approach"], ["cost", "Cost"], ["choose", "Choosing a designer"], ["near", "Near me"], ["why", "Why us"], ["quote", "Get a quote"], ["faq", "FAQ"]],
  services: {
    match: /Built for Business/,
    tail: "Built for Business",
    img: IMG.lounge,
    alt: "Commercial interior entrance by Bright Arena",
    items: [
      ["Offices", "Workstations, meetings, reception", ic(<><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M8 20h8M12 16v4" /></>)],
      ["Retail stores", "Display, visibility, checkout", ic(<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" />)],
      ["Showrooms", "Product focus and sightlines", ic(<><rect x="3" y="3" width="18" height="18" rx="1" /><path d="M3 9h18M9 21V9" /></>)],
      ["Restaurants & cafés", "Seating and service routes", ic(<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9" />)],
      ["Gyms", "Equipment zones, durable finishes", ic(<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12" />)],
      ["Hotels", "A consistent guest experience", ic(<><path d="M3 20V8l9-5 9 5v12" /><path d="M9 20v-6h6v6" /></>)],
      ["Clinics", "Privacy and patient flow", ic(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M12 8v8M8 12h8" /></>)],
      ["Fit-out", "Shell to working space", ic(<path d="M14 6l4 4M4 20l9.5-9.5M13 4l7 7-3 3-7-7z" />)],
      ["Renovation", "Retain, modify or replace", ic(<path d="M4 4v6h6M20 20v-6h-6M5 15a7 7 0 0 0 12 3M19 9A7 7 0 0 0 7 6" />)],
    ],
  },
  gallery: {
    h: ["Commercial spaces", "we’ve delivered"],
    cards: [IMG.display, IMG.dining, IMG.entry, IMG.lounge, IMG.front].map((img) => ({ href: BANALI, img, small: "Sweets shop", title: "Banali Foods" })),
  },
  tabs: {
    id: "spaces",
    eyebrow: "Every business type",
    h: ["Each commercial property has", "its own requirements"],
    label: "Business type",
    items: [
      [/^Commercial Office/, "Offices", IMG.office, "Offices · Workspaces", "A standard office layout rarely works equally well for every business.", "Workstations · meeting rooms · reception · storage", ["Sensible circulation", "Practical meeting rooms", "Clear visual identity"]],
      [/Retail/, "Retail", IMG.display, "Retail · Showrooms", "Guide customers without making the journey feel forced.", "Product visibility · display height · aisle width · checkout", ["Visual hierarchy", "Room to move", "Built for public use"]],
      [/^Restaurant/, "Restaurants", IMG.dining, "Restaurants · Cafés", "Two connected environments: the customer-facing experience and the operational area behind it.", "Seating · circulation · kitchen access · service routes", ["Balanced seating density", "Staff service routes", "Spill-tolerant finishes"]],
      [/Gym/, "Gyms", null, "Gyms · Fitness", "The layout is developed around equipment and user movement before adding visual features.", "Machines · training zones · reception · changing areas", ["Adequate clearances", "Practical visibility", "Durable, cleanable finishes"]],
      [/^Hotel/, "Hotels", null, "Hotels · Hospitality", "Hotels depend heavily on consistency.", "Reception · corridors · rooms · restaurants", ["Connected design language", "Practical proportions", "Durability and maintenance"]],
      [/^Clinic/, "Clinics", null, "Clinics · Healthcare", "A clinic needs to feel professional, clean and reassuring.", "Reception · waiting · consultation · treatment", ["Privacy and circulation", "High-touch materials", "Lighting by function"]],
    ],
  },
  cards: {
    id: "expertise",
    eyebrow: "How we help",
    h: ["From complete planning to", "brand identity"],
    items: [
      [/Complete Planning/, "Planning", null, ["#4A1C13", "#FF7043", "#E6D8BF", "#F7F4EE"], ["Early decisions", "Coordinated trades", "Clear trade-offs"]],
      [/^Commercial Space Planning/, "Space planning", null, ["#4F5B47", "#D9CDB8", "#9A6B3F", "#F2ECE2"], ["Complete workflow", "Support spaces", "Clear sightlines"]],
      [/Consultants/, "Consulting", null, ["#C9A57D", "#EDE5D8", "#8B7A66", "#F7F3EC"], ["Layout review", "Material review", "Budget and schedule"]],
      [/^Luxury/, "Luxury", null, ["#1D1A16", "#B08A57", "#E8E1D6", "#5A4B3C"], ["Proportion", "Layered lighting", "Material coordination"]],
      [/Renovation/, "Renovation", null, ["#7A5230", "#C9A57D", "#EDE5D8", "#3A342D"], ["Retain, modify or replace", "Phased work", "Realistic execution plan"]],
      [/Decor/, "Brand & decor", null, ["#D7B8A0", "#F7F3EC", "#8F9A84", "#C9A57D"], ["Colour and texture", "Artwork scale", "Business identity"]],
    ],
  },
  mid: {
    h: ["Planning a new commercial space?", "Involve us before decisions become fixed."],
    p: "A useful initial brief can include the property location, approximate floor area, business type, number of employees or expected customers, required rooms, design preference and target opening date.",
    img: IMG.front,
  },
  finder: {
    h: ["Find the right", "approach for your business"],
    lede: "Three quick taps to find a suitable design, fit-out, renovation or turnkey approach.",
    qs: [
      { q: "What kind of business is it?", opts: [["Office", "▤", "Office", "Workstations, meeting rooms, reception", "office"], ["Retail or showroom", "◫", "Retail or showroom", "Product visibility and customer flow", "store"], ["Restaurant or café", "◒", "Restaurant or café", "Seating and service routes", "restaurant"], ["Clinic, gym or hotel", "✚", "Clinic, gym or hotel", "Specialised operational needs", "business"]] },
      { q: "What’s the starting point?", opts: [["New shell (fit-out)", "◎", "An existing shell", "Shell or partially finished property"], ["Existing space (renovation)", "◐", "An existing space", "Retain, modify or replace"]] },
      { q: "What matters most to you?", opts: [["value", "₹", "Value for budget", "Total project value"], ["premium", "✦", "A premium brand feel", "Custom furniture, layered lighting"], ["time", "◷", "Opening on time", "Schedule and sequencing"], ["turnkey", "⚑", "One coordinated team", "Design to installation"]] },
    ],
    routes: {
      value: { t: "Value-first commercial interiors", x: "Customer-facing zones may deserve stronger visual investment, while service or back-office areas can use simpler specifications. The lowest initial cost does not always represent the lowest overall cost.", read: "#cost", tags: ["Total project value", "Durable materials", "Clear scope"] },
      premium: { t: "Premium commercial interiors", x: "Proportion, material coordination and lighting create a refined environment without allowing decoration to interfere with the business function.", read: "#expertise", tags: ["Custom furniture", "Layered lighting", "Detailed finishes"] },
      time: { t: "A fit-out planned around your opening", x: "Proper sequencing between trades, so electrical, ceiling, flooring, furniture and finishing work do not repeatedly interfere with one another.", read: "#process", tags: ["Early decisions", "Trade sequencing", "Schedule planned early"] },
      turnkey: { t: "Turnkey, one coordinated team", x: "Design, procurement, manufacturing, installation and coordination in one structured process, with materials, scope, exclusions, timelines and payment stages understood before work starts.", read: "#turnkey", tags: ["One coordinated team", "Documented scope", "Fewer contractors"] },
    },
  },
  turnkey: {
    match: /^Turnkey/,
    tail: "Interior Solutions Hyderabad",
    seq: ["Design", "Procurement", "Manufacturing", "Installation", "Coordination"],
    scopeH: "What a turnkey scope should document",
    scopeP: "Clear documentation remains essential even with turnkey execution.",
    scope: ["Materials", "Scope", "Exclusions", "Timelines", "Payment stages", "Deliverables", "Responsibilities", "Design decisions"],
  },
  process: {
    match: /Fit Out/,
    eyebrow: "How a fit-out works",
    tail: "With Better Control",
    steps: [["Initial brief", "Location, area, business"], ["Site check", "Electrical, plumbing, ceilings"], ["Space planning", "Workflow & support spaces"], ["Design & specs", "Decisions made early"], ["Procurement", "Within real timelines"], ["Fit-out", "Trades in sequence"], ["Opening", "Works from day one"]],
    phases: ["Scope", "Site check", "Sequencing"],
  },
  compare: {
    h: ["Decorated space vs.", "a planned business interior"],
    cols: ["Decoration first", "Bright Arena approach"],
    rows: [
      ["Starting point", "A fashionable style", "How staff, customers and equipment move through the space"],
      ["Layout", "Oversized reception, cramped support areas", "Storage, staff facilities and service routes planned in"],
      ["Materials", "Chosen for looks alone", "Durability, cleaning and replacement cost considered"],
      ["Decisions", "Made late, after work has started", "Major design and specification decisions fixed early"],
      ["Schedule", "Delays push back the opening", "Trades sequenced around the opening date"],
      ["Site", "Assumptions about the property", "Electrical, plumbing, ceilings and access checked first"],
    ],
  },
  cost: {
    match: /^Affordable/,
    tail: "Interior Design Hyderabad",
    drivers: ["Floor area", "Existing site condition", "Materials", "Furniture", "Electrical work", "Ceilings", "Flooring", "Partitions", "Custom joinery", "Fit-out scope"],
    quote: [["Materials", "specified"], ["Deliverables", "defined"], ["Exclusions", "stated upfront"], ["Timelines", "agreed"], ["Payment stages", "documented"]],
    early: ["Invest more", "Customer-facing zones may deserve stronger visual investment."],
    flexible: ["Keep simpler", "Service or back-office areas can use simpler specifications."],
  },
  choose: {
    h: ["What to look for in", "commercial interior designers"],
    items: [
      [/Company Hyderabad for Execution/, "Design + execution", "Commercial timelines have financial consequences."],
      [/^Best/, "Best designers", "Portfolio images can show appearance, but planning and execution experience determine how well the space performs."],
      [/^Top/, "Top designers", "The useful question is not simply who looks impressive online, but who can understand the project’s specific requirements."],
      [/^Hire/, "When to hire", "The objective is a commercial environment that works from the beginning."],
    ],
  },
  near: {
    match: /Near Me/,
    tail: "in Hyderabad",
    img: IMG.entry,
    alt: "Commercial interior executed by Bright Arena in Hyderabad",
    siteP: "These factors can affect execution even when the design itself is straightforward.",
    site: ["Working hours", "Loading & service lifts", "Parking", "Permissions", "Landlord approvals"],
  },
  why: { match: /^Why Bright Arena/, tail: "Commercial Interiors", pillars: [["i", "How the property functions"], ["ii", "The financial effect of decisions"], ["iii", "Developed around your conditions"]] },
  quote: {
    match: /^Get a Commercial/,
    tail: "in Hyderabad",
    p: "Ready to discuss the commercial space?",
    ticks: ["Schedule a consultation", "Request a project-specific quote", "Property, business goals, budget and timeline"],
  },
  faqLede: "The first step is a practical discussion about the property, business goals, budget and timeline.",
  final: {
    img: IMG.office,
    h: ["A commercial environment that", "works from the beginning."],
    p: "Contact Bright Arena Interiors to schedule a consultation and request a project-specific quote for your office, showroom, restaurant, clinic, gym, hotel or renovation.",
  },
};
