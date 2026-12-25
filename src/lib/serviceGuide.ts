import type { GuideChapter } from "@/components/CompleteGuide";
import { parseContent, parseLinks } from "@/components/LongformArticle";
import type { ServiceItem } from "@/views/data/servicesData";

/**
 * Groups a service's long text into guide chapters. A chapter lists its sections by their number in the text;
 * 0 is the opening paragraphs, shown under `introHeading`. Throws when a section is missing or used twice,
 * so the build fails instead of the page losing copy.
 */
export function buildGuide(service: Pick<ServiceItem, "slug" | "content">, introHeading: string, plan: [title: string, sections: number[]][]) {
  const { intro, sections } = parseContent(service.content ?? "");
  const all = [{ heading: introHeading, text: intro }, ...sections.map((s) => ({ heading: s.heading, text: s.blocks.map((b) => b.text) }))];
  const used = plan.flatMap(([, numbers]) => numbers).sort((a, b) => a - b);
  if (used.length !== all.length || used.some((n, i) => n !== i)) throw new Error(`Guide for ${service.slug}: every section 0-${all.length - 1} must be in exactly one chapter`);

  const chapters: GuideChapter[] = plan.map(([title, numbers]) => ({
    title,
    topics: numbers.map((n) => ({ heading: all[n].heading, text: all[n].text.map(parseLinks) })),
  }));
  const minutes = Math.round(service.content!.split(/\s+/).length / 230);
  return {
    chapters,
    summary: `${chapters.length} chapters, ${all.length} topics, about ${minutes} minutes of reading`,
    /** Link to a section of the text, wherever its chapter ended up. */
    at: (section: number) => {
      const chapter = plan.findIndex(([, numbers]) => numbers.includes(section));
      if (chapter < 0) throw new Error(`Guide for ${service.slug}: no section ${section}`);
      return `#guide-${chapter + 1}-${plan[chapter][1].indexOf(section) + 1}`;
    },
  };
}
