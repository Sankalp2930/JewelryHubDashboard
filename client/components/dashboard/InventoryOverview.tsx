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
    badge: "bg-gem-good/10 text-gem-good",
    bar: "bg-gem-good",
    icon: "text-gem-good",
    text: "In Stock",
  },
  low: {
    badge: "bg-gem-warn/10 text-gem-warn",
    bar: "bg-gem-warn",
    icon: "text-gem-warn",
    text: "Low Stock",
  },
  critical: {
    badge: "bg-gem-bad/10 text-gem-bad",
    bar: "bg-gem-bad",
    icon: "text-gem-bad",
    text: "Critical",
  },
};

export function InventoryOverview() {
  return (
    <div className="gem-card p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg font-bold text-gem-ink">
          Inventory Status
        </h2>
        <Button variant="outline" size="sm" className="text-xs sm:text-sm">
          View All
        </Button>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {inventoryItems.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-gem-border p-2.5 sm:p-4 hover:border-gem-accent/40 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-1">
                  <h3 className="text-xs sm:text-sm font-semibold text-gem-ink line-clamp-2">
                    {item.name}
                  </h3>
                  <span className="text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-gem-bg text-gem-muted font-medium whitespace-nowrap">
                    {item.type}
                  </span>
                </div>
                <p className="text-xs text-gem-subtle">
                  Value: ${item.value.toLocaleString()} • {item.quantity}{" "}
                  {item.unit}
                </p>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                <span
                  className={cn(
                    "text-xs font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded whitespace-nowrap",
                    statusConfig[item.status].badge,
                  )}
                >
                  {statusConfig[item.status].text}
                </span>
                {item.status !== "healthy" && (
                  <AlertTriangle
                    className={cn(
                      "h-3 sm:h-4 w-3 sm:w-4 flex-shrink-0",
                      statusConfig[item.status].icon,
                    )}
                  />
                )}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-2 h-1.5 sm:h-2 rounded-full bg-gem-divider overflow-hidden">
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
            <div className="flex items-center gap-1 text-xs text-gem-subtle">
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
