import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

interface SubpageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  primaryAction?: { label: string; href: string };
  secondaryAction?: { label: string; href: string };
}

export default function SubpageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  primaryAction,
  secondaryAction,
}: SubpageHeaderProps) {
  return (
    <section className="bg-[#0B1426] border-b border-white/10 pt-32 pb-16 md:pt-36 md:pb-20">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" aria-hidden="true" />
          <span className="text-gray-200 font-medium">{breadcrumbLabel}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-growth mb-4">
              {eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-extrabold tracking-tight text-white leading-[1.1] mb-5">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{description}</p>
          </div>

          {(primaryAction || secondaryAction) && (
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              {primaryAction && (
                <Link
                  href={primaryAction.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
                >
                  <span>{primaryAction.label}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
              {secondaryAction && (
                <Link
                  href={secondaryAction.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-white font-semibold text-sm transition-colors"
                >
                  <span>{secondaryAction.label}</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
