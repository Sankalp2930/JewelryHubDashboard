import { Flame, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface RushStat {
  label: string;
  value: number;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  valueColor: string;
  iconBg: string;
  iconColor: string;
}

const stats: RushStat[] = [
  {
    label: "Ultra Rush",
    value: 15,
    description: "Admin-approved rush orders",
    icon: <Flame className="h-5 w-5" />,
    gradient: "from-orange-50 to-orange-100/40 border-orange-200",
    valueColor: "text-orange-600",
    iconBg: "bg-orange-200/60",
    iconColor: "text-orange-500",
  },
  {
    label: "On Track",
    value: 51,
    description: "Orders on schedule",
    icon: <CheckCircle2 className="h-5 w-5" />,
    gradient: "from-green-50 to-green-100/40 border-green-200",
    valueColor: "text-green-700",
    iconBg: "bg-green-200/60",
    iconColor: "text-green-600",
  },
  {
    label: "At Risk",
    value: 10,
    description: "Approaching deadlines",
    icon: <AlertTriangle className="h-5 w-5" />,
    gradient: "from-amber-50 to-amber-100/40 border-amber-200",
    valueColor: "text-amber-700",
    iconBg: "bg-amber-200/60",
    iconColor: "text-amber-600",
  },
  {
    label: "Overdue",
    value: 27,
    description: "Requires attention",
    icon: <XCircle className="h-5 w-5" />,
    gradient: "from-red-50 to-red-100/40 border-red-200",
    valueColor: "text-red-600",
    iconBg: "bg-red-200/60",
    iconColor: "text-red-500",
  },
];

export function RushStatusCards() {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={cn(
            "relative overflow-hidden rounded-xl border bg-gradient-to-br p-4 sm:p-5",
            stat.gradient,
          )}
        >
          <div
            className={cn(
              "absolute -right-3 -top-3 flex h-16 w-16 items-center justify-center rounded-full",
              stat.iconBg,
            )}
          >
            <span className={cn("mb-4 ml-4", stat.iconColor)}>
              {stat.icon}
            </span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wide text-gem-muted">
            {stat.label}
          </span>
          <div className={cn("mt-1 text-3xl font-bold", stat.valueColor)}>
            {stat.value}
          </div>
          <p className="mt-1 text-xs text-gem-muted">{stat.description}</p>
        </div>
      ))}
    </div>
  );
}
