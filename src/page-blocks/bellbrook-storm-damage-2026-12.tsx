import type { City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { joinAnd, listedNames, PageLink } from "./_lift-shared";

/**
 * Bellbrook storm-damage lift (12/14 visibility audit: pos 29.8, nearest to page 1).
 * Uses only the Bellbrook facts already in src/config/site.ts and the three
 * companies already listed on this page (checked 11/27/2026 in data/listings.json).
 * No prices, ratings, claim statistics or new companies.
 */

const TITLE = "Best Storm Damage Roofers in Bellbrook, OH: Wind & Ice";

export function pageTitle(): string {
  return TITLE;
}

export function metaDescription(): string {
  return "Wind, hail or ice damage in Bellbrook, OH? Compare the listed roofers, Maxim, Dahm Brothers and Enterprise, with BBB links and a free form.";
}

export function Section({ city }: { city: City }) {
  return (
    <section id="bellbrook-storm-damage" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        Storm damage in Bellbrook: what to document first
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> after wind, hail or an ice storm, photograph the roof and any ceiling stains from the ground, cover open spots only if it is safe, and ask a listed roofer for a written damage report before you decide on a claim.
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Older downtown roofs: ice sits in the north valleys. Look for stains on ceilings below those valleys and tell the roofer where they are.
        </li>
        <li>
          Later roofs on open lots toward Sugarcreek Township: wind lifts shingle edges. Ask the roofer to check the seal line, not only missing pieces.
        </li>
        <li>
          Do not climb onto a wet, icy or windblown roof. Photos from the ground, a window or a ladder base are enough for the first call.
        </li>
        <li>
          Check your policy&apos;s deductible and claim deadline before you file, and ask who pulls any permit the job needs.
        </li>
      </ul>
      <p className="mt-4 text-base leading-7">
        Leak but no clear storm? See{" "}
        <PageLink href={`/${city.slug}/roof-repair/`}>Bellbrook roof repair</PageLink>
        . Want a roofer to look first? Start with a{" "}
        <PageLink href={`/${city.slug}/roof-inspection/`}>Bellbrook roof inspection</PageLink>
        .
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const names = listedNames(city.slug, "storm-damage");
  const added: Faq[] = [
    {
      question: "Which roofers handle storm damage in Bellbrook, OH?",
      answer: `${joinAnd(names)} are listed on this page, each with a BBB profile link. Maxim Roofing Company lists a Fairborn address; Dahm Brothers Roofing and Enterprise Roofing list Dayton addresses. Each one's BBB service area or website names Bellbrook, checked 11/27/2026. The order is not a rating.`,
    },
    {
      question: "Should I call a roofer or my insurer first after a storm in Bellbrook?",
      answer:
        "Photograph the damage first, then ask a listed roofer for a written damage report. Read your policy's deductible and claim deadline before you file, because a small repair can cost less than the deductible. Ask the roofer to say in writing whether the damage came from wind, hail or ice.",
    },
  ];
  return [...added, ...base];
}
