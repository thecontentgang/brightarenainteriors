"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "framer-motion";

/** The drawing has seven looks; a stage shows the look of its own number unless it names another. */
type Stage = { name: string; note: string; look?: number };
type Scene = "living" | "office" | "shop";
type Fill = (color: string) => CSSProperties;

const STEP_MS = 1500;

/** What stands in the room, on a 1088x340 sheet whose floor starts at y 272. Fragments, so each part keeps its own fade. */
const SCENES: Record<Scene, { furniture: (fill: Fill) => ReactNode; fitted: ReactNode; sizes: ReactNode; glow: ReactNode; styled: ReactNode }> = {
  living: {
    furniture: (fill) => (
      <>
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
      </>
    ),
    fitted: (
      <>
        <ellipse cx="510" cy="306" rx="190" ry="17" fill="#f8f0e5" />
        <path d="M212 66H332M218 66C214 120 222 180 212 262H236C240 190 232 120 238 66M306 66C312 120 304 190 308 262H332C322 180 330 120 326 66" fill="#fffaf2" />
      </>
    ),
    sizes: <path d="M376 182H644M376 175V189M644 175V189M704 64H866M704 57V71M866 57V71M884 82V282M877 82H891M877 282H891M220 224H324M220 217V231M324 217V231M64 198H164M64 191V205M164 191V205" />,
    glow: <><circle cx="350" cy="140" r="92" /><circle cx="120" cy="124" r="92" /><ellipse cx="785" cy="110" rx="86" ry="40" /></>,
    styled: (
      <>
        <path d="M452 74H568V158H452Z" fill="#fffaf2" />
        <path d="M466 144C480 104 500 104 512 128S544 122 554 90" stroke="#bf4720" strokeWidth="2" />
        <circle cx="538" cy="96" r="8" fill="#ff7043" stroke="none" />
        <path d="M414 248 420 216 450 220 446 250ZM606 248 600 216 570 220 574 250Z" fill="#f3d9c4" />
        <path d="M722 126V106H730V126M734 126V102H741V126M745 126V108H752V126M806 126a10 14 0 0 1 20 0M732 204V178a10 10 0 0 1 20 0V204M808 204V168H814V204M818 204V162H825V204M829 204V172H835V204" fill="#fffaf2" />
        <path d="M494 296V284H512V296M536 296a8 5 0 0 1 16 0" fill="#fffaf2" />
        <path d="M680 270C668 240 660 226 664 206C676 218 682 236 682 262C682 232 688 208 702 196C704 220 694 246 686 270" fill="#7b8a63" />
        <path d="M670 268H696L692 292H674Z" fill="#fffaf2" />
      </>
    ),
  },
  // Two workstations, a glass meeting room, a storage unit and the reception desk.
  office: {
    furniture: (fill) => (
      <>
        <path d="M668 60H890V272H668ZM742 60V272M816 60V272" style={fill("#dfe9e6")} />
        <path d="M694 214H864V224H694Z" style={fill("#a56f50")} />
        <path d="M740 224V282M818 224V282M722 282H758M800 282H836M700 262V282M724 262V282M834 262V282M858 262V282" />
        <path d="M696 254H728V262H696ZM700 254V232a6 6 0 0 1 12 0V254ZM830 254H862V262H830ZM846 254V232a6 6 0 0 1 12 0V254Z" style={fill("#c9694a")} />
        <path d="M372 178H616V214H372Z" style={fill("#e3c3a4")} />
        <path d="M362 214H626V224H362Z" style={fill("#a56f50")} />
        <path d="M372 224V288M616 224V288M494 224V288" />
        <path d="M396 156H462V196H396ZM526 156H592V196H526Z" style={fill("#6b3326")} />
        <path d="M429 196V214M416 214H442M559 196V214M546 214H572" />
        <path d="M406 262V232a8 8 0 0 1 8-8H444a8 8 0 0 1 8 8V262ZM536 262V232a8 8 0 0 1 8-8H574a8 8 0 0 1 8 8V262Z" style={fill("#d67a59")} />
        <path d="M400 262H458V270H400ZM530 262H588V270H530Z" style={fill("#c9694a")} />
        <path d="M429 270V290M410 294 429 288 448 294M559 270V290M540 294 559 288 578 294" />
        <path d="M212 222H344V282H212Z" style={fill("#f6ebdc")} />
        <path d="M256 222V282M300 222V282M250 248V256M262 248V256M306 248V256" />
        <path d="M54 206H172V282H54Z" style={fill("#c9694a")} />
        <path d="M46 196H180V206H46Z" style={fill("#a56f50")} />
        <path d="M430 26V92M558 26V92M392 92H596V102H392Z" style={fill("#fbeed9")} />
      </>
    ),
    fitted: <path d="M340 292H650L676 322H314Z" fill="#f8f0e5" />,
    sizes: <path d="M362 140H626M362 133V147M626 133V147M668 48H890M668 41V55M890 41V55M904 60V272M897 60H911M897 272H911M212 212H344M212 205V219M344 205V219M46 186H180M46 179V193M180 179V193" />,
    glow: <><ellipse cx="494" cy="112" rx="150" ry="46" /><ellipse cx="779" cy="100" rx="96" ry="52" /><ellipse cx="113" cy="120" rx="80" ry="44" /></>,
    styled: (
      <>
        <path d="M406 166H452V186H406ZM536 166H582V186H536Z" fill="#ffd79a" />
        <path d="M744 112H814V152H744Z" fill="#fffaf2" />
        <path d="M754 142 768 130 780 136 804 120" stroke="#ff7043" strokeWidth="2" />
        <path d="M770 214V208H790V214M474 214V204H484V214M604 214V206H612V214M228 222V204H236V222M240 222V200H247V222M251 222V206H258V222" fill="#fffaf2" />
        <path d="M322 200C312 176 304 166 308 148C318 158 324 174 325 198C326 172 332 152 344 142C346 162 338 184 330 200" fill="#7b8a63" />
        <path d="M314 200H338L334 222H318Z" fill="#fffaf2" />
        <path d="M642 264C630 236 622 222 626 202C638 214 644 232 645 258C645 228 651 204 665 192C667 216 657 242 649 264" fill="#7b8a63" />
        <path d="M632 262H660L656 288H636Z" fill="#fffaf2" />
        <circle cx="113" cy="244" r="13" fill="#fffaf2" /><path d="M106 249 113 236 120 249" stroke="#bf4720" strokeWidth="2" />
      </>
    ),
  },
  // Two café tables, a display counter with shelves behind it, and a window bench.
  shop: {
    furniture: (fill) => (
      <>
        <path d="M676 74H872V198H676Z" style={fill("#f6ebdc")} />
        <path d="M676 114H872M676 154H872M741 74V198M807 74V198" />
        <path d="M660 214H888V282H660Z" style={fill("#c9694a")} />
        <path d="M650 204H898V214H650Z" style={fill("#a56f50")} />
        <path d="M674 168H794V204H674Z" style={fill("#dfe9e6")} />
        <path d="M674 186H794M714 168V204M754 168V204M717 226V270M774 226V270M831 226V270" />
        <path d="M826 204V180H862V204M844 180V170" style={fill("#6b3326")} />
        <path d="M396 222H484V230H396ZM548 222H636V230H548Z" style={fill("#a56f50")} />
        <path d="M440 230V288M420 292H460M592 230V288M572 292H612" />
        <path d="M356 250H392V258H356ZM498 250H534V258H498Z" style={fill("#d67a59")} />
        <path d="M358 250V206M360 258 356 292M388 258 392 292M500 250V206M502 258 498 292M530 258 534 292" />
        <path d="M208 244H336V282H208Z" style={fill("#e3c3a4")} />
        <path d="M208 236H336V244H208Z" style={fill("#d67a59")} />
        <path d="M700 26V46M774 26V46M848 26V46M682 60a18 16 0 0 1 36 0ZM756 60a18 16 0 0 1 36 0ZM830 60a18 16 0 0 1 36 0Z" style={fill("#fbeed9")} />
        <path d="M440 26V104M592 26V104M418 122a22 20 0 0 1 44 0ZM570 122a22 20 0 0 1 44 0Z" style={fill("#c9694a")} />
        <path d="M56 226H168V282H56ZM56 190H168V226H56Z" style={fill("#e3c3a4")} />
      </>
    ),
    fitted: <path d="M204 60H340L352 92H192ZM231 60 224 92M258 60 256 92M286 60 288 92M313 60 320 92" fill="#fffaf2" />,
    sizes: <path d="M650 306H898M650 299V313M898 299V313M912 74V282M905 74H919M905 282H919M396 196H484M396 189V203M484 189V203M548 196H636M548 189V203M636 189V203M208 222H336M208 215V229M336 215V229" />,
    glow: <><circle cx="440" cy="134" r="78" /><circle cx="592" cy="134" r="78" /><ellipse cx="774" cy="78" rx="130" ry="44" /></>,
    styled: (
      <>
        <path d="M470 58H562V96H470Z" fill="#bf4720" />
        <path d="M484 84C490 66 498 66 503 77S516 86 522 74 540 66 548 80" stroke="#fffaf2" strokeWidth="2.5" />
        <path d="M688 114V96H700V114M706 114V90H718V114M752 114V98H766V114M772 114V92H784V114M818 114V96H830V114M836 114V90H850V114M688 154V136H704V154M710 154V130H722V154M754 154V134H764V154M770 154V138H788V154M820 154V132H832V154M838 154V138H854V154" fill="#ffb199" />
        <path d="M682 186a9 8 0 0 1 18 0M722 186a9 8 0 0 1 18 0M762 186a9 8 0 0 1 18 0M682 204a9 8 0 0 1 18 0M722 204a9 8 0 0 1 18 0M762 204a9 8 0 0 1 18 0" fill="#ffd79a" />
        <path d="M418 222V212H430V222M450 222V212H462V222M570 222V212H582V222M602 222V212H614V222" fill="#fffaf2" />
        <path d="M222 236V218H250V236ZM292 236V218H320V236Z" fill="#f3d9c4" />
      </>
    ),
  },
};

