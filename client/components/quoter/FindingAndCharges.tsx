import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function FindingAndCharges() {
  const [findings, setFindings] = useState([
    { id: "1", type: "", size: "", qty: 0, rate: 0, cost: 0, remark: "" },
  ]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Finding Details */}
      <div className="rounded-lg border border-gem-border bg-white p-3 sm:p-6">
        <h3 className="mb-3 sm:mb-4 text-base sm:text-lg font-semibold text-gem-ink">
          Finding Details
        </h3>

        {/* Table */}
        <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-gem-border bg-gem-bg whitespace-nowrap">
                <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                  Type
                </th>
                <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                  Size
                </th>
                <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                  Qty
                </th>
                <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                  Rate
                </th>
                <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                  Cost
                </th>
                <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                  Remark
                </th>
              </tr>
            </thead>
            <tbody>
              {findings.map((finding) => (
                <tr
                  key={finding.id}
                  className="border-b border-gem-divider whitespace-nowrap"
                >
                  <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                    <input
                      type="text"
                      placeholder="Type"
                      className="w-24 sm:w-32 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs"
                    />
                  </td>
                  <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                    <input
                      type="text"
                      placeholder="Size"
                      className="w-20 sm:w-24 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs"
                    />
                  </td>
                  <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center">
                    <input
                      type="number"
                      defaultValue="0"
                      className="w-12 sm:w-16 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs text-center"
                    />
                  </td>
                  <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center">
                    <input
                      type="number"
                      defaultValue="0"
                      className="w-12 sm:w-16 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs text-center"
                    />
                  </td>
                  <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                    0.00
                  </td>
                  <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                    <input
                      type="text"
                      placeholder="Remark"
                      className="w-20 sm:w-24 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button variant="outline" className="mt-3 sm:mt-4 text-xs sm:text-sm">
          <Plus className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
          Add Finding
        </Button>
      </div>

      {/* Additional Charges */}
      <div className="rounded-lg border border-gem-border bg-white p-3 sm:p-6">
        <h3 className="mb-3 sm:mb-4 text-base sm:text-lg font-semibold text-gem-ink">
          Additional Charges (Vendor CS)
        </h3>

        <ul className="space-y-2 text-xs sm:text-sm text-gem-ink">
          <li className="flex justify-between">
            <span>Casting: </span>
            <span className="font-semibold">$6.00</span>
          </li>
          <li className="flex justify-between">
            <span>Rhodium: </span>
            <span className="font-semibold">$3.75</span>
          </li>
          <li className="flex justify-between">
            <span>Hallmark: </span>
            <span className="font-semibold">$0.75</span>
          </li>
          <li className="flex justify-between">
            <span>Stone Fee: </span>
            <span className="font-semibold">$0.00</span>
          </li>
          <li className="flex justify-between">
            <span>Metal Loss: </span>
            <span className="font-semibold">$6.39</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
