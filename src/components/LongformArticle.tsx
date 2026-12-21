import React from "react";
import Link from "next/link";
import { responsiveImage } from "@/lib/responsiveImage";

/*
 * Long-form SEO article shared by service and local-area pages. Server-rendered, all text visible.
 * Content format: first line = H1. Sections come from "## " lines (or, without markers, short unpunctuated
 * lines); "### " lines are sub-headings; every other line is a paragraph that may hold [text](url) links.
 */

type Block = { kind: "p" | "h3"; text: string };
type Section = { id: string; heading: string; blocks: Block[] };
export type RelatedGroup = { title: string; links: { label: string; href: string }[] };

const plain = (text: string) => text.replace(/\[(.*?)\]\(.*?\)/g, "$1");
const slugify = (text: string) =>
  plain(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isHeadingLine = (line: string) => line.length < 100 && !line.endsWith(".") && !line.endsWith("?");

export function parseLinks(text: string) {
  return text.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
    const match = part.match(/\[(.*?)\]\((.*?)\)/);
    if (!match) return <React.Fragment key={i}>{part}</React.Fragment>;
    const [, label, url] = match;
    const cls = "font-semibold text-[#c2502c] underline decoration-[#ff7043]/40 underline-offset-4 hover:decoration-[#ff7043] transition-colors";
    return url.startsWith("/") ? (
      <Link key={i} href={url} className={cls}>{label}</Link>
    ) : (
      <a key={i} href={url} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
    );
  });
}

