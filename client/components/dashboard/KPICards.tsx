import {
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  AlertCircle,
} from "lucide-react";

interface KPIData {
  label: string;
  value: string;
  unit?: string;
  delta: number;
  deltaLabel: string;
  goodWhen: "up" | "down";
  icon: React.ReactNode;
}

const kpiData: KPIData[] = [
  {
    label: "Total Inventory Value",
    value: "$2.4",
    unit: "M",
    delta: 12.5,
    deltaLabel: "+12.5%",
    goodWhen: "up",
    icon: <Package className="h-[18px] w-[18px]" />,
  },
  {
    label: "Pending Orders",
    value: "24",
    delta: -2,
    deltaLabel: "-2 this month",
    goodWhen: "down",
    icon: <ShoppingCart className="h-[18px] w-[18px]" />,
  },
  {
    label: "Active Quotations",
    value: "18",
    delta: 4,
    deltaLabel: "+4 this month",
    goodWhen: "up",
    icon: <TrendingUp className="h-[18px] w-[18px]" />,
  },
  {
    label: "Low Stock Items",
    value: "7",
    delta: 3,
    deltaLabel: "+3 this month",
    goodWhen: "down",
    icon: <AlertCircle className="h-[18px] w-[18px]" />,
  },
  {
    label: "Connected Clients",
    value: "156",
    delta: 8,
    deltaLabel: "+8 this month",
    goodWhen: "up",
    icon: <Users className="h-[18px] w-[18px]" />,
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
      {kpiData.map((kpi) => {
        const isGood =
          kpi.goodWhen === "up" ? kpi.delta >= 0 : kpi.delta <= 0;
        const trendColorClass = isGood ? "text-gem-good" : "text-gem-bad";

        return (
          <div key={kpi.label} className="gem-card p-4">
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-gem-subtle">
                {kpi.label}
              </span>
              <div className="flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-lg bg-gem-bg text-gem-subtle">
                {kpi.icon}
              </div>
            </div>

            <div className="gem-num mt-3 flex items-baseline gap-1 text-[23px] font-bold text-gem-ink">
              {kpi.value}
              {kpi.unit && (
                <span className="text-sm font-medium text-gem-muted">
                  {kpi.unit}
                </span>
              )}
            </div>

            <div
              className={`mt-2.5 flex items-center gap-1.5 text-xs font-semibold ${trendColorClass}`}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ transform: kpi.delta >= 0 ? "none" : "scaleY(-1)" }}
              >
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                <polyline points="17 6 23 6 23 12" />
              </svg>
              {kpi.deltaLabel}
            </div>
          </div>
        );
      })}
    </div>
  );
}
