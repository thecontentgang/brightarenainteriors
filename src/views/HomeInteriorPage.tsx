import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { parseContent, parseLinks } from "@/components/LongformArticle";
import { responsiveImage } from "@/lib/responsiveImage";
import { trustedLogos } from "./data/trustedLogos";
import type { ServiceItem } from "./data/servicesData";
import { projectsData } from "./data/ProjectsData";
import { ChooseTabs, Faq, Finder, Gallery, HomesTabs, PageFx, ReadMore } from "./HomeInteriorParts";
import "./home-interior.css";

/*
 * Home interior service page. Long-form copy comes from service.content (servicesData.ts), matched to each
 * design block by its heading; the short labels, chips and captions around it are written here.
 * Heading order: H1 > H2 per section > H3 per tab, card and panel.
 */

type Section = ReturnType<typeof parseContent>["sections"][number];

const IMG = {
  banner: "/hall-area.webp",
  intro: "/projectsImg/sumadhura-horizon/hall-area-two.webp",
  services: "/projectsImg/sumadhura-horizon/dine-area.webp",
  mid: "/projectsImg/bougainvillea-villa/crockery.webp",
  near: "/projectsImg/rajapushpa/rp-img3.webp",
  final: "/Luxurious Hyderabad Open-Plan Living Space.webp",
};

const TILES = [
  { t: "2BHK interiors", s: "Smart storage for compact homes", img: "/projectsImg/rajapushpa/rp-img1.webp" },
  { t: "3BHK interiors", s: "Zoning for family, guests and work", img: "/projectsImg/sumadhura-horizon/hall-area.webp" },
  { t: "Villa interiors", s: "Custom furniture, proportion, statement lighting", img: "/projectsImg/bougainvillea-villa/living-room.webp" },
  { t: "Modular kitchen", s: "Efficient work zones and storage", img: "/projectsImg/sumadhura-horizon/kitchen.webp" },
  { t: "Bedrooms & wardrobes", s: "Comfort with organised storage", img: "/projectsImg/bougainvillea-villa/master-bedroom.webp" },
  { t: "Turnkey home", s: "One team, design to installation", img: "/projectsImg/forest-edge/fe-img1.webp" },
];

const CHIPS = [["start", "Start here"], ["services", "Services"], ["projects", "Projects"], ["homes", "Homes & flats"], ["styles", "Styles & budgets"], ["finder", "Find your fit"], ["turnkey", "Turnkey"], ["process", "Process"], ["compare", "Our approach"], ["cost", "Cost"], ["choose", "Choosing a designer"], ["near", "Near me"], ["why", "Why us"], ["stories", "Client stories"], ["quote", "Get a quote"], ["faq", "FAQ"]];

