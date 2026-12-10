import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { PageLink } from "./_lift-shared";

/**
 * Columbus hub: hub-to-city links to the two Columbus-area pages closest to
 * page 1 in the 12/9 visibility audit (Dublin roof repair, Pickerington).
 */

export function HubNote() {
  return (
    <p id="columbus-suburb-links" className="mt-4 text-base leading-[26px]">
      In a Columbus suburb? Dublin has its own{" "}
      <PageLink href="/dublin-oh/roof-repair/">Dublin roof repair</PageLink>{" "}
      page for storm damage and leaks, and Pickerington has a{" "}
      <PageLink href="/pickerington-oh/">Pickerington roofers</PageLink> hub
      with repair, replacement, storm and inspection pages.
    </p>
  );
}

export function hubFaqs(_city: City, base: Faq[]): Faq[] {
  const added: Faq = {
    question: "Does RoofingLists cover Columbus suburbs like Dublin and Pickerington?",
    answer:
      "Yes. Dublin and Pickerington each have their own pages, with roof repair, replacement, storm damage and inspection listings. Open the Dublin roof repair page or the Pickerington hub from the links above. RoofingLists is a directory, not a contractor.",
  };
  return [...base, added];
}
