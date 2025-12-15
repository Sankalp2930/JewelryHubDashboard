import {
  TrendingUp,
  Package,
  ShoppingCart,
  Users,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface KPIData {
  label: string;
  value: string | number;
  unit?: string;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "amber" | "purple" | "red";
  status?: "normal" | "warning" | "critical";
}

const kpiData: KPIData[] = [
  {
    label: "Total Inventory Value",
    value: "$2.4",
    unit: "M",
    trend: "up",
    trendValue: "+12.5%",
    icon: <Package className="h-5 w-5" />,
    color: "blue",
    status: "normal",
  },
  {
    label: "Pending Orders",
    value: 24,
    trend: "down",
    trendValue: "-2",
    icon: <ShoppingCart className="h-5 w-5" />,
    color: "green",
    status: "normal",
  },
  {
    label: "Active Quotations",
    value: 18,
    trend: "up",
    trendValue: "+4",
    icon: <TrendingUp className="h-5 w-5" />,
    color: "amber",
    status: "normal",
  },
  {
    label: "Low Stock Items",
    value: 7,
    trend: "up",
    trendValue: "+3",
    icon: <AlertCircle className="h-5 w-5" />,
    color: "red",
    status: "warning",
  },
  {
    label: "Connected Clients",
    value: 156,
    trend: "up",
    trendValue: "+8",
    icon: <Users className="h-5 w-5" />,
    color: "purple",
    status: "normal",
  },
];

const colorMap = {
  blue: "bg-blue-50 border-blue-200 text-blue-700",
  green: "bg-green-50 border-green-200 text-green-700",
  amber: "bg-amber-50 border-amber-200 text-amber-700",
  purple: "bg-purple-50 border-purple-200 text-purple-700",
  red: "bg-red-50 border-red-200 text-red-700",
};

const iconColorMap = {
  blue: "text-blue-600",
  green: "text-green-600",
  amber: "text-amber-600",
  purple: "text-purple-600",
  red: "text-red-600",
};

export function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
      {kpiData.map((kpi, index) => (
        <div
          key={index}
          className={cn(
            "rounded-lg border-2 p-3 sm:p-4 transition-all hover:shadow-md",
            colorMap[kpi.color],
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                {kpi.label}
              </p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-bold text-slate-900">
                  {kpi.value}
                </span>
                {kpi.unit && (
                  <span className="text-xs sm:text-sm font-medium text-slate-600">
                    {kpi.unit}
                  </span>
                )}
              </div>
            </div>
            <div
              className={cn(
                "h-9 sm:h-10 w-9 sm:w-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0",
                iconColorMap[kpi.color],
              )}
            >
              {kpi.icon}
            </div>
          </div>

          {kpi.trend && (
            <div
              className={cn(
                "mt-3 flex items-center gap-1 text-xs font-semibold",
                kpi.trend === "up" && "text-green-600",
                kpi.trend === "down" && "text-slate-600",
                kpi.trend === "stable" && "text-slate-500",
              )}
            >
              <span>
                {kpi.trend === "up" && "↑"}
                {kpi.trend === "down" && "↓"}
                {kpi.trend === "stable" && "→"}
              </span>
              <span>{kpi.trendValue}</span>
              <span className="text-slate-500 hidden sm:inline">
                this month
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