const ic = (d: ReactNode) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{d}</svg>;
const SERVICES: [string, string, ReactNode][] = [
  ["Modular kitchens", "Efficient work zones and storage", ic(<><rect x="3" y="10" width="18" height="11" rx="1" /><path d="M3 15h18M9 10v11M6 6h12v4H6z" /></>)],
  ["Wardrobes", "Planned around real household needs", ic(<><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M12 3v18M10 12h0M14 12h0" strokeWidth="2.4" /></>)],
  ["Living rooms", "Social seating and entertainment", ic(<path d="M4 18v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6H4zM6 10V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M5 18v2M19 18v2" />)],
  ["Bedrooms", "Comfort with organised storage", ic(<><path d="M3 19v-7h18v7M3 12V6M21 19v-4M3 16h18" /><rect x="5" y="8" width="5" height="4" rx="1" /></>)],
  ["Lighting", "Layered for every time of day", ic(<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />)],
  ["Electrical planning", "Points placed before production", ic(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />)],
  ["False ceilings", "Coordinated with lighting", ic(<path d="M2 6h20M5 6v3h14V6M8 13h.01M12 13h.01M16 13h.01" />)],
  ["Furniture", "Sized for the available space", ic(<path d="M5 11V6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v5M3 11h18v4H3zM5 15v4M19 15v4" />)],
  ["Decorative finishes", "The final refined layer", ic(<path d="M12 3l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 15.5 7 18.3l1.2-5.6L4 8.9l5.6-.6z" />)],
];

// Homes tabs: content heading, tab label, image, tag, caption, caption note, key chips.
const HOMES: [RegExp, string, string, string, string, string, string[]][] = [
  [/Every Property Type/, "Every property", "/projectsImg/sumadhura-horizon/hall-area-three.webp", "Apartments · Homes · Villas", "A complete home, not a collection of unrelated rooms.", "Planning strategy changes with every format", ["Apartment efficiency", "Independent-home coordination", "Villa architecture"]],
  [/^2BHK/, "2BHK", "/projectsImg/rajapushpa/rp-img2.webp", "2BHK · Smart spaces", "Every major decision, measured.", "Vertical space · integrated storage · clear circulation", ["Streamlined living", "Efficient kitchen storage", "Flexible spare room"]],
  [/^3BHK/, "3BHK & Villa", "/projectsImg/bougainvillea-villa/family-lounge.webp", "3BHK · Villa", "More space, planned with proportion.", "Zoning · custom furniture · statement lighting", ["Family · guest · work zones", "Varying ceiling heights", "Custom cabinetry"]],
  [/Apartments/, "Apartments", "/projectsImg/kollur/kl-img1.webp", "Apartments · Flats", "Fixed conditions, designed around.", "Builder points · beams · service shafts", ["Accurate site assessment", "Concealed storage", "Zones without partitions"]],
  [/^Residential/, "Complete homes", "/projectsImg/forest-edge/fe-img2.webp", "Complete residences", "Designed as one connected system.", "Layouts · storage · lighting · ceilings · finishes", ["Low-maintenance surfaces", "Usage-based storage", "Family routines"]],
];

// Style cards: content heading, kicker, image, swatch colours, chips.
const STYLES: [RegExp, string, string, string[], string[]][] = [
  [/^Modern/, "Modern", "/projectsImg/sumadhura-horizon/open-kitchen.webp", ["#C9A57D", "#EDE5D8", "#8B7A66", "#F7F3EC"], ["Wood tones", "Soft neutrals", "Layered light"]],
  [/^Luxury/, "Luxury", "/projectsImg/etna/sr-img3.webp", ["#1D1A16", "#B08A57", "#E8E1D6", "#5A4B3C"], ["Proportion", "Detailing", "Restraint"]],
  [/^Premium/, "Premium", "/projectsImg/bougainvillea-villa/2.living room.webp", ["#4F5B47", "#D9CDB8", "#9A6B3F", "#F2ECE2"], ["Alignment", "Hardware", "Transitions"]],
  [/^Affordable/, "Affordable", "/projectsImg/sumadhura-horizon/master-bedroom-two.webp", ["#E2D5C1", "#FFFDF9", "#B9A48A", "#6E6457"], ["Value first", "Clear scope", "Prioritised spend"]],
  [/^Customized/, "Customised", "/projectsImg/bougainvillea-villa/office-room.webp", ["#7A5230", "#C9A57D", "#EDE5D8", "#3A342D"], ["Awkward corners", "Unique storage", "Purposeful detail"]],
  [/Decoration/, "Decoration", "/projectsImg/souhithi-svr-mansion/child-bedroom-one.webp", ["#D7B8A0", "#F7F3EC", "#8F9A84", "#C9A57D"], ["Curtains & rugs", "Artwork", "Textures"]],
];

// Choosing-a-designer tabs: content heading, tab label, pull quote.
const CHOOSE: [RegExp, string, string][] = [
  [/for Residential Projects/, "Residential projects", "Clear explanations and realistic recommendations are stronger indicators than exaggerated promises."],
  [/^Professional/, "Professional designers", "The goal of professional service is not to make every decision complicated. It is to make important decisions easier."],
  [/Company/, "End-to-end company", "Design, production and installation should communicate, not work as unrelated services."],
  [/^Best/, "Best companies for quality", "A good portfolio creates the first impression, but the working process determines the finished home."],
  [/^Top/, "Top designers", "A home has to work every day, not only during handover photography."],
];

const STEPS = [["Consultation", "Site understanding"], ["Space planning", "Layout & circulation"], ["Design development", "Direction approved"], ["Material selection", "Finishes & hardware"], ["Execution planning", "Detailed specifications"], ["Production & installation", "Coordinated trades"], ["Inspection & handover", "Every detail reviewed"]];
const PHASES = ["Start", "Plan & build", "Handover"];
const PILLARS = [["i", "Property first"], ["ii", "Honest trade-offs"], ["iii", "Clarity to handover"]];
const COMPARE = [
  ["Starting point", "Standard room packages", "Accurate site assessment of your property and floor plan"],
  ["Scope", "The same combination of products for every home", "Developed around the actual property, lifestyle and budget"],
  ["Quotation", "A headline number that hides exclusions", "Brands or grades, quantities, hardware, finishes, installation and exclusions"],
  ["Coordination", "Separate carpenters, electricians and suppliers", "One coordinated route from design to installation"],
  ["Site changes", "Problems discovered during installation", "Furniture, electrical points and lighting coordinated before production"],
  ["Handover", "Done when the furniture is installed", "Inspection of hardware, alignment, finishing and functional details"],
];
const STORIES = [["Somi Reddy", "Watch video"], ["Kavya Ketha", "Google review"], ["Anjani & Praveen", "Watch video"], ["Rajesh Shankar Pandey", "Google review"], ["Haseeb Mohammed", "Watch video"], ["Ashrita Patro", "Google review"], ["Naga Sreenu", "Watch video"], ["Hema & Ramu", "Watch video"], ["Gowthami & Naz", "Watch video"]];
const AREAS = [["Gachibowli", "/interior-designer-gachibowli/"], ["Madhapur", "/interior-designer-madhapur/"], ["HITEC City", "/interior-designer-hitec-city/"], ["Kondapur", "/interior-designer-kondapur/"], ["Whitefields", "/interior-designer-whitefields/"]];

const rd = (s: string) => ({ "--rd": s }) as CSSProperties;
const Tick = () => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
/** The heading with its closing words in italic accent, as the design sets every section title. */
const Em = ({ text, tail }: { text: string; tail: string }) => (text.endsWith(tail) ? <>{text.slice(0, -tail.length)}<em>{tail}</em></> : <>{text}</>);
const img = (src: string, sizes: string, alt: string, eager = false) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img {...responsiveImage(src, sizes)} alt={alt} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
);

export default function HomeInteriorPage({ service }: { service: ServiceItem }) {
  const { title, intro, sections } = parseContent(service.content ?? "");
  const pick = (re: RegExp): Section => {
    const s = sections.find((x) => re.test(x.heading));
    if (!s) throw new Error(`Home interior content has no section matching ${re}`);
    return s;
  };
  const paras = (s: Section) => s.blocks.map((b) => parseLinks(b.text));
  const rm = (s: Section, props: { className?: string; style?: CSSProperties } = {}) => {
    const [first, ...rest] = paras(s);
    return <ReadMore first={first} rest={rest} {...props} />;
  };
  const phone = service.phone ?? "+91 89782 22980";
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  const services = pick(/^Complete Interior/), turnkey = pick(/^Turnkey/), process = pick(/Process/), cost = pick(/Cost/);
  const near = pick(/Near Me/), why = pick(/^Why Bright Arena/), quote = pick(/^Get a Quote/);
  const [introFirst, ...introRest] = intro.map((p) => parseLinks(p));
  const logos = [...trustedLogos, ...trustedLogos];
  const projects = projectsData.filter((p) => !/commercial/i.test(p.slug));

  return (
    <div className="hi">
      <PageFx />

      {/* ── BANNER ── */}
      <section className="banner" aria-labelledby="h1">
        {img(IMG.banner, "100vw", "", true)}
        <div className="wrap">
          <div>
            <span className="bn-pill"><i>Hyderabad</i>Apartments · Independent homes · Villas</span>
            <h1 id="h1"><Em text={title} tail="Modern Homes" /></h1>
            <p className="bn-sub">Space planning, storage, lighting, materials, comfort, and maintenance, decided before execution begins. From an empty floor plan to a finished home, with greater clarity and control.</p>
            <ul className="bn-ticks">
              <li><Tick />Free consultation with the design team</li>
              <li><Tick />Complete turnkey homes or selected rooms</li>
              <li><Tick />Clear scope: materials, finishes, timelines and exclusions</li>
            </ul>
            <div className="bn-cta">
              <button type="button" className="btn btn-bronze" data-talk>Book free consultation <span className="ar" aria-hidden="true">&rarr;</span></button>
              <a className="btn btn-glass" href="#projects">See our projects</a>
            </div>
          </div>
        </div>
        <div className="bn-stats"><div className="wrap"><div className="stats-glass"><div><b>350+</b><small>Luxury homes</small></div><div><b>30+</b><small>Communities</small></div><div><b>15+</b><small>Years exp</small></div><div><b>100%</b><small>Satisfaction</small></div></div></div></div>
      </section>

      {/* ── TRUSTED COMMUNITIES ── */}
      <section className="trust-sec" aria-label="Trusted communities">
        <div className="trust" data-rv>
          <p>Trusted in 30+ premium Hyderabad communities</p>
          <div className="marq"><div className="marq-in">
            {logos.map((src, i) => (
              <span key={i} aria-hidden={i >= trustedLogos.length || undefined}>
                {img(src, "120px", src.split("/").pop()!.replace(/\.[^.]+$/, "").split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "))}
              </span>
            ))}
          </div></div>
        </div>
      </section>

      {/* ── TILES ── */}
      <section className="sec" id="start" aria-labelledby="start-h" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <div className="sec-hd" data-rv style={{ marginBottom: 36 }}>
            <span className="eyebrow">Start with your space</span>
            <h2 id="start-h">What are you <em>planning?</em></h2>
            <p className="lede">Pick one and tell us about your home. Our experts call you back.</p>
          </div>
          <div className="tiles">
            {TILES.map((t, i) => (
              <button type="button" key={t.t} className="tile" data-talk data-rv style={rd(`${(i % 3) * 0.06}s`)}>
                {img(t.img, "(min-width: 1100px) 400px, (min-width: 640px) 50vw, 100vw", t.t)}
                <span className="tx"><span><b>{t.t}</b><small>{t.s}</small></span><span className="go" aria-hidden="true">&rarr;</span></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── INTRO (H1 copy) ── */}
      <section className="sec" id="intro" aria-label="Introduction" style={{ paddingTop: 60 }}>
        <div className="wrap intro-grid">
          <figure className="intro-ph" data-rv>
            {img(IMG.intro, "(min-width: 920px) 540px, 100vw", "Living room interior designed by Bright Arena in Hyderabad")}
            <figcaption><b>Designed for the way a home is used</b>Space planning · Storage · Lighting · Materials</figcaption>
          </figure>
          <div data-rv style={rd(".08s")}>
            <span className="eyebrow">Our approach</span>
            <p className="pull">A home should look refined <em>without becoming difficult to maintain.</em></p>
            <ReadMore lede first={introFirst} rest={introRest} />
          </div>
        </div>
      </section>

      <nav className="chipnav" aria-label="On this page">
        <div className="wrap">{CHIPS.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
      </nav>

      {/* ── SERVICES ── */}
      <section className="sec" id="services" aria-labelledby="svc-h">
        <div className="wrap svc-grid">
          <div className="svc-copy" data-rv>
            <span className="eyebrow">What we design</span>
            <h2 id="svc-h" style={{ marginTop: 16 }}><Em text={services.heading} tail="Hyderabad Homes" /></h2>
            {rm(services, { style: { marginTop: 22 } })}
            <figure className="svc-photo">{img(IMG.services, "(min-width: 920px) 560px, 100vw", "Kitchen and dining interior by Bright Arena")}</figure>
          </div>
          <div className="svc-list">
            {SERVICES.map(([b, s, icon], i) => (
              <div key={b} className="svc" data-rv style={rd(`${i * 0.05}s`)}><span className="n">{String(i + 1).padStart(2, "0")}</span><span className="ic">{icon}</span><b>{b}</b><small>{s}</small></div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="sec" id="projects" aria-labelledby="pj-h" style={{ paddingTop: 20 }}>
        <Gallery
          head={<div><span className="eyebrow">Selected works</span><h2 id="pj-h" style={{ marginTop: 16 }}>Rooms worth <em>walking through</em></h2></div>}
          action={<Link className="btn btn-dark" href="/portfolio/">Full portfolio</Link>}
        >
          {projects.map((p) => (
            <Link key={p.slug} href={`/portfolio/${p.slug}/`} className="gcard">
              {img(p.heroImage, "(min-width: 640px) 420px, 78vw", `${p.title} interior by Bright Arena`)}
              <span className="cap"><small>{p.shortDescription.split(",")[0]}</small><b>{p.title}</b></span>
            </Link>
          ))}
        </Gallery>
      </section>

      {/* ── HOMES (tabs) ── */}
      <section className="sec homes" id="homes" aria-labelledby="homes-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Every property type</span>
            <h2 id="homes-h">Interiors planned for <em>how your home works</em></h2>
          </div>
          <HomesTabs
            label="Property type"
            tabs={HOMES.map(([re, label, src, tag, cap, note, keys]) => {
              const s = pick(re);
              return {
                label,
                content: (
                  <>
                    <div className="panel-art">{img(src, "(min-width: 920px) 480px, 100vw", s.heading)}<span className="tag">{tag}</span><p className="cap">{cap}<small>{note}</small></p></div>
                    <div className="panel-copy">
                      <h3>{s.heading}</h3>
                      {rm(s, { style: { "--fade": "var(--paper)" } as CSSProperties })}
                      <div className="keys">{keys.map((k) => <span key={k}>{k}</span>)}</div>
                    </div>
                  </>
                ),
              };
            })}
          />
        </div>
      </section>

      {/* ── STYLES & BUDGETS ── */}
      <section className="sec" id="styles" aria-labelledby="sty-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Styles &amp; budgets</span>
            <h2 id="sty-h">From warm modern to <em>quiet luxury</em>, at the right budget</h2>
          </div>
          <div className="styles-grid">
            {STYLES.map(([re, k, src, sw, pal], i) => {
              const s = pick(re);
              return (
                <article key={k} className="sty" data-rv style={rd(`${(i % 3) * 0.08}s`)}>
                  <div className="ph">{img(src, "(min-width: 1100px) 390px, (min-width: 640px) 50vw, 100vw", `${k} interior by Bright Arena`)}</div>
                  <div className="sw" aria-hidden="true">{sw.map((c) => <i key={c} style={{ background: c }} />)}</div>
                  <div className="bd">
                    <span className="k">{k}</span>
                    <h3>{s.heading}</h3>
                    <div className="pal">{pal.map((p) => <span key={p}>{p}</span>)}</div>
                    {rm(s)}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MID CTA ── */}
      <section className="mid" aria-labelledby="mid-h">
        {img(IMG.mid, "100vw", "")}
        <div className="wrap">
          <div><h2 id="mid-h">Have a floor plan? <em>Let&rsquo;s talk before decisions become fixed.</em></h2><p>Share your property details, room requirements and approximate budget. A consultation helps clarify scope before major design or execution decisions are made.</p></div>
          <div className="bn-cta"><button type="button" className="btn btn-bronze" data-talk>Book free consultation</button><a className="btn btn-glass" href={tel}>Call now</a></div>
        </div>
      </section>

      {/* ── FINDER ── */}
      <section className="sec finder" id="finder" aria-labelledby="fd-h">
        <div className="wrap">
          <div className="sec-hd" data-rv style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow">Not sure where to start?</span>
            <h2 id="fd-h">Find the right <em>route for your home</em></h2>
            <p className="lede" style={{ marginLeft: "auto", marginRight: "auto" }}>Three quick taps. We&rsquo;ll point you to the right scope and the parts of this page worth reading.</p>
          </div>
          <Finder />
        </div>
      </section>

      {/* ── TURNKEY ── */}
      <section className="sec tk" id="turnkey" aria-labelledby="tk-h">
        <div className="wrap tk-grid">
          <div data-rv>
            <span className="eyebrow">One coordinated route</span>
            <h2 id="tk-h" style={{ marginTop: 16 }}><Em text={turnkey.heading} tail="From Start to Finish" /></h2>
            {rm(turnkey, { style: { marginTop: 22 } })}
            <div className="seq" aria-label="Trades in sequence">
              {["Furniture layout", "Electrical points", "Ceiling & lighting", "Finished walls", "Cabinetry"].map((t, i) => <span key={t} style={{ display: "contents" }}>{i > 0 && <i aria-hidden="true">&rarr;</i>}<span>{t}</span></span>)}
            </div>
          </div>
          <div className="scope" data-rv style={rd(".1s")}>
            <h3>What a turnkey scope should document</h3>
            <p>One point of contact still needs complete clarity.</p>
            <ul>{["Materials", "Finishes", "Furniture", "Installation", "Timelines", "Payment stages", "Exclusions", "Responsibilities"].map((t) => <li key={t}><Tick />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="sec" id="process" aria-labelledby="pr-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">How it works</span>
            <h2 id="pr-h"><Em text={process.heading} tail="From Planning to Handover" /></h2>
          </div>
          <ol className="steps">
            {STEPS.map(([b, s], i) => <li key={b} style={{ "--k": i } as CSSProperties}><span className="n">{i + 1}</span><div><b>{b}</b><small>{s}</small></div></li>)}
          </ol>
          <div className="proc-copy">
            {paras(process).map((p, i) => <article key={i} data-rv style={rd(`${i * 0.08}s`)}><span className="phs">{PHASES[i] ?? `Stage ${i + 1}`}</span><ReadMore first={p} /></article>)}
          </div>
        </div>
      </section>

      {/* ── COMPARE ── */}
      <section className="sec" id="compare" aria-labelledby="cmp-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-hd" data-rv style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow">The difference planning makes</span>
            <h2 id="cmp-h">Generic package vs. <em>a planned interior</em></h2>
          </div>
          <div className="cmp" data-rv role="table" aria-label="Generic package compared with Bright Arena's approach">
            <div className="cmp-row hd" role="row"><div role="columnheader" /><div role="columnheader">Generic package</div><div role="columnheader">Bright Arena approach</div></div>
            {COMPARE.map(([h, x, y]) => (
              <div key={h} className="cmp-row" role="row"><div role="rowheader">{h}</div><div role="cell"><span className="x" aria-hidden="true">✕</span>{x}</div><div role="cell"><span className="y" aria-hidden="true">✓</span>{y}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COST ── */}
      <section className="sec cost" id="cost" aria-labelledby="cost-h">
        <div className="wrap cost-grid">
          <div data-rv>
            <span className="eyebrow">Cost &amp; budget</span>
            <h2 id="cost-h" style={{ marginTop: 16 }}><Em text={cost.heading} tail="Budget Planning Hyderabad" /></h2>
            {rm(cost, { style: { marginTop: 22, "--fade": "var(--paper)" } as CSSProperties })}
            <div className="drivers" aria-label="What drives the cost">{["Property size", "Scope", "Materials", "Customisation", "Hardware", "Furniture", "Lighting", "Electrical work", "Execution"].map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <div data-rv style={rd(".1s")}>
            <div className="quote-card">
              <ul>{[["Material brands or grades", "identified"], ["Quantities", "listed"], ["Hardware & finishes", "specified"], ["Installation", "included or not"], ["Exclusions", "stated upfront"]].map(([a, b]) => <li key={a}>{a} <span>{b}</span></li>)}</ul>
              <div className="prio">
                <div className="on"><b>Decide early</b><small>Items that are expensive to change later: kitchens, wardrobes, electrical work, high-use surfaces.</small></div>
                <div><b>Keep flexible</b><small>Decorative elements that can be simplified or introduced later.</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHOOSING A DESIGNER ── */}
      <section className="sec" id="choose" aria-labelledby="ch-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Choosing the right team</span>
            <h2 id="ch-h">What to look for in <em>interior designers in Hyderabad</em></h2>
          </div>
          <ChooseTabs
            label="Topics"
            tabs={CHOOSE.map(([re, label, q]) => {
              const s = pick(re);
              return { label, content: <><h3>{s.heading}</h3><p className="ch-q">{q}</p>{rm(s)}</> };
            })}
          />
        </div>
      </section>

      {/* ── NEAR ME ── */}
      <section className="sec near" id="near" aria-labelledby="near-h">
        <div className="wrap near-grid">
          <div data-rv>
            <span className="eyebrow">Local consultation</span>
            <h2 id="near-h" style={{ marginTop: 16 }}><Em text={near.heading} tail="for Hyderabad Projects" /></h2>
            {rm(near, { style: { marginTop: 22 } })}
            <div className="areas" aria-label="Service areas">{AREAS.map(([a, href]) => <Link key={a} href={href}>{a}</Link>)}<span>Across Hyderabad</span></div>
          </div>
          <div data-rv style={rd(".1s")}>
            <figure className="near-photo" style={{ margin: "0 0 12px" }}>{img(IMG.near, "(min-width: 920px) 560px, 100vw", "Apartment interior executed by Bright Arena in Hyderabad")}</figure>
            <div className="site">
              <h3>Site details we check locally</h3>
              <p>They rarely appear in photographs or online floor plans.</p>
              <ol>{["Apartment access", "Parking", "Service lift timings", "Society permissions", "Builder handover conditions"].map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY ── */}
      <section className="sec" id="why" aria-labelledby="why-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Why Bright Arena</span>
            <h2 id="why-h"><Em text={why.heading} tail="Hyderabad Home Interiors" /></h2>
          </div>
          <div className="why-grid">
            {paras(why).map((p, i) => (
              <article key={i} className="pillar" data-rv style={rd(`${i * 0.08}s`)}><span className="big" aria-hidden="true">{PILLARS[i]?.[0]}</span>{PILLARS[i] && <h3>{PILLARS[i][1]}</h3>}<ReadMore first={p} /></article>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORIES ── */}
      <section className="sec" id="stories" aria-labelledby="st-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-hd" data-rv style={{ textAlign: "center", marginLeft: "auto", marginRight: "auto" }}>
            <span className="eyebrow">Client stories</span>
            <h2 id="st-h">Homes we&rsquo;ve handed over. <em>In their words.</em></h2>
            <p className="lede" style={{ marginLeft: "auto", marginRight: "auto" }}>Video walkthroughs and reviews from Hyderabad homeowners.</p>
          </div>
          <div className="stories" data-rv>
            {STORIES.map(([n, k]) => <Link key={n} className="story" href="/testimonials/"><span className="av" aria-hidden="true">{n[0]}</span><span><b>{n}</b><small>{k} &#8599;</small></span></Link>)}
          </div>
        </div>
      </section>

      {/* ── QUOTE ── */}
      <section className="sec qt" id="quote" aria-labelledby="qt-h">
        <div className="wrap qt-grid">
          <div data-rv>
            <span className="eyebrow">Let&rsquo;s build something beautiful</span>
            <h2 id="qt-h" style={{ marginTop: 16 }}><Em text={quote.heading} tail="in Hyderabad" /></h2>
            {rm(quote, { style: { marginTop: 22 } })}
            <a className="callbox" href={tel}><span>{phone}</span><i aria-hidden="true">&rarr;</i></a>
            <p className="avail">Available {service.workingDays ?? "Mon – Sat"} · {service.workingHours ?? "10:30 AM – 6 PM"}</p>
          </div>
          <div className="form talk" data-rv style={rd(".1s")}>
            <h3>Book a Free Consultation</h3>
            <p>Speak directly with our experts and receive personalised guidance.</p>
            <ul>{["Free consultation with the design team", "Property type, scope, area and budget in one short form", "Our experts call you back Mon – Sat"].map((t) => <li key={t}><Tick />{t}</li>)}</ul>
            <button type="button" className="btn btn-bronze" data-talk>Request my quote <span className="ar" aria-hidden="true">&rarr;</span></button>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="sec" id="faq" aria-labelledby="fq-h">
          <div className="wrap fq-grid">
            <div className="fq-side" data-rv>
              <span className="eyebrow">FAQ</span>
              <h2 id="fq-h" style={{ marginTop: 16 }}>Frequently Asked <em>Questions</em></h2>
              <p className="lede" style={{ marginTop: 16 }}>Still deciding? A consultation helps clarify scope before major design or execution decisions are made.</p>
              <button type="button" className="btn btn-dark" data-talk style={{ marginTop: 8 }}>Start a consultation <span className="ar" aria-hidden="true">&rarr;</span></button>
            </div>
            <Faq items={service.faqs} />
          </div>
        </section>
      )}

      {/* ── FINAL CTA ── */}
      <section className="final" aria-labelledby="fin-h">
        {img(IMG.final, "100vw", "")}
        <div className="wrap">
          <span className="eyebrow" style={{ color: "var(--bronze-l)" }}>Let&rsquo;s build something beautiful</span>
          <h2 id="fin-h" style={{ marginTop: 18 }}>Spaces that tell <em>your story.</em></h2>
          <p>Every exceptional interior starts with a conversation. Share your floor plan and requirements, and plan your home with Bright Arena.</p>
          <div className="bn-cta"><button type="button" className="btn btn-bronze" data-talk>Book free consultation</button><a className="btn btn-glass" href={tel}>{phone}</a></div>
        </div>
      </section>
    </div>
  );
}
