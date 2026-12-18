import { Copy, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuoteDetailsForm() {
  return (
    <div className="rounded-lg border border-gem-border bg-white p-3 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-gem-ink">
          Quote Details
        </h3>
        <Button
          variant="outline"
          size="sm"
          className="text-xs sm:text-sm w-full sm:w-auto"
        >
          <Eye className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
          View Past Proposals
        </Button>
      </div>

      {/* Title and Style Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Quote Title
          </label>
          <input
            type="text"
            placeholder="Enter title"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Style
          </label>
          <div className="flex gap-1 sm:gap-2">
            <input
              type="text"
              placeholder="Enter style"
              className="flex-1 rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
            />
            <Button
              variant="outline"
              size="sm"
              className="text-xs sm:text-sm flex-shrink-0"
            >
              <Copy className="h-3 sm:h-4 w-3 sm:w-4" />
              <span className="hidden sm:inline ml-1">Copy</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Category, Vendor, Origin Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Category
          </label>
          <select className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none">
            <option>Ring</option>
            <option>Necklace</option>
            <option>Bracelet</option>
            <option>Earrings</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Vendor
          </label>
          <select className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none">
            <option>CS</option>
            <option>Vendor 2</option>
            <option>Vendor 3</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Origin
          </label>
          <select className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none">
            <option>Lab</option>
            <option>Mine</option>
            <option>Recycled</option>
          </select>
        </div>
      </div>

      {/* Gold Type and Weight Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Gold Type
          </label>
          <select className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none">
            <option>14K</option>
            <option>18K</option>
            <option>22K</option>
            <option>24K</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Weight (g)
          </label>
          <input
            type="number"
            defaultValue="1"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Effective Gold Rate
          </label>
          <input
            type="number"
            defaultValue="86.33"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Markup */}
      <div className="mt-3 sm:mt-4">
        <label className="block text-xs font-semibold text-gem-muted mb-2">
          Markup (%)
        </label>
        <input
          type="number"
          defaultValue="50"
          className="w-full sm:w-1/3 rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
        />
      </div>

      {/* Include Duties Checkbox */}
      <div className="mt-4 sm:mt-6 flex items-center gap-2 p-2 sm:p-3 rounded bg-gem-bg border border-gem-border">
        <input
          type="checkbox"
          id="duties"
          defaultChecked
          className="h-3 sm:h-4 w-3 sm:w-4 rounded border-gem-border"
        />
        <label
          htmlFor="duties"
          className="text-xs sm:text-sm font-medium text-gem-ink"
        >
          Include Duties
        </label>
      </div>

      {/* Duties Row */}
      <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Duty Metal (%)
          </label>
          <input
            type="number"
            defaultValue="18"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Duty Diamond (%)
          </label>
          <input
            type="number"
            defaultValue="18"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Duty Labor (%)
          </label>
          <input
            type="number"
            defaultValue="18"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
