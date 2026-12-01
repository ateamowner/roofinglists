import Link from "next/link";
import type { City } from "@/config/site";

/**
 * One-paragraph pointer from nearby-city roof-inspection pages to the
 * Beavercreek inspection URL, so that query is not split across cities.
 * Do not register this block on Moraine: that page was cannibalizing the
 * same keyword.
 */

export function Section({ city }: { city: City }) {
  return (
    <section className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        Looking for a Beavercreek roof inspection?
      </h2>
      <p className="mt-3 text-base leading-7">
        This page is for roof inspections in {city.name}, Ohio. Beavercreek
        has its own URL, with what a walk covers, when to book one, Greene
        County permit rules, and the companies listed there:{" "}
        <Link
          href="/beavercreek-oh/roof-inspection/"
          className="underline underline-offset-2"
        >
          Beavercreek roof inspection
        </Link>
        .
      </p>
    </section>
  );
}
