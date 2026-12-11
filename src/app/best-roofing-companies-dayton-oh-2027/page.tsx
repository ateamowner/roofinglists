import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Disclosure } from "@/components/disclosure";
import { JsonLd } from "@/components/json-ld";
import { MethodBox } from "@/components/method-box";
import { getCity, servicePath, services, site } from "@/config/site";
import { getListings } from "@/lib/listings";
import { breadcrumbSchema } from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import {
  companyLeadParams,
  companySlug,
  leadAttrs,
  withDirectoryUtm,
} from "@/lib/tracking";
import type { Listing } from "@/types/listing";

/**
 * "Best roofing companies in Dayton, OH 2027" guide (AIO 2026-12-11).
 * Same structure as plumberlists.com/best-plumbers-dayton-oh-2027/ and
 * hvaclists.com/best-hvac-companies-dayton-oh-2027/.
 * Built only from the verified dayton-oh rows in data/listings.json.
 * No ratings, review counts, prices, or rankings are invented here.
 * Companies are listed A to Z. Paid tiers (if any) are labeled.
 */

const PATH = "/best-roofing-companies-dayton-oh-2027/";
const CITY_SLUG = "dayton-oh";

type Company = {
  name: string;
  legalName?: string;
  phone: string;
  website?: string;
  bbbProfile: string;
  areas: string[];
  yearStarted?: number | null;
  yearStartedSource?: string;
  bbbAccreditedSince?: string | null;
  tiers: Listing["tier"][];
  services: { slug: string; name: string }[];
  lastChecked: string;
};

function newestChecked(listing: Listing): string {
  return (listing.sources ?? [])
    .map((s) => s.checked)
    .filter(Boolean)
    .sort()
    .at(-1) ?? "";
}

function daytonCompanies(): Company[] {
  const byName = new Map<string, Company>();
  for (const service of services) {
    for (const listing of getListings(CITY_SLUG, service.slug)) {
      const existing = byName.get(listing.name);
      const company: Company = existing ?? {
        name: listing.name,
        legalName: listing.legal_name,
        phone: listing.phone,
        website: listing.website,
        bbbProfile: listing.profile_url,
        areas: listing.areas_served,
        yearStarted: listing.year_started,
        yearStartedSource: listing.year_started_source,
        bbbAccreditedSince: listing.bbb_accredited ? listing.bbb_accredited_since : null,
        tiers: [],
        services: [],
        lastChecked: "",
      };
      company.tiers.push(listing.tier);
      if (!company.services.some((s) => s.slug === service.slug)) {
        company.services.push({ slug: service.slug, name: service.name });
      }
      const checked = newestChecked(listing);
      if (checked > company.lastChecked) company.lastChecked = checked;
      byName.set(listing.name, company);
    }
  }
  return Array.from(byName.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

function usDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${m}/${d}/${y}` : iso;
}

const companies = daytonCompanies();
const paidCount = companies.filter((c) =>
  c.tiers.some((t) => t !== "standard")
).length;
const checkedDates = companies.map((c) => c.lastChecked).filter(Boolean).sort();
const firstChecked = checkedDates[0];
const lastChecked = checkedDates.at(-1);

const title = `Best Roofing Companies in Dayton, OH (2027) | ${site.name}`;
const description = `${companies.length} Dayton roofing companies we checked against their own websites and BBB profiles. Listed A to Z, not ranked, no copied ratings, paid spots labeled.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: PATH },
  ...shareMeta(title, description, PATH),
};

const faqs = [
  {
    question: "How did you pick these Dayton roofing companies?",
    answer:
      "Each company here is based in or serves Dayton, and we checked its name, address, phone, services and service area against its own website and its BBB profile. We list them A to Z. We do not rank them by quality, reviews, or price.",
  },
  {
    question: "Does Ohio license roofers?",
    answer:
      "No. Ohio does not license roofing contractors at the state level, and the City of Dayton's registered contractor lists cover electrical, heating, pipe laying and plumbing, not roofing. Ask the roofer about permits for your job and check its BBB profile and insurance before work starts.",
  },
  {
    question: "Did any company pay to be on this page?",
    answer:
      paidCount === 0
        ? `No. As of this update, none of the ${companies.length} companies paid for a spot. If a company buys a paid spot later, it will be labeled.`
        : `${paidCount} of the companies below have a paid spot, and each one is labeled. Paying does not skip our checks.`,
  },
  {
    question: `Is ${site.name} a roofer?`,
    answer: `No. ${site.name} is a directory. We do not do roofing work, and we do not set prices for the companies listed here.`,
  },
];

