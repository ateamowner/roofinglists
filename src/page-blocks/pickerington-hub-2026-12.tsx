import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { joinAnd, listedNames, PageLink } from "./_lift-shared";

/**
 * Pickerington hub lift (12/9 visibility audit: pos 50.5, 240 impr).
 * Searches: "pickerington roofers", "roofing pickerington", "commercial
 * roofing near pickerington oh". Names only companies already listed on
 * Pickerington service pages (data/listings.json).
 */

function allListed(city: City): string[] {
  const names = new Set<string>();
  for (const service of ["roof-repair", "roof-replacement", "storm-damage", "roof-inspection"]) {
    for (const name of listedNames(city.slug, service)) names.add(name);
  }
  return [...names];
}

export function HubNote({ city }: { city: City }) {
  const repair = listedNames(city.slug, "roof-repair");
  return (
    <div id="pickerington-roofers" className="mt-4 text-base leading-[26px]">
      <p>
        <strong>Pickerington roofers listed here:</strong> {joinAnd(allListed(city))}.
        The repair and replacement pages list {joinAnd(repair)}. Their listed
        addresses are in Columbus, Westerville and Hilliard, not Pickerington,
        so ask about scheduling and travel when you call.
      </p>
      <p className="mt-3">
        Start with{" "}
        <PageLink href={`/${city.slug}/roof-repair/`}>Pickerington roof repair</PageLink>{" "}
        for a leak,{" "}
        <PageLink href={`/${city.slug}/roof-replacement/`}>roof replacement</PageLink>{" "}
        for a first replacement on a 1990s or later house,{" "}
        <PageLink href={`/${city.slug}/storm-damage/`}>storm damage</PageLink>{" "}
        after wind or hail, or a{" "}
        <PageLink href={`/${city.slug}/roof-inspection/`}>roof inspection</PageLink>{" "}
        if you are not sure yet.
      </p>
    </div>
  );
}

export function hubFaqs(city: City, base: Faq[]): Faq[] {
  const added: Faq[] = [
    {
      question: "Which roofers serve Pickerington, OH?",
      answer: `${joinAnd(allListed(city))} are listed on the Pickerington service pages, each with a BBB profile link. Their listed addresses are in Columbus, Westerville and Hilliard. RoofingLists is a directory, not a contractor, and the order is not a rating.`,
    },
    {
      question: "Do Pickerington roofs need anything special?",
      answer:
        "Most Pickerington homes are 1990s and later colonials and two-stories, and many asphalt or architectural shingle roofs are now due for their first replacement. Winter ice backs up at the eaves and wears out flashing, so ask any roofer to check both and to put the scope in writing.",
    },
  ];
  return [...base, ...added];
}
