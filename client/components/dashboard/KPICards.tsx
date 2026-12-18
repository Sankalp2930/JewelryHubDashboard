import {
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "./Sparkline";

interface KPIData {
  label: string;
  value: string;
  unit?: string;
  delta: number;
  deltaLabel: string;
  goodWhen: "up" | "down";
  series: number[];
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
}

const GOOD = "#3F7A4F";
const BAD = "#A5493F";

const kpiData: KPIData[] = [
  {
    label: "Total Inventory Value",
    value: "$2.4",
    unit: "M",
    delta: 12.5,
    deltaLabel: "+12.5%",
    goodWhen: "up",
    series: [2.02, 2.08, 2.12, 2.18, 2.24, 2.3, 2.37, 2.4],
    icon: <Package className="h-5 w-5" />,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "Pending Orders",
    value: "24",
    delta: -2,
    deltaLabel: "-2 this month",
    goodWhen: "down",
    series: [31, 29, 28, 27, 26, 25, 25, 24],
    icon: <ShoppingCart className="h-5 w-5" />,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    label: "Active Quotations",
    value: "18",
    delta: 4,
    deltaLabel: "+4 this month",
    goodWhen: "up",
    series: [11, 12, 13, 14, 15, 16, 17, 18],
    icon: <TrendingUp className="h-5 w-5" />,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    label: "Low Stock Items",
    value: "7",
    delta: 3,
    deltaLabel: "+3 this month",
    goodWhen: "down",
    series: [3, 3, 4, 4, 5, 6, 6, 7],
    icon: <AlertCircle className="h-5 w-5" />,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
  },
  {
    label: "Connected Clients",
    value: "156",
    delta: 8,
    deltaLabel: "+8 this month",
    goodWhen: "up",
    series: [138, 141, 144, 147, 150, 152, 154, 156],
    icon: <Users className="h-5 w-5" />,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
];

export function KPICards() {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
      {kpiData.map((kpi) => {
        const isGood =
          kpi.goodWhen === "up" ? kpi.delta >= 0 : kpi.delta <= 0;
        const trendColor = isGood ? GOOD : BAD;

        return (
          <div key={kpi.label} className="gem-card p-4">
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-gem-subtle">
                {kpi.label}
              </span>
              <div
                className={cn(
                  "flex h-[30px] w-[30px] flex-shrink-0 items-center justify-center rounded-lg",
                  kpi.iconBg,
                  kpi.iconColor,
                )}
              >
                {kpi.icon}
              </div>
            </div>

            <div className="gem-num mt-3 flex items-baseline gap-1 text-[23px] font-bold">
              {kpi.value}
              {kpi.unit && (
                <span className="text-sm font-medium text-gem-muted">
                  {kpi.unit}
                </span>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div
                className="flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: trendColor }}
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
              <Sparkline data={kpi.series} color={trendColor} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
