"use client";

import { useState, type ReactNode } from "react";
import { responsiveImage } from "@/lib/responsiveImage";
import TalkNowButton from "./TalkNowButton";

const LABEL = "absolute bottom-2.5 rounded-[10px] bg-[#f7f4ee] px-2.5 py-1 text-[12px] font-medium leading-tight sm:bottom-4 sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-[15px]";

/** Sample living and dining plan, in the same 10:7 frame as the photo. */
const Plan = () => (
  <svg viewBox="0 0 600 420" className="size-full bg-[#fbf8f2]" fill="none" stroke="#4a1c13" aria-hidden="true">
    <path d="M22 22H578V398H22Z" strokeWidth="10" />
    <path d="M370 22V160M370 222V398" strokeWidth="6" />
    <path d="M370 222A62 62 0 0 1 432 160" strokeDasharray="4 4" />
    <path d="M370 160H432" strokeWidth="1.5" />
    <g strokeWidth="2">
      <rect x="70" y="48" width="210" height="74" rx="14" />
      <path d="M70 76H280M140 76V122M210 76V122" strokeWidth="1.2" />
      <rect x="122" y="172" width="106" height="60" rx="30" />
      <rect x="56" y="150" width="244" height="126" rx="6" strokeWidth="1" strokeDasharray="6 5" />
      <path d="M64 308H300V342H64ZM142 308V342M222 308V342" />
      <path d="M396 44H556V140H526V74H396Z" />
      <circle cx="474" cy="296" r="46" />
      <path d="M458 226H490V242H458ZM458 350H490V366H458ZM404 280H420V312H404ZM528 280H544V312H528Z" strokeWidth="1.5" />
    </g>
    <g stroke="none" fill="#a63c19" fontSize="13" fontWeight="600" textAnchor="middle" className="font-label">
      <text x="175" y="142">Sofa</text>
      <text x="175" y="207">Coffee table</text>
      <text x="182" y="298">TV unit</text>
      <text x="474" y="301">Dining</text>
      <text x="460" y="100">Kitchen</text>
    </g>
  </svg>
);

/** "See it before it is built": drag across the frame to wipe between a 2D plan and a 3D view. */
export default function PlanCompare({ heading, text, steps, image }: { heading: ReactNode; text: string; steps: string[]; image: { src: string; alt: string; crop: string } }) {
  const [split, setSplit] = useState(50);
  return (
    <section id="plan" aria-labelledby="plan-h" className="mx-auto max-w-6xl scroll-mt-[86px] px-4 sm:px-8">
      <div className="grid rounded-3xl bg-[#4a1c13] px-5 py-7 text-[#f7f4ee] [--em:#ff7043] sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14 lg:rounded-[32px] lg:pl-14">
      <div className="text-center lg:self-end lg:text-left">
        <h2 id="plan-h" className="font-primary text-heading leading-[1.1] tracking-tight text-balance sm:leading-[1.05]">{heading}</h2>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-normal text-current/85 text-balance sm:mt-4 sm:text-[16px] sm:leading-[1.7] lg:mx-0 lg:text-pretty">{text}</p>
        <ol className="mt-4 flex justify-center gap-x-4 text-[12.5px] font-semibold whitespace-nowrap sm:mt-7 sm:gap-x-7 sm:text-[15px] lg:justify-start">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-1.5 sm:gap-2.5">
              <span className="grid size-5.5 place-items-center rounded-full bg-[#ff7043] text-[11.5px] leading-none text-[#4a1c13] sm:size-7 sm:text-[14px]">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="relative mt-5 aspect-[10/7] overflow-hidden rounded-2xl text-[#4a1c13] sm:mt-9 sm:rounded-3xl lg:row-span-2 lg:mt-0">
        <img {...responsiveImage(image.src, "(min-width: 1024px) 860px, 130vw")} alt={image.alt} loading="lazy" decoding="async" className={`absolute inset-0 size-full object-cover ${image.crop}`} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Plan />
        </div>
        <span className={`${LABEL} left-2.5 sm:left-4`}>2D plan</span>
        <span className={`${LABEL} right-2.5 sm:right-4`}>3D view</span>
        {/* The whole frame is the slider, so a drag can start anywhere and the arrow keys work. */}
        <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare the 2D plan with the 3D view" aria-valuetext={`${split}% 2D plan`} className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y appearance-none opacity-0" />
        <span aria-hidden="true" style={{ left: `${split}%` }} className="pointer-events-none absolute inset-y-0 -ml-px grid w-0.5 place-items-center bg-[#ff7043] outline-offset-2 peer-focus-visible:outline-2 peer-focus-visible:outline-white">
          <span className="grid size-11 place-items-center rounded-full bg-[#ff7043] text-white shadow-lg sm:size-13">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" /></svg>
          </span>
        </span>
      </div>

      <div className="mt-5 text-center sm:mt-8 lg:text-left">
        <TalkNowButton className="btn btn-accent">Get my 2D/3D plan</TalkNowButton>
      </div>
      </div>
    </section>
  );
}
