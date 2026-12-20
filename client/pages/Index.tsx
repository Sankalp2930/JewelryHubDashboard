import { Gem } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { KPICards } from "@/components/dashboard/KPICards";
import { InventoryValueChart } from "@/components/dashboard/InventoryValueChart";
import { InventoryOverview } from "@/components/dashboard/InventoryOverview";
import { OrdersOverview } from "@/components/dashboard/OrdersOverview";
import { RecentActivities } from "@/components/dashboard/RecentActivities";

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
      {/* Hero moment: inventory value over time */}
      <InventoryValueChart />

      {/* Key Performance Indicators */}
      <KPICards />

      {/* Two Column Layout for Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column: Inventory and Orders - Takes 2 cols on large screens */}
        <div className="space-y-6 lg:col-span-2">
          <InventoryOverview />
          <OrdersOverview />
        </div>

        {/* Right Column: Recent Activities - Takes 1 col on large screens */}
        <RecentActivities />
      </div>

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
