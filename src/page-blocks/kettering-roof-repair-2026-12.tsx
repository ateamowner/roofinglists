import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { joinAnd, listedNames, PageLink } from "./_lift-shared";

/**
 * Kettering roof-repair lift (12/9 visibility audit: pos 51.6, 214 impr).
 * Searches: "best roofing company kettering", "roofing companies kettering",
 * "roof leak detection kettering oh", "rubber roof repair kettering oh".
 * Uses only the Kettering facts already in src/config/site.ts and the
 * companies already listed on this page. No prices, ratings or new companies.
 */

const TITLE = "Best Roofing Companies in Kettering, OH for Roof Repair";

export function pageTitle(): string {
  return TITLE;
}

export function metaDescription(): string {
  return "Roof leak or ice dam in Kettering, OH? Compare the listed roofers, Dahm Brothers, Enterprise and Dayton Roof & Remodeling, with BBB links and a free form.";
}

export function Section({ city }: { city: City }) {
  return (
    <section id="kettering-roof-leaks" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        Kettering roof leaks: what to ask the roofer to check
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> on a Kettering ranch, most winter leaks
        trace to ice sitting on a long, low-pitch plane, weak attic
        ventilation, or flashing where a split-level adds a second roof face.
        Ask the roofer to check those before quoting a full replacement.
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Ranches: long asphalt-shingle planes with fewer valleys. Ask about the
          eaves, the gutters, and the attic ventilation.
        </li>
        <li>
          Split-levels: the second, smaller roof face adds flashing lines where
          it meets the wall. Leaks often show up there first.
        </li>
        <li>
          Mature maples and oaks: leaves hold water in gutters and valleys. Say
          whether the gutters were clear before the leak started.
        </li>
        <li>
          Flat or rubber sections (porches, additions): that is a different
          system from shingles. Ask whether the company works on that roof type
          before booking.
        </li>
      </ul>
      <p className="mt-4 text-base leading-7">
        Hail or wind damage? See{" "}
        <PageLink href={`/${city.slug}/storm-damage/`}>Kettering storm damage</PageLink>
        . Not sure what is wrong yet? Start with a{" "}
        <PageLink href={`/${city.slug}/roof-inspection/`}>Kettering roof inspection</PageLink>
        . Planning a new roof? See{" "}
        <PageLink href={`/${city.slug}/roof-replacement/`}>Kettering roof replacement</PageLink>
        .
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const names = listedNames(city.slug, "roof-repair");
  const added: Faq[] = [
    {
      question: "Which roofing companies do roof repair in Kettering, OH?",
      answer: `${joinAnd(names)} are listed on this page, each with a BBB profile link. All three list Dayton addresses. The order is not a rating. Ask each for a written scope before work starts.`,
    },
    {
      question: "Why does my Kettering ranch roof leak in winter?",
      answer:
        "Ice dams show up on lower-pitch ranches when attic ventilation is weak and gutters ice over after a Miami Valley freeze. Water backs up under the shingles at the eaves. Ask the roofer to check ventilation and the eaves, not just the spot where you see the stain.",
    },
  ];
  return [...added, ...base];
}
