import type { ReactNode } from "react";
import type { City, Service } from "@/config/site";
import type { Faq } from "@/lib/content";
import * as beavercreekRoofInspection202612 from "./beavercreek-roof-inspection-2026-12";
import * as nearbyBeavercreekInspectionLink202612 from "./nearby-beavercreek-inspection-link-2026-12";
import * as ketteringRoofRepair202612 from "./kettering-roof-repair-2026-12";
import * as dublinRoofRepair202612 from "./dublin-roof-repair-2026-12";
import * as pickeringtonHub202612 from "./pickerington-hub-2026-12";
import * as daytonHub202612 from "./dayton-hub-2026-12";
import * as columbusHubLinks202612 from "./columbus-hub-links-2026-12";
import * as bellbrookRoofRepair202612 from "./bellbrook-roof-repair-2026-12";
import * as bellbrookStormDamage202612 from "./bellbrook-storm-damage-2026-12";
import * as shortMeta202612 from "./short-meta-2026-12";
import { pageBlockRegistry } from "./registry";

/** A page-specific block: optional title/H1/meta, cost lines, section, and FAQ edits. */
export type PageBlock = {
  pageTitle?: () => string;
  lockedH1?: () => string;
  metaDescription?: (listingCount: number, city: City, service: Service) => string;
  costLead?: (fallback: string) => string;
  CostLines?: () => ReactNode;
  Section?: (props: { city: City }) => ReactNode;
  HubNote?: (props: { city: City }) => ReactNode;
  faqs?: (city: City, base: Faq[]) => Faq[];
  hubFaqs?: (city: City, base: Faq[]) => Faq[];
};

const blocks: Record<string, PageBlock> = {
  "beavercreek-roof-inspection-2026-12": beavercreekRoofInspection202612,
  "nearby-beavercreek-inspection-link-2026-12": nearbyBeavercreekInspectionLink202612,
  "kettering-roof-repair-2026-12": ketteringRoofRepair202612,
  "dublin-roof-repair-2026-12": dublinRoofRepair202612,
  "pickerington-hub-2026-12": pickeringtonHub202612,
  "dayton-hub-2026-12": daytonHub202612,
  "columbus-hub-links-2026-12": columbusHubLinks202612,
  "bellbrook-roof-repair-2026-12": bellbrookRoofRepair202612,
  "bellbrook-storm-damage-2026-12": bellbrookStormDamage202612,
  "short-meta-2026-12": shortMeta202612,
};

function blockFor(key: string): PageBlock | undefined {
  const id = pageBlockRegistry[key];
  return id ? blocks[id] : undefined;
}

function serviceKey(city: City, service: Service): string {
  return `${city.slug}:${service.slug}`;
}

export function pageBlockTitle(city: City, service: Service, fallback: string): string {
  return blockFor(serviceKey(city, service))?.pageTitle?.() ?? fallback;
}

export function pageBlockH1(city: City, service: Service, fallback: string): string {
  return blockFor(serviceKey(city, service))?.lockedH1?.() ?? fallback;
}

export function pageBlockDescription(
  city: City,
  service: Service,
  listingCount: number,
  fallback: string
): string {
  return blockFor(serviceKey(city, service))?.metaDescription?.(listingCount, city, service) ?? fallback;
}

export function pageBlockFaqs(city: City, service: Service, base: Faq[]): Faq[] {
  const block = blockFor(serviceKey(city, service));
  return block?.faqs ? block.faqs(city, base) : base;
}

export function pageBlockCostLead(
  city: City,
  service: Service,
  fallback: string
): string | undefined {
  const lead = blockFor(serviceKey(city, service))?.costLead;
  return lead ? lead(fallback) : undefined;
}

export function PageBlockCostLines({
  city,
  service,
}: {
  city: City;
  service: Service;
}) {
  const CostLines = blockFor(serviceKey(city, service))?.CostLines;
  return CostLines ? <CostLines /> : null;
}

export function PageBlockSection({
  city,
  service,
}: {
  city: City;
  service: Service;
}) {
  const Section = blockFor(serviceKey(city, service))?.Section;
  return Section ? <Section city={city} /> : null;
}

export function PageBlockHubNote({ city }: { city: City }) {
  const HubNote = blockFor(`${city.slug}:hub`)?.HubNote;
  return HubNote ? <HubNote city={city} /> : null;
}

export function pageBlockHubFaqs(city: City, base: Faq[]): Faq[] {
  const block = blockFor(`${city.slug}:hub`);
  return block?.hubFaqs ? block.hubFaqs(city, base) : base;
}
