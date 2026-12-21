import Link from "next/link";
import { parseContent, parseLinks } from "@/components/LongformArticle";
import SeeMore from "@/components/SeeMore";
import ServiceTabs from "@/components/ServiceTabs";
import { responsiveImage } from "@/lib/responsiveImage";
import type { ServiceItem } from "./data/servicesData";
import { AREA_LINKS, EXTRA_LINKS, SERVICE_LINKS } from "./data/internalLinks";

/*
 * Home interior service page. Heading order: H1 (title) > H2 per category section > H3 per subcategory; H2 Why Bright Arena, H2 Design Process,
 * H2 FAQ > H3 questions, H2 Get a Quote. Subcategories show a thumbnail, heading and 3 lines; "See more" reveals the rest.
 */

// One photo per card, in content order; cycles if the content grows.
const CARD_IMAGES = [
  "/projectsImg/sumadhura-horizon/hall-area.webp",
  "/projectsImg/bougainvillea-villa/living-room.webp",
  "/projectsImg/sumadhura-horizon/dine-area.webp",
  "/projectsImg/sumadhura-horizon/hall-area-three.webp",
  "/projectsImg/sumadhura-horizon/study-room.webp",
  "/projectsImg/bougainvillea-villa/family-lounge.webp",
  "/projectsImg/bougainvillea-villa/master-bedroom.webp",
  "/projectsImg/sumadhura-horizon/kitchen.webp",
  "/projectsImg/bougainvillea-villa/crockery.webp",
  "/projectsImg/sumadhura-horizon/open-kitchen.webp",
  "/projectsImg/sumadhura-horizon/master-bedroom-two.webp",
  "/projectsImg/souhithi-svr-mansion/breakfast-counter.webp",
  "/projectsImg/bougainvillea-villa/pooja-outside.webp",
  "/projectsImg/sumadhura-horizon/hall-area-two.webp",
  "/projectsImg/bougainvillea-villa/office-room.webp",
  "/projectsImg/souhithi-svr-mansion/master-bed-room.webp",
  "/projectsImg/bougainvillea-villa/guest-bedroom.webp",
  "/projectsImg/sumadhura-horizon/dine-area-two.webp",
  "/projectsImg/bougainvillea-villa/famil-lounge-two.webp",
  "/projectsImg/sumadhura-horizon/parents-bedroom.webp",
  "/projectsImg/souhithi-svr-mansion/child-bedroom-one.webp",
  "/projectsImg/bougainvillea-villa/2.living room.webp",
  "/projectsImg/sumadhura-horizon/master-bedroom-one.webp",
];

type Section = ReturnType<typeof parseContent>["sections"][number];

// Category sections, matched by heading. Anything unmatched lands in the last group, so no section is dropped.
const GROUPS = [
  { id: "services", badge: "Home interior services", label: "Our Services", title: "Home Interior Services in Hyderabad", match: /Complete Interior|Turnkey|Apartments|Residential Interior Design|Decoration/ },
  { id: "homes-styles", badge: "Homes & styles", label: "Homes & Styles", title: "Interiors for Every Home and Style", match: /Every Property Type|Modern|2BHK|3BHK|Customized/ },
  { id: "luxury-budget", badge: "Budget guides", label: "Luxury & Budget", title: "Luxury, Premium and Budget Interiors", match: /Luxury|Premium|Affordable|Cost/ },
  { id: "choosing-designer", badge: "Things to check", label: "Choosing a Designer", title: "Choosing Home Interior Designers in Hyderabad", match: /.*/ },
];
const SHORT: [RegExp, string][] = [
  [/Turnkey/, "Turnkey"], [/Apartments/, "Apartments"], [/^Residential/, "Residential"], [/Decoration/, "Decoration"],
  [/^Modern/, "Modern"], [/^2BHK/, "2BHK"], [/^3BHK/, "3BHK & Villa"], [/^Customized/, "Customized"],
  [/^Affordable/, "Affordable"], [/^Premium/, "Premium"], [/Cost/, "Cost & Budget"],
  [/^Professional/, "Professional"], [/Company/, "Design Company"], [/^Best/, "Best Companies"], [/^Top/, "Top Designers"],
  [/Near Me/, "Near Me"],
];
const shortLabel = (s: Section) => SHORT.find(([re]) => re.test(s.heading))?.[1] ?? s.heading;
const isProcess = (s: Section) => /Process/.test(s.heading);
const isQuote = (s: Section) => /^Get a Quote/.test(s.heading);
const isWhy = (s: Section) => /^Why Bright Arena/.test(s.heading);
// Short names for each paragraph of the Design Process and Why Bright Arena sections (in content order).
const PROCESS_STEPS = ["Consultation & Space Planning", "Design Coordination & Production", "Inspection & Handover"];
const WHY_POINTS = ["Property-First Planning", "Balanced Budget Decisions", "A Clear Process to Handover"];

