import { Plus, FileText, Send, Download, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuickAction {
  label: string;
  icon: React.ReactNode;
  color: "primary" | "secondary" | "outline";
  tooltip?: string;
}

const actions: QuickAction[] = [
  {
    label: "New Order",
    icon: <Plus className="h-4 w-4" />,
    color: "primary",
    tooltip: "Create a new customer order",
  },
  {
    label: "Generate Quote",
    icon: <FileText className="h-4 w-4" />,
    color: "primary",
    tooltip: "Create a new quotation",
  },
  {
    label: "Send Invoice",
    icon: <Send className="h-4 w-4" />,
    color: "secondary",
    tooltip: "Send invoice to customer",
  },
  {
    label: "Export Data",
    icon: <Download className="h-4 w-4" />,
    color: "outline",
    tooltip: "Export inventory or orders",
  },
  {
    label: "Search Inventory",
    icon: <Search className="h-4 w-4" />,
    color: "outline",
    tooltip: "Find items in inventory",
  },
  {
    label: "Settings",
    icon: <Settings className="h-4 w-4" />,
    color: "outline",
    tooltip: "Manage dashboard settings",
  },
];

export function QuickActions() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-4">
      <h3 className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold text-slate-900">
        Quick Actions
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2">
        {actions.map((action, index) => (
          <Button
            key={index}
            variant={
              action.color === "primary"
                ? "default"
                : action.color === "secondary"
                  ? "secondary"
                  : "outline"
            }
            className="flex flex-col items-center justify-center h-auto py-2 sm:py-3 px-1 sm:px-2 gap-1 sm:gap-2"
            title={action.tooltip}
          >
            <span className="h-4 w-4 sm:h-5 sm:w-5">{action.icon}</span>
            <span className="text-xs font-medium text-center leading-tight">
              {action.label}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
}
