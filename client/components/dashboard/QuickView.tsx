import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { quickViewStats, type GemTone } from "@/data/homeOverviewData";

const chipTone: Record<GemTone, string> = {
  accent: "bg-gem-accent/10 text-gem-accent",
  good: "bg-gem-good/10 text-gem-good",
  warn: "bg-gem-warn/10 text-gem-warn",
  bad: "bg-gem-bad/10 text-gem-bad",
  info: "bg-gem-info/10 text-gem-info",
  violet: "bg-gem-violet/10 text-gem-violet",
};

const tagTone: Record<string, string> = {
  Stock: "bg-gem-info/10 text-gem-info",
  Customer: "bg-gem-accent/10 text-gem-accent",
};

export function QuickView() {
  return (
    <div className="gem-card p-4 sm:p-6">
      <div className="mb-5">
        <h2 className="text-base font-bold text-gem-ink">Quick View</h2>
        <p className="mt-0.5 text-sm text-gem-muted">
          Aging, activity and approvals at a glance
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {quickViewStats.map((stat) => {
          const Icon = stat.icon;
          const items = stat.items ?? [];
          const moreCount = stat.items ? stat.count - items.length : 0;

          return (
            <Link
              key={stat.key}
              to={stat.href}
              className="group flex flex-col rounded-lg border border-gem-border p-3.5 transition-colors hover:border-gem-subtle"
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${chipTone[stat.tone]}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-gem-ink">
                    {stat.title}
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs text-gem-subtle">
                    {stat.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="gem-num text-xl font-bold leading-none text-gem-ink">
                  {stat.count}
                </span>
                {stat.countLabel && (
                  <span className="text-xs font-medium text-gem-subtle">
                    {stat.countLabel}
                  </span>
                )}
                {stat.secondaryLine && (
                  <span className="text-xs text-gem-subtle">
                    &middot; {stat.secondaryLine}
                  </span>
                )}
              </div>

              {items.length > 0 && (
                <div className="mt-3 flex flex-col gap-2 border-t border-gem-divider pt-3">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="truncate font-mono text-[11px] font-medium text-gem-ink">
                          {item.code}
                        </div>
                        {item.detail && (
                          <p className="mt-0.5 line-clamp-1 text-gem-subtle">
                            {item.detail}
                          </p>
                        )}
                      </div>
                      {item.tag ? (
                        <span
                          className={`flex-shrink-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold ${tagTone[item.tag] ?? "bg-gem-bg text-gem-muted"}`}
                        >
                          {item.meta ?? item.tag}
                        </span>
                      ) : (
                        item.meta && (
                          <span className="flex-shrink-0 whitespace-nowrap text-gem-subtle">
                            {item.meta}
                          </span>
                        )
                      )}
                    </div>
                  ))}
                  {moreCount > 0 && (
                    <div className="flex items-center gap-1 text-xs font-medium text-gem-subtle transition-colors group-hover:text-gem-accent">
                      View {moreCount} more
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  )}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
