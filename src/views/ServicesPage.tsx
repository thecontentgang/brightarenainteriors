import Link from "next/link";
import ClientStories from "@/components/ClientStories";
import ConsultationCta from "@/components/ConsultationCta";
import { Band, HERO_TOP, ServiceShell } from "@/components/ServiceShell";
import TalkNowButton from "@/components/TalkNowButton";
import { responsiveImage } from "@/lib/responsiveImage";
import { servicesData } from "./data/servicesData";

const STATS = [
  { value: "15+", label: "Years of practice" },
  { value: "380+", label: "Projects delivered" },
  { value: "40+", label: "Design professionals" },
];

/** Zooms in from the bottom left, which leaves the watermark at the top right outside the frame. */
const CROP = "object-left-bottom origin-bottom-left scale-130";
const PHOTOS: Record<string, { src: string; alt: string; crop: string }> = {
  "home-interior-designs-hyderabad": { src: "/hom-interiors-service.webp", alt: "Living and dining space with a gold screen partition and framed marble art", crop: "object-[55%_100%] origin-bottom-left scale-130" },
  "commercial-interior-designers-in-hyderabad": { src: "/projectsImg/banali/bf-img5.png", alt: "Sweet shop with a curved display counter and wooden tables", crop: CROP },
  "office-interior-designers-in-hyderabad": { src: "/office-spaces.webp", alt: "Open office with two long meeting tables and full-height windows", crop: "" },
  "2d-3d-interior-design-services-in-hyderabad": { src: "/projectsImg/bougainvillea-villa/famil-lounge-two.webp", alt: "3D view of a family lounge with a corner sofa and round wall clock", crop: "object-[30%_100%] origin-bottom-left scale-130" },
};

/** /services/: every service on a card of its own. The cards stay under the navbar and the next one slides over them. */
export default function ServicesPage() {
  return (
    <ServiceShell>
      <Band className={HERO_TOP}>
        <section aria-labelledby="services-h" className="mx-auto max-w-6xl px-4 text-center sm:px-8">
          <h1 id="services-h" className="mx-auto mt-3 max-w-4xl font-primary text-[clamp(34px,6vw,76px)] leading-[0.98] tracking-tight text-balance sm:mt-8">
            Professional design <em>for your vision</em>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-current/80 text-balance sm:mt-6 sm:text-lead">
            We bring professional precision to every space, ensuring your project is handled with expertise, creativity, and absolute attention to detail.
          </p>
          <div className="mt-6 flex justify-center gap-2.5 sm:mt-8 sm:gap-4">
            <TalkNowButton className="btn btn-accent max-sm:flex-1 max-sm:px-3">Get My Free Quote</TalkNowButton>
            <Link href="/portfolio/" className="btn btn-outline max-sm:flex-1 max-sm:px-3">See Projects</Link>
          </div>
          <dl className="mx-auto mt-7 grid max-w-3xl grid-cols-3 divide-x divide-current/15 sm:mt-12">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-1.5 px-1 sm:gap-2">
                <dt className="text-[clamp(10px,2.9vw,14px)] leading-tight text-current/75">{s.label}</dt>
                <dd className="font-primary text-[clamp(26px,4vw,44px)] leading-none tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </Band>

      <Band className="pt-0!">
        <section aria-label="Our interior design services" className="mx-auto max-w-6xl px-4 sm:px-8">
          <ul className="grid gap-4 sm:gap-6">
            {servicesData.map((service, i) => {
              const photo = PHOTOS[service.slug];
              return (
                // Pinned only where a whole card fits on the screen. Each one stops a little lower, so the edges of the earlier cards still show.
                <li
                  key={service.slug}
                  style={{ top: `${92 + i * 10}px` }}
                  className={`group overflow-hidden rounded-3xl border border-[#4a1c13]/10 lg:grid lg:h-[530px] lg:grid-cols-2 lg:grid-rows-[100%] lg:rounded-[32px] [@media(min-height:760px)]:sticky ${i % 2 ? "bg-[#ece1d1] [--accent:#a63c19] [--em:#d64a1e]" : "bg-white"}`}
                >
                  <div className={`h-[170px] overflow-hidden sm:h-[235px] lg:h-full ${i % 2 ? "lg:order-2" : ""}`}>
                    <img {...responsiveImage(photo.src, "(min-width: 1024px) 1000px, 130vw")} alt={photo.alt} loading={i ? "lazy" : undefined} decoding="async" className={`size-full object-cover ${photo.crop}`} />
                  </div>
                  <div className="p-5 pb-6 sm:p-10 lg:self-center lg:px-12 lg:py-8">
                    <h2 id={`service-${i}`} className="font-primary text-[clamp(25px,3.6vw,46px)] leading-[1.05] tracking-tight text-balance">{service.title}</h2>
                    <p className="mt-2 text-[13.5px] leading-normal text-current/80 text-pretty sm:mt-4 sm:text-[16px] sm:leading-[1.7]">{service.longDescription}</p>
                    <ul aria-label={`Benefits of ${service.title}`} className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-2 text-[12.5px] leading-tight font-medium sm:mt-6 sm:gap-y-3 sm:text-[15px]">
                      {service.benefits?.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2">
                          <svg viewBox="0 0 24 24" className="-mt-px size-4 shrink-0 text-[#ff7043] sm:size-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services/${service.slug}/`} aria-describedby={`service-${i}`} className="btn btn-primary mt-5 sm:mt-8">Explore service</Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </Band>

      <Band className="pt-0!">
        <ClientStories heading={<>Hear it from <em>our Hyderabad clients</em></>} />
      </Band>

      <Band className="pt-0! pb-2! md:pb-0!">
        <ConsultationCta
          text="Not sure which service you need? Tell us about your space, and we will suggest where to start."
          image={{ src: "/projectsImg/rajapushpa/rp-img2.webp", alt: "Living room with a curved mustard sofa under a backlit leaf mural", crop: "origin-bottom-left scale-125 object-[35%_100%]" }}
        />
      </Band>
    </ServiceShell>
  );
}
