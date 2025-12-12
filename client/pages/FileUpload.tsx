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
        <div className="flex items-center gap-4 px-6 py-4 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            title="Go back to dashboard"
            className="hover:bg-slate-100"
          >
            <ArrowLeft className="h-5 w-5 text-slate-600" />
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Upload className="h-6 w-6 text-slate-600" />
              File Upload & Management
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Merge and convert Excel files for inventory and order management
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 max-w-7xl mx-auto">
        {/* Info Section */}
        <div className="mb-8 rounded-lg border border-blue-200 bg-blue-50 p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">
            📋 Batch Upload System
          </h2>
          <p className="text-sm text-blue-800">
            Upload Excel files to synchronize your inventory, orders, and
            production data. Files are processed in the background and will be
            merged with existing data.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-blue-800 ml-4">
            <li>✓ Supports Excel (.xls, .xlsx) formats only</li>
            <li>✓ Files are automatically validated before processing</li>
            <li>✓ You'll receive a confirmation email after processing</li>
            <li>✓ Upload multiple files simultaneously</li>
          </ul>
        </div>

        {/* Upload Sections - 4x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        <div className="mt-12 flex items-center justify-between rounded-lg border border-slate-200 bg-white p-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Ready to upload?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              All files have been selected and validated
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
            >
              Cancel
            </Button>
            <Button className="bg-slate-900 hover:bg-slate-800">
              Submit All Files
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-sm text-slate-500">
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