export default function HomeInteriorPage({ service }: { service: ServiceItem }) {
  const { title, intro, sections } = parseContent(service.content ?? "");
  const hero = service.images?.[0];
  const phone = service.phone ?? "+91 89782 22980";
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  const process = sections.find(isProcess);
  const quote = sections.find(isQuote);
  const why = sections.find(isWhy);
  const imageFor = (s: Section) => CARD_IMAGES[sections.indexOf(s) % CARD_IMAGES.length];
  const grouped = new Map<string, Section[]>(GROUPS.map((g) => [g.id, []]));
  for (const s of sections) {
    if (s === process || s === quote || s === why) continue;
    grouped.get((GROUPS.find((g) => g.match.test(s.heading)) ?? GROUPS[GROUPS.length - 1]).id)!.push(s);
  }

  return (
    <main className="bg-[#f7f4ee] text-[#4a1c13] font-sans selection:bg-[#ff7043] selection:text-white pt-40 sm:pt-44">
      {/* ── H1 + INTRO (centred) ── */}
      <header className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ff7043]">
          <span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />Home Interiors · Hyderabad<span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />
        </p>
        <h1 className="mt-4 mx-auto max-w-4xl font-primary text-[clamp(32px,4.6vw,58px)] leading-[1.06] tracking-tight text-[#2a120c] text-balance">{title}</h1>
        <SeeMore className="mt-5 mx-auto max-w-2xl [&_p]:text-[16px]" paras={intro.map((p) => parseLinks(p))} />
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact/" className="rounded-full bg-[#ff7043] px-7 py-3 text-sm font-bold text-white hover:bg-[#f4511e] transition-colors">Get a Quote</Link>
          <a href={tel} className="rounded-full border border-[#4a1c13]/20 px-7 py-3 text-sm font-semibold hover:border-[#ff7043] hover:text-[#ff7043] transition-colors">{phone}</a>
        </div>
        {hero && (
          <div className="mt-10 mx-auto max-w-5xl aspect-[16/10] sm:aspect-[21/9] overflow-hidden rounded-[2rem] bg-[#e9e3d8]">
            <img {...responsiveImage(hero, "(min-width: 1024px) 1024px, 100vw")} fetchPriority="high" alt={`${title} by Bright Arena Interiors`} className="w-full h-full object-cover" />
          </div>
        )}
      </header>

      {/* ── CATEGORY SECTIONS (centred): H2 headline topic, H3 per tab ── */}
      <div className="mt-16 sm:mt-20">
        {GROUPS.map((g, gi) => {
          const subs = grouped.get(g.id)!;
          // Lead topic is the section headline; the other topics are tabs.
          const [lead, ...rest] = subs;
          const white = gi % 2 === 0;
          return (
            <section key={g.id} id={g.id} aria-labelledby={`${lead.id}-h`} className={`scroll-mt-28 py-16 sm:py-24 text-center ${white ? "bg-white" : ""}`}>
              <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div id={lead.id} className="scroll-mt-28">
                  <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ff7043]">
                    <span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />{String(gi + 1).padStart(2, "0")} · {g.label}<span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />
                  </p>
                  <h2 id={`${lead.id}-h`} className="mt-4 mx-auto max-w-3xl font-primary text-[clamp(30px,3.8vw,46px)] leading-[1.08] tracking-tight text-[#2a120c] text-balance">{lead.heading}</h2>
                  <SeeMore className="mt-5 mx-auto max-w-2xl [&_p]:text-[16px]" lines={2} paras={lead.blocks.map((b) => parseLinks(b.text))} />
                  <div className="relative mt-10 mx-auto max-w-5xl">
                    <div className="aspect-[16/10] sm:aspect-[21/9] overflow-hidden rounded-[2rem] bg-[#e9e3d8]">
                      <img {...responsiveImage(imageFor(lead), "(min-width: 1024px) 1024px, 100vw")} loading="lazy" alt={`${lead.heading} - Bright Arena Interiors`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 whitespace-nowrap rounded-full bg-[#4a1c13] py-2.5 pl-3 pr-5 text-[#f7f4ee] shadow-[0_18px_40px_-20px_rgba(42,18,12,0.8)]">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffc107] font-primary text-[18px] leading-none text-[#2a120c]">{subs.length}</span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#f7f4ee]/85">{g.badge}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-16 sm:mt-20 mx-auto max-w-5xl text-left">
                  <ServiceTabs
                    label={g.title}
                    tone={white ? "cream" : "white"}
                    tabs={rest.map((s, i) => ({
                      id: s.id,
                      label: shortLabel(s),
                      content: (
                        <article aria-labelledby={`${s.id}-h`} className="grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:items-start">
                          <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#e9e3d8]">
                            <img {...responsiveImage(imageFor(s), "(min-width: 768px) 440px, 100vw")} loading="lazy" alt={`${s.heading} - Bright Arena Interiors`} className="w-full h-full object-cover" />
                          </div>
                          <div className="md:pt-2">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff7043] tabular-nums">{String(i + 1).padStart(2, "0")} / {String(rest.length).padStart(2, "0")}</p>
                            <h3 id={`${s.id}-h`} className="mt-2 font-primary text-[24px] sm:text-[28px] leading-[1.15] text-[#2a120c] text-balance">{s.heading}</h3>
                            <SeeMore className="mt-4" paras={s.blocks.map((b) => parseLinks(b.text))} />
                          </div>
                        </article>
                      ),
                    }))}
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── WHY BRIGHT ARENA (own section) ── */}
      {why && (
        <section id={why.id} aria-labelledby={`${why.id}-h`} className="scroll-mt-28 bg-white py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 text-center">
            <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ff7043]">
              <span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />Why choose us<span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />
            </p>
            <h2 id={`${why.id}-h`} className="mt-4 mx-auto max-w-3xl font-primary text-[clamp(30px,3.8vw,46px)] leading-[1.08] tracking-tight text-[#2a120c] text-balance">{why.heading}</h2>
            <div className="mt-10 mx-auto max-w-5xl aspect-[16/10] sm:aspect-[21/9] overflow-hidden rounded-[2rem] bg-[#e9e3d8]">
              <img {...responsiveImage(imageFor(why), "(min-width: 1024px) 1024px, 100vw")} loading="lazy" alt={`${why.heading} - Bright Arena Interiors`} className="w-full h-full object-cover" />
            </div>
            <ol className="relative list-none p-0 mx-auto max-w-5xl grid gap-4 md:grid-cols-3 md:gap-5 md:items-start mt-6 lg:-mt-20 lg:px-8">
              {why.blocks.map((b, i) => (
                <li key={i} className="group flex flex-col items-center rounded-[1.5rem] bg-[#f7f4ee] p-6 sm:p-7 shadow-[0_24px_50px_-34px_rgba(42,18,12,0.55)] transition-transform duration-300 hover:-translate-y-1">
                  <span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-full bg-white font-primary text-[22px] leading-none text-[#ff7043] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {WHY_POINTS[i] && <h3 className="mt-4 font-primary text-[20px] sm:text-[22px] leading-[1.2] text-[#2a120c]">{WHY_POINTS[i]}</h3>}
                  <SeeMore className="mt-3" paras={[parseLinks(b.text)]} />
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── DESIGN PROCESS (own section) ── */}
      {process && (
        <section id={process.id} aria-labelledby={`${process.id}-h`} className="scroll-mt-28 bg-[#2a120c] py-16 sm:py-24 text-center">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <p className="flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.25em] text-[#ff7043]">
              <span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />How we work<span aria-hidden="true" className="h-px w-8 bg-[#ff7043]" />
            </p>
            <h2 id={`${process.id}-h`} className="mt-4 mx-auto max-w-3xl font-primary text-[clamp(30px,3.8vw,46px)] leading-[1.08] tracking-tight text-[#f7f4ee] text-balance">{process.heading}</h2>
            <ol className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-6 md:items-start list-none p-0">
              <span aria-hidden="true" className="hidden md:block absolute top-8 left-[16.6%] right-[16.6%] border-t border-dashed border-[#ff7043]/50" />
              {process.blocks.map((b, i) => (
                <li key={i} className="relative flex flex-col items-center">
                  <span className="relative z-[1] grid h-16 w-16 place-items-center rounded-full bg-[#ff7043] font-primary text-[26px] leading-none text-white ring-8 ring-[#2a120c] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div className="mt-6 w-full rounded-[1.5rem] border border-[#f7f4ee]/10 bg-[#f7f4ee]/[0.04] p-6 sm:p-7 transition-colors hover:bg-[#f7f4ee]/[0.08]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffc107]">Step {i + 1}</p>
                    {PROCESS_STEPS[i] && <h3 className="mt-2 font-primary text-[22px] sm:text-[24px] leading-[1.2] text-[#f7f4ee]">{PROCESS_STEPS[i]}</h3>}
                    <SeeMore dark className="mt-3 [&_p]:!text-[15px] [&_a]:!text-[#ffc107]" paras={[parseLinks(b.text)]} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── FAQ (H2 > H3) ── */}
      {service.faqs && service.faqs.length > 0 && (
        <section id="faqs" aria-labelledby="faqs-h" className="scroll-mt-28 max-w-3xl mx-auto px-5 sm:px-8 mt-20">
          <h2 id="faqs-h" className="font-primary text-[clamp(26px,3.4vw,36px)] leading-[1.15] text-[#2a120c] text-center">Frequently Asked Questions</h2>
          <div className="mt-7 border-t border-[#4a1c13]/10">
            {service.faqs.map((f) => (
              <details key={f.q} className="group border-b border-[#4a1c13]/10">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-sans font-semibold text-[15px] sm:text-[17px] leading-snug text-[#2a120c]">{f.q}</h3>
                  <span aria-hidden="true" className="shrink-0 text-xl leading-none text-[#ff7043] transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <p className="pb-5 pr-6 text-[15px] leading-[1.75] text-[#4a1c13]/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* ── RELATED LINKS ── */}
      <nav aria-label="Related pages" className="max-w-3xl mx-auto px-5 sm:px-8 mt-14">
        <ul className="flex flex-wrap justify-center gap-2">
          {[...SERVICE_LINKS.filter((l) => !l.href.includes(service.slug)), ...EXTRA_LINKS, ...AREA_LINKS].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex rounded-full border border-[#4a1c13]/12 bg-white px-3.5 py-1.5 text-[13px] text-[#4a1c13]/80 hover:border-[#ff7043] hover:text-[#ff7043] transition-colors">{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── GET A QUOTE (own section) ── */}
      <section id={quote?.id} aria-labelledby="quote-h" className="scroll-mt-28 max-w-6xl mx-auto px-5 sm:px-8 mt-14 pb-20 sm:pb-28">
        <div className="rounded-3xl bg-[#4a1c13] px-6 py-10 sm:p-12 text-[#f7f4ee]">
          <h2 id="quote-h" className="font-primary text-[clamp(24px,3.4vw,38px)] leading-[1.15] text-center text-balance">{quote?.heading ?? "Plan your home interior with us"}</h2>
          {quote && <SeeMore dark lines={2} className="mt-5 max-w-2xl mx-auto text-center [&_a]:!text-[#ffc107]" paras={quote.blocks.map((b) => parseLinks(b.text))} />}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact/" className="rounded-full bg-[#ff7043] px-7 py-3 text-sm font-bold text-white hover:bg-[#ff8a65] transition-colors">Request a Quote</Link>
            <a href={tel} className="rounded-full border border-[#f7f4ee]/30 px-7 py-3 text-sm font-semibold hover:border-[#ff7043] hover:text-[#ff7043] transition-colors">{phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
