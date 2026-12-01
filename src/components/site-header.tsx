import Link from "next/link";
import { HeaderPrimaryCta } from "@/components/header-primary-cta";
import { LogoIcon, Wordmark } from "@/theme/logo-mark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        <Link href="/" className="group min-w-0">
          <span className="flex items-center gap-2.5">
            <LogoIcon />
            <span className="whitespace-nowrap text-[19px] sm:text-[22px]">
              <Wordmark />
            </span>
          </span>
          <p className="type-eyebrow mt-1 hidden text-[10px] sm:block">
            Roofing quote directory
          </p>
        </Link>
        <nav
          aria-label="Primary"
          className="flex shrink-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] sm:gap-5"
        >
          <Link href="/#cities" className="hover:underline">
            Cities
          </Link>
          <Link href="/for-pros/" className="hover:underline">
            For pros
          </Link>
          <HeaderPrimaryCta />
        </nav>
      </div>
    </header>
  );
}
