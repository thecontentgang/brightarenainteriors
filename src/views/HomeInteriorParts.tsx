"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import TalkNowModal, { preloadProjectModal } from "@/components/LazyProjectModal";

/*
 * Interactive pieces of the home interior service page (HomeInteriorPage.tsx). Markup and class names follow
 * the page design in home-interior.css; all text is server-rendered and passed in as props.
 */

const reduceMotion = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Read more: first paragraph clamped to 3 lines, the rest expands below (all kept in the HTML) ── */
export function ReadMore({ first, rest = [], lede = false, className = "", style }: { first: ReactNode; rest?: ReactNode[]; lede?: boolean; className?: string; style?: CSSProperties }) {
  const [open, setOpen] = useState(false);
  // A single short paragraph needs no button: show it only when there is more text or the clamp cuts it.
  const [clamped, setClamped] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pRef = useRef<HTMLParagraphElement>(null);
  const id = useId();
  useEffect(() => {
    const p = pRef.current;
    if (!p || rest.length) return;
    const measure = () => setClamped(p.scrollHeight > p.clientHeight + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    return () => ro.disconnect();
  }, [rest.length]);
  const toggle = () => {
    setOpen(!open);
    // Closing a long block can leave the reader far below it: bring its top back into view.
    if (open && ref.current && ref.current.getBoundingClientRect().top < 90) ref.current.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
  };
  return (
    <div ref={ref} className={`rm ${open ? "open" : ""} ${className}`} style={style}>
      <div className="rm-fade"><p ref={pRef} className={lede ? "lede" : undefined}>{first}</p></div>
      {rest.length > 0 && <div className="rm-more" id={id}><div>{rest.map((p, i) => <p key={i}>{p}</p>)}</div></div>}
      {(rest.length > 0 || clamped || open) && (
        <button type="button" className="rm-btn" aria-expanded={open} aria-controls={rest.length ? id : undefined} onClick={toggle}>
          <i aria-hidden="true">+</i><span>{open ? "Read less" : "Read more"}</span>
        </button>
      )}
    </div>
  );
}

/* ── Tabs (homes strip and "choosing a designer" list) ── */
function useTabs(count: number) {
  const [sel, setSel] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => {
    setSel(i);
    const b = btns.current[i];
    const list = b?.closest("[role=tablist]");
    if (b && list && list.scrollWidth > list.clientWidth) b.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "nearest", inline: "center" });
  };
  const onKey = (i: number) => (e: KeyboardEvent) => {
    const n = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const t = (i + n + count) % count;
    btns.current[t]?.focus();
    pick(t);
  };
  return { sel, pick, onKey, btns };
}

type Tab = { label: string; content: ReactNode };

export function HomesTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const { sel, pick, onKey, btns } = useTabs(tabs.length);
  const id = useId();
  return (
    <>
      <div className="tabs" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={i} ref={(el) => { btns.current[i] = el; }} className="tab" role="tab" id={`${id}t${i}`} aria-selected={sel === i} aria-controls={`${id}p${i}`} tabIndex={sel === i ? 0 : -1} onClick={() => pick(i)} onKeyDown={onKey(i)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={i} className="panel" role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={sel !== i}>{t.content}</div>
      ))}
    </>
  );
}

export function ChooseTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const { sel, pick, onKey, btns } = useTabs(tabs.length);
  const id = useId();
  return (
    <div className="ch-grid">
      <ul className="ch-list" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <li key={i} role="presentation">
            <button ref={(el) => { btns.current[i] = el; }} role="tab" id={`${id}t${i}`} aria-selected={sel === i} aria-controls={`${id}p${i}`} tabIndex={sel === i ? 0 : -1} onClick={() => pick(i)} onKeyDown={onKey(i)}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span><b>{t.label}</b>
            </button>
          </li>
        ))}
      </ul>
      <div>
        {tabs.map((t, i) => (
          <div key={i} className="ch-panel" role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={sel !== i}>{t.content}</div>
        ))}
      </div>
    </div>
  );
}

