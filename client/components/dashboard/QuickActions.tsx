import { Plus, FileText, Send, Download, Search, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

interface QuickAction {
  label: string;
  icon: React.ReactNode;
  tooltip: string;
  href?: string;
  primary?: boolean;
}

const actions: QuickAction[] = [
  {
    label: "New Order",
    icon: <Plus className="h-4 w-4" />,
    tooltip: "Create a new customer order",
    href: "/quoter",
    primary: true,
  },
  {
    label: "Generate Quote",
    icon: <FileText className="h-4 w-4" />,
    tooltip: "Create a new quotation",
    href: "/quoter",
    primary: true,
  },
  {
    label: "Send Invoice",
    icon: <Send className="h-4 w-4" />,
    tooltip: "Send invoice to customer",
  },
  {
    label: "Export Data",
    icon: <Download className="h-4 w-4" />,
    tooltip: "Export inventory or orders",
  },
  {
    label: "Search Inventory",
    icon: <Search className="h-4 w-4" />,
    tooltip: "Find items in inventory",
    href: "/catalog",
  },
  {
    label: "Settings",
    icon: <Settings className="h-4 w-4" />,
    tooltip: "Manage dashboard settings",
  },
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="gem-card p-3 sm:p-4">
      <h3 className="mb-3 sm:mb-4 text-xs sm:text-sm font-semibold text-gem-ink">
        Quick Actions
      </h3>
      <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 sm:gap-2">
        {actions.map((action) => (
          <button
            key={action.label}
            type="button"
            title={action.tooltip}
            onClick={() => action.href && navigate(action.href)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 sm:gap-2 rounded-lg border px-1 py-2 sm:px-2 sm:py-3 transition-colors",
              action.primary
                ? "border-transparent bg-gem-accent text-gem-sidebar hover:bg-gem-accent/90"
                : "border-gem-border bg-white text-gem-ink hover:bg-gem-bg",
            )}
          >
            <span className="h-4 w-4 sm:h-5 sm:w-5">{action.icon}</span>
            <span className="text-xs font-medium text-center leading-tight">
              {action.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
