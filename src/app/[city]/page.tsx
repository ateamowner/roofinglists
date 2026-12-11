import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Disclosure } from "@/components/disclosure";
import { FaqList } from "@/components/faq-list";
import { NearbyCityLinks } from "@/components/internal-links";
import { JsonLd } from "@/components/json-ld";
import { ListingsBlock } from "@/components/listings-block";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  getCity,
  getParentCity,
  getService,
  servicePath,
  services,
  site,
  hubTitle,
} from "@/config/site";
import { hubFaqs, hubIntro, serviceCardBlurb } from "@/lib/content";
import { PageBlockHubNote, pageBlockHubFaqs } from "@/page-blocks";
import { getCityCompanies, isThinHub } from "@/lib/listings";
import {
  faqPageSchema,
  hubBreadcrumbs,
  hubListingsItemListSchema,
  publisherLocalBusiness,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) return {};

  const title = hubTitle(city);
  const description = `${site.name} hub for ${city.name}, ${city.stateAbbr}: verified roofing companies for repair, replacement, storm damage, and inspection. Not a contractor.`;
  return {
    title,
    description,
    alternates: { canonical: `/${city.slug}/` },
    ...(isThinHub(
      city.slug,
      services.map((service) => service.slug)
    )
      ? { robots: { index: false, follow: true } }
      : {}),
    ...shareMeta(title, description, `/${city.slug}/`),
  };
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) notFound();

  const roofRepair = getService("roof-repair");
  const parent = getParentCity(city);
  const questions = pageBlockHubFaqs(city, hubFaqs(city));
  const intro = hubIntro(city);
  const listings = getCityCompanies(
    city.slug,
    services.map((service) => service.slug)
  );
  const itemList = hubListingsItemListSchema(city, listings);

  return (
    <article className="relative isolate mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-screen -translate-x-1/2 opacity-80"
      />
      <JsonLd
        data={[
          publisherLocalBusiness(city),
          faqPageSchema(questions),
          hubBreadcrumbs(city),
          ...(itemList ? [itemList] : []),
        ]}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: `/${city.slug}`, label: `${city.name}, ${city.stateAbbr}` },
        ]}
      />

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1fr)_22rem]">
        <div id="hero">
          <p className="text-[13px] font-medium leading-[18px] text-primary">
            {city.state}
            {city.status === "coming_soon" ? " · Coming soon" : null}
          </p>
          <h1 className="mt-2 font-heading text-[clamp(1.5rem,6.2vw,2rem)] font-semibold leading-[1.25] tracking-tight text-balance md:text-[40px] md:leading-[48px]">
            {`Roofing in ${city.name}, ${city.stateAbbr}`}
          </h1>
          <TrustStrip className="mt-4" />
          {city.status === "coming_soon" ? (
            <p className="mt-4 text-base leading-[26px]">
              The {city.name} hub is coming soon. {site.name} opened this URL so
              nearby-city links stay valid. You can still request a quote.{" "}
              {parent ? (
                <>
                  The live market page is{" "}
                  <Link href={`/${parent.slug}/`} className="underline underline-offset-2">
                    {parent.name}
                  </Link>
                  .
                </>
              ) : null}
            </p>
          ) : (
            intro.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-[26px]">
                {paragraph}
              </p>
            ))
          )}
          <PageBlockHubNote city={city} />
          {city.slug === "dayton-oh" ? (
            <p className="mt-4 text-base leading-[26px]">
              Comparing companies? See{" "}
              <Link href="/best-roofing-companies-dayton-oh-2027/" className="underline underline-offset-2">
                best roofing companies in Dayton for 2027
              </Link>
              , every Dayton roofer we checked, A to Z.
            </p>
          ) : null}
          <Disclosure city={city} className="mt-4" />

          {roofRepair ? (
            <ListingsBlock
              listings={listings}
              city={city}
              service={roofRepair}
              heading={`Roofing companies in ${city.name}`}
              estimatePagePath={`/${city.slug}/`}
              estimateServiceLabel="roofing"
            />
          ) : null}

          <h2 className="mt-8 font-heading text-xl font-semibold">
            {`Services in ${city.name}`}
          </h2>
          <ul className="mt-3 grid gap-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={servicePath(city, service)}
                  className="block rounded-lg border border-border bg-card px-4 py-3 hover:border-primary"
                >
                  <span className="font-medium">
                    {service.name} companies in {city.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {serviceCardBlurb(city, service)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <FaqList faqs={questions} />
          <AdSlot />
          <NearbyCityLinks city={city} service={roofRepair} />
        </div>
        <aside className="md:sticky md:top-24 md:self-start">
          {roofRepair ? (
            <QuoteFormLoader city={city} service={roofRepair} />
          ) : null}
        </aside>
      </div>
    </article>
  );
}
