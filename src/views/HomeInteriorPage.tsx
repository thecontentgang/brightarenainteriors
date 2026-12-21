import Link from "next/link";
import { parseContent, parseLinks } from "@/components/LongformArticle";
import SeeMore from "@/components/SeeMore";
import TopicCard from "@/components/TopicCard";
import { responsiveImage } from "@/lib/responsiveImage";
import type { ServiceItem } from "./data/servicesData";
import { AREA_LINKS, EXTRA_LINKS, SERVICE_LINKS } from "./data/internalLinks";

/*
 * Home interior service page. Heading order: H1 (title) > H2 per topic card > H2 FAQ > H3 questions.
 * Each card shows an image, its heading and 3 lines; "See more" reveals the rest (all text is in the HTML).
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

export default function HomeInteriorPage({ service }: { service: ServiceItem }) {
  const { title, intro, sections } = parseContent(service.content ?? "");
  const hero = service.images?.[0];
  const phone = service.phone ?? "+91 89782 22980";
  const tel = `tel:${phone.replace(/\s/g, "")}`;

  return (
    <main className="bg-[#f7f4ee] text-[#4a1c13] font-sans selection:bg-[#ff7043] selection:text-white pt-40 sm:pt-44">
      {/* ── H1 + INTRO ── */}
      <header className="max-w-6xl mx-auto px-5 sm:px-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#ff7043]">Home Interiors · Hyderabad</p>
          <h1 className="mt-3 font-primary text-[clamp(32px,4.6vw,54px)] leading-[1.06] tracking-tight text-[#2a120c] text-balance">{title}</h1>
          <SeeMore className="mt-5 max-w-xl" paras={intro.map((p) => parseLinks(p))} />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact/" className="rounded-full bg-[#ff7043] px-7 py-3 text-sm font-bold text-white hover:bg-[#f4511e] transition-colors">Get a Quote</Link>
            <a href={tel} className="rounded-full border border-[#4a1c13]/20 px-7 py-3 text-sm font-semibold hover:border-[#ff7043] hover:text-[#ff7043] transition-colors">{phone}</a>
          </div>
        </div>
        {hero && (
          <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-[#e9e3d8]">
            <img {...responsiveImage(hero, "(min-width: 1024px) 600px, 100vw")} fetchPriority="high" alt={`${title} by Bright Arena Interiors`} className="w-full h-full object-cover" />
          </div>
        )}
      </header>

      {/* ── TOPIC CARDS (H2 each) ── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-16 sm:mt-20 grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3 items-start">
        {sections.map((s, i) => (
          <TopicCard
            key={s.id}
            id={s.id}
            n={i + 1}
            heading={s.heading}
            paras={s.blocks.map((b) => parseLinks(b.text))}
            image={
              <img
                {...responsiveImage(CARD_IMAGES[i % CARD_IMAGES.length], "(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw")}
                loading="lazy"
                alt={`${s.heading} - Bright Arena Interiors`}
                className="transition-transform duration-700 hover:scale-105"
              />
            }
          />
        ))}
      </div>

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

      {/* ── CTA ── */}
      <section aria-labelledby="cta-h" className="max-w-6xl mx-auto px-5 sm:px-8 mt-14 pb-20 sm:pb-28">
        <div className="rounded-3xl bg-[#4a1c13] px-6 py-10 sm:p-12 text-center text-[#f7f4ee]">
          <h2 id="cta-h" className="font-primary text-[clamp(24px,3.4vw,36px)] leading-[1.15]">Plan your home interior with us</h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-[#f7f4ee]/75 max-w-xl mx-auto">Share your floor plan, requirements and budget for a project-specific consultation and quote.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/contact/" className="rounded-full bg-[#ff7043] px-7 py-3 text-sm font-bold text-white hover:bg-[#ff8a65] transition-colors">Get a Quote</Link>
            <a href={tel} className="rounded-full border border-[#f7f4ee]/30 px-7 py-3 text-sm font-semibold hover:border-[#ff7043] hover:text-[#ff7043] transition-colors">{phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
