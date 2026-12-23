import { parseContent } from "@/components/LongformArticle";
import type { LocalArea } from "../../data/localAreasData";
import type { LandingConfig } from "../ServiceLandingPage";
import { homeInteriorConfig as home } from "./homeInterior";

/*
 * Landing page config for the local area pages (/interior-designer-<area>/), built per area.
 * Long-form copy comes from localAreasData.ts (docs/local-seo PDFs). Two layouts exist: the longer pages
 * (Gachibowli, HITEC City, Kondapur) add room-by-room, six-step and cost-factor sections; Madhapur and
 * Whitefields have a turnkey section instead. Every section of either layout lands in one block below.
 */
export function localConfig(a: LocalArea): LandingConfig {
  const N = a.area;
  const heads = parseContent(a.content.replace(/^### /gm, "## ")).sections.map((s) => s.heading);
  /** Last `n` words of the heading `re` matches: the italic accent. */
  const tail = (re: RegExp, n = 2) => (heads.find((h) => re.test(h)) ?? "").split(" ").slice(-n).join(" ");
  const long = heads.some((h) => /^Six Steps/.test(h));
  const im = (i: number) => a.images[i % a.images.length];

  return {
    banner: {
      img: im(0),
      pill: [N, "Apartments · Villas · Offices"],
      h1Tail: `${N}, Hyderabad`,
      sub: `Personalised residential and office interiors in ${N}, planned around how your home or workplace needs to function.`,
      ticks: ["Free consultation and site visit", `Apartments, villas and offices in ${N}`, "2D/3D visualisation before execution"],
      stats: home.banner.stats,
    },
    trust: home.trust,
    tiles: { ...home.tiles, lede: `Pick one and tell us about your property in ${N}. Our experts call you back.` },
    intro: {
      img: im(1),
      alt: `Interior designed by Bright Arena near ${N}, Hyderabad`,
      cap: [`Designed for ${N} homes and workplaces`, "Kitchens · Wardrobes · Lighting · Storage"],
      pull: ["Personalised interiors,", "not one formula for every home."],
    },
    chips: [
      ["start", "Start here"], ["services", "Services"], ["projects", "Projects"], ["homes", `Homes in ${N}`],
      ...(long ? ([["elements", "Room by room"]] as [string, string][]) : []),
      ["finder", "Find your fit"], ["turnkey", long ? "Personalised" : "Turnkey"], ["process", "Process"], ["compare", "Our approach"], ["cost", "Cost"],
      ...(long ? ([["choose", "Steps & cost factors"]] as [string, string][]) : []),
      ["near", "Areas we serve"], ["why", "Why us"], ["quote", "Get started"], ["faq", "FAQ"],
    ],
    services: { ...home.services, match: /^Home, Apartment, and Office/, tail: "Design Services", img: im(2), alt: `Home interior by Bright Arena near ${N}` },
    gallery: home.gallery,
    tabs: {
      id: "homes",
      eyebrow: `Homes in ${N}`,
      h: ["Interiors planned around", `life in ${N}`],
      label: "Topic",
      items: [
        [/^Designed for the Way/, "Lifestyle", im(3), `${N} · Lifestyle`, "One design formula rarely fits every property.", "Work routines · storage · smart wiring", ["Hybrid work corners", "Organised kitchens", "Smart wiring"]],
        [/^Home Interiors Planned/, "Your home", im(4), "Complete homes", "Begin with everyday behaviour.", "Movement · storage · daily routines", ["Everyday behaviour first", "Full, turnkey or selected rooms", "Built around the household"]],
        ...(long
          ? ([[/^Residential, Apartment/, "Apartments & villas", "/projectsImg/bougainvillea-villa/living-room.webp", "Apartments · Villas", "Connected to the people living in them.", "Cooking habits · family size · furniture", ["Rooms that work harder", "Usability in premium homes", "Bespoke details"]]] as LandingConfig["tabs"]["items"])
          : []),
        [/Planning 2 BHK|BHK Interior Planning/, "2 / 3 / 4 BHK", "/projectsImg/rajapushpa/rp-img2.webp", "2 · 3 · 4 BHK", "Every room needs a clear purpose.", "Compact storage · study · guest rooms", ["Compact storage in 2 BHK", "A flexible third room", "Scale for 4 BHK"]],
        long
          ? [/^Office, 2D/, "Office & 3D", "/office-spaces.webp", "Office · 2D/3D · Consultation", "Visual planning makes decisions easier to discuss.", "Workstations · 3D views · consultation", ["Office workstations", "3D before execution", "Bring your floor plan"]]
          : [/^Key Interior Design Elements/, "Key elements", im(5), "Complete home", "A complete home is built from connected decisions.", "Kitchen · wardrobes · lighting · ceilings", ["Modular kitchen", "Wardrobes", "Lighting and ceilings"]],
      ],
    },
    cards: long
      ? {
          id: "elements",
          eyebrow: "Room by room",
          h: ["Kitchens, wardrobes and", "every room in between"],
          items: [
            [/^Key Interior Design Elements/, "Complete home", im(5), ["#4A1C13", "#FF7043", "#E6D8BF", "#F7F4EE"], ["Connected decisions", "Custom where needed", "Proportion and maintenance"]],
            [/^Modular Kitchen/, "Kitchen & wardrobes", "/projectsImg/sumadhura-horizon/kitchen.webp", ["#C9A57D", "#EDE5D8", "#8B7A66", "#F7F3EC"], ["Cooking habits first", "Wardrobe internals", "Custom wardrobes"]],
            [/^Living Room/, "Living & bedrooms", "/projectsImg/bougainvillea-villa/master-bedroom.webp", ["#1D1A16", "#B08A57", "#E8E1D6", "#5A4B3C"], ["Furniture scale", "Bedroom comfort", "Ceilings and lighting"]],
          ],
        }
      : undefined,
    mid: { ...home.mid, p: "Your floor plan is one of the simplest ways to start a useful design conversation. Share your property type, location, rooms and timeline." },
    finder: {
      ...home.finder,
      h: ["Find the right", `route for your ${N} home`],
      routes: Object.fromEntries(Object.entries(home.finder.routes).map(([k, r]) => [k, { ...r, read: r.read === "#styles" ? (long ? "#elements" : "#homes") : r.read }])),
    },
    turnkey: long
      ? {
          match: /^Personalised Design/,
          eyebrow: "Personalised, not templated",
          tail: tail(/^Personalised Design/),
          seq: ["Your routines", "Storage needs", "Materials", "Proportion", "Visual direction"],
          scopeH: "What personalisation can cover",
          scopeP: "As practical as changing wardrobe internals.",
          scope: ["Wardrobe internals", "Kitchen storage", "Work corners", "Lighting", "Material coordination", "Proportion", "Furniture scale", "Visual direction"],
        }
      : {
          match: /^Turnkey and Custom/,
          tail: tail(/^Turnkey and Custom/),
          seq: ["Design", "Approval", "Execution", "Review", "Handover"],
          scopeH: "What a turnkey scope should cover",
          scopeP: "Design and execution through one connected process, with a clear scope.",
          scope: home.turnkey.scope,
        },
    process: {
      match: /^From Concept/,
      eyebrow: "How it works",
      tail: "Execution Process",
      steps: [["Brief", "Understand the project"], ["Site", "Measure and assess"], ["Space planning", "Room functions"], ["2D/3D", "Visual development"], ["Materials", "Specifications"], ["Quote & approval", "Agreed scope"], ["Execution", "Review and handover"]],
      phases: ["Concept", "Planning", "Execution"],
    },
    compare: home.compare,
    cost: {
      match: /^What Shapes/,
      tail: tail(/^What Shapes/),
      drivers: ["Floor area", "Materials", "Custom carpentry", "Civil work", "Electrical changes", "Appliances", "Automation", "Site condition"],
      quote: [["Materials", "listed"], ["Hardware", "specified"], ["Quantities", "listed"], ["Rooms", "covered"], ["Exclusions", "stated upfront"]],
      early: home.cost.early,
      flexible: home.cost.flexible,
    },
    choose: long
      ? {
          eyebrow: "In detail",
          h: ["Six steps and", "BHK cost factors"],
          items: [
            [/^Six Steps/, "Six steps", "From the project brief to handover."],
            [/Cost Factors/, "BHK cost factors", "What changes the cost from one home to the next."],
          ],
        }
      : undefined,
    near: { ...home.near, match: /^Areas We Serve/, tail: `Around ${N}`, img: im(2), alt: `Interior executed by Bright Arena near ${N}` },
    why: { match: /^Why Choose/, tail: "Your Project?", pillars: [["i", "Your property first"], ["ii", "Personalised planning"], ["iii", "“Best” judged on evidence"]] },
    quote: { match: /^Ready to Plan/, tail: "Your Interior?", p: `Planning an apartment, villa or workplace in ${N}?`, ticks: ["Book a design consultation", "Request a site visit", "Discuss your floor plan"] },
    faqLede: `Practical answers for homeowners in ${N}.`,
    final: { ...home.final, p: `Share your floor plan and plan your ${N} home with Bright Arena Interiors.` },
  };
}
