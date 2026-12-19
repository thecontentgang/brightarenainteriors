import type { Metadata } from "next";
import SEO from "@/components/SEO";
import { buildMetadata, type SEOProps } from "@/lib/seo";
import { DESCRIPTION, H1, PAGE_URL, TITLE } from "@/views/meta/TopInteriorDesignerPage.meta";
import TopInteriorDesignerPage from "@/views/TopInteriorDesignerPage";

const path = "/top-interior-designers-in-hyderabad/";
const seo: SEOProps = { title: TITLE, description: DESCRIPTION, h1: H1, url: PAGE_URL };

export const metadata: Metadata = buildMetadata(path, seo);

export default function Page() {
  return (
    <>
      <SEO path={path} {...seo} />
      <TopInteriorDesignerPage />
    </>
  );
}
