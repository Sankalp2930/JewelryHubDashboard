import { ArrowLeft, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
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
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            title="Go back to dashboard"
            className="hover:bg-slate-100 h-9 w-9 sm:h-10 sm:w-10"
          >
            <ArrowLeft className="h-4 sm:h-5 w-4 sm:w-5 text-slate-600" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-2xl font-bold text-slate-900 flex items-center gap-1 sm:gap-2 truncate">
              <Upload className="h-5 sm:h-6 w-5 sm:w-6 text-slate-600 flex-shrink-0" />
              <span className="truncate">File Upload & Management</span>
            </h1>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-600 line-clamp-1">
              Merge and convert Excel files for inventory and order management
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
        {/* Info Section */}
        <div className="mb-6 sm:mb-8 rounded-lg border border-blue-200 bg-blue-50 p-3 sm:p-6">
          <h2 className="text-base sm:text-lg font-semibold text-blue-900 mb-2">
            📋 Batch Upload System
          </h2>
          <p className="text-xs sm:text-sm text-blue-800">
            Upload Excel files to synchronize your inventory, orders, and
            production data. Files are processed in the background and will be
            merged with existing data.
          </p>
          <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-blue-800 ml-4">
            <li>✓ Supports Excel (.xls, .xlsx) formats only</li>
            <li>✓ Files are automatically validated before processing</li>
            <li>✓ You'll receive a confirmation email after processing</li>
            <li>✓ Upload multiple files simultaneously</li>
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
        <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 rounded-lg border border-slate-200 bg-white p-3 sm:p-6">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              Ready to upload?
            </h3>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-600">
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
            <Button className="bg-slate-900 hover:bg-slate-800 text-xs sm:text-sm">
              Submit All Files
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 sm:mt-12 text-center text-xs sm:text-sm text-slate-500">
          <p>
            Need help? Contact support or refer to the{" "}
            <button className="text-blue-600 hover:underline">
              file upload guide
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
