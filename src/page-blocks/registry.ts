/**
 * Pages that show a page-specific block, one line per page: "city:service": "block"
 * or "city:hub": "block". The block id names a file in this folder.
 * src/lib/lastmod.ts dates each page listed here from its own line, its block
 * file and index.tsx, so a page block bumps sitemap lastmod only on the pages
 * that show it. Remove a line to take the block off that page.
 */
export const pageBlockRegistry: Record<string, string> = {
  "beavercreek-oh:roof-inspection": "beavercreek-roof-inspection-2026-12",
  "beavercreek-oh:hub": "beavercreek-roof-inspection-2026-12",
  "dayton-oh:roof-inspection": "nearby-beavercreek-inspection-link-2026-12",
  "riverside-oh:roof-inspection": "nearby-beavercreek-inspection-link-2026-12",
  "fairborn-oh:roof-inspection": "nearby-beavercreek-inspection-link-2026-12",
  "kettering-oh:roof-inspection": "nearby-beavercreek-inspection-link-2026-12",
  "bellbrook-oh:roof-inspection": "nearby-beavercreek-inspection-link-2026-12",
  "kettering-oh:roof-repair": "kettering-roof-repair-2026-12",
  "dublin-oh:roof-repair": "dublin-roof-repair-2026-12",
  "pickerington-oh:hub": "pickerington-hub-2026-12",
  "dayton-oh:hub": "dayton-hub-2026-12",
  "columbus-oh:hub": "columbus-hub-links-2026-12",
  "bellbrook-oh:roof-repair": "bellbrook-roof-repair-2026-12",
  "bellbrook-oh:storm-damage": "bellbrook-storm-damage-2026-12",
  "huber-heights-oh:roof-replacement": "short-meta-2026-12",
  "huber-heights-oh:roof-inspection": "short-meta-2026-12",
  "upper-arlington-oh:roof-replacement": "short-meta-2026-12",
  "upper-arlington-oh:roof-inspection": "short-meta-2026-12",
  "pickerington-oh:roof-replacement": "short-meta-2026-12",
  "west-carrollton-oh:roof-replacement": "short-meta-2026-12",
  "west-carrollton-oh:roof-inspection": "short-meta-2026-12",
  "reynoldsburg-oh:roof-replacement": "short-meta-2026-12",
};
