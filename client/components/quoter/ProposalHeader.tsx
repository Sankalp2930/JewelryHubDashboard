export function ProposalHeader() {
  return (
    <div className="rounded-lg border border-gem-border bg-white p-3 sm:p-6">
      <h3 className="mb-3 sm:mb-4 text-base sm:text-lg font-semibold text-gem-ink">
        Metal Rates
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Gold 5/Oz (Global)
          </label>
          <input
            type="number"
            defaultValue="4250"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Platinum $/Oz (Global)
          </label>
          <input
            type="number"
            defaultValue="1750"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gem-muted mb-2">
            Proposal Title
          </label>
          <input
            type="text"
            placeholder="Enter proposal title"
            className="w-full rounded border border-gem-border px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:border-gem-accent focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
