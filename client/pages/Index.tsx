import { Gem } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { RiskSummaryCards } from "@/components/dashboard/RiskSummaryCards";
import { QuickView } from "@/components/dashboard/QuickView";

export default function Index() {
  const userName = "Sankalp";

  return (
    <DashboardShell
      title="Overview"
      subtitle="Inventory, orders and production at a glance."
      userName={userName}
      unreadNotifications={3}
      headerRight={
        <div className="flex items-center gap-2 rounded-lg border border-gem-border bg-gem-bg px-3 py-2">
          <Gem className="h-3.5 w-3.5 animate-pulse text-gem-accent" />
          <span className="text-xs font-medium text-gem-muted">
            System online
          </span>
        </div>
      }
    >
      <div>
        <h1 className="text-[28px] font-bold tracking-tight text-gem-ink">
          Welcome, <span className="text-gem-info">{userName}</span>
        </h1>
        <p className="mt-1 text-sm text-gem-muted">
          Here's an overview of your production management tools.
        </p>
      </div>

      <RiskSummaryCards />

      <QuickView />

      {/* Footer spacing */}
      <div className="pt-1 text-center text-xs text-gem-subtle">
        <p>
          Last synced:{" "}
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </DashboardShell>
  );
}
