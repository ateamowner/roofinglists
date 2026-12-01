import type { ReactNode } from "react";
import type { City, Service } from "@/config/site";
import type { Faq } from "@/lib/content";
import * as iceDamsWinterLeaks202612 from "./ice-dams-winter-leaks-2026-12";
import * as stormDamageInsuranceOhio202612 from "./storm-damage-insurance-ohio-2026-12";
import { seasonalRegistry } from "./registry";

/** A seasonal block: optional cost-guide lead/lines, section, and FAQ edits. */
export type SeasonalBlock = {
  costLead?: (city: City, fallback: string) => string;
  CostLines?: (props: { city: City }) => ReactNode;
  Section?: (props: { city: City }) => ReactNode;
  faqs?: (city: City, base: Faq[]) => Faq[];
};

const blocks: Record<string, SeasonalBlock> = {
  "ice-dams-winter-leaks-2026-12": iceDamsWinterLeaks202612,
  "storm-damage-insurance-ohio-2026-12": stormDamageInsuranceOhio202612,
};

function blockFor(city: City, service: Service): SeasonalBlock | undefined {
  const id = seasonalRegistry[`${city.slug}:${service.slug}`];
  return id ? blocks[id] : undefined;
}

/** FAQ list for the page (visible list and FAQPage JSON-LD use the same array). */
export function seasonalFaqs(city: City, service: Service, base: Faq[]): Faq[] {
  const block = blockFor(city, service);
  return block?.faqs ? block.faqs(city, base) : base;
}

/** Replaces the cost-guide lead paragraph when a block updates the cited range. */
export function seasonalCostLead(
  city: City,
  service: Service,
  fallback: string
): string | undefined {
  const lead = blockFor(city, service)?.costLead;
  return lead ? lead(city, fallback) : undefined;
}

/** Extra sourced lines rendered inside the cost guide, after its main line. */
export function SeasonalCostLines({ city, service }: { city: City; service: Service }) {
  const CostLines = blockFor(city, service)?.CostLines;
  return CostLines ? <CostLines city={city} /> : null;
}

export function SeasonalSection({ city, service }: { city: City; service: Service }) {
  const Section = blockFor(city, service)?.Section;
  return Section ? <Section city={city} /> : null;
}
