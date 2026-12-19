import { resolveSEO, type SEOProps } from "@/lib/seo";
import JsonLd from "./JsonLd";

/**
 * Body half of the original SEO component. Head tags (title, description, canonical, Open Graph,
 * Twitter, robots) are produced by `buildMetadata()` in each route's metadata export; this component
 * renders the JSON-LD schema. Each page renders its own visible H1.
 * Always pass the same `path` and props as the matching `buildMetadata()` call.
 */
export default function SEO({ path, ...props }: SEOProps & { path: string }) {
  const seo = resolveSEO(path, props);
  return (
    <>
      <JsonLd data={seo.schema} />
    </>
  );
}
