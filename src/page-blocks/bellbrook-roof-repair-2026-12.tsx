import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { joinAnd, listedNames, PageLink } from "./_lift-shared";

/**
 * Bellbrook roof-repair lift (12/14 visibility audit: pos 26.9, nearest to page 1).
 * Uses only the Bellbrook facts already in src/config/site.ts and the three
 * companies already listed on this page (their BBB and site checks are dated
 * 11/27/2026 in data/listings.json). No prices, ratings or new companies.
 */

const TITLE = "Best Roof Repair Companies in Bellbrook, OH: Leaks & Ice";

export function pageTitle(): string {
  return TITLE;
}

export function metaDescription(): string {
  return "Roof leak or ice dam in Bellbrook, OH? Compare the listed roofers, Maxim, Dahm Brothers and Enterprise, with BBB links and a free form.";
}

export function Section({ city }: { city: City }) {
  return (
    <section id="bellbrook-roof-repair" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        Bellbrook roof repair: downtown pitches and township-edge roofs
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> say whether the roof is in the Main Street core or out toward Sugarcreek Township. Older downtown roofs with some aged covering hold ice in their north valleys, so ask the roofer to look at those valleys and the flashing first. Newer roofs on wider lots catch more wind.
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Older downtown pitches: ask how old the covering is and whether a spot repair or a section replacement makes sense. Get the scope in writing.
        </li>
        <li>
          Township-edge colonials: later architectural shingles on open lots. Wind lifts shingle edges, so ask the roofer to check the seal line, not only missing pieces.
        </li>
        <li>
          The three listed companies are based outside Bellbrook: Maxim Roofing Company in Fairborn, and Dahm Brothers Roofing and Enterprise Roofing in Dayton. Each one&apos;s BBB service area or website names Bellbrook (checked 11/27/2026). Ask about the earliest date they can be here.
        </li>
      </ul>
      <p className="mt-4 text-base leading-7">
        Hail or wind damage? See{" "}
        <PageLink href={`/${city.slug}/storm-damage/`}>Bellbrook storm damage</PageLink>
        . Not sure what is wrong yet? Start with a{" "}
        <PageLink href={`/${city.slug}/roof-inspection/`}>Bellbrook roof inspection</PageLink>
        . Planning a new roof? See{" "}
        <PageLink href={`/${city.slug}/roof-replacement/`}>Bellbrook roof replacement</PageLink>
        .
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const names = listedNames(city.slug, "roof-repair");
  const added: Faq[] = [
    {
      question: "Which roofing companies do roof repair in Bellbrook, OH?",
      answer: `${joinAnd(names)} are listed on this page, each with a BBB profile link. Maxim Roofing Company lists a Fairborn address; Dahm Brothers Roofing and Enterprise Roofing list Dayton addresses. Each one's BBB service area or website names Bellbrook, checked 11/27/2026. The order is not a rating. Ask each for a written scope before work starts.`,
    },
    {
      question: "Do older downtown Bellbrook roofs leak differently from newer ones?",
      answer:
        "They can. On older downtown roofs, ice sits in north valleys and can push water under aged covering. On newer roofs on open lots, wind is the more likely cause. Tell the roofer which part of Bellbrook the house is in, so the visit matches the roof and not only the ZIP.",
    },
  ];
  return [...added, ...base];
}
