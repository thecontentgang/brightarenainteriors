import { responsiveImage } from "@/lib/responsiveImage";
import { trustedLogos } from "@/views/data/trustedLogos";

const logoName = (src: string) => src.split("/").pop()!.replace(/\.[^.]+$/, "").split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

/** Scrolling row of client community logos, shared by the service pages. Logos live in views/data/trustedLogos.ts. */
export default function TrustedCommunities({ className = "" }: { className?: string }) {
  return (
    <section aria-label="Trusted communities" className={`overflow-hidden ${className}`}>
      {/* A div, because landing.css restyles every <p> inside the landing pages. */}
      <div className="px-4 text-center font-secondary text-[11px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-balance sm:text-[12px] text-[#7a5b53]">
        Trusted in 30+ premium Hyderabad communities
      </div>
      <div className="group mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-reduce:overflow-x-auto">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {/* The list twice, for a seamless loop */}
          {[...trustedLogos, ...trustedLogos].map((src, i) => {
            const repeat = i >= trustedLogos.length;
            return (
              <div key={i} aria-hidden={repeat || undefined} className={`mr-3 grid h-[66px] w-[112px] shrink-0 place-items-center rounded-2xl border border-[#ece2d0] bg-white p-3 sm:mr-4 sm:h-[84px] sm:w-[150px] ${repeat ? "motion-reduce:hidden" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img {...responsiveImage(src, "120px")} alt={logoName(src)} loading="lazy" decoding="async" className="h-10 w-full object-contain grayscale sm:h-14" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
