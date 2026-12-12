import Link from "next/link";
import { ArrowRight, Building2, Check, GraduationCap, Stethoscope } from "lucide-react";

export type AutomationCardIcon = "real-estate" | "healthcare" | "education";

interface AutomationCardProps {
  badge: string;
  icon: AutomationCardIcon;
  title: string;
  problem: string;
  features: string[];
  ctaLabel: string;
  href: string;
}

const ICON_MAP = {
  "real-estate": Building2,
  healthcare: Stethoscope,
  education: GraduationCap,
};

export default function AutomationCard({
  badge,
  icon,
  title,
  problem,
  features,
  ctaLabel,
  href,
}: AutomationCardProps) {
  const Icon = ICON_MAP[icon];

  return (
    <article className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-blue-300 transition-all">
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-primary">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            {badge}
          </span>
        </div>

        <h3 className="text-xl font-heading font-bold text-[#0B1426] mb-3">{title}</h3>

        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
            Business Challenge
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">{problem}</p>
        </div>

        <div className="border-t border-slate-100 pt-5 mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            What the Demo Shows
          </p>
          <ul className="space-y-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Link
        href={href}
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B1426] hover:bg-primary text-white text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
