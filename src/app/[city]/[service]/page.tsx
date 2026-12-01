import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CostGuide } from "@/components/cost-guide";
import { FaqList } from "@/components/faq-list";
import { HowToChoose } from "@/components/how-to-choose";
import { NearbyCityLinks, RelatedServiceLinks } from "@/components/internal-links";
import { JsonLd } from "@/components/json-ld";
import { ListingsBlock } from "@/components/listings-block";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  getCity,
  getService,
  lockedH1,
  pageTitle,
  services,
} from "@/config/site";
import {
  costGuideCopy,
  faqs,
  howToChoose,
  introParagraphs,
  metaDescription,
} from "@/lib/content";
import { getListings, isThinServicePage } from "@/lib/listings";
import {
  faqPageSchema,
  listingsItemListSchema,
  publisherLocalBusiness,
  servicePageBreadcrumbs,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import {
  SeasonalCostLines,
  SeasonalSection,
  seasonalCostLead,
  seasonalFaqs,
} from "@/seasonal";
import {
  PageBlockCostLines,
  PageBlockSection,
  pageBlockCostLead,
  pageBlockDescription,
  pageBlockFaqs,
  pageBlockH1,
  pageBlockTitle,
} from "@/page-blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.flatMap((city) =>
    services.map((service) => ({
      city: city.slug,
      service: service.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; service: string }>;
}): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service) return {};

  const listingCount = getListings(city.slug, service.slug).length;
  const title = pageBlockTitle(city, service, pageTitle(service, city));
  const description = pageBlockDescription(
    city,
    service,
    listingCount,
    metaDescription(city, service, listingCount)
  );
  return {
    title,
    description,
    alternates: { canonical: `/${city.slug}/${service.slug}/` },
    ...(isThinServicePage(city.slug, service.slug)
      ? { robots: { index: false, follow: true } }
      : {}),
    ...shareMeta(title, description, `/${city.slug}/${service.slug}/`),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ city: string; service: string }>;
}) {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service) notFound();

  const heading = pageBlockH1(city, service, lockedH1(service, city));
  const intro = introParagraphs(city, service);
  const choose = howToChoose(city, service);
  const cost = costGuideCopy(city);
  const listings = getListings(city.slug, service.slug);
  const questions = pageBlockFaqs(
    city,
    service,
    seasonalFaqs(city, service, faqs(city, service, listings))
  );
  const itemList = listingsItemListSchema(city, service, listings);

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
          servicePageBreadcrumbs(city, service),
          ...(itemList ? [itemList] : []),
        ]}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: `/${city.slug}`, label: `${city.name}, ${city.stateAbbr}` },
          { href: `/${city.slug}/${service.slug}`, label: service.name },
        ]}
      />

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[minmax(0,1fr)_22rem] md:grid-rows-[auto_1fr]">
        <header id="hero" className="md:col-start-1">
          <p className="text-[13px] font-medium leading-[18px] text-primary">
            {city.name}, {city.stateAbbr}
            {city.status === "coming_soon" ? " · Coming soon" : null}
          </p>
          <h1 className="mt-2 font-heading text-[clamp(1.5rem,6.2vw,2rem)] font-semibold leading-[1.25] tracking-tight text-balance md:text-[40px] md:leading-[48px]">
            {heading}
          </h1>
          <TrustStrip className="mt-4" />
          {intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base leading-[26px]">
              {paragraph}
            </p>
          ))}
        </header>

        <aside className="md:col-start-2 md:row-span-2 md:self-start md:sticky md:top-24">
          <QuoteFormLoader city={city} service={service} />
        </aside>

        <div className="md:col-start-1">
          <ListingsBlock listings={listings} city={city} service={service} />
          <HowToChoose content={choose} />
          <CostGuide
            content={cost}
            lead={
              pageBlockCostLead(city, service, cost.paragraphs[0]) ??
              seasonalCostLead(city, service, cost.paragraphs[0])
            }
          >
            <SeasonalCostLines city={city} service={service} />
            <PageBlockCostLines city={city} service={service} />
          </CostGuide>
          <SeasonalSection city={city} service={service} />
          <PageBlockSection city={city} service={service} />
          <FaqList faqs={questions} />
          <AdSlot />
          <RelatedServiceLinks city={city} current={service} />
          <NearbyCityLinks city={city} service={service} />
        </div>
      </div>
    </article>
  );
}
