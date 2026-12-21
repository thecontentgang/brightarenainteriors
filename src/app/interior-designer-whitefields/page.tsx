import type { Metadata } from "next";
import SEO from "@/components/SEO";
import { buildMetadata, type SEOProps } from "@/lib/seo";
import LocalAreaPage from "@/views/LocalAreaPage";
import FaqJsonLd from "@/components/FaqJsonLd";
import { findLocalArea } from "@/views/data/localAreasData";

const path = "/interior-designer-whitefields/";
const seo: SEOProps = {};

export const metadata: Metadata = buildMetadata(path, seo);

export default function Page() {
  return (
    <>
      <SEO path={path} {...seo} />
      <FaqJsonLd faqs={findLocalArea("whitefields")?.faqs} />
      <LocalAreaPage slug="whitefields" />
    </>
  );
}
