import { themeTokens } from "@/theme/tokens";

/**
 * RoofingLists logo: a gable roof chevron with a chimney over a short eave line, inside a rounded square, plus a split wordmark
 * ("ROOFING" in ink, "LISTS" in the accent). The text content
 * stays "RoofingLists" for screen readers and crawlers.
 */
export function LogoIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="none" stroke="var(--primary)" strokeWidth="1.6" />
      <path d="M21 9.5V6.5h2.6v5.4" fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M5.5 17.5 16 8l10.5 9.5" fill="none" stroke="var(--primary)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 16.5V24h14v-7.5" fill="none" stroke="var(--primary)" strokeWidth="1.6" opacity=".5" strokeLinejoin="round" />
      <path d="M14 24v-4.5h4V24" fill="var(--primary)" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  const [first, second] = themeTokens.identity.logoWords;
  return (
    <span className={`font-display uppercase leading-none tracking-[0.06em] ${className}`}>
      <span>{first}</span>
      <span className="text-primary">{second}</span>
    </span>
  );
}
