/**
 * RoofingLists hero illustration: pure CSS/SVG (no photos, no licensing).
 * Stacked gable roof outlines over scalloped shingle rows, over an accent radial glow
 * and static grain, all drawn from theme tokens. Decorative only.
 */
export function HeroArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <svg
        className="absolute right-[-30%] top-1/2 h-[115%] w-auto -translate-y-1/2 opacity-[0.45] sm:right-[-8%] lg:right-[2%]"
        viewBox="0 0 600 600"
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke="var(--primary)" strokeLinejoin="round" strokeLinecap="round">
          <path d="M120 300 360 110l240 190" strokeWidth="2" opacity=".75" />
          <path d="M170 330 360 180l190 150" strokeWidth="1.3" opacity=".45" />
          <path d="M220 360 360 250l140 110" strokeWidth="1" opacity=".28" />
          <path d="M470 196v-60h36v88" strokeWidth="1.6" opacity=".6" />
        </g>
        <g stroke="var(--accent-soft)" strokeWidth="1.1" opacity=".22">
          <path d="M60 420c20 24 40 24 60 0s40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0" />
          <path d="M30 465c20 24 40 24 60 0s40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0" />
          <path d="M60 510c20 24 40 24 60 0s40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0" />
          <path d="M30 555c20 24 40 24 60 0s40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0 40 24 60 0" />
        </g>
        <path d="M120 300h480" stroke="var(--primary)" strokeWidth="1" opacity=".3" />
      </svg>
      <div className="grain absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
