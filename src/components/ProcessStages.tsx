"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const STAGES = [
  { name: "Consultation", note: "Site understanding" },
  { name: "Space planning", note: "Layout & circulation" },
  { name: "Design development", note: "Direction approved" },
  { name: "Material selection", note: "Finishes & hardware" },
  { name: "Execution planning", note: "Detailed specs" },
  { name: "Production & installation", note: "Coordinated trades" },
  { name: "Inspection & handover", note: "Every detail reviewed" },
];
const LAST = STAGES.length;
const STEP_MS = 1500;

/**
 * One room, drawn at each stage: measured shell, dashed layout, drawn design, materials, dimensions, fitted, lights on.
 * Phones show the middle 63% of it, so nothing essential sits near the left or right edge.
 */
function Room({ stage }: { stage: number }) {
  const show = (on: boolean) => ({ opacity: on ? 1 : 0, transition: "opacity 600ms ease" });
  const fill = (color: string, from = 4) => ({ fill: color, fillOpacity: stage >= from ? 1 : 0, transition: "fill-opacity 700ms ease" });
  return (
    <svg
      viewBox="0 0 1088 340"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Drawing of a living room at stage ${stage} of ${LAST}: ${STAGES[stage - 1].name}`}
      className="h-[150px] w-full will-change-transform rounded-2xl bg-white text-[#4a1c13] sm:h-[260px] lg:h-[330px] lg:rounded-3xl [&_*]:[vector-effect:non-scaling-stroke]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id="paper-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="#4a1c13" strokeOpacity=".1" strokeWidth="1" /></pattern>
        <radialGradient id="lamp-glow"><stop offset="0" stopColor="#ffd79a" stopOpacity=".95" /><stop offset="1" stopColor="#ffd79a" stopOpacity="0" /></radialGradient>
      </defs>

      {/* Shell */}
      <rect width="1088" height="340" fill="url(#paper-grid)" stroke="none" style={show(stage < 6)} />
      <rect width="1088" height="272" stroke="none" style={fill("#f1e5d5")} />
      <rect y="272" width="1088" height="68" stroke="none" style={fill("#d8b898")} />
      <path d="M0 26H1088M0 272H1088" />
      <g style={show(stage >= 6)} strokeOpacity=".28">
        <path d="M370 26V272M430 26V272M490 26V272M550 26V272M610 26V272M670 26V272" />
        <path d="M0 295H1088M0 318H1088M140 272V295M420 295V318M690 272V295M930 295V318" />
      </g>
      <rect x="220" y="74" width="104" height="132" style={fill("#dfe9e6")} />
      <path d="M272 74V206M220 140H324M212 206H332" />
      <rect x="938" y="92" width="88" height="180" style={fill("#8d5a41")} />
      <circle cx="952" cy="186" r="3.5" />

      {/* Fitted on site */}
      <g style={show(stage >= 6)}>
        <ellipse cx="510" cy="306" rx="190" ry="17" fill="#f8f0e5" />
        <path d="M212 66H332M218 66C214 120 222 180 212 262H236C240 190 232 120 238 66M306 66C312 120 304 190 308 262H332C322 180 330 120 326 66" fill="#fffaf2" />
      </g>

      {/* Furniture: dashed as a layout, solid once designed */}
      <g style={show(stage >= 2)} strokeDasharray={stage === 2 ? "5 5" : undefined}>
        <path d="M392 282V214a14 14 0 0 1 14-14H614a14 14 0 0 1 14 14V282Z" style={fill("#c9694a")} />
        <path d="M376 282V236a12 12 0 0 1 24 0V250H620V236a12 12 0 0 1 24 0V282Z" style={fill("#d67a59")} />
        <path d="M510 200V250M384 282V292M636 282V292" />
        <path d="M452 296H568M466 296V316M554 296V316" />
        <path d="M704 82H866V282H704Z" style={fill("#a56f50")} />
        <path d="M716 94H854V126H716ZM716 138H782V204H716ZM794 138H854V204H794Z" style={fill("#f6ebdc")} />
        <path d="M704 216H866M785 216V282M776 244V254M794 244V254" />
        <path d="M64 282V226a12 12 0 0 1 12-12H152a12 12 0 0 1 12 12V282ZM64 250H164M72 282V292M156 282V292" style={fill("#e3c3a4")} />
        <path d="M350 282V150M338 282H362M330 150 338 120H362L370 150Z" style={fill("#fbeed9")} />
        <path d="M120 26V90M94 116a26 26 0 0 1 52 0Z" style={fill("#c9694a")} />
      </g>

      {/* Consultation: the site is measured */}
      <g stroke="#bf4720" style={show(stage === 1)}>
        <path d="M212 306H876M212 298V314M876 298V314M900 36V262M892 36H908M892 262H908" />
      </g>
      {/* Space planning: how people walk through */}
      <path d="M960 306C860 334 700 330 660 312S480 326 400 322 290 306 268 300M280 296 266 300 276 310" stroke="#ff7043" strokeWidth="2" strokeDasharray="2 7" style={show(stage === 2)} />
      {/* Execution planning: every piece gets its dimensions */}
      <g stroke="#bf4720" style={show(stage === 5)}>
        <path d="M376 182H644M376 175V189M644 175V189M704 64H866M704 57V71M866 57V71M884 82V282M877 82H891M877 282H891M220 224H324M220 217V231M324 217V231M64 198H164M64 191V205M164 191V205" />
      </g>

      {/* Handover: styled, with the lights on */}
      <g style={show(stage >= 7)}>
        <g stroke="none" fill="url(#lamp-glow)"><circle cx="350" cy="140" r="92" /><circle cx="120" cy="124" r="92" /><ellipse cx="785" cy="110" rx="86" ry="40" /></g>
        <path d="M0 32H1088" stroke="#ffb35c" strokeWidth="4" />
        <path d="M452 74H568V158H452Z" fill="#fffaf2" />
        <path d="M466 144C480 104 500 104 512 128S544 122 554 90" stroke="#bf4720" strokeWidth="2" />
        <circle cx="538" cy="96" r="8" fill="#ff7043" stroke="none" />
        <path d="M414 248 420 216 450 220 446 250ZM606 248 600 216 570 220 574 250Z" fill="#f3d9c4" />
        <path d="M722 126V106H730V126M734 126V102H741V126M745 126V108H752V126M806 126a10 14 0 0 1 20 0M732 204V178a10 10 0 0 1 20 0V204M808 204V168H814V204M818 204V162H825V204M829 204V172H835V204" fill="#fffaf2" />
        <path d="M494 296V284H512V296M536 296a8 5 0 0 1 16 0" fill="#fffaf2" />
        <path d="M680 270C668 240 660 226 664 206C676 218 682 236 682 262C682 232 688 208 702 196C704 220 694 246 686 270" fill="#7b8a63" />
        <path d="M670 268H696L692 292H674Z" fill="#fffaf2" />
      </g>
    </svg>
  );
}

/** "How it works": while in view the drawing builds itself stage by stage, over and over; pressing a stage jumps to it. */
export default function ProcessStages() {
  const [stage, setStage] = useState(1);
  const drawing = useRef<HTMLDivElement>(null);
  const inView = useInView(drawing, { amount: 0.6 });

  useEffect(() => {
    if (!inView) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    // The finished room stays a little longer before it starts again.
    const timer = setTimeout(() => setStage((stage % LAST) + 1), stage === LAST ? STEP_MS * 2 : STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, stage]);

  return (
    <section id="process" aria-labelledby="process-h" className="mx-auto mt-16 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <p className="text-[13px] font-semibold text-(--accent) sm:text-[15px]">How it works</p>
        <h2 id="process-h" className="mt-0.5 font-primary text-heading leading-[1.1] tracking-tight text-balance sm:mt-2 sm:leading-[1.05]">From first meeting <em>to handover</em></h2>
        <p className="mt-1.5 text-[clamp(11.5px,3.4vw,13px)] text-current/75 sm:mt-3 sm:text-[16px]">Seven clear stages, so every decision stays connected.</p>
      </div>

      <div ref={drawing} className="mt-3.5 sm:mt-8"><Room stage={stage} /></div>

      <ol className="mt-2 lg:mt-5 lg:grid lg:grid-cols-7 lg:gap-x-3">
        {STAGES.map((s, i) => {
          const n = i + 1;
          return (
            <li key={s.name} className="border-b border-current/10 last:border-0 lg:border-0">
              <button
                type="button"
                aria-current={n === stage ? "step" : undefined}
                onClick={() => setStage(n)}
                className={`grid min-h-9 w-full cursor-pointer grid-cols-[26px_1fr_auto] items-center gap-2 text-left transition-opacity duration-500 hover:opacity-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--accent) motion-reduce:transition-none sm:min-h-11 lg:flex lg:h-full lg:flex-col lg:items-stretch lg:gap-0 lg:pb-2 ${n <= stage ? "" : "opacity-70"}`}
              >
                <span aria-hidden="true" className="hidden h-0.5 shrink-0 overflow-hidden rounded-full bg-current/12 lg:block">
                  <span className={`block h-full origin-left bg-[#ff7043] transition-transform duration-500 motion-reduce:transition-none ${n <= stage ? "" : "scale-x-0"}`} />
                </span>
                <span className={`grid size-6.5 place-items-center rounded-full text-[13px] leading-none font-semibold transition-colors duration-300 lg:mt-4 lg:size-10 lg:text-[17px] ${n === stage ? "relative bg-[#ff7043] text-[#4a1c13] before:absolute before:inset-0 before:animate-stage-glow before:rounded-full before:shadow-[0_0_0_6px_rgb(255_112_67/0.3),0_0_30px_10px_rgb(255_112_67/0.85)]" : "border border-current/30"}`}>{n}</span>
                <span className={`text-[13.5px] leading-tight sm:text-[16px] lg:mt-3 lg:block lg:text-[15px] ${n === stage ? "font-semibold" : "font-medium"}`}>{s.name}</span>
                <span className="text-[11.5px] text-current/75 sm:text-[14px] lg:mt-1 lg:block lg:text-[13px]">{s.note}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
