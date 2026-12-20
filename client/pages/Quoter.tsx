import { Trash2, Copy } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ProposalHeader } from "@/components/quoter/ProposalHeader";
import { QuoteDetailsForm } from "@/components/quoter/QuoteDetailsForm";
import { StoneDetailsTable } from "@/components/quoter/StoneDetailsTable";
import { FindingAndCharges } from "@/components/quoter/FindingAndCharges";
import { CostSummary } from "@/components/quoter/CostSummary";

export default function Quoter() {
  const navigate = useNavigate();

  return (
    <DashboardShell
      title="New quote"
      subtitle="Create and manage jewelry quotations with detailed cost calculations."
    >
      {/* Proposal Header */}
      <ProposalHeader />

      {/* Quote Details Form */}
      <QuoteDetailsForm />

      {/* Stone Details */}
      <StoneDetailsTable />

      {/* Finding Details and Charges */}
      <FindingAndCharges />

      {/* Cost Summary */}
      <CostSummary />

      {/* Quote Actions */}
      <div className="gem-card p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="text-xs sm:text-sm">
              <Copy className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Copy Quote</span>
              <span className="sm:hidden">Copy</span>
            </Button>
            <Button variant="outline" size="sm" className="text-xs sm:text-sm">
              Variables
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-gem-bad hover:text-gem-bad text-xs sm:text-sm"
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
            <Button
              variant="outline"
              className="border-gem-accent text-gem-accent hover:bg-gem-accent-soft hover:text-gem-accent text-xs sm:text-sm"
            >
              Add New Quote
            </Button>
            <Button className="bg-gem-accent hover:bg-gem-accent-hover text-white text-xs sm:text-sm">
              Save Proposal
            </Button>
          </div>
        </div>
      </div>

      {/* Footer spacing */}
      <div className="text-center text-sm text-gem-subtle">
        <p>Last saved: Just now • Auto-save enabled</p>
      </div>
    </DashboardShell>
  );
}
