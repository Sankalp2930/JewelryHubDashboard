export function CostSummary() {
  const costs = [
    { label: "Metal Cost", value: "$66.33" },
    { label: "Stone Cost", value: "$0.00" },
    { label: "Finding Cost", value: "$0.00" },
    { label: "Vendor Fee", value: "$9.75" },
    { label: "Duties", value: "$17.29" },
    { label: "Total Cost", value: "$113.37", highlight: true },
  ];

  const pricing = [
    { label: "Tag Price", value: "$399.00" },
    { label: "Price A", value: "$179.73" },
    { label: "Profit", value: "$66.36" },
    { label: "Margin", value: "36.92%" },
  ];

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6">
      <h3 className="mb-4 sm:mb-6 text-base sm:text-lg font-semibold text-slate-900">
        Cost Summary
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
        {/* Left Side - Costs */}
        <div className="space-y-2 sm:space-y-3">
          {costs.map((cost, index) => (
            <div
              key={index}
              className={`flex justify-between items-center py-1 sm:py-2 text-xs sm:text-sm ${
                cost.highlight
                  ? "border-t-2 border-slate-300 pt-2 sm:pt-4 font-semibold text-slate-900"
                  : "text-slate-700"
              }`}
            >
              <span>{cost.label}</span>
              <span className={cost.highlight ? "text-base sm:text-lg" : ""}>
                {cost.value}
              </span>
            </div>
          ))}
        </div>

        {/* Right Side - Pricing */}
        <div className="space-y-2 sm:space-y-3">
          {pricing.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center py-1 sm:py-2 text-xs sm:text-sm"
            >
              <span className="text-slate-700">{item.label}</span>
              <span className="font-semibold text-slate-900">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
