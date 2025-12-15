import { ArrowLeft, Trash2, Copy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ProposalHeader } from "@/components/quoter/ProposalHeader";
import { QuoteDetailsForm } from "@/components/quoter/QuoteDetailsForm";
import { StoneDetailsTable } from "@/components/quoter/StoneDetailsTable";
import { FindingAndCharges } from "@/components/quoter/FindingAndCharges";
import { CostSummary } from "@/components/quoter/CostSummary";

export default function Quoter() {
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
            <h1 className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
              Quoter - Jewelry Quote Generator
            </h1>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-600 line-clamp-1">
              Create and manage jewelry quotations with detailed cost
              calculations
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
        {/* Proposal Header */}
        <ProposalHeader />

        {/* Quote Details Form */}
        <div className="mt-4 sm:mt-8">
          <QuoteDetailsForm />
        </div>

        {/* Stone Details */}
        <div className="mt-4 sm:mt-8">
          <StoneDetailsTable />
        </div>

        {/* Finding Details and Charges */}
        <div className="mt-4 sm:mt-8">
          <FindingAndCharges />
        </div>

        {/* Cost Summary */}
        <div className="mt-4 sm:mt-8">
          <CostSummary />
        </div>

        {/* Quote Actions */}
        <div className="mt-6 sm:mt-8 rounded-lg border border-slate-200 bg-white p-3 sm:p-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs sm:text-sm"
              >
                <Copy className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Copy Quote</span>
                <span className="sm:hidden">Copy</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs sm:text-sm"
              >
                Variables
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 hover:text-red-700 text-xs sm:text-sm"
              >
                <Trash2 className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
                <span className="hidden sm:inline">Remove</span>
                <span className="sm:hidden">Delete</span>
              </Button>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 sm:justify-end">
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="text-xs sm:text-sm"
              >
                Cancel
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm">
                Add New Quote
              </Button>
              <Button className="bg-cyan-500 hover:bg-cyan-600 text-xs sm:text-sm">
                Save Proposal
              </Button>
            </div>
          </div>
        </div>

        {/* Footer spacing */}
        <div className="mt-12 text-center text-sm text-slate-500">
          <p>Last saved: Just now • Auto-save enabled</p>
        </div>
      </main>
    </div>
  );
}
