import { Link } from "react-router-dom";
import { riskStats, type GemTone } from "@/data/homeOverviewData";

const toneClasses: Record<GemTone, { border: string; chip: string }> = {
  accent: { border: "border-l-gem-accent", chip: "bg-gem-accent/10 text-gem-accent" },
  good: { border: "border-l-gem-good", chip: "bg-gem-good/10 text-gem-good" },
  warn: { border: "border-l-gem-warn", chip: "bg-gem-warn/10 text-gem-warn" },
  bad: { border: "border-l-gem-bad", chip: "bg-gem-bad/10 text-gem-bad" },
  info: { border: "border-l-gem-info", chip: "bg-gem-info/10 text-gem-info" },
  violet: { border: "border-l-gem-violet", chip: "bg-gem-violet/10 text-gem-violet" },
};

export function RiskSummaryCards() {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {riskStats.map((stat) => {
        const tone = toneClasses[stat.tone];
        const Icon = stat.icon;
        return (
          <Link
            key={stat.key}
            to={stat.href}
            className={`gem-card flex items-start gap-3.5 border-l-[3px] p-4 ${tone.border}`}
          >
            <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${tone.chip}`}>
              <Icon className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0">
              <div className="gem-num text-2xl font-bold leading-none text-gem-ink">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-gem-ink">
                {stat.label}
              </div>
              <p className="mt-0.5 text-xs text-gem-subtle">
                {stat.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
