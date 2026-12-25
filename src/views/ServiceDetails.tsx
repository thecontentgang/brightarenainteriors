import { servicesData, type ServiceItem } from "../views/data/servicesData";
import { AREA_LINKS, EXTRA_LINKS, SERVICE_LINKS } from "./data/internalLinks";
import LongformArticle from "@/components/LongformArticle";
import ServiceLandingPage, { type LandingConfig } from "./landing/ServiceLandingPage";
import { commercialConfig } from "./landing/configs/commercial";
import { officeConfig } from "./landing/configs/office";
import { design2d3dConfig } from "./landing/configs/design2d3d";
import HomeInteriorPage from "./HomeInteriorPage";
import NotFoundPage from "./NotFoundPage";

// Services rendered with the landing-page design; the rest use the long-form article layout.
const LANDING: Record<string, LandingConfig> = {
  "commercial-interior-designers-in-hyderabad": commercialConfig,
  "office-interior-designers-in-hyderabad": officeConfig,
  "2d-3d-interior-design-services-in-hyderabad": design2d3dConfig,
};

export default function ServiceDetailsPage({ slug }: { slug: string }) {
  const service = servicesData.find((item: ServiceItem) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  if (slug === "home-interior-designs-hyderabad") return <HomeInteriorPage service={service} />;
  if (!service.content) return <NotFoundPage />;
  const landing = LANDING[slug];
  if (landing) return <ServiceLandingPage service={service} config={landing} />;
  return (
    <LongformArticle
      content={service.content}
      images={service.images}
      faqs={service.faqs}
      phone={service.phone}
      ctaTitle={`Plan your ${service.title.toLowerCase()} with us`}
      related={[
        { title: "Areas we serve", links: AREA_LINKS },
        { title: "More services", links: [...SERVICE_LINKS.filter((l) => !l.href.includes(slug)), ...EXTRA_LINKS] },
      ]}
    />
  );
}
