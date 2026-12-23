import { findLocalArea } from "./data/localAreasData";
import ServiceLandingPage from "./landing/ServiceLandingPage";
import { localConfig } from "./landing/configs/local";
import NotFoundPage from "./NotFoundPage";

export default function LocalAreaPage({ slug }: { slug: string }) {
  const area = findLocalArea(slug);
  if (!area) return <NotFoundPage />;
  return <ServiceLandingPage service={{ slug: area.slug, content: area.content, faqs: area.faqs, faqIntro: area.faqIntro, phone: "+91 89782 22980" }} config={localConfig(area)} />;
}
