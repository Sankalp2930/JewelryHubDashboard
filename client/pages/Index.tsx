import { DashboardHeader } from "@/components/dashboard/Header";
import { WelcomeSection } from "@/components/dashboard/WelcomeSection";
import { KPICards } from "@/components/dashboard/KPICards";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { InventoryOverview } from "@/components/dashboard/InventoryOverview";
import { OrdersOverview } from "@/components/dashboard/OrdersOverview";
import { RecentActivities } from "@/components/dashboard/RecentActivities";

export default function Index() {
  const userName = "Sankalp";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Fixed Header */}
      <DashboardHeader userName={userName} unreadNotifications={3} />

      {/* Main Content */}
      <main className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
        {/* Welcome Section - Only shown on first view or can be minimized */}
        <WelcomeSection userName={userName} />

        {/* Key Performance Indicators */}
        <section className="mt-4 sm:mt-8">
          <KPICards />
        </section>

        {/* Quick Actions */}
        <section className="mt-4 sm:mt-8">
          <QuickActions />
        </section>

        {/* Two Column Layout for Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8 mt-4 sm:mt-8">
          {/* Left Column: Inventory and Orders - Takes 2 cols on large screens */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-8">
            <InventoryOverview />
            <OrdersOverview />
          </div>

          {/* Right Column: Recent Activities - Takes 1 col on large screens */}
          <RecentActivities />
        </div>

        {/* Footer spacing */}
        <div className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-slate-500">
          <p>
            Last synced:{" "}
            {new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            • All data is current as of this moment
          </p>
        </div>
      </main>
    </div>
  );
}
