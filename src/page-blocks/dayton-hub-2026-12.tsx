import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { PageLink } from "./_lift-shared";

/**
 * Dayton hub lift (12/9 visibility audit: pos 53.4, 296 impr). Searches:
 * "roof repair company dayton", "roofers dayton", "roof replacement company
 * dayton". Adds a short "which page do I need" note with links to the Dayton
 * service pages and the Kettering roof-repair page (hub-to-city link).
 */

export function HubNote({ city }: { city: City }) {
  return (
    <div id="dayton-which-page" className="mt-4 text-base leading-[26px]">
      <p>
        <strong>Which Dayton page do you need?</strong> A leak or missing
        shingles:{" "}
        <PageLink href={`/${city.slug}/roof-repair/`}>Dayton roof repair</PageLink>
        . A worn-out roof:{" "}
        <PageLink href={`/${city.slug}/roof-replacement/`}>Dayton roof replacement</PageLink>
        . Wind, hail or ice damage:{" "}
        <PageLink href={`/${city.slug}/storm-damage/`}>Dayton storm damage</PageLink>
        . Older Dayton blocks with slate or tile need a crew that works on
        that covering, so say so when you call.
      </p>
      <p className="mt-3">
        In Kettering? Three of the Dayton roofers are also listed on{" "}
        <PageLink href="/kettering-oh/roof-repair/">Kettering roof repair</PageLink>
        , which covers ranch and split-level leaks.
      </p>
    </div>
  );
}

export function hubFaqs(_city: City, base: Faq[]): Faq[] {
  const added: Faq = {
    question: "Do Dayton roofers also work in Kettering?",
    answer:
      "Dahm Brothers Roofing and Enterprise Roofing list Kettering among their service areas, and Dayton Roof & Remodeling names Montgomery County. All three are listed on the Kettering roof repair page with BBB links.",
  };
  return [...base, added];
}
