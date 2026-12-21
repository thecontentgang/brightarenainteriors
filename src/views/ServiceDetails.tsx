import { servicesData, type ServiceItem } from "../views/data/servicesData";
import { AREA_LINKS, EXTRA_LINKS, SERVICE_LINKS } from "./data/internalLinks";
import LongformArticle from "@/components/LongformArticle";
import HomeInteriorPage from "./HomeInteriorPage";
import NotFoundPage from "./NotFoundPage";

export default function ServiceDetailsPage({ slug }: { slug: string }) {
  const service = servicesData.find((item: ServiceItem) => item.slug === slug);
  if (!service?.content) return <NotFoundPage />;
  if (slug === "home-interior-designs-hyderabad") {
    return <HomeInteriorPage service={service} />;
  }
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
