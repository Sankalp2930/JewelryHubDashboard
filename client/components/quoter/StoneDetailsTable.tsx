import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Stone {
  id: string;
  type: string;
  quality: string;
  shape: string;
  size: string;
  count: number;
  avgWt: number;
  rate: number;
  carat: number;
  amount: number;
  setting: string;
  remark: string;
}

export function StoneDetailsTable() {
  const [stones, setStones] = useState<Stone[]>([
    {
      id: "1",
      type: "Diamond",
      quality: "QA",
      shape: "Round",
      size: "Small",
      count: 0,
      avgWt: 0,
      rate: 0,
      carat: 0.0,
      amount: 0,
      setting: "Prong",
      remark: "",
    },
  ]);

  const addStone = () => {
    setStones([
      ...stones,
      {
        id: Date.now().toString(),
        type: "Diamond",
        quality: "QA",
        shape: "Round",
        size: "Small",
        count: 0,
        avgWt: 0,
        rate: 0,
        carat: 0.0,
        amount: 0,
        setting: "Prong",
        remark: "",
      },
    ]);
  };

  const removeStone = (id: string) => {
    setStones(stones.filter((stone) => stone.id !== id));
  };

  return (
    <div className="rounded-lg border border-gem-border bg-white p-3 sm:p-6">
      <h3 className="mb-3 sm:mb-4 text-base sm:text-lg font-semibold text-gem-ink">
        Stone Details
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
                Quality
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                Shape
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                Size
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                Count
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                Avg Wt
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                Rate
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                Carat
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                Amount
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                Setting
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-left font-semibold text-gem-ink">
                Remark
              </th>
              <th className="px-1.5 sm:px-3 py-1.5 sm:py-2 w-6 sm:w-8"></th>
            </tr>
          </thead>
          <tbody>
            {stones.map((stone) => (
              <tr
                key={stone.id}
                className="border-b border-gem-divider hover:bg-gem-bg whitespace-nowrap"
              >
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                  <select className="rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs">
                    <option>Diamond</option>
                    <option>Ruby</option>
                    <option>Sapphire</option>
                    <option>Emerald</option>
                  </select>
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                  <select className="rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs">
                    <option>QA</option>
                    <option>QB</option>
                    <option>QC</option>
                  </select>
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                  <select className="rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs">
                    <option>Round</option>
                    <option>Oval</option>
                    <option>Cushion</option>
                    <option>Emerald</option>
                  </select>
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                  <select className="rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs">
                    <option>Small</option>
                    <option>Medium</option>
                    <option>Large</option>
                  </select>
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
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center">
                  <input
                    type="number"
                    defaultValue="0"
                    className="w-12 sm:w-16 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs text-center"
                  />
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                  0.000
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                  0.00
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                  <select className="rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs">
                    <option>Prong</option>
                    <option>Bezel</option>
                    <option>Tension</option>
                  </select>
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2">
                  <input
                    type="text"
                    placeholder="Add remark"
                    className="w-16 sm:w-20 rounded border border-gem-border px-1 sm:px-2 py-0.5 sm:py-1 text-xs"
                  />
                </td>
                <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center">
                  <button
                    onClick={() => removeStone(stone.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-3 sm:h-4 w-3 sm:w-4" />
                  </button>
                </td>
              </tr>
            ))}
            <tr className="bg-gem-bg whitespace-nowrap">
              <td
                colSpan={11}
                className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-right font-semibold text-gem-ink"
              >
                Total
              </td>
              <td className="px-1.5 sm:px-3 py-1.5 sm:py-2 text-center font-semibold text-gem-ink">
                0
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add Stone Button */}
      <Button
        onClick={addStone}
        variant="outline"
        className="mt-3 sm:mt-4 text-xs sm:text-sm"
      >
        <Plus className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
        Add Stone
      </Button>
    </div>
  );
}
