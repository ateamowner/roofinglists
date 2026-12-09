import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { joinAnd, listedNames, PageLink } from "./_lift-shared";

/**
 * Dublin roof-repair lift (12/9 visibility audit: pos 55.8, 450 impr).
 * Searches: "roof storm damage repair dublin" (110 impr), "storm damage roof
 * repair dublin" (78), "residential roof repair dublin oh", "roof leak repair
 * dublin". Uses only the Dublin facts in src/config/site.ts and the
 * companies already listed here. Insurance and contractor-check detail stays
 * on the Dublin storm damage page (12/1 seasonal block); this links to it.
 */

const TITLE = "Best Roof Repair Companies in Dublin, OH: Leaks & Storms";

export function pageTitle(): string {
  return TITLE;
}

export function metaDescription(): string {
  return "Storm damage or a roof leak in Dublin, OH? Compare the listed roofers, J.F. Baker's Sons, Muth & Company and Allied Roofing, with BBB links and a free form.";
}

export function Section({ city }: { city: City }) {
  return (
    <section id="dublin-storm-repair" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        Storm damage roof repair in Dublin
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> after wind or hail, photograph the roof
        and any ceiling stains from the ground, cover open spots only if it is
        safe, then ask a listed roofer for a written damage report before you
        call your insurer. Dublin&apos;s open northwest lots and office-park
        edges catch more wind than a tree-lined inner Columbus street.
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Most Dublin roofs are architectural shingles on 1980s to 2010s houses.
          Wind lifts shingle edges and tabs; ask the roofer to check the seal
          line, not just missing pieces.
        </li>
        <li>
          Historic Dublin along the river has older pitches. Say so when you
          call; it can change the crew and the access plan.
        </li>
        <li>
          Freeze and thaw wear flashing, and ice dams show up where attic
          ventilation is weak. A winter leak is not always storm damage.
        </li>
        <li>Ask who pulls any permit the job needs, and get the scope in writing.</li>
      </ul>
      <p className="mt-4 text-base leading-7">
        Filing an insurance claim? The{" "}
        <PageLink href={`/${city.slug}/storm-damage/`}>Dublin storm damage page</PageLink>{" "}
        covers claim steps and Ohio contractor checks. Need a full new roof?
        See{" "}
        <PageLink href={`/${city.slug}/roof-replacement/`}>Dublin roof replacement</PageLink>
        .
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const names = listedNames(city.slug, "roof-repair");
  const added: Faq[] = [
    {
      question: "Which roofers do storm damage roof repair in Dublin, OH?",
      answer: `${joinAnd(names)} are listed on this page. Each one's site covers storm damage or repairs, and each card links to its BBB profile. Their listed addresses are in Columbus and Westerville. The order is not a rating.`,
    },
    {
      question: "Is a winter roof leak in Dublin always storm damage?",
      answer:
        "No. Central Ohio freeze and thaw wear flashing, and ice dams show up where attic ventilation is weak. Wind and hail damage look different. Ask the roofer to say in writing which one caused the leak before you file a claim.",
    },
  ];
  return [...added, ...base];
}
