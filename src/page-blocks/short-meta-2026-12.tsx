import type { City, Service } from "@/config/site";

/**
 * Shorter meta description for pages whose shared-template meta runs 156 to 159
 * characters (12/14 visibility audit). Registered only on those pages, so the
 * shared template in src/lib/content.ts, and every other page's lastmod, stay
 * untouched. Same facts as the template: listing count, city, and the BBB check.
 */
export function metaDescription(
  listingCount: number,
  city: City,
  service: Service
): string {
  const noun = service.name.toLowerCase();
  return `Compare ${listingCount} verified ${noun} companies in ${city.name}, ${city.stateAbbr}, checked against their sites and BBB profiles. Request an estimate.`;
}
