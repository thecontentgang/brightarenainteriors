import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { parseContent, parseLinks } from "@/components/LongformArticle";
import { responsiveImage } from "@/lib/responsiveImage";
import { trustedLogos } from "../data/trustedLogos";
import type { ServiceItem } from "../data/servicesData";
import { ChooseTabs, Faq, Finder, Gallery, HomesTabs, PageFx, ReadMore, type FinderData } from "./LandingParts";
import "./landing.css";

/*
 * Service landing page (home interior, commercial, ...). Long-form copy comes from service.content
 * (servicesData.ts), matched to each design block by its heading; the short labels, chips, captions and
 * images around it come from the page's config in ./configs. Heading order: H1 > H2 per section > H3 per
 * tab, card and panel. Every lead button carries data-talk and opens the site's Talk Now popup (PageFx).
 */

/** A heading split into plain text and its italic accent ending. */
type H = [string, string];
type Img = string | null;

/** Page copy source: a service (servicesData) or a local area page (localAreasData). */
export type LandingSource = Pick<ServiceItem, "content" | "faqs" | "phone" | "workingDays" | "workingHours"> & { slug?: string } & { faqIntro?: string[] };

export interface LandingConfig {
  banner: { img: string; pill: H; h1Tail: string; sub: string; ticks: string[]; stats: H[] };
  /** Community logo marquee label; omit to leave the marquee out. */
  trust?: string;
  tiles: { h: H; lede: string; items: { t: string; s: string; img: string }[] };
  intro: { img: string; alt: string; cap: H; pull: H };
  /** On-page chip nav: [section id, label]. */
  chips: H[];
  services: { match: RegExp; tail: string; img: string; alt: string; items: [string, string, ReactNode][] };
  gallery: { h: H; cards: { href: string; img: string; small: string; title: string }[] };
  /** Tabs: [heading match, tab label, image or null for a plain dark panel, tag, caption, caption note, chips]. */
  tabs: { id: string; eyebrow: string; h: H; label: string; items: [RegExp, string, Img, string, string, string, string[]][] };
  /** Cards: [heading match, kicker, image or null (swatch bar only), swatch colours, chips]. */
  cards?: { id: string; eyebrow: string; h: H; items: [RegExp, string, Img, string[], string[]][] };
  mid: { h: H; p: string; img: string };
  finder: FinderData & { h: H; lede: string };
  turnkey: { match: RegExp; eyebrow?: string; tail: string; seq: string[]; scopeH: string; scopeP: string; scope: string[] };
  process: { match: RegExp; eyebrow: string; tail: string; steps: H[]; phases: string[] };
  compare: { h: H; cols: H; rows: [string, string, string][] };
  cost: { match: RegExp; tail: string; drivers: string[]; quote: H[]; early: H; flexible: H };
  choose?: { eyebrow?: string; h: H; items: [RegExp, string, string][] };
  near: { match: RegExp; tail: string; img: string; alt: string; siteH?: string; siteP: string; site: string[] };
  why: { match: RegExp; tail: string; pillars: H[] };
  /** Client stories strip; omit to leave it out. */
  stories?: { h: H; lede: string; items: H[] };
  quote: { match: RegExp; tail: string; p: string; ticks: string[] };
  faqLede: string;
  final: { img: string; h: H; p: string };
}

type Section = ReturnType<typeof parseContent>["sections"][number];

const AREAS = [["Gachibowli", "/interior-designer-gachibowli/"], ["Madhapur", "/interior-designer-madhapur/"], ["HITEC City", "/interior-designer-hitec-city/"], ["Kondapur", "/interior-designer-kondapur/"], ["Whitefields", "/interior-designer-whitefields/"]];

const rd = (s: string) => ({ "--rd": s }) as CSSProperties;
const Tick = () => <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
/** The heading with its closing words in italic accent, as the design sets every section title. */
const Em = ({ text, tail }: { text: string; tail: string }) => (text.endsWith(tail) ? <>{text.slice(0, -tail.length)}<em>{tail}</em></> : <>{text}</>);
const Hd = ({ h }: { h: H }) => <>{h[0]} <em>{h[1]}</em></>;
const img = (src: string, sizes: string, alt: string, eager = false) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img {...responsiveImage(src, sizes)} alt={alt} loading={eager ? undefined : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
);

