import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { site } from "@/config/site";
import { shareMeta } from "@/lib/share-meta";

const PATH = "/sources/";
const title = `Roofing Cost and Ohio Contractor Sources | ${site.name}`;
const description =
  "Named sources RoofingLists cites for roof repair, inspection, ice dam, and storm costs, insurance facts, Ohio contractor checks, and Greene County permit rules. We do not invent city-specific prices.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  ...shareMeta(title, description, PATH),
};

const sources = [
  {
    name: "Angi, How Much Does Ice Dam Removal Cost? (2026, updated Oct 29, 2026)",
    href: "https://www.angi.com/articles/ice-dam-removal-cost.htm",
    usedFor:
      "National ice dam removal average and range, method prices (steam, manual chipping or raking, chemical), and labor rates on roof-repair pages.",
  },
  {
    name: "Angi, How Much Does It Cost to Repair a Roof Leak? (2026, updated Oct 12, 2026)",
    href: "https://www.angi.com/articles/cost-to-fix-leaky-roof.htm",
    usedFor:
      "National roof leak repair average and range, ice-damming leak and cracked-flashing ranges, and the warranty note on roof-repair pages; storm or physical damage leak repair range ($150 to $13,000) on storm-damage pages.",
  },
  {
    name: "Angi, How Much Does Roof Repair Cost? (2026)",
    href: "https://www.angi.com/articles/how-much-do-roof-repairs-cost.htm",
    usedFor:
      "Updated national roof repair range ($395 to $1,971, average $1,176, based on 32,999 projects) on roof-repair and storm-damage pages.",
  },
  {
    name: "Angi 2026 roof replacement",
    href: "https://www.angi.com/articles/how-much-does-roof-replacement-cost.htm",
    usedFor:
      "The national roof replacement average of about $9,607 already cited in the cost guide, kept unchanged.",
  },
  {
    name: "Insurance Information Institute, How to protect your home from water damage",
    href: "https://www-legacy.iii.org/article/how-protect-your-home-water-damage",
    usedFor:
      "The note that a standard homeowners or renters policy generally covers water damage from ice dams, burst pipes, and wind-driven rain, and water that comes from the top down.",
  },
  {
    name: "Ohio Attorney General, Severe Weather Brings Out Scammers, Yost Warns (Aug 9, 2024)",
    href: "https://www.ohioattorneygeneral.gov/Media/News-Releases/August-2024/Severe-Weather-Brings-Out-Scammers-Yost-Warns",
    usedFor:
      "Ohio Attorney General checks for storm repair contractors, the three-day door-to-door cancellation right under the Home Solicitation Sales Act, and the OhioProtects.org / 800-282-0515 reporting line.",
  },
  {
    name: "Ohio Attorney General, Consumer Tips: Home Improvement",
    href: "https://ohioattorneygeneral.gov/Individuals-and-Families/Consumers/Consumer-Tips/Consumer-Tips-Home-Improvement",
    usedFor:
      "Get insurance-payment specifics in writing, and the note that Ohio does not require a state home-improvement license although many cities do.",
  },
  {
    name: "Angi, How Much Does a Roof Inspection Cost? (2026, updated Sep 23, 2026)",
    href: "https://www.angi.com/articles/how-much-does-roof-inspection-cost.htm",
    usedFor:
      "National roof inspection average ($257, based on 2,573 verified projects), typical range ($125 to $392), overall range ($75 to $1,200), physical/drone/infrared type prices, attic and certification add-ons, and the note that some contractors offer a basic inspection for free before work, on the Beavercreek roof-inspection page.",
  },
  {
    name: "Angi, Roof Inspection Guide: Everything You Should Know (updated Jul 9, 2026)",
    href: "https://www.angi.com/articles/professional-roof-inspection-what-expect.htm",
    usedFor:
      "What a professional roof inspection covers (structural support, roofing material, interior signs of damage), when to schedule one (yearly in early fall or spring, after storms, before buying, when selling or refinancing, when an insurer requests one, or if you see leaks), the written-report note, and whether insurance pays for an inspection you were required to get, on the Beavercreek roof-inspection page.",
  },
  {
    name: "Greene County Building Regulation, Roof Asphalt Shingle Replacement memo (Jul 15, 2025)",
    href: "https://www.greenecountyohio.gov/DocumentCenter/View/33512/Roof-Asphalt-Shingle-Replacement",
    usedFor:
      "Greene County treats asphalt shingle replacement and re-roofing as a minor repair under OBC and RCO Section 102.10.2, so no county permit is required unless structural sheathing, rafters, or trusses are replaced; new shingles must still meet manufacturer requirements and RCO or OBC Chapters 8 and 9.",
  },
  {
    name: "Greene County, OH, Building Regulation",
    href: "https://www.greenecountyohio.gov/139/Building-Regulation",
    usedFor:
      "Greene County Building Regulation provides residential and commercial permit and inspection services for Beavercreek (the city is not on the county's exception list), and zoning approval comes from the local zoning jurisdiction.",
  },
  {
    name: "City of Beavercreek, Online Permit Center & Permit Applications",
    href: "https://www.beavercreekohio.gov/142/Online-Permit-Center-Permit-Applications",
    usedFor:
      "The City of Beavercreek issues zoning permits only; building permits, including those handled by Greene County Building Regulation, are obtained from the county.",
  },
];

export default function SourcesPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: PATH, label: "Sources" },
        ]}
      />
      <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight">
        Sources
      </h1>
      <p className="mt-4 text-base leading-7">
        {site.name} cites national published ranges and official guidance. We
        do not invent city-specific prices, star ratings, or license numbers.
      </p>
      <ul className="mt-8 space-y-4">
        {sources.map((source) => (
          <li
            key={source.href + source.name}
            className="rounded-md border border-border bg-card p-5"
          >
            <a
              href={source.href}
              className="font-medium underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              {source.name}
            </a>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {source.usedFor}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm leading-6">
        <Link href="/how-we-list/" className="underline underline-offset-2">
          How RoofingLists works
        </Link>
      </p>
    </article>
  );
}
