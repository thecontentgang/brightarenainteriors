import type { ComponentProps, ReactNode } from "react";
import ImageCarousel from "./ImageCarousel";
import { Band, HERO_TOP } from "./ServiceShell";
import TrustedCommunities from "./TrustedCommunities";

interface Props {
  /** Place name in the orange tag, and the property types beside it. */
  tag: string;
  pill: string;
  h1: ReactNode;
  images: ComponentProps<typeof ImageCarousel>["images"];
  label: string;
  stats: { value: string; label: string }[];
  text: string;
  points: string[];
  /** The two buttons. */
  children: ReactNode;
}

/** Top of the service and local area pages: heading, photos, numbers, buttons and the client logos. */
export default function ServiceHero({ tag, pill, h1, images, label, stats, text, points, children }: Props) {
  return (
    <>
      {/* HERO. The top padding clears the fixed navbar; the image crops hide the photos' top right watermark. */}
      <Band className={HERO_TOP}>
        <section aria-labelledby="hero-h" className="mx-auto max-w-6xl px-4 text-center sm:px-8">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-white p-1.5 pr-2.5 text-[#4a1c13] text-[clamp(9px,2.8vw,11px)] font-semibold whitespace-nowrap sm:gap-2.5 sm:pr-4 sm:text-[13px]">
            <span className="rounded-full bg-[#ff7043] px-2 py-1.5 font-label text-[10px] font-normal uppercase leading-none tracking-[0.12em] lg:font-bold lg:tracking-[2px] text-white sm:px-3 sm:py-2">{tag}</span>
            {pill}
          </p>
          <h1 id="hero-h" className="mx-auto mt-5 sm:mt-7 max-w-5xl font-primary text-[clamp(32px,5vw,64px)] leading-[0.98] tracking-tight text-balance">
            {h1}
          </h1>
          <div className="mt-6 sm:mt-8">
            <ImageCarousel
              images={images}
              label={label}
              sizes="(min-width: 1152px) 1088px, 100vw"
              imgClassName="aspect-[4/3] object-left lg:aspect-[21/10] lg:object-bottom"
            />
          </div>
          <dl className="mt-6 grid grid-cols-4 divide-x divide-current/15 sm:mt-10">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 px-0.5 sm:gap-2">
                <dt className="text-[clamp(9px,2.8vw,14px)] leading-tight text-current/75">{s.label}</dt>
                <dd className="font-primary text-[clamp(24px,4vw,44px)] leading-none tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mx-auto mt-6 max-w-3xl text-lead leading-relaxed text-current/80 text-balance sm:mt-10">
            {text}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            {children}
          </div>
          <ul className="mt-8 flex justify-center gap-[clamp(8px,3vw,32px)] text-[clamp(9.5px,2.9vw,15px)] font-semibold whitespace-nowrap">
            {points.map((point) => (
              <li key={point} className="flex items-center gap-1 sm:gap-2.5">
                <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 rounded-full bg-[#ff7043] p-[3px] text-white sm:size-5 sm:p-1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {point}
              </li>
            ))}
          </ul>
        </section>
      </Band>

      <Band className="pt-0! [&_.font-secondary]:font-label [&_.font-secondary]:text-[10px] [&_.font-secondary]:font-normal lg:[&_.font-secondary]:leading-[15px] lg:[&_.font-secondary]:font-bold lg:[&_.font-secondary]:tracking-[2px] lg:[&_.font-secondary]:text-[#ff7043]">
        <TrustedCommunities />
      </Band>
    </>
  );
}