/* ── FAQ accordion: one open at a time ── */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <div>
      {items.map((f, i) => (
        <div key={f.q} className={`fqi ${open === i ? "open" : ""}`}>
          <button type="button" aria-expanded={open === i} aria-controls={`${id}${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="n">{String(i + 1).padStart(2, "0")}</span><span className="q">{f.q}</span><span className="pl" aria-hidden="true">+</span>
          </button>
          <div className="a" id={`${id}${i}`}><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

/* ── Project gallery: horizontal snap rail with arrow buttons ── */
export function Gallery({ head, action, children }: { head: ReactNode; action: ReactNode; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: dir * Math.min(440, el.clientWidth * 0.8), behavior: reduceMotion() ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="wrap gal-hd" data-rv>
        {head}
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div className="gal-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Previous projects">&larr;</button>
            <button type="button" onClick={() => go(1)} aria-label="Next projects">&rarr;</button>
          </div>
          {action}
        </div>
      </div>
      <div className="gal" ref={rail} style={{ marginTop: 34 }}>{children}</div>
    </>
  );
}

/* ── Route finder: three questions, then a suggested route ── */
const QS: { q: string; opts: [string, string, string, string][] }[] = [
  { q: "What kind of home is it?", opts: [["2BHK apartment", "▢", "2BHK apartment", "Compact, fixed layout"], ["3BHK apartment", "▣", "3BHK apartment", "Family, guest and work zones"], ["Villa", "⌂", "Villa", "Larger rooms, varied ceilings"], ["Independent home", "▤", "Independent home", "More freedom, more coordination"]] },
  { q: "How much do you want done?", opts: [["Complete home (turnkey)", "◎", "The complete home", "Design, manufacturing, installation"], ["Selected rooms", "◐", "Selected rooms", "Kitchen, wardrobes, living or bedrooms"]] },
  { q: "What matters most to you?", opts: [["value", "₹", "Value for budget", "Spend where it matters"], ["premium", "✦", "A premium finish", "Detailing, materials, lighting"], ["custom", "✎", "Built around us", "Custom storage and furniture"], ["time", "◷", "Less hassle", "One team to coordinate"]] },
];
const ROUTES: Record<string, { t: string; x: string; read: string; tags: string[] }> = {
  value: { t: "Value-first interiors", x: "Focus investment on kitchens, wardrobes, electrical work and high-use surfaces, and simplify lower-priority decorative elements. A controlled palette, good lighting and strong storage can still look refined.", read: "#cost", tags: ["Prioritised spend", "Clear scope", "Itemised quotation"] },
  premium: { t: "Premium & luxury interiors", x: "Proportion, detailing, lighting, material coordination and execution quality matter more than expensive finishes alone. Restraint keeps a premium home composed rather than overloaded.", read: "#styles", tags: ["Layered lighting", "Custom furniture", "Careful detailing"] },
  custom: { t: "Customised interiors", x: "Custom wardrobes, kitchens and units can use awkward corners and irregular walls better than off-the-shelf products, as long as every custom element solves a real requirement.", read: "#styles", tags: ["Custom cabinetry", "Specialised storage", "Consistent materials"] },
  time: { t: "Turnkey, one coordinated team", x: "One project route from design development through execution, with materials, finishes, timelines, payment stages and exclusions documented upfront.", read: "#turnkey", tags: ["Single point of contact", "Defined stages", "Less coordination effort"] },
};

export function Finder() {
  const [ans, setAns] = useState<string[]>([]);
  const q = ans.length;
  const r = q === 3 ? ROUTES[ans[2]] : null;
  return (
    <div className="fd" data-rv>
      {r ? (
        <div className="fd-q fd-res on" aria-live="polite">
          <span className="eyebrow">Your suggested route</span>
          <h3 style={{ marginTop: 12 }}>{r.t} for your {ans[0].replace(" apartment", "")}</h3>
          <p style={{ margin: 0 }}>{r.x}</p>
          <div className="tagl">{[ans[0], ans[1], ...r.tags].map((t) => <span key={t}>{t}</span>)}</div>
          <div className="bn-cta">
            <button type="button" className="btn btn-bronze" data-talk>Get a quote for this <span className="ar" aria-hidden="true">&rarr;</span></button>
            <a className="btn btn-line" href={r.read}>Read more on this</a>
          </div>
          <button type="button" className="fd-restart" onClick={() => setAns([])}>↺ Start again</button>
        </div>
      ) : (
        <div className="fd-q on" key={q}>
          <div className="fd-top"><span>Question {q + 1} of 3</span><span className="fd-dots">{[0, 1, 2].map((i) => <i key={i} className={i <= q ? "on" : undefined} />)}</span></div>
          <h3>{QS[q].q}</h3>
          <div className="fd-opts">
            {QS[q].opts.map(([v, ic, l, s]) => (
              <button key={v} type="button" onClick={() => setAns([...ans, v])}><i aria-hidden="true">{ic}</i><span>{l}<small>{s}</small></span></button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Page effects: reveal on scroll, process line, active chip in the on-page nav, and the site's Talk Now
 * lead popup (the navbar's form) opened by any [data-talk] button on the page ── */
export function PageFx() {
  const [talk, setTalk] = useState(false);
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hi");
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-talk]")) { e.preventDefault(); setTalk(true); }
    };
    // Same intent preloading as the navbar trigger (talkNowIntent): fetch the popup before the click lands.
    const onIntent = (e: Event) => { if ((e.target as HTMLElement).closest?.("[data-talk]")) preloadProjectModal(); };
    root.addEventListener("click", onClick);
    root.addEventListener("pointerover", onIntent);
    root.addEventListener("pointerdown", onIntent);
    root.addEventListener("focusin", onIntent);
    // Scrolling down past the banner hides the site navbar (the section chips move up); scrolling up shows both.
    const html = document.documentElement;
    html.classList.add("hi-page");
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (Math.abs(y - lastY) < 6) return;
      html.classList.toggle("hi-nav-hidden", y > lastY && y > 400);
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    const off = () => {
      root.removeEventListener("click", onClick); root.removeEventListener("pointerover", onIntent); root.removeEventListener("pointerdown", onIntent); root.removeEventListener("focusin", onIntent);
      removeEventListener("scroll", onScroll); html.classList.remove("hi-page", "hi-nav-hidden");
    };
    if (!("IntersectionObserver" in window)) return off;
    // Elements already on screen show at once, so hiding the rest (.js) never flashes visible content.
    const rvEls = Array.from(root.querySelectorAll<HTMLElement>("[data-rv]"));
    rvEls.forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("in"); });
    root.classList.add("js");
    const rv = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rv.unobserve(en.target); } }), { threshold: 0.12 });
    rvEls.forEach((el) => { if (!el.classList.contains("in")) rv.observe(el); });

    const steps = root.querySelector(".steps");
    const so = new IntersectionObserver((es) => { if (es[0].isIntersecting) { steps?.classList.add("in"); so.disconnect(); } }, { threshold: 0.4 });
    if (steps) so.observe(steps);

    const chips = Array.from(root.querySelectorAll<HTMLAnchorElement>(".chipnav a"));
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      const a = chips.find((c) => c.hash === `#${en.target.id}`);
      if (!a) return;
      chips.forEach((c) => c.classList.toggle("on", c === a));
      const w = a.parentElement!;
      w.scrollTo({ left: a.offsetLeft - w.clientWidth / 2 + a.offsetWidth / 2, behavior: reduceMotion() ? "auto" : "smooth" });
    }), { rootMargin: "-45% 0px -50% 0px" });
    chips.forEach((c) => { const s = document.getElementById(c.hash.slice(1)); if (s) io.observe(s); });

    return () => { off(); rv.disconnect(); so.disconnect(); io.disconnect(); root.classList.remove("js"); };
  }, []);
  return <TalkNowModal isOpen={talk} onClose={() => setTalk(false)} />;
}
