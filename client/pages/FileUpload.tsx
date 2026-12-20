import { useNavigate } from "react-router-dom";
import { Info, Check } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { FileUploadSection } from "@/components/file-upload/FileUploadSection";

interface UploadConfig {
  id: string;
  title: string;
  description?: string;
  formats: string[];
}

const uploadConfigs: UploadConfig[] = [
  {
    id: "sales-order",
    title: "Sales Order Tracking File",
    description: "Upload sales order tracking data for inventory management",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "pps",
    title: "PPS File",
    description: "Production Planning System file",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "stone-lot",
    title: "Stone Lot Stock File",
    description: "Gemstone and diamond lot inventory",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "style-info",
    title: "Style Info Stock File",
    description: "Jewelry style information and stock details",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "style-packet",
    title: "Style Packet Info Stock File",
    description: "Style packet information and specifications",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "diamond-details",
    title: "Diamond Details File",
    description: "Detailed diamond specifications and certifications",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "diamond-requirement",
    title: "Diamond Requirement File",
    description: "Diamond sourcing and requirement specifications",
    formats: [".xls", ".xlsx"],
  },
  {
    id: "open-so",
    title: "Open SO Tracking Report",
    description: "Open sales order tracking and status report",
    formats: [".xls", ".xlsx"],
  },
];

export default function FileUpload() {
  const navigate = useNavigate();

  return (
    <DashboardShell
      title="File upload"
      subtitle="Merge and convert Excel files for inventory and order management."
    >
      <div>
        {/* Info Section */}
        <div className="gem-card mb-6 sm:mb-8 p-3 sm:p-6">
          <h2 className="flex items-center gap-2 text-base sm:text-lg font-semibold text-gem-ink mb-2">
            <Info className="h-[18px] w-[18px] text-gem-info" />
            Batch upload system
          </h2>
          <p className="text-xs sm:text-sm text-gem-muted">
            Upload Excel files to synchronize your inventory, orders, and
            production data. Files are processed in the background and will be
            merged with existing data.
          </p>
          <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gem-muted">
            <li className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 flex-shrink-0 text-gem-good" />
              Supports Excel (.xls, .xlsx) formats only
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 flex-shrink-0 text-gem-good" />
              Files are automatically validated before processing
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 flex-shrink-0 text-gem-good" />
              You'll receive a confirmation email after processing
            </li>
            <li className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 flex-shrink-0 text-gem-good" />
              Upload multiple files simultaneously
            </li>
          </ul>
        </div>

        {/* Upload Sections - 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {uploadConfigs.map((config) => (
            <FileUploadSection
              key={config.id}
              title={config.title}
              description={config.description}
              acceptedFormats={config.formats}
            />
          ))}
        </div>

        {/* Action Buttons */}
        <div className="gem-card mt-8 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 p-3 sm:p-6">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-gem-ink">
              Ready to upload?
            </h3>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-gem-muted">
              All files have been selected and validated
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 sm:flex-shrink-0">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="text-xs sm:text-sm"
            >
              Cancel
            </Button>
            <Button className="text-xs sm:text-sm">Submit all files</Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-gem-subtle">
          <p>
            Need help? Contact support or refer to the{" "}
            <button className="text-gem-accent hover:underline">
              file upload guide
            </button>
          </p>
        </div>
      </div>
    </DashboardShell>
  );
}