/**
 * One room, drawn at each stage: measured shell, dashed layout, drawn design, materials, dimensions, fitted, lights on.
 * Phones show the middle 63% of it, so nothing essential sits near the left or right edge.
 */
function Room({ scene, look: stage, label }: { scene: Scene; look: number; label: string }) {
  const { furniture, fitted, sizes, glow, styled } = SCENES[scene];
  const show = (on: boolean) => ({ opacity: on ? 1 : 0, transition: "opacity 600ms ease" });
  const fill: Fill = (color) => ({ fill: color, fillOpacity: stage >= 4 ? 1 : 0, transition: "fill-opacity 700ms ease" });
  return (
    <svg
      viewBox="0 0 1088 340"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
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
        {fitted}
      </g>

      {/* Furniture: dashed as a layout, solid once designed */}
      <g style={show(stage >= 2)} strokeDasharray={stage === 2 ? "5 5" : undefined}>
        {furniture(fill)}
      </g>

      {/* Consultation: the site is measured */}
      <g stroke="#bf4720" style={show(stage === 1)}>
        <path d="M212 306H876M212 298V314M876 298V314M900 36V262M892 36H908M892 262H908" />
      </g>
      {/* Space planning: how people walk through */}
      <path d="M960 306C860 334 700 330 660 312S480 326 400 322 290 306 268 300M280 296 266 300 276 310" stroke="#ff7043" strokeWidth="2" strokeDasharray="2 7" style={show(stage === 2)} />
      {/* Execution planning: every piece gets its dimensions */}
      <g stroke="#bf4720" style={show(stage === 5)}>
        {sizes}
      </g>

      {/* Handover: styled, with the lights on */}
      <g style={show(stage >= 7)}>
        <g stroke="none" fill="url(#lamp-glow)">{glow}</g>
        <path d="M0 32H1088" stroke="#ffb35c" strokeWidth="4" />
        {styled}
      </g>
    </svg>
  );
}

