import { servicesData } from "./servicesData";
import { localAreasData } from "./localAreasData";

// Shared cross-link lists so service pages, area pages and the homepage stay connected.
export const SERVICE_LINKS = servicesData.map((s) => ({ label: s.title, href: `/services/${s.slug}/` }));
export const AREA_LINKS = localAreasData.map((a) => ({ label: `Interior Designer in ${a.area}`, href: a.path }));
export const EXTRA_LINKS = [
  { label: "Luxury Interior Designers", href: "/luxury-interior-designers-in-hyderabad/" },
  { label: "Our Portfolio", href: "/portfolio/" },
];