export default function ServiceLandingPage({ service, config: c }: { service: LandingSource; config: LandingConfig }) {
  const raw = service.content ?? "";
  // Local area copy marks some sections with ### (sub-headings in the article layout); here each gets its own block.
  const { title, intro, sections } = parseContent(/^## /m.test(raw) ? raw.replace(/^### /gm, "## ") : raw);
  const pick = (re: RegExp): Section => {
    const s = sections.find((x) => re.test(x.heading));
    if (!s) throw new Error(`${service.slug} content has no section matching ${re}`);
    return s;
  };
  const paras = (s: Section) => s.blocks.map((b) => parseLinks(b.text));
  const rm = (s: Section, props: { className?: string; style?: CSSProperties } = {}) => {
    const [first, ...rest] = paras(s);
    return <ReadMore first={first} rest={rest} {...props} />;
  };
  const phone = service.phone ?? "+91 89782 22980";
  const tel = `tel:${phone.replace(/\s/g, "")}`;
  const services = pick(c.services.match), turnkey = pick(c.turnkey.match), process = pick(c.process.match), cost = pick(c.cost.match);
  const near = pick(c.near.match), why = pick(c.why.match), quote = pick(c.quote.match);
  const [introFirst, ...introRest] = intro.map((p) => parseLinks(p));

  return (
    <div className="hi">
      <PageFx />

      {/* ── BANNER ── */}
      <section className="banner" aria-labelledby="h1">
        {img(c.banner.img, "100vw", "", true)}
        <div className="wrap">
          <div>
            <span className="bn-pill"><i>{c.banner.pill[0]}</i>{c.banner.pill[1]}</span>
            <h1 id="h1"><Em text={title} tail={c.banner.h1Tail} /></h1>
            <p className="bn-sub">{c.banner.sub}</p>
            <ul className="bn-ticks">{c.banner.ticks.map((t) => <li key={t}><Tick />{t}</li>)}</ul>
            <div className="bn-cta">
              <button type="button" className="btn btn-bronze" data-talk>Book free consultation <span className="ar" aria-hidden="true">&rarr;</span></button>
              <a className="btn btn-glass" href="#projects">See our projects</a>
            </div>
          </div>
        </div>
        <div className="bn-stats"><div className="wrap"><div className="stats-glass">{c.banner.stats.map(([b, s]) => <div key={s}><b>{b}</b><small>{s}</small></div>)}</div></div></div>
      </section>

      {/* ── TRUSTED COMMUNITIES ── */}
      {c.trust && (
        <section className="trust-sec" aria-label="Trusted communities">
          <div className="trust" data-rv>
            <p>{c.trust}</p>
            <div className="marq"><div className="marq-in">
              {[...trustedLogos, ...trustedLogos].map((src, i) => (
                <span key={i} aria-hidden={i >= trustedLogos.length || undefined}>
                  {img(src, "120px", src.split("/").pop()!.replace(/\.[^.]+$/, "").split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" "))}
                </span>
              ))}
            </div></div>
          </div>
        </section>
      )}

      {/* ── TILES ── */}
      <section className="sec" id="start" aria-labelledby="start-h" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Start with your space</span>
            <h2 id="start-h"><Hd h={c.tiles.h} /></h2>
            <p className="lede">{c.tiles.lede}</p>
          </div>
          <div className="tiles">
            {c.tiles.items.map((t, i) => (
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
            {img(c.intro.img, "(min-width: 920px) 540px, 100vw", c.intro.alt)}
            <figcaption><b>{c.intro.cap[0]}</b>{c.intro.cap[1]}</figcaption>
          </figure>
          <div data-rv style={rd(".08s")}>
            <span className="eyebrow">Our approach</span>
            <p className="pull"><Hd h={c.intro.pull} /></p>
            <ReadMore lede first={introFirst} rest={introRest} />
          </div>
        </div>
      </section>

      <nav className="chipnav" aria-label="On this page">
        <div className="wrap">{c.chips.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
      </nav>

      {/* ── SERVICES ── */}
      <section className="sec" id="services" aria-labelledby="svc-h">
        <div className="wrap svc-grid">
          <div className="svc-copy" data-rv>
            <span className="eyebrow">What we design</span>
            <h2 id="svc-h" style={{ marginTop: 16 }}><Em text={services.heading} tail={c.services.tail} /></h2>
            {rm(services, { style: { marginTop: 22 } })}
            <figure className="svc-photo">{img(c.services.img, "(min-width: 920px) 560px, 100vw", c.services.alt)}</figure>
          </div>
          <div className="svc-list">
            {c.services.items.map(([b, s, icon], i) => (
              <div key={b} className="svc" data-rv style={rd(`${i * 0.05}s`)}><span className="n">{String(i + 1).padStart(2, "0")}</span><span className="ic">{icon}</span><b>{b}</b><small>{s}</small></div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="sec" id="projects" aria-labelledby="pj-h" style={{ paddingTop: 20 }}>
        <Gallery
          head={<div><span className="eyebrow">Selected works</span><h2 id="pj-h" style={{ marginTop: 16 }}><Hd h={c.gallery.h} /></h2></div>}
          action={<Link className="btn btn-dark" href="/portfolio/">Full portfolio</Link>}
        >
          {c.gallery.cards.map((p) => (
            <Link key={p.img} href={p.href} className="gcard">
              {img(p.img, "(min-width: 640px) 340px, 74vw", `${p.title} interior by Bright Arena`)}
              <span className="cap"><small>{p.small}</small><b>{p.title}</b></span>
            </Link>
          ))}
        </Gallery>
      </section>

      {/* ── TABS ── */}
      <section className="sec homes" id={c.tabs.id} aria-labelledby="tabs-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">{c.tabs.eyebrow}</span>
            <h2 id="tabs-h"><Hd h={c.tabs.h} /></h2>
          </div>
          <HomesTabs
            label={c.tabs.label}
            tabs={c.tabs.items.map(([re, label, src, tag, cap, note, keys]) => {
              const s = pick(re);
              return {
                label,
                content: (
                  <>
                    <div className="panel-art">{src && img(src, "(min-width: 920px) 480px, 100vw", s.heading)}<span className="tag">{tag}</span><p className="cap">{cap}<small>{note}</small></p></div>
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

      {/* ── CARDS ── */}
      {c.cards && (
      <section className="sec" id={c.cards.id} aria-labelledby="cards-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">{c.cards.eyebrow}</span>
            <h2 id="cards-h"><Hd h={c.cards.h} /></h2>
          </div>
          <div className="styles-grid">
            {c.cards!.items.map(([re, k, src, sw, pal], i) => {
              const s = pick(re);
              return (
                <article key={k} className="sty" data-rv style={rd(`${(i % 3) * 0.08}s`)}>
                  {src && <div className="ph">{img(src, "(min-width: 1100px) 370px, (min-width: 640px) 50vw, 100vw", `${k} interior by Bright Arena`)}</div>}
                  <div className="sw" aria-hidden="true">{sw.map((col) => <i key={col} style={{ background: col }} />)}</div>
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
      )}

      {/* ── MID CTA ── */}
      <section className="mid" aria-labelledby="mid-h">
        {img(c.mid.img, "100vw", "")}
        <div className="wrap">
          <div><h2 id="mid-h"><Hd h={c.mid.h} /></h2><p>{c.mid.p}</p></div>
          <div className="bn-cta"><button type="button" className="btn btn-bronze" data-talk>Book free consultation</button><a className="btn btn-glass" href={tel}>Call now</a></div>
        </div>
      </section>

      {/* ── FINDER ── */}
      <section className="sec finder" id="finder" aria-labelledby="fd-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Not sure where to start?</span>
            <h2 id="fd-h"><Hd h={c.finder.h} /></h2>
            <p className="lede">{c.finder.lede}</p>
          </div>
          <Finder qs={c.finder.qs} routes={c.finder.routes} />
        </div>
      </section>

      {/* ── TURNKEY ── */}
      <section className="sec tk" id="turnkey" aria-labelledby="tk-h">
        <div className="wrap tk-grid">
          <div data-rv>
            <span className="eyebrow">{c.turnkey.eyebrow ?? "One coordinated route"}</span>
            <h2 id="tk-h" style={{ marginTop: 16 }}><Em text={turnkey.heading} tail={c.turnkey.tail} /></h2>
            {rm(turnkey, { style: { marginTop: 22 } })}
            <div className="seq" aria-label="Stages in sequence">
              {c.turnkey.seq.map((t, i) => <span key={t} style={{ display: "contents" }}>{i > 0 && <i aria-hidden="true">&rarr;</i>}<span>{t}</span></span>)}
            </div>
          </div>
          <div className="scope" data-rv style={rd(".1s")}>
            <h3>{c.turnkey.scopeH}</h3>
            <p>{c.turnkey.scopeP}</p>
            <ul>{c.turnkey.scope.map((t) => <li key={t}><Tick />{t}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="sec" id="process" aria-labelledby="pr-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">{c.process.eyebrow}</span>
            <h2 id="pr-h"><Em text={process.heading} tail={c.process.tail} /></h2>
          </div>
          <ol className="steps">
            {c.process.steps.map(([b, s], i) => <li key={b} style={{ "--k": i } as CSSProperties}><span className="n">{i + 1}</span><div><b>{b}</b><small>{s}</small></div></li>)}
          </ol>
          <div className="proc-copy">
            {paras(process).map((p, i) => <article key={i} data-rv style={rd(`${i * 0.08}s`)}><span className="phs">{c.process.phases[i] ?? `Stage ${i + 1}`}</span><ReadMore first={p} /></article>)}
          </div>
        </div>
      </section>

      {/* ── COMPARE ── */}
      <section className="sec" id="compare" aria-labelledby="cmp-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">The difference planning makes</span>
            <h2 id="cmp-h"><Hd h={c.compare.h} /></h2>
          </div>
          <div className="cmp" data-rv role="table" aria-label={`${c.compare.cols[0]} compared with ${c.compare.cols[1]}`}>
            <div className="cmp-row hd" role="row"><div role="columnheader" /><div role="columnheader">{c.compare.cols[0]}</div><div role="columnheader">{c.compare.cols[1]}</div></div>
            {c.compare.rows.map(([h, x, y]) => (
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
            <h2 id="cost-h" style={{ marginTop: 16 }}><Em text={cost.heading} tail={c.cost.tail} /></h2>
            {rm(cost, { style: { marginTop: 22, "--fade": "var(--paper)" } as CSSProperties })}
            <div className="drivers" aria-label="What drives the cost">{c.cost.drivers.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <div data-rv style={rd(".1s")}>
            <div className="quote-card">
              <ul>{c.cost.quote.map(([a, b]) => <li key={a}>{a} <span>{b}</span></li>)}</ul>
              <div className="prio">
                <div className="on"><b>{c.cost.early[0]}</b><small>{c.cost.early[1]}</small></div>
                <div><b>{c.cost.flexible[0]}</b><small>{c.cost.flexible[1]}</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHOOSING A DESIGNER ── */}
      {c.choose && (
      <section className="sec" id="choose" aria-labelledby="ch-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">{c.choose.eyebrow ?? "Choosing the right team"}</span>
            <h2 id="ch-h"><Hd h={c.choose.h} /></h2>
          </div>
          <ChooseTabs
            label="Topics"
            tabs={c.choose!.items.map(([re, label, q]) => {
              const s = pick(re);
              return { label, content: <><h3>{s.heading}</h3><p className="ch-q">{q}</p>{rm(s)}</> };
            })}
          />
        </div>
      </section>
      )}

      {/* ── NEAR ME ── */}
      <section className="sec near" id="near" aria-labelledby="near-h">
        <div className="wrap near-grid">
          <div data-rv>
            <span className="eyebrow">Local consultation</span>
            <h2 id="near-h" style={{ marginTop: 16 }}><Em text={near.heading} tail={c.near.tail} /></h2>
            {rm(near, { style: { marginTop: 22 } })}
            <div className="areas" aria-label="Service areas">{AREAS.map(([a, href]) => <Link key={a} href={href}>{a}</Link>)}<span>Across Hyderabad</span></div>
          </div>
          <div data-rv style={rd(".1s")}>
            <figure className="near-photo" style={{ margin: "0 0 12px" }}>{img(c.near.img, "(min-width: 920px) 540px, 100vw", c.near.alt)}</figure>
            <div className="site">
              <h3>{c.near.siteH ?? "Site details we check locally"}</h3>
              <p>{c.near.siteP}</p>
              <ol>{c.near.site.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY ── */}
      <section className="sec" id="why" aria-labelledby="why-h">
        <div className="wrap">
          <div className="sec-hd" data-rv>
            <span className="eyebrow">Why Bright Arena</span>
            <h2 id="why-h"><Em text={why.heading} tail={c.why.tail} /></h2>
          </div>
          <div className="why-grid">
            {paras(why).map((p, i) => (
              <article key={i} className="pillar" data-rv style={rd(`${i * 0.08}s`)}><span className="big" aria-hidden="true">{c.why.pillars[i]?.[0]}</span>{c.why.pillars[i] && <h3>{c.why.pillars[i][1]}</h3>}<ReadMore first={p} /></article>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORIES ── */}
      {c.stories && (
        <section className="sec" id="stories" aria-labelledby="st-h" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-hd" data-rv>
              <span className="eyebrow">Client stories</span>
              <h2 id="st-h"><Hd h={c.stories.h} /></h2>
              <p className="lede">{c.stories.lede}</p>
            </div>
            <div className="stories" data-rv>
              {c.stories.items.map(([n, k]) => <Link key={n} className="story" href="/testimonials/"><span className="av" aria-hidden="true">{n[0]}</span><span><b>{n}</b><small>{k} &#8599;</small></span></Link>)}
            </div>
          </div>
        </section>
      )}

      {/* ── QUOTE ── */}
      <section className="sec qt" id="quote" aria-labelledby="qt-h">
        <div className="wrap qt-grid">
          <div data-rv>
            <span className="eyebrow">Let&rsquo;s build something beautiful</span>
            <h2 id="qt-h" style={{ marginTop: 16 }}><Em text={quote.heading} tail={c.quote.tail} /></h2>
            {rm(quote, { style: { marginTop: 22 } })}
            <a className="callbox" href={tel}><span>{phone}</span><i aria-hidden="true">&rarr;</i></a>
            <p className="avail">Available {service.workingDays ?? "Mon – Sat"} · {service.workingHours ?? "10:30 AM – 6 PM"}</p>
          </div>
          <div className="form talk" data-rv style={rd(".1s")}>
            <h3>Book a Free Consultation</h3>
            <p>{c.quote.p}</p>
            <ul>{c.quote.ticks.map((t) => <li key={t}><Tick />{t}</li>)}</ul>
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
              <p className="lede" style={{ marginTop: 16 }}>{c.faqLede}</p>
              {service.faqIntro && service.faqIntro.length > 0 && <ReadMore className="lede" first={parseLinks(service.faqIntro[0])} rest={service.faqIntro.slice(1).map((p) => parseLinks(p))} />}
              <button type="button" className="btn btn-dark" data-talk style={{ marginTop: 8 }}>Start a consultation <span className="ar" aria-hidden="true">&rarr;</span></button>
            </div>
            <Faq items={service.faqs} />
          </div>
        </section>
      )}

      {/* ── FINAL CTA ── */}
      <section className="final" aria-labelledby="fin-h">
        {img(c.final.img, "100vw", "")}
        <div className="wrap">
          <span className="eyebrow" style={{ color: "var(--bronze-l)" }}>Let&rsquo;s build something beautiful</span>
          <h2 id="fin-h" style={{ marginTop: 18 }}><Hd h={c.final.h} /></h2>
          <p>{c.final.p}</p>
          <div className="bn-cta"><button type="button" className="btn btn-bronze" data-talk>Book free consultation</button><a className="btn btn-glass" href={tel}>{phone}</a></div>
        </div>
      </section>
    </div>
  );
}