export default function BestRoofingDayton2027() {
  const city = getCity(CITY_SLUG);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Roofing companies serving Dayton, OH (2027)",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: companies.length,
    itemListElement: companies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: c.website ?? c.bbbProfile,
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd
        data={[
          itemList,
          faqSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Dayton, OH", path: "/dayton-oh/" },
            { name: "Best roofing companies 2027", path: PATH },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/dayton-oh/", label: "Dayton, OH" },
          { href: PATH, label: "Best roofing companies 2027" },
        ]}
      />
      <h1 className="mt-4 font-heading text-[clamp(1.5rem,6.2vw,2rem)] font-semibold leading-[1.25] tracking-tight md:text-[40px] md:leading-[48px]">
        Best roofing companies in Dayton, OH for 2027
      </h1>
      <MethodBox
        points={[
          "Ohio has no state roofing license, and the City of Dayton's registered contractor lists cover electrical, heating, pipe laying and plumbing, not roofing. So each company is checked against its own website and its BBB profile instead.",
          "Name, phone, services, start year and the cities it serves come from those sources (address too, where the company publishes one), and every source is cited in our data with the date we checked it.",
          "Listed A to Z. No star ratings, review counts or prices. Paid spots, if any, are labeled.",
        ]}
        checked={
          firstChecked && lastChecked
            ? `Sources last checked ${firstChecked === lastChecked ? usDate(lastChecked) : `${usDate(firstChecked)} to ${usDate(lastChecked)}`}.`
            : null
        }
        registryUrl="https://www.daytonohio.gov/691/Registered-Contractors-Lists"
        registryLabel="City of Dayton Registered Contractors Lists"
      />
      <p className="mt-4 text-base leading-7">
        Here are {companies.length} roofing companies that serve Dayton. Each
        one is listed on at least one of our Dayton roofing pages, and they are
        listed A to Z here, not ranked.
      </p>
      <p className="mt-3 rounded-md border border-border bg-muted/60 px-3 py-2 text-sm">
        {paidCount === 0
          ? "No company paid to be on this page. Paid spots, if any are added later, are labeled."
          : `${paidCount} paid spot(s) on this page are labeled. Paying does not skip our checks.`}
      </p>

      <h2 className="mt-10 font-heading text-2xl font-semibold">
        What &quot;best&quot; means on this page
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
        <li>Based in Dayton or names Dayton as a service area on its own site or BBB profile.</li>
        <li>Name and phone match between its website and its BBB profile.</li>
        <li>A working public phone number and website.</li>
        <li>
          We do not use star ratings, review counts, or prices, because we
          cannot verify them for every company the same way. Read reviews on
          each company&apos;s BBB profile.
        </li>
      </ul>

      <h2 className="mt-10 font-heading text-2xl font-semibold">
        The {companies.length} companies (A to Z)
      </h2>
      <ol className="mt-4 space-y-4">
        {companies.map((c) => (
          <li
            key={c.name}
            className="rounded-[14px] border border-border bg-card p-4 shadow-[0_12px_32px_rgba(19,32,43,.10)]"
          >
            {c.tiers.some((t) => t !== "standard") ? (
              <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                Featured (paid placement)
              </span>
            ) : null}
            <h3 className="mt-1 font-heading text-lg font-semibold">
              {c.website ? (
                <a
                  href={withDirectoryUtm(c.website, {
                    domain: site.domain,
                    citySlug: CITY_SLUG,
                    companySlug: companySlug(c.name),
                  })}
                  className="hover:underline"
                  rel="nofollow"
                  {...leadAttrs("lead_website", companyLeadParams(c.name, CITY_SLUG))}
                >
                  {c.name}
                </a>
              ) : (
                c.name
              )}
            </h3>
            <dl className="mt-2 grid gap-1 text-sm">
              <div>
                <dt className="inline font-medium">Listed for: </dt>
                <dd className="inline">
                  {c.services.map((s, i) => (
                    <span key={s.slug}>
                      {i > 0 ? ", " : ""}
                      <Link
                        href={`${servicePath(CITY_SLUG, s.slug)}/`}
                        className="underline"
                      >
                        {s.name.toLowerCase()} in Dayton
                      </Link>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="inline font-medium">Phone: </dt>
                <dd className="inline">
                  <a
                    href={`tel:${c.phone.replace(/\D/g, "")}`}
                    className="underline"
                    {...leadAttrs("lead_call", companyLeadParams(c.name, CITY_SLUG))}
                  >
                    {c.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="inline font-medium">BBB profile: </dt>
                <dd className="inline">
                  <a
                    href={c.bbbProfile}
                    className="underline"
                    rel="nofollow"
                    {...leadAttrs("lead_profile", companyLeadParams(c.name, CITY_SLUG))}
                  >
                    read reviews and complaints on BBB
                  </a>
                </dd>
              </div>
              {c.yearStarted ? (
                <div>
                  <dt className="inline font-medium">In business since: </dt>
                  <dd className="inline">
                    {c.yearStarted}
                    {c.yearStartedSource ? `. Source: ${c.yearStartedSource}` : ""}
                  </dd>
                </div>
              ) : null}
              {c.areas.length > 0 ? (
                <div>
                  <dt className="inline font-medium">Areas served: </dt>
                  <dd className="inline">{c.areas.join(", ")}</dd>
                </div>
              ) : null}
              {c.lastChecked ? (
                <div>
                  <dt className="inline font-medium">Last checked: </dt>
                  <dd className="inline">{usDate(c.lastChecked)}</dd>
                </div>
              ) : null}
            </dl>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 font-heading text-2xl font-semibold">
        How to pick one
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7">
        <li>Match the job to the company. A storm claim is different work than a planned replacement.</li>
        <li>Ask who pulls the permit and whether the crew is the company&apos;s own or a sub.</li>
        <li>Get the scope and price in writing before work starts, including tear-off and decking.</li>
        <li>Ask for the workmanship warranty in writing, separate from the shingle warranty.</li>
      </ol>

      <h2 className="mt-10 font-heading text-2xl font-semibold">Questions</h2>
      <dl className="mt-3 space-y-4">
        {faqs.map((f) => (
          <div key={f.question}>
            <dt className="font-semibold">{f.question}</dt>
            <dd className="mt-1 leading-7">{f.answer}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 text-sm text-muted-foreground">
        Sources: each company&apos;s own website and BBB profile, cited in our
        data. Full method:{" "}
        <Link href="/how-we-list/" className="underline">
          how RoofingLists works
        </Link>
        . Need help now?{" "}
        <Link href="/dayton-oh/roof-repair/" className="underline">
          Request a roofer in {city?.name ?? "Dayton"}
        </Link>
        .
      </p>
      <Disclosure className="mt-4" />
      <p className="mt-2 text-xs text-muted-foreground">Updated for 2027. {site.name} is not a roofer.</p>
    </article>
  );
}
