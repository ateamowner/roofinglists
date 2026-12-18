import Link from "next/link";
import type { City } from "@/config/site";
import { site } from "@/config/site";
import type { Faq } from "@/lib/content";

/**
 * Unique Beavercreek roof-inspection block, drafted 2026-12-01 to target
 * "beavercreek roof inspection" (Semrush 1,900/mo, KD 6). National prices
 * and Greene County / City of Beavercreek rules only, each with a source
 * link. No invented city prices, licenses, or "best" claims in body copy.
 */

const src = {
  angiCost: {
    label: "Angi, How Much Does a Roof Inspection Cost? (2026, updated Sep 23, 2026)",
    href: "https://www.angi.com/articles/how-much-does-roof-inspection-cost.htm",
  },
  angiGuide: {
    label: "Angi, Roof Inspection Guide: Everything You Should Know (updated Jul 9, 2026)",
    href: "https://www.angi.com/articles/professional-roof-inspection-what-expect.htm",
  },
  greeneMemo: {
    label:
      "Greene County Building Regulation, Roof Asphalt Shingle Replacement memo (Jul 15, 2025)",
    href: "https://www.greenecountyohio.gov/DocumentCenter/View/33512/Roof-Asphalt-Shingle-Replacement",
  },
  greeneBuilding: {
    label: "Greene County, OH, Building Regulation",
    href: "https://www.greenecountyohio.gov/139/Building-Regulation",
  },
  beavercreekPermits: {
    label: "City of Beavercreek, Online Permit Center & Permit Applications",
    href: "https://www.beavercreekohio.gov/142/Online-Permit-Center-Permit-Applications",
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

const TITLE = `Best Beavercreek Roof Inspection Services, OH (${site.year})`;

export function pageTitle(): string {
  return TITLE;
}

export function lockedH1(): string {
  return TITLE;
}

export function metaDescription(listingCount: number): string {
  const options = [
    "Beavercreek, OH roof inspection: what a walk covers, when to book one, Greene County permit rules, and Angi 2026 prices. Compare 3 verified companies.",
    "Beavercreek, OH roof inspection: what a walk covers, when to book one, Greene County permit rules, and Angi 2026 prices. Request an estimate.",
  ];
  if (listingCount > 0) return options[0];
  return options[1];
}

export function costLead(): string {
  return "In 2026, the national average cost of a roof inspection is $257, based on 2,573 verified projects reported by Angi Pros. Most homeowners pay between $125 and $392, with a published range of $75 to $1,200.";
}

export function CostLines() {
  return (
    <>
      <p className="mt-3 text-base leading-7">
        Inspection type changes the number: a physical inspection typically
        costs $75 to $200, a drone inspection $150 to $400, and an infrared
        inspection $400 to $600. Attic inspections as an add-on run $200 to
        $500, and a roof certification $150 to $200. Angi notes that some
        roofing contractors offer a basic inspection for free before
        performing work. Size, pitch, access, and material (asphalt vs slate)
        still change the fee. These are national published ranges, not a
        Beavercreek survey. {site.name} does not invent a Greene County
        inspection price. <Cite {...src.angiCost} />
      </p>
      <p className="mt-3 text-base leading-7">
        Repair and replacement, if the walk finds work, are a separate
        conversation. Those national ranges are on the{" "}
        <Link
          href="/beavercreek-oh/roof-repair/"
          className="underline underline-offset-2"
        >
          Beavercreek roof repair
        </Link>{" "}
        and{" "}
        <Link
          href="/beavercreek-oh/roof-replacement/"
          className="underline underline-offset-2"
        >
          roof replacement
        </Link>{" "}
        pages.
      </p>
    </>
  );
}

export function Section() {
  return (
    <section id="beavercreek-roof-inspection" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        What a Beavercreek roof inspection covers
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> A Beavercreek roof inspection is a
        written walk of the covering, flashing, vents, and attic on a
        specific house, not a score {site.name} invents. Angi says a
        professional inspection checks the roof&apos;s structural support, the
        condition of the roofing material, and interior signs of damage. In
        Beavercreek that usually means architectural shingles on a 1960s–2000s
        colonial or two-story east of Dayton, plus ridge vents and any
        HOA-visible planes. Ask for findings in writing.{" "}
        <Cite {...src.angiGuide} />
      </p>
      <p className="mt-3 text-base leading-7">
        Angi&apos;s inspection checklist groups the work into three parts:
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          Structural support: rafters or trusses, signs of sagging, soffit,
          fascia, gutters, and the seals around skylights, chimneys, and
          vents.
        </li>
        <li>
          Roofing material: missing or damaged shingles, staining, and the
          flashing under the covering. Most Beavercreek roofs are
          architectural asphalt, with fewer slate leftovers than Dayton&apos;s
          historic districts.
        </li>
        <li>
          Interior signs: attic and ceiling stains, wood rot, mold, daylight
          in the attic, and pests.{" "}
          <Cite {...src.angiGuide} />
        </li>
      </ul>
      <p className="mt-3 text-base leading-7">
        Angi says the inspector should give you a report on the roof&apos;s
        condition, recommended repairs, any concern that the roof is failing,
        and how much longer they expect it to last. A roofing company may also
        attach an estimate. That written report is the deliverable, not a
        verbal &quot;it looks fine.&quot; <Cite {...src.angiGuide} />
      </p>

      <h2 className="mt-8 font-heading text-xl font-semibold sm:text-2xl">
        When to get a roof inspection in Beavercreek
      </h2>
      <p className="mt-3 text-base leading-7">
        Angi recommends scheduling a professional roof inspection at least
        once a year, ideally in early fall or early spring, before heavy
        weather. It also lists these common reasons to book one sooner:{" "}
        <Cite {...src.angiGuide} />
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>A recent storm with high winds, debris, heavy rain, or snow.</li>
        <li>Before buying a home, or if you bought one without a home inspection.</li>
        <li>When you are selling or refinancing.</li>
        <li>When your insurance company has requested a roof inspection.</li>
        <li>Ceiling leaks or other signs of damage you can already see.</li>
      </ul>
      <p className="mt-3 text-base leading-7">
        After a Miami Valley wind or ice event, open lots on the east side of
        Dayton can catch more wind-driven wear than a tree-lined city street.
        Document what you see, then use the{" "}
        <Link
          href="/beavercreek-oh/storm-damage/"
          className="underline underline-offset-2"
        >
          Beavercreek storm damage
        </Link>{" "}
        page if the walk turns into a claim conversation.
      </p>
      <p className="mt-3 text-base leading-7">
        Angi&apos;s cost article notes that hiring a local professional can
        help you spot early damage, support insurance claims, and plan
        repairs. If your insurer required the inspection, Angi says the
        insurer covers that cost; if you book one on your own, you pay out of
        pocket. Policy wording still decides what a later claim pays.{" "}
        <Cite {...src.angiCost} />{" "}
        <Cite {...src.angiGuide} />
      </p>

      <h2 className="mt-8 font-heading text-xl font-semibold sm:text-2xl">
        Greene County permits and Beavercreek rules
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong> A contractor roof inspection is not a
        Greene County building inspection. The City of Beavercreek issues
        zoning permits only. Building permits, when they are required, come
        from Greene County Building Regulation, which serves Beavercreek.
        Ohio has no state roofing license.{" "}
        <Cite {...src.beavercreekPermits} />{" "}
        <Cite {...src.greeneBuilding} />
      </p>
      <p className="mt-3 text-base leading-7">
        A July 15, 2025 memo from Scott Young, Greene County&apos;s Chief
        Building Official, says the county treats asphalt shingle replacement
        and re-roofing as a minor repair under Ohio Building Code and
        Residential Code of Ohio Section 102.10.2 (work exempt from
        approval). No county approval or permit is required for tear-offs and
        re-roofs that do not involve structural repairs. The new shingles must
        still meet the manufacturer&apos;s installation requirements and
        Chapters 8 and 9 of the RCO or OBC. A Certificate of Plan
        Approval, or building permit, is required if you are replacing
        structural sheathing, rafters, or trusses.{" "}
        <Cite {...src.greeneMemo} />
      </p>
      <p className="mt-3 text-base leading-7">
        Those permit rules apply when work starts. They do not replace a
        written contractor inspection of the roof you already have. Sources
        for the figures and rules on this page are also listed on our{" "}
        <Link href="/sources/" className="underline underline-offset-2">
          sources
        </Link>{" "}
        page.
      </p>
    </section>
  );
}

export function HubNote() {
  return (
    <p className="mt-4 text-base leading-[26px]">
      For a Beavercreek roof inspection, a written walk of the covering,
      flashing, and attic before a sale, a storm, or an insurance
      conversation, open the{" "}
      <Link
        href="/beavercreek-oh/roof-inspection/"
        className="underline underline-offset-2"
      >
        Beavercreek roof inspection
      </Link>{" "}
      page. It covers what the walk includes, when to book one, Greene County
      permit rules, and the companies listed there.
    </p>
  );
}

export function hubFaqs(_city: City, base: Faq[]): Faq[] {
  const added: Faq = {
    question: "Where do I find a roof inspection in Beavercreek?",
    answer:
      "Open the Beavercreek roof inspection page for what a walk covers, when to book one, Greene County permit rules, and the companies listed there. Each company card has a Request an estimate button. RoofingLists is a directory, not a contractor.",
  };
  return [...base, added];
}

function isCostQuestion(faq: Faq): boolean {
  return faq.question.startsWith("What does ") && faq.question.includes(" cost in ");
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const cost: Faq = {
    question: `What does a roof inspection cost in ${city.name}?`,
    answer: `${site.name} does not publish a ${city.name}-specific price. Nationally, Angi puts the 2026 average roof inspection at $257, based on 2,573 verified projects, with most homeowners paying $125 to $392 and a published range of $75 to $1,200. A physical inspection typically costs $75 to $200, a drone inspection $150 to $400, and an infrared inspection $400 to $600. Some contractors offer a basic inspection for free before performing work. Your job may be outside that range. Ask the company for a written number.`,
  };
  const added: Faq[] = [
    {
      question: `What does a ${city.name} roof inspection cover?`,
      answer: `A professional roof inspection checks structural support, the condition of the roofing material, and interior signs of damage, then should give you a written report (Angi). In ${city.name} that usually means architectural shingles, flashing at vents or chimneys, ridge vents, the attic, and any HOA-visible planes. ${site.name} does not invent an inspection score.`,
    },
    {
      question: `When should I get a roof inspection in ${city.name}?`,
      answer: `Angi recommends a professional inspection at least once a year, ideally in early fall or early spring. It also lists booking one after a storm with high winds, debris, heavy rain or snow; before buying a home; when selling or refinancing; when your insurance company requests an inspection; and if you already see ceiling leaks or other damage.`,
    },
    {
      question: `Do I need a Greene County permit for a ${city.name} roof inspection or reroof?`,
      answer: `The inspection itself is not a county permit inspection. The City of Beavercreek issues zoning permits only; building permits come from Greene County Building Regulation, which serves Beavercreek. A July 15, 2025 Greene County memo says asphalt shingle replacement and re-roofing that does not involve structural repairs does not require a county permit, but the work must still follow manufacturer requirements and Residential Code of Ohio or Ohio Building Code Chapters 8 and 9. A building permit is required if you replace structural sheathing, rafters, or trusses.`,
    },
    {
      question: `Will insurance pay for a ${city.name} roof inspection?`,
      answer: `Angi says that if your homeowners insurance company required the inspection, the insurer covers that cost, and that if you book one on your own you pay out of pocket. Policy wording, deductibles, and limits still decide what a later claim pays. ${site.name} is not an insurance company.`,
    },
  ];
  const out: Faq[] = [];
  let placed = false;
  for (const faq of base) {
    if (isCostQuestion(faq)) {
      out.push(cost, ...added);
      placed = true;
    } else {
      out.push(faq);
    }
  }
  if (!placed) out.push(cost, ...added);
  return out;
}
