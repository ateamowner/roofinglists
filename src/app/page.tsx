import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { CityCardGrid } from "@/components/city-card-grid";
import { Disclosure } from "@/components/disclosure";
import { FaqList } from "@/components/faq-list";
import { ForProsBand } from "@/components/for-pros-band";
import { JsonLd } from "@/components/json-ld";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  citiesInRegion,
  cityPath,
  cityRegionHeadings,
  cityRegionOrder,
  services,
  site,
} from "@/config/site";
import { homeFaqs } from "@/lib/content";
import {
  faqPageSchema,
  organizationSchema,
  webSiteSchema,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import { HeroArt } from "@/theme/hero-art";
import { IdentityLine } from "@/components/identity-line";
import Link from "next/link";

const title = `Roofing Companies in Dayton, Columbus & Cincinnati`;
const description =
  "Verified roofing companies in Dayton, Columbus and Cincinnati, checked against each company's own site and BBB profile. No copied ratings.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  ...shareMeta(title, description, "/"),
};

export default function HomePage() {
  const questions = homeFaqs();

  return (
    <div className="w-full">
      <JsonLd
        data={[organizationSchema(), webSiteSchema(), faqPageSchema(questions)]}
      />
      <div className="relative isolate overflow-hidden">
        <HeroArt />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <section className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 md:grid-cols-[minmax(0,1fr)_22rem]">
          <div id="hero">
            <p className="type-label flex items-center gap-2 font-medium text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              {site.tagline}
            </p>
            <h1 className="mt-2 font-heading text-[clamp(1.5rem,6.2vw,2rem)] font-semibold leading-[1.25] tracking-tight text-balance md:text-[40px] md:leading-[48px]">
              Roof issue? Compare verified local roofers, then request an estimate.
            </h1>
            <p className="type-serif mt-5 max-w-xl text-[22px] leading-[1.25] text-foreground/90 sm:text-[26px]">
              {site.name} is a directory, not a contractor. Paid spots, when they
              exist, are labeled.
            </p>
            <TrustStrip className="mt-4" />
            <p className="mt-5 max-w-2xl text-base leading-[26px] text-muted-foreground">
              Each Dayton / Miami Valley, Columbus / Franklin County, and
              Cincinnati / Hamilton County service page lists up to four roofing
              companies, each checked against its own website and BBB profile.
              Every card has a Request an estimate button. We do not copy star
              ratings, and we never sell your request.
            </p>
            <Disclosure className="mt-3 max-w-2xl" />
          </div>
          <QuoteFormLoader />
        </section>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
      <section id="about-this-directory" className="mt-10 max-w-3xl">
        <IdentityLine />
        <p className="mt-3 text-base leading-7">
          Comparing Dayton roofers?{" "}
          <Link href="/best-roofing-companies-dayton-oh-2027/" className="underline">
            Best roofing companies in Dayton, OH (2027)
          </Link>{" "}
          lists every Dayton company we checked, A to Z. Full method:{" "}
          <Link href="/how-we-list/" className="underline">
            how RoofingLists works
          </Link>
          .
        </p>
      </section>
      <CityCardGrid
        regions={cityRegionOrder.map((region) => {
          const copy = cityRegionHeadings[region];
          return {
            region,
            heading: copy.heading,
            intro: copy.intro,
            cities: citiesInRegion(region).map((city) => ({
              slug: city.slug,
              name: city.name,
              stateAbbr: city.stateAbbr,
              href: `${cityPath(city)}/`,
            })),
          };
        })}
      />

      <div className="mt-14">
        <ForProsBand />
      </div>

      <section className="mt-14">
        <h2 className="font-heading text-2xl font-semibold">
          What is on a city page
        </h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            "A locked H1 naming the service, the city, and the year",
            "A disclosure that this is a directory and paid spots are labeled",
            "How to choose: license, material, ice and access, written scope, reviews with addresses, insurance vs out of pocket, warranty",
            "National cost ranges cited to Angi, not a local survey",
            "Five FAQs that match the on-page questions in schema",
            "Up to three verified companies, each linked to its own BBB profile, with a Request an estimate button",
          ].map((item) => (
            <li
              key={item}
              className="rounded-lg border border-border bg-card px-4 py-3 text-sm leading-6"
            >
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-heading text-2xl font-semibold">Services we index</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <span className="font-medium">{service.name}.</span>{" "}
              <span className="text-muted-foreground">{service.blurb}</span>
            </li>
          ))}
        </ul>
      </section>

      <FaqList faqs={questions} />
      <AdSlot />
      </div>
    </div>
  );
}
