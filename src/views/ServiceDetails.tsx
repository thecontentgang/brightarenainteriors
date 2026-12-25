import { servicesData, type ServiceItem } from "../views/data/servicesData";
import { AREA_LINKS, EXTRA_LINKS, SERVICE_LINKS } from "./data/internalLinks";
import LongformArticle from "@/components/LongformArticle";
import CommercialInteriorPage from "./CommercialInteriorPage";
import Design2d3dPage from "./Design2d3dPage";
import HomeInteriorPage from "./HomeInteriorPage";
import OfficeInteriorPage from "./OfficeInteriorPage";
import NotFoundPage from "./NotFoundPage";

// Services with a page of their own; any other uses the long-form article layout.
const PAGES: Record<string, (props: { service: ServiceItem }) => React.ReactNode> = {
  "home-interior-designs-hyderabad": HomeInteriorPage,
  "commercial-interior-designers-in-hyderabad": CommercialInteriorPage,
  "office-interior-designers-in-hyderabad": OfficeInteriorPage,
  "2d-3d-interior-design-services-in-hyderabad": Design2d3dPage,
};

export default function ServiceDetailsPage({ slug }: { slug: string }) {
  const service = servicesData.find((item: ServiceItem) => item.slug === slug);
  if (!service) return <NotFoundPage />;
  const OwnPage = PAGES[slug];
  if (OwnPage) return <OwnPage service={service} />;
  if (!service.content) return <NotFoundPage />;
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
