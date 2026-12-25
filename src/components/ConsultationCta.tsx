import { responsiveImage } from "@/lib/responsiveImage";
import TalkNowButton from "./TalkNowButton";

/** "Free consultation": one button that opens the Talk Now form, and the phone number for people who would rather call. */
export default function ConsultationCta() {
  return (
    <section id="consultation" aria-labelledby="consultation-h" className="mx-auto mt-14 max-w-6xl scroll-mt-[86px] px-4 sm:mt-24 sm:px-8">
      <div className="overflow-hidden rounded-3xl bg-[#ff7043] text-[#4a1c13] [--em:#fff] md:grid md:grid-cols-2 lg:rounded-[32px]">
        <div className="relative h-[150px] overflow-hidden sm:h-[260px] md:order-2 md:h-full">
          {/* Zoomed from the bottom left to keep the watermark outside the frame. */}
          <img {...responsiveImage("/projectsImg/rajapushpa/rp-img2.webp", "(min-width: 768px) 900px, 125vw")} alt="Living room with a curved mustard sofa under a backlit leaf mural" loading="lazy" decoding="async" className="absolute inset-0 size-full origin-bottom-left scale-125 object-cover object-[35%_100%]" />
        </div>
        <div className="px-5 pt-5 pb-6 text-center sm:px-10 sm:py-12 md:text-left lg:px-14 lg:py-16">
          <p className="text-[13px] font-semibold sm:text-[15px]">Free consultation</p>
          <h2 id="consultation-h" className="mt-1 font-primary text-[clamp(20px,6.5vw,32px)] leading-[1.05] tracking-tight sm:text-balance sm:mt-2 sm:text-heading">Book a <em>free consultation</em></h2>
          <p className="mx-auto mt-2.5 max-w-md text-[14px] leading-normal font-medium text-pretty sm:mt-5 sm:text-[16px] sm:leading-[1.7] md:mx-0">Share your property details, room requirements and approximate budget. A consultation helps clarify scope before major design or execution decisions are made.</p>
          <TalkNowButton className="btn btn-primary mt-4 w-full hover:border-white! hover:bg-white! hover:text-[#4a1c13]! sm:mt-8 sm:w-auto">Book free consultation</TalkNowButton>
          <div className="mt-3 sm:mt-8">
            <a href="tel:+918978222980" className="inline-flex min-h-11 items-center gap-2.5 font-primary text-[25px] leading-none whitespace-nowrap transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-[#4a1c13] sm:text-[32px] md:text-[26px] lg:text-[32px]">
              <svg viewBox="0 0 24 24" className="-mt-1.5 size-5 shrink-0 sm:size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>
              +91 8978 222 980
            </a>
            <p className="text-[13px] font-medium sm:mt-1 sm:text-[15px]">Available Mon – Sat · 10:30 AM – 6 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
}
