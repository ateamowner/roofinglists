import type { City } from "@/config/site";
import { site } from "@/config/site";
import type { Faq } from "@/lib/content";

/**
 * Winter storm damage block (insurance + Ohio storm-chaser checks), drafted
 * 2026-12-01 by SEO & AEO Desk
 * (seo-tracking/refresh/2026-12-01/02-roofinglists-storm-damage-insurance-ohio.md).
 * National figures and Ohio AG guidance only. Every line keeps the source
 * link from the draft. All live cities on this site are in Ohio.
 */

const src = {
  repair: {
    label: "Angi, How Much Does Roof Repair Cost? (2026)",
    href: "https://www.angi.com/articles/how-much-do-roof-repairs-cost.htm",
  },
  leak: {
    label: "Angi, How Much Does It Cost to Repair a Roof Leak? (2026)",
    href: "https://www.angi.com/articles/cost-to-fix-leaky-roof.htm",
  },
  iii: {
    label: "Insurance Information Institute, How to protect your home from water damage",
    href: "https://www-legacy.iii.org/article/how-protect-your-home-water-damage",
  },
  agStorm: {
    label: "Ohio Attorney General, Severe Weather Brings Out Scammers, Yost Warns (Aug 9, 2024)",
    href: "https://www.ohioattorneygeneral.gov/Media/News-Releases/August-2024/Severe-Weather-Brings-Out-Scammers-Yost-Warns",
  },
  agTips: {
    label: "Ohio Attorney General, Consumer Tips: Home Improvement",
    href: "https://ohioattorneygeneral.gov/Individuals-and-Families/Consumers/Consumer-Tips/Consumer-Tips-Home-Improvement",
  },
} as const;

function Cite({ label, href }: { label: string; href: string }) {
  return (
    <cite className="not-italic">
      Source:{" "}
      <a
        href={href}
        className="underline underline-offset-2"
        rel="noopener noreferrer"
        target="_blank"
      >
        {label}
      </a>
      .
    </cite>
  );
}

export function costLead(): string {
  return "Professional roof replacement costs about $9,607 on average nationally. Roof repair (general): $395 to $1,971 for most homeowners; national average $1,176 (Angi, 2026, based on 32,999 projects).";
}

export function CostLines() {
  return (
    <p className="mt-3 text-base leading-7">
      Storm or physical damage leak repair: $150 to $13,000 depending on the
      damage; most roof leak repairs $700 to $3,000, average about $900.{" "}
      <Cite {...src.leak} />
    </p>
  );
}

export function Section() {
  return (
    <section id="storm-damage-insurance" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        After a winter storm: insurance and contractor checks
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> Photograph the damage, call your insurer,
        and get at least three written estimates before you sign. In Ohio, if
        the contract came from a door-to-door sale, you generally have three
        days to cancel it under the Home Solicitation Sales Act (Ohio Attorney
        General).
      </p>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Insurance basics
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Homeowners insurance covers damage from wind-driven rain and from ice
          dams on the roof, and water that comes &quot;from the top down&quot; is
          generally covered by a standard policy. <Cite {...src.iii} />
        </li>
        <li>
          The Ohio Attorney General advises getting any specifics about
          potential insurance payments in writing, including what happens if
          insurance does not pay. <Cite {...src.agTips} />
        </li>
        <li>
          Your policy&apos;s wording, deductible and limits decide what is
          paid. {site.name} is not an insurance company.
        </li>
      </ul>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Ohio Attorney General checks for storm repair contractors
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Some contractors travel to storm-damaged areas, go door to door and
          claim they can do the work immediately. Ask for identification and
          note the person&apos;s name, address and phone number.
        </li>
        <li>
          Check the company with the Ohio Attorney General&apos;s Office and
          the BBB, and ask for references.
        </li>
        <li>
          Get at least three written estimates from three different
          contractors.
        </li>
        <li>
          Don&apos;t make large payments in advance. The AG gives an example of
          paying in thirds: at the start, at the halfway point, and on
          completion.
        </li>
        <li>
          Get every promise in a written contract: cost, work, start and end
          dates, subcontractors and permits. Keep a copy of everything you
          sign.
        </li>
        <li>
          Door-to-door contracts generally carry a three-day cancellation right
          under Ohio&apos;s Home Solicitation Sales Act, and the seller should
          give you written notice of it.
        </li>
        <li>
          Paying by credit card generally gives you more protection to dispute
          charges than cash or a check.
        </li>
        <li>
          Ohio does not require home improvement contractors to hold a state
          license, but many Ohio cities do. <Cite {...src.agTips} />
        </li>
      </ul>
      <p className="mt-3 text-base leading-7">
        The checks above are from the Ohio Attorney General unless a line names
        another source. <Cite {...src.agStorm} />
      </p>
      <p className="mt-3 text-base leading-7">
        To report a suspected scam, contact the Ohio Attorney General at
        OhioProtects.org or 800-282-0515. <Cite {...src.agStorm} />
      </p>
    </section>
  );
}

function isCostQuestion(faq: Faq): boolean {
  return faq.question.startsWith("What does ") && faq.question.includes(" cost in ");
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const added: Faq = {
    question: `Can I cancel a storm repair contract I signed at my door in ${city.name}?`,
    answer:
      "Generally yes, within three days. The Ohio Attorney General says contracts from door-to-door sales generally carry a three-day cancellation right under Ohio's Home Solicitation Sales Act, and the seller should give you written notice of it. The AG also advises getting three written estimates and not paying large amounts in advance.",
  };
  const out: Faq[] = [];
  let placed = false;
  for (const faq of base) {
    if (isCostQuestion(faq)) {
      out.push(
        {
          ...faq,
          answer: `${site.name} does not publish a ${city.name}-specific price. The only dollar ranges we cite are national: roof replacement about $9,607 on average, and roof repair typically $395 to $1,971 for most homeowners, national average $1,176 (Angi, 2026, based on 32,999 projects). Your job may be outside that range. Ask the company for a written number.`,
        },
        added
      );
      placed = true;
    } else {
      out.push(faq);
    }
  }
  if (!placed) out.push(added);
  return out;
}
