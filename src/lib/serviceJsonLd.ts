import { serviceSeoProps } from "./routeSeo";
import { resolveSEO, SITE_ORIGIN } from "./seo";
import type { ServiceItem } from "@/views/data/servicesData";

/** Service schema for a service page, linked to the site-wide LocalBusiness by its @id. */
export function serviceJsonLd(service: ServiceItem): Record<string, unknown> {
  const seo = resolveSEO(`/services/${service.slug}/`, serviceSeoProps(service));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${seo.url}#service`,
    name: service.title,
    serviceType: service.title,
    description: seo.description,
    url: seo.url,
    image: seo.image,
    provider: { "@id": `${SITE_ORIGIN}/#business` },
    areaServed: { "@type": "City", name: "Hyderabad" },
  };
}