/** "How it works": while in view the drawing builds itself stage by stage, over and over; pressing a stage jumps to it. */
export default function ProcessStages({ heading, text, scene, stages }: { heading: ReactNode; text: string; scene: Scene; stages: Stage[] }) {
  const last = stages.length;
  const [stage, setStage] = useState(1);
  const drawing = useRef<HTMLDivElement>(null);
  const inView = useInView(drawing, { amount: 0.6 });

  useEffect(() => {
    if (!inView) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    // The finished room stays a little longer before it starts again.
    const timer = setTimeout(() => setStage((stage % last) + 1), stage === last ? STEP_MS * 2 : STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, last, stage]);

  return (
    <section id="process" aria-labelledby="process-h" className="mx-auto mt-16 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="text-center">
        <h2 id="process-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
        <p className="mt-1.5 text-[clamp(11.5px,3.4vw,13px)] text-current/75 sm:mt-3 sm:text-[16px]">{text}</p>
      </div>

      <div ref={drawing} className="mt-3.5 sm:mt-8"><Room scene={scene} look={stages[stage - 1].look ?? stage} label={`Drawing of the space at stage ${stage} of ${last}: ${stages[stage - 1].name}`} /></div>

      <ol className="mt-2 lg:mt-5 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:gap-x-3">
        {stages.map((s, i) => {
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
