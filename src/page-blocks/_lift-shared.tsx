import Link from "next/link";
import { getListings } from "@/lib/listings";

/** Shared helpers for the 12/9 visibility page blocks. Renders nothing on its own. */

export function listedNames(citySlug: string, serviceSlug: string): string[] {
  return getListings(citySlug, serviceSlug).map((listing) => listing.name);
}

export function joinAnd(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

export function PageLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="underline underline-offset-2">
      {children}
    </Link>
  );
}
