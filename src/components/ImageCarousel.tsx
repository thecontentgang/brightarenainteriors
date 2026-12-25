"use client";

import { useEffect, useRef, useState } from "react";
import { responsiveImage } from "@/lib/responsiveImage";

/**
 * Auto-playing, swipeable image carousel on native scroll-snap. The active progress line's CSS animation is
 * the timer: it pauses on hover or keyboard focus, and never runs under reduced motion.
 * Endless loop: the first two images are repeated at the end of the strip, and reaching either end of the
 * strip moves it instantly to the same image's other copy. Needs at least two images.
 */
export default function ImageCarousel({ images, label, sizes, imgClassName }: { images: { src: string; alt: string; crop?: string }[]; label: string; sizes: string; imgClassName: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const count = images.length;
  const slides = [...images, ...images.slice(0, 2)];

  const slideWidth = (el: HTMLElement) => el.scrollWidth / slides.length;
  const position = (el: HTMLElement) => Math.round(el.scrollLeft / slideWidth(el));

  const loop = () => {
    const el = track.current;
    if (!el) return;
    if (el.scrollLeft < 1) el.scrollTo({ left: count * slideWidth(el), behavior: "instant" });
    else if (el.scrollLeft + el.clientWidth > el.scrollWidth - 1) el.scrollTo({ left: slideWidth(el), behavior: "instant" });
    setActive(position(el) % count);
  };
  useEffect(loop, []); // eslint-disable-line react-hooks/exhaustive-deps -- start on the repeated first image, so swiping back works at once

  const next = () => {
    const el = track.current;
    if (el) el.scrollTo({ left: (position(el) + 1) * slideWidth(el) });
  };
  const show = (i: number) => {
    const el = track.current;
    if (!el) return;
    const from = position(el);
    const to = i < 2 && Math.abs(i + count - from) < Math.abs(i - from) ? i + count : i;
    el.scrollTo({ left: to * slideWidth(el) });
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} className="group/carousel">
      <div className="relative">
        <div
          ref={track}
          tabIndex={0}
          role="group"
          aria-label={`${label}: photos`}
          onScroll={loop}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl [scrollbar-width:none] motion-reduce:scroll-auto sm:rounded-[28px] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((image, i) => (
            <div key={i} className="w-full shrink-0 snap-start overflow-hidden">
            <img
              {...responsiveImage(image.src, sizes)}
              alt={i < count ? image.alt : ""}
              decoding="sync"
              fetchPriority={i % count === 0 ? "high" : "low"}
              className={`w-full object-cover ${imgClassName} ${image.crop ?? ""}`}
            />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-1 sm:pb-3">
          {images.map((image, i) => (
            <button key={image.src} type="button" aria-label={`Show photo ${i + 1} of ${images.length}`} aria-current={i === active} onClick={() => show(i)} className="pointer-events-auto grid h-8 w-15 cursor-pointer place-items-center px-[3px] focus-visible:outline-2 focus-visible:outline-white">
              <span className="block h-[2px] w-full overflow-hidden rounded-full bg-white/50 shadow-[0_0_4px_rgb(0_0_0/0.7)]">
                {i < active && <span className="block h-full bg-white" />}
                {i === active && (
                  <span
                    onAnimationEnd={next}
                    className="block h-full origin-left animate-carousel-progress bg-white group-hover/carousel:[animation-play-state:paused] group-has-[:focus-visible]/carousel:[animation-play-state:paused] motion-reduce:animate-none"
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
