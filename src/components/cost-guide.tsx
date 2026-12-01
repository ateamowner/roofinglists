import type { ReactNode } from "react";
import type { costGuideCopy } from "@/lib/content";

type Content = ReturnType<typeof costGuideCopy>;

export function CostGuide({
  content,
  lead,
  children,
}: {
  content: Content;
  /** Replaces the first paragraph when a seasonal block updates the cited range. */
  lead?: string;
  /** Extra sourced lines shown after the main line (seasonal blocks). */
  children?: ReactNode;
}) {
  return (
    <section id="cost" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        {content.heading}
      </h2>
      <p className="mt-3 text-base leading-7">
        {lead ?? content.paragraphs[0]}{" "}
        <cite className="not-italic">
          Sources:{" "}
          {content.citations.map((citation, index) => (
            <span key={citation.href}>
              {index > 0 ? "; " : null}
              <a
                href={citation.href}
                className="underline underline-offset-2"
                rel="noopener noreferrer"
                target="_blank"
              >
                {citation.label}
              </a>
            </span>
          ))}
          .
        </cite>
      </p>
      {children}
      {content.paragraphs.slice(1).map((paragraph) => (
        <p key={paragraph} className="mt-3 text-base leading-7">
          {paragraph}
        </p>
      ))}
    </section>
  );
}
