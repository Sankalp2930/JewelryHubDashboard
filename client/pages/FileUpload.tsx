import { useNavigate } from "react-router-dom";
import { Info, RefreshCw } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { FileSyncSection } from "@/components/file-upload/FileSyncSection";

interface SyncConfig {
  id: string;
  title: string;
  description?: string;
  lastSynced: string;
  records: number;
}

const syncConfigs: SyncConfig[] = [
  {
    id: "sales-order",
    title: "Sales Order Tracking File",
    description: "Sales order tracking data for inventory management",
    lastSynced: "5 min ago",
    records: 1284,
  },
  {
    id: "pps",
    title: "PPS File",
    description: "Production Planning System file",
    lastSynced: "12 min ago",
    records: 842,
  },
  {
    id: "stone-lot",
    title: "Stone Lot Stock File",
    description: "Gemstone and diamond lot inventory",
    lastSynced: "1 hour ago",
    records: 3157,
  },
  {
    id: "style-info",
    title: "Style Info Stock File",
    description: "Jewelry style information and stock details",
    lastSynced: "32 min ago",
    records: 2098,
  },
  {
    id: "style-packet",
    title: "Style Packet Info Stock File",
    description: "Style packet information and specifications",
    lastSynced: "2 hours ago",
    records: 1765,
  },
  {
    id: "diamond-details",
    title: "Diamond Details File",
    description: "Detailed diamond specifications and certifications",
    lastSynced: "18 min ago",
    records: 4321,
  },
  {
    id: "diamond-requirement",
    title: "Diamond Requirement File",
    description: "Diamond sourcing and requirement specifications",
    lastSynced: "45 min ago",
    records: 609,
  },
  {
    id: "open-so",
    title: "Open SO Tracking Report",
    description: "Open sales order tracking and status report",
    lastSynced: "3 hours ago",
    records: 975,
  },
];

export default function FileUpload() {
  const navigate = useNavigate();

  return (
    <DashboardShell
      title="File sync"
      subtitle="Sync inventory, order and production files from the connected server."
    >
      <div>
        {/* Info Section */}
        <div className="mb-4 sm:mb-6 rounded-lg border border-gem-info/30 bg-gem-info/10 p-3 sm:p-6">
          <div className="flex items-start gap-2 sm:gap-3">
            <Info className="mt-0.5 h-4 sm:h-5 w-4 sm:w-5 flex-shrink-0 text-gem-info" />
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gem-ink mb-1">
                Connected to ERP Server
              </h2>
              <p className="text-xs sm:text-sm text-gem-muted">
                These files are pulled directly from the server and merged
                with your inventory, orders, and production data. Sync a
                single file now, or they'll refresh automatically every hour.
              </p>
            </div>
          </div>
        </div>

        {/* Sync Sections - Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {syncConfigs.map((config) => (
            <FileSyncSection
              key={config.id}
              title={config.title}
              description={config.description}
              lastSynced={config.lastSynced}
              records={config.records}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 gem-card p-3 sm:p-6">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-gem-ink">
              Ready to sync?
            </h3>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-gem-muted">
              Pull the latest data for every file from the server
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 sm:flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate("/")}
              className="text-xs sm:text-sm"
            >
              Cancel
            </Button>
            <Button
              size="sm"
              className="text-xs sm:text-sm bg-gem-sidebar hover:bg-gem-sidebar/90"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Sync All Now
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-gem-subtle">
          <p>
            Need help? Contact support or refer to the{" "}
            <button className="text-gem-info hover:underline">
              file sync guide
            </button>
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
