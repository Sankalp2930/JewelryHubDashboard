import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProposalHeader() {
  return (
    <div className="space-y-6">
      {/* Metal Prices */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Metal Rates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">
              Gold 5/Oz (Global)
            </label>
            <input
              type="number"
              defaultValue="4250"
              className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">
              Platinum $/Oz (Global)
            </label>
            <input
              type="number"
              defaultValue="1750"
              className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">
              Proposal Title
            </label>
            <input
              type="text"
              placeholder="Enter proposal title"
              className="w-full rounded border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* PId Section */}
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Proposal ID
        </h3>
        <Button className="bg-slate-600 hover:bg-slate-700">
          <Eye className="h-4 w-4 mr-2" />
          View Past Proposals
        </Button>
      </div>
    </div>
  );
}
