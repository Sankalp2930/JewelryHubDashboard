import { AlertTriangle, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface InventoryItem {
  id: string;
  name: string;
  type: "Diamond" | "Gemstone" | "Metal";
  quantity: number;
  unit: string;
  value: number;
  status: "healthy" | "low" | "critical";
  trend: number;
}

const inventoryItems: InventoryItem[] = [
  {
    id: "1",
    name: "Round Brilliant Diamonds (1.0-1.5ct)",
    type: "Diamond",
    quantity: 45,
    unit: "pieces",
    value: 450000,
    status: "healthy",
    trend: 5,
  },
  {
    id: "2",
    name: "Premium Gold (18k)",
    type: "Metal",
    quantity: 120,
    unit: "grams",
    value: 7200,
    status: "healthy",
    trend: -3,
  },
  {
    id: "3",
    name: "Ruby Gemstones (Grade A)",
    type: "Gemstone",
    quantity: 8,
    unit: "pieces",
    value: 32000,
    status: "low",
    trend: -5,
  },
  {
    id: "4",
    name: "Emerald Cut Diamonds (2.0ct+)",
    type: "Diamond",
    quantity: 2,
    unit: "pieces",
    value: 85000,
    status: "critical",
    trend: -8,
  },
  {
    id: "5",
    name: "Sapphire Gemstones",
    type: "Gemstone",
    quantity: 22,
    unit: "pieces",
    value: 55000,
    status: "healthy",
    trend: 2,
  },
];

const statusConfig = {
  healthy: {
    badge: "bg-green-100 text-green-800",
    bar: "bg-green-500",
    text: "In Stock",
  },
  low: {
    badge: "bg-amber-100 text-amber-800",
    bar: "bg-amber-500",
    text: "Low Stock",
  },
  critical: {
    badge: "bg-red-100 text-red-800",
    bar: "bg-red-500",
    text: "Critical",
  },
};

export function InventoryOverview() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900">Inventory Status</h2>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {inventoryItems.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-slate-100 p-4 hover:border-slate-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </h3>
                  <span className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600 font-medium">
                    {item.type}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Value: ${item.value.toLocaleString()} • {item.quantity}{" "}
                  {item.unit}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "text-xs font-semibold px-2 py-1 rounded",
                    statusConfig[item.status].badge,
                  )}
                >
                  {statusConfig[item.status].text}
                </span>
                {item.status !== "healthy" && (
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                )}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-2 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className={cn(
                  "h-full transition-all",
                  statusConfig[item.status].bar,
                )}
                style={{
                  width: `${Math.min((item.quantity / 100) * 100, 100)}%`,
                }}
              />
            </div>

            {/* Trend indicator */}
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <TrendingDown className="h-3 w-3" />
              <span>
                {item.trend > 0 ? "+" : ""}
                {item.trend} units this month
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
