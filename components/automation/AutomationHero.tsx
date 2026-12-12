import Link from "next/link";
import { ArrowLeft, ArrowRight, PlayCircle } from "lucide-react";

interface AutomationHeroProps {
  label?: string;
  heading: string;
  subheading?: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  compact?: boolean;
}

export default function AutomationHero({
  label,
  heading,
  subheading,
  description,
  backHref,
  backLabel,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  compact = false,
}: AutomationHeroProps) {
  return (
    <section
      className={`relative bg-[#0B1426] text-white border-b border-slate-800/80 overflow-hidden ${
        compact ? "pt-24 pb-8 md:pt-28 md:pb-10" : "pt-32 pb-16 md:pt-36 md:pb-20"
      }`}
    >
      <div
        className="absolute top-0 right-0 w-[480px] h-[480px] bg-primary/15 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div className="container mx-auto px-6 md:px-10 max-w-7xl relative z-10">
        {backHref && backLabel && (
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-blue-300 hover:text-white transition-colors mb-3"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-4xl">
            {label && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/25 text-blue-300 text-[11px] font-semibold uppercase tracking-[0.16em] mb-3">
                <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{label}</span>
              </div>
            )}

            <h1
              className={`font-heading font-bold tracking-tight text-white leading-[1.12] ${
                compact
                  ? "text-2xl sm:text-3xl md:text-4xl mb-2.5"
                  : "text-3xl sm:text-4xl md:text-5xl mb-5"
              }`}
            >
              {heading}
            </h1>

            {subheading && (
              <p className="text-lg md:text-xl text-blue-100 font-medium max-w-3xl leading-relaxed mb-3">
                {subheading}
              </p>
            )}

            {description && (
              <p
                className={`text-slate-300 max-w-3xl leading-relaxed ${
                  compact ? "text-sm md:text-base" : "text-base md:text-lg"
                }`}
              >
                {description}
              </p>
            )}
          </div>

          {(primaryCtaLabel || secondaryCtaLabel) && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              {primaryCtaLabel && primaryCtaHref && (
                <a
                  href={primaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              {secondaryCtaLabel && secondaryCtaHref && (
                <a
                  href={secondaryCtaHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
                >
                  <span>{secondaryCtaLabel}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
