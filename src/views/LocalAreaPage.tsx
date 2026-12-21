import { findLocalArea } from "./data/localAreasData";
import { AREA_LINKS, EXTRA_LINKS, SERVICE_LINKS } from "./data/internalLinks";
import LongformArticle from "@/components/LongformArticle";
import NotFoundPage from "./NotFoundPage";

export default function LocalAreaPage({ slug }: { slug: string }) {
  const area = findLocalArea(slug);
  if (!area) return <NotFoundPage />;
  return (
    <LongformArticle
      content={area.content}
      images={area.images}
      faqs={area.faqs}
      faqIntro={area.faqIntro}
      phone="+91 89782 22980"
      ctaTitle={`Plan your interior in ${area.area}`}
      related={[
        { title: "Nearby areas", links: AREA_LINKS.filter((l) => l.href !== area.path) },
        { title: "Our services", links: [...SERVICE_LINKS, ...EXTRA_LINKS] },
      ]}
    />
  );
}
