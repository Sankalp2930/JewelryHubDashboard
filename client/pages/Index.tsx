import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { WelcomeSection } from "@/components/dashboard/WelcomeSection";
import { KPICards } from "@/components/dashboard/KPICards";
import { InventoryOverview } from "@/components/dashboard/InventoryOverview";
import { OrdersOverview } from "@/components/dashboard/OrdersOverview";
import { RecentActivities } from "@/components/dashboard/RecentActivities";

export default function Index() {
  const userName = "Sankalp";

  return (
    <DashboardShell
      title={`Good afternoon, ${userName}`}
      subtitle="Here's what's moving across the floor today."
      userName={userName}
      unreadNotifications={3}
      headerRight={
        <div className="flex items-center gap-2 rounded-lg border border-gem-border bg-gem-bg px-3 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-gem-good" />
          <span className="text-xs font-medium text-gem-muted">
            System online
          </span>
        </div>
      }
    >
      {/* Welcome Section - Only shown on first view or can be minimized */}
      <WelcomeSection userName={userName} />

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
          })}{" "}
          • All data is current as of this moment
        </p>
      </div>
    </DashboardShell>
  );
}
