import type { City } from "@/config/site";
import { site } from "@/config/site";
import type { Faq } from "@/lib/content";

/**
 * Winter ice dam and roof leak block, drafted 2026-12-01 by SEO & AEO Desk
 * (seo-tracking/refresh/2026-12-01/01-roofinglists-ice-dams-winter-leaks.md).
 * National figures only. Every line keeps the source link from the draft.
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
  iceDam: {
    label: "Angi, How Much Does Ice Dam Removal Cost? (2026)",
    href: "https://www.angi.com/articles/ice-dam-removal-cost.htm",
  },
  iii: {
    label: "Insurance Information Institute, How to protect your home from water damage",
    href: "https://www-legacy.iii.org/article/how-protect-your-home-water-damage",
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
    <>
      <p className="mt-3 text-base leading-7">
        Roof leak repair: most homeowners pay $700 to $3,000; national average
        about $900. Leaks caused by ice damming run $300 to $4,000; cracked
        flashing $200 to $900. <Cite {...src.leak} />
      </p>
      <p className="mt-3 text-base leading-7">
        Ice dam removal: national average $1,200, most pay $650 to $2,400.
        Steam removal $800 to $2,400, manual chipping or raking $800 to $1,800,
        chemical treatment $200 to $400. Labor commonly runs $150 to $700 per
        hour with a two-hour minimum, and rates climb in peak winter and after
        storms. <Cite {...src.iceDam} />
      </p>
    </>
  );
}

export function Section() {
  return (
    <section id="ice-dams-winter-leaks" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        Ice dams and winter leaks
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> An ice dam is a ridge of ice at the roof
        edge that traps meltwater, which then backs up into small gaps in the
        roof. Most homeowners pay $650 to $2,400 to have one removed (Angi),
        and a standard homeowners policy generally covers the water damage an
        ice dam causes inside the house (Insurance Information Institute).
      </p>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        What to ask a roofer in winter
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          How they will remove the ice. Angi says steam is the most common
          professional method because it melts ice without harming the roof,
          and that chipping can damage shingles if done wrong.{" "}
          <Cite {...src.iceDam} />
        </li>
        <li>
          Whether the quote separates ice removal from the leak repair
          (flashing, shingles, underlayment) so you can see each cost.
        </li>
        <li>
          Whether there is an emergency or after-hours premium. Angi notes
          emergency requests cost more than scheduled work.{" "}
          <Cite {...src.iceDam} />
        </li>
        <li>
          What warranty you already have. Angi notes a newer roof&apos;s
          warranty may already cover the repair, and DIY fixes can void it.{" "}
          <Cite {...src.leak} />
        </li>
      </ul>

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Insurance basics
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          The Insurance Information Institute says homeowners and renters
          insurance covers damage resulting from ice dams on your roof, along
          with burst pipes and wind-driven rain. <Cite {...src.iii} />
        </li>
        <li>
          Your policy&apos;s wording, deductible and limits decide what is
          paid. {site.name} is not an insurance company.
        </li>
      </ul>
    </section>
  );
}

function isCostQuestion(faq: Faq): boolean {
  return faq.question.startsWith("What does ") && faq.question.includes(" cost in ");
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const added: Faq = {
    question: `How much does ice dam removal cost in ${city.name}?`,
    answer: `${site.name} does not publish a ${city.name}-specific price. Nationally, Angi puts ice dam removal at $1,200 on average, with most homeowners paying $650 to $2,400 depending on the method (steam, chipping or chemical), roof size and access. Fixing a leak an ice dam caused is a separate cost, about $300 to $4,000 (Angi 2026).`,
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
