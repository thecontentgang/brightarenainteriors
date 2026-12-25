"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { responsiveImage } from "@/lib/responsiveImage";
import { lockPageScroll } from "@/lib/scrollLock";

const VIDEOS = [
  { name: "Somi Reddy", home: "Luxury home transformation", image: "somi-reddy", youtubeId: "aZq2QRwiYsE" },
  { name: "Anjani & Praveen", home: "Creative & cozy residence", image: "anjani-praveen", youtubeId: "ztyqShdYSEY", wide: true },
  { name: "Haseeb Mohammed", home: "Modern 3BHK flat", image: "haseeb-mohammed", youtubeId: "fc27D9buInM", wide: true },
  { name: "Naga Sreenu", home: "Elegant home design", image: "naga-sreenu", youtubeId: "K38FUJ3IPhQ" },
  { name: "Hema & Ramu", home: "3BHK concept to reality", image: "hema-ramu", youtubeId: "Dhx2CLR350Y" },
  { name: "Gouthami & Naz", home: "Seamless 3BHK interiors", image: "gouthami-naz", youtubeId: "_NQ_TWdarSk" },
];

const REVIEWS = [
  { name: "Rajesh Shankar Pandey", stars: 5, text: "I’ll admit I was a bit skeptical at first, but the 3D renders matched the final outcome perfectly! The quality of the materials they used is top-notch. I couldn’t be happier." },
  { name: "Ashrita Patro", stars: 4, photo: "/review2.png", text: "I turned to Bright Arena Interiors for help with my home’s color scheme, and they delivered beautifully! They selected colors that flow seamlessly from room to room, creating a cohesive and calming atmosphere throughout my house." },
  { name: "Kavya Ketha", stars: 5, photo: "/review1.png", text: "Mind-blowing! I’ve never seen this type of interior work before." },
];

const rail = "flex snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:grid lg:overflow-visible";

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0 sm:size-6" role="img" aria-label="Google review">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

/** "Client stories": six video testimonials that play in a dialog, and an endless row of Google reviews. */
export default function ClientStories() {
  const [playing, setPlaying] = useState<(typeof VIDEOS)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!playing) return;
    dialog.current?.showModal();
    return lockPageScroll();
  }, [playing]);

  return (
    <section id="stories" aria-labelledby="stories-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] sm:mt-24">
      <div className="px-4 text-center sm:px-8">
        <p className="text-[13px] font-semibold text-[#bf4720] sm:text-[15px]">Client stories</p>
        <h2 id="stories-h" className="mt-0.5 font-primary text-[clamp(15px,4.8vw,32px)] leading-[1.1] tracking-tight sm:mt-2 sm:text-heading sm:leading-[1.05]">Hear it from Hyderabad homeowners</h2>
      </div>

      <ul className={`mt-4 gap-2.5 sm:mt-9 sm:gap-4 lg:grid-cols-6 ${rail}`}>
        {VIDEOS.map((v) => (
          <li key={v.name} className="w-[42vw] max-w-[190px] shrink-0 snap-start lg:w-auto">
            <button type="button" onClick={() => setPlaying(v)} aria-label={`Play video: ${v.name}, ${v.home}`} className="group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bf4720]">
              <span className="relative block aspect-[3/4] overflow-hidden rounded-2xl">
                <img {...responsiveImage(`/testimonials/${v.image}.webp`, "190px")} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 grid size-9 place-items-center rounded-full bg-white text-[#bf4720] transition-colors group-hover:bg-[#ff7043] group-hover:text-white sm:size-10">
                  <svg viewBox="0 0 24 24" className="ml-0.5 size-4" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z" /></svg>
                </span>
              </span>
              <span className="mt-2 block text-[13.5px] leading-tight font-semibold sm:text-[15px]">{v.name}</span>
              <span className="mt-0.5 block text-[12px] leading-tight text-[#4a1c13]/75 sm:text-[13px]">{v.home}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="group mt-5 overflow-hidden sm:mt-12 sm:[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <ul className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] motion-reduce:animate-none">
          {/* Four times: the loop moves half the row, and half must be wider than the page. */}
          {[...REVIEWS, ...REVIEWS, ...REVIEWS, ...REVIEWS].map((r, i) => {
            const repeat = i >= REVIEWS.length;
            return (
              <li key={i} aria-hidden={repeat || undefined} className={`mr-3 w-[290px] shrink-0 rounded-2xl bg-white p-4 sm:mr-5 sm:w-[380px] sm:rounded-3xl sm:p-7 ${repeat ? "motion-reduce:hidden" : ""}`}>
                <div className="flex items-center gap-3">
                  {r.photo
                    ? <img {...responsiveImage(r.photo, "44px")} alt="" loading="lazy" decoding="async" className="size-10 rounded-full object-cover sm:size-11" />
                    : <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-[#4a1c13] text-[17px] font-medium text-white sm:size-11">{r.name[0]}</span>}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] leading-tight font-semibold sm:text-[16px]">{r.name}</p>
                    <div role="img" aria-label={`${r.stars} out of 5 stars`} className="mt-1 flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <svg key={n} viewBox="0 0 24 24" className={`size-3.5 sm:size-4 ${n <= r.stars ? "text-[#fbbc04]" : "text-[#dadce0]"}`} fill="currentColor" aria-hidden="true"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                      ))}
                    </div>
                  </div>
                  <GoogleLogo />
                </div>
                <blockquote className="mt-3 text-[13px] leading-normal text-[#4a1c13]/85 sm:mt-4 sm:text-[15px] sm:leading-relaxed">{r.text}</blockquote>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-2 text-center sm:mt-8">
        <Link href="/testimonials/" className="inline-flex min-h-11 items-center text-[13px] font-semibold underline decoration-[#ff7043] decoration-2 underline-offset-[5px] transition-colors hover:text-[#bf4720] focus-visible:outline-2 focus-visible:outline-[#bf4720] sm:text-[15px]">All stories</Link>
      </p>

      <dialog
        ref={dialog}
        aria-label={playing ? `Video: ${playing.name}` : undefined}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className={`m-auto max-w-none overflow-visible bg-transparent backdrop:bg-[#1d0a06]/85 ${playing?.wide ? "aspect-video w-[min(92vw,960px)]" : "aspect-[9/16] h-[min(80dvh,163vw)]"}`}
      >
        {playing && (
          <>
            {/* First in the dialog so it takes focus: inside the player, Escape would never reach the dialog. */}
            <button type="button" onClick={() => dialog.current?.close()} className="absolute right-0 bottom-full mb-1 min-h-11 cursor-pointer px-2 text-[15px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-white">Close</button>
            <iframe title={`${playing.name}, client story`} src={`https://www.youtube-nocookie.com/embed/${playing.youtubeId}?autoplay=1&rel=0&playsinline=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="size-full rounded-2xl bg-black" />
          </>
        )}
      </dialog>
    </section>
  );
}