export function parseContent(content: string) {
  const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
  const marked = lines.some((l) => l.startsWith("## "));
  const title = plain(lines[0] ?? "");
  const intro: string[] = [];
  const sections: Section[] = [];
  for (const line of lines.slice(1)) {
    const current = sections[sections.length - 1];
    if (marked ? line.startsWith("## ") : isHeadingLine(line)) {
      const heading = plain(line.replace(/^## /, ""));
      sections.push({ id: slugify(heading), heading, blocks: [] });
    } else if (line.startsWith("### ")) {
      current?.blocks.push({ kind: "h3", text: line.slice(4) });
    } else if (current) current.blocks.push({ kind: "p", text: line });
    else intro.push(line);
  }
  return { title, intro, sections };
}

const h2Class = "font-primary text-[clamp(24px,3.4vw,36px)] leading-[1.15] tracking-tight text-balance";

interface Props {
  content: string;
  images?: string[];
  faqs?: { q: string; a: string }[];
  faqIntro?: string[];
  related?: RelatedGroup[];
  ctaTitle: string;
  phone?: string;
}

export default function LongformArticle({ content, images = [], faqs, faqIntro, related, ctaTitle, phone }: Props) {
  const { title, intro, sections } = parseContent(content);
  const [heroImage, ...extraImages] = images;
  // Spread the extra images evenly between sections.
  const imageEvery = Math.max(2, Math.floor(sections.length / (extraImages.length + 1)));
  const readMinutes = Math.max(1, Math.round(content.split(/\s+/).length / 230));

  const toc = (
    <ol className="space-y-1">
      {sections.map((s, i) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="group flex gap-3 rounded-lg px-3 py-2 text-[13px] leading-snug text-[#4a1c13]/65 hover:bg-[#4a1c13]/[0.04] hover:text-[#4a1c13] transition-colors"
          >
            <span className="shrink-0 tabular-nums text-[#ff7043]/70 group-hover:text-[#ff7043]">{String(i + 1).padStart(2, "0")}</span>
            <span>{s.heading}</span>
          </a>
        </li>
      ))}
      {faqs && faqs.length > 0 && (
        <li>
          <a href="#faqs" className="flex gap-3 rounded-lg px-3 py-2 text-[13px] leading-snug text-[#4a1c13]/65 hover:bg-[#4a1c13]/[0.04] hover:text-[#4a1c13] transition-colors">
            <span className="shrink-0 text-[#ff7043]/70">FAQ</span>
            <span>Frequently Asked Questions</span>
          </a>
        </li>
      )}
    </ol>
  );

  return (
    <main className="bg-[#f7f4ee] text-[#4a1c13] font-sans selection:bg-[#ff7043] selection:text-white pt-24 sm:pt-28 md:pt-32">
      {/* ── HEADER ── */}
      <header className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <h1 className="mt-4 sm:mt-6 font-primary text-[clamp(30px,6vw,64px)] leading-[1.05] tracking-tight text-balance">{title}</h1>
        <p className="mt-5 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[0.2em] font-bold text-[#4a1c13]/45">
          <span>{sections.length} sections</span>
          <span aria-hidden="true" className="w-6 h-px bg-[#ff7043]" />
          <span>{readMinutes} min read</span>
        </p>
      </header>

      {/* ── HERO IMAGE ── */}
      {heroImage && (
        <figure className="max-w-[1400px] mx-auto mt-10 sm:mt-14 px-0 sm:px-6 md:px-10">
          <div className="aspect-[4/3] sm:aspect-[16/8] md:aspect-[21/9] overflow-hidden sm:rounded-[2rem] shadow-sm bg-[#e9e3d8]">
            <img
              {...responsiveImage(heroImage, "min(100vw, 1400px)")}
              fetchPriority="high"
              alt={`${title} by Bright Arena Interiors`}
              className="w-full h-full object-cover"
            />
          </div>
        </figure>
      )}

      {/* ── INTRO ── */}
      {intro.length > 0 && (
        <section className="max-w-3xl mx-auto px-5 sm:px-8 mt-12 sm:mt-16">
          {intro.map((p, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-[19px] sm:text-[22px] leading-[1.6] text-[#4a1c13] first-letter:font-primary first-letter:text-[3.4em] first-letter:leading-[0.8] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#ff7043]"
                  : "mt-6 text-[16px] sm:text-[18px] leading-[1.85] text-[#4a1c13]/80"
              }
            >
              {parseLinks(p)}
            </p>
          ))}
        </section>
      )}

      {/* ── ARTICLE + TABLE OF CONTENTS ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-14 sm:mt-20 lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-8">
            <p className="px-3 mb-4 text-[10px] uppercase tracking-[0.25em] font-bold text-[#4a1c13]/45">On this page</p>
            {toc}
          </nav>
        </aside>

        <article className="max-w-3xl">
          <details className="lg:hidden mb-12 rounded-2xl border border-[#4a1c13]/10 bg-white/60">
            <summary className="flex items-center justify-between cursor-pointer list-none px-5 py-4 text-[11px] uppercase tracking-[0.2em] font-bold [&::-webkit-details-marker]:hidden">
              On this page
              <span aria-hidden="true" className="text-[#ff7043] text-lg leading-none">+</span>
            </summary>
            <div className="px-2 pb-4">{toc}</div>
          </details>

          {sections.map((s, i) => {
            const img = (i + 1) % imageEvery === 0 ? extraImages[(i + 1) / imageEvery - 1] : undefined;
            let firstPara = true;
            return (
              <React.Fragment key={s.id}>
                <section id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-[#4a1c13]/10 pt-10 sm:pt-12 pb-4">
                  <span className="block text-[11px] font-bold tracking-[0.25em] text-[#ff7043] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <h2 id={`${s.id}-h`} className={`mt-3 ${h2Class}`}>{s.heading}</h2>
                  <div className="mt-6 space-y-5">
                    {s.blocks.map((b, j) => {
                      if (b.kind === "h3") {
                        return (
                          <h3 key={j} className="pt-4 font-sans font-semibold text-[18px] sm:text-[20px] leading-snug text-[#4a1c13] flex items-center gap-3">
                            <span aria-hidden="true" className="w-5 h-px bg-[#ff7043]" />
                            {b.text}
                          </h3>
                        );
                      }
                      const lead = firstPara;
                      firstPara = false;
                      return (
                        <p
                          key={j}
                          className={lead ? "text-[17px] sm:text-[19px] leading-[1.8] text-[#4a1c13]/90" : "text-[16px] sm:text-[17px] leading-[1.85] text-[#4a1c13]/75"}
                        >
                          {parseLinks(b.text)}
                        </p>
                      );
                    })}
                  </div>
                </section>
                {img && (
                  <figure className="my-10 sm:my-14">
                    <div className="aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-2xl sm:rounded-3xl shadow-sm bg-[#e9e3d8]">
                      <img
                        {...responsiveImage(img, "(min-width: 1024px) 768px, 100vw")}
                        alt={`${s.heading} - Bright Arena Interiors`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 text-[12px] text-[#4a1c13]/50 italic">{s.heading}</figcaption>
                  </figure>
                )}
              </React.Fragment>
            );
          })}

          {/* ── FAQ ── */}
          {faqs && faqs.length > 0 && (
            <section id="faqs" aria-labelledby="faqs-h" className="scroll-mt-28 mt-16 sm:mt-20 rounded-3xl bg-white/70 border border-[#4a1c13]/10 p-6 sm:p-10">
              <span className="block text-[11px] font-bold tracking-[0.25em] text-[#ff7043] uppercase">FAQ</span>
              <h2 id="faqs-h" className={`mt-3 ${h2Class}`}>Frequently Asked Questions</h2>
              {faqIntro?.map((p, i) => (
                <p key={i} className="mt-4 text-[15px] sm:text-[17px] leading-[1.8] text-[#4a1c13]/75">{parseLinks(p)}</p>
              ))}
              <div className="mt-6 border-t border-[#4a1c13]/10">
                {faqs.map((faq, i) => (
                  <details key={faq.q} className="group border-b border-[#4a1c13]/10" open={i === 0}>
                    <summary className="flex items-start justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <h3 className="font-sans font-semibold text-[16px] sm:text-[18px] leading-snug">{faq.q}</h3>
                      <span aria-hidden="true" className="shrink-0 text-[#ff7043] text-2xl leading-none transition-transform duration-300 group-open:rotate-45">+</span>
                    </summary>
                    <div className="pb-6 pr-8 space-y-4">
                      {faq.a.split("\n").map((p, j) => (
                        <p key={j} className="text-[15px] sm:text-[17px] leading-[1.8] text-[#4a1c13]/75">{p}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* ── RELATED LINKS ── */}
          {related && related.length > 0 && (
            <nav aria-label="Related pages" className="mt-12 sm:mt-16 grid gap-8 sm:grid-cols-2">
              {related.map((group) => (
                <div key={group.title}>
                  <p className="text-[11px] font-bold tracking-[0.25em] text-[#ff7043] uppercase">{group.title}</p>
                  <ul className="mt-4 flex flex-wrap gap-2.5">
                    {group.links.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          className="inline-flex items-center rounded-full border border-[#4a1c13]/15 bg-white px-4 py-2 text-[13px] sm:text-sm text-[#4a1c13] hover:border-[#ff7043] hover:text-[#ff7043] transition-colors"
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}

          {/* ── CTA ── */}
          <section className="mt-12 sm:mt-16 mb-20 sm:mb-28 rounded-3xl bg-[#4a1c13] text-[#f7f4ee] p-8 sm:p-12 text-center">
            <h2 className="font-primary text-[clamp(24px,3.6vw,38px)] leading-[1.15]">{ctaTitle}</h2>
            <p className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-[#f7f4ee]/75 max-w-xl mx-auto">
              Share your floor plan, requirements and budget for a project-specific consultation and quote.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/contact/" className="rounded-full bg-[#ff7043] px-8 py-3.5 text-sm font-bold uppercase tracking-[0.15em] text-white hover:bg-[#ff8a65] transition-colors">
                Get a quote
              </Link>
              {phone && (
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="rounded-full border border-[#f7f4ee]/30 px-8 py-3.5 text-sm font-bold tracking-[0.1em] hover:border-[#ff7043] hover:text-[#ff7043] transition-colors">
                  {phone}
                </a>
              )}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
