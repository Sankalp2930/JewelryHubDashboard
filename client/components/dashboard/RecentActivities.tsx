import {
  AlertTriangle,
  CheckCircle,
  Info,
  Clock,
  Package,
  User,
  MessageSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Activity {
  id: string;
  type: "alert" | "update" | "info" | "success";
  title: string;
  description: string;
  timestamp: string;
  icon: React.ReactNode;
  actionRequired?: boolean;
}

const activities: Activity[] = [
  {
    id: "1",
    type: "alert",
    title: "Critical: Low Stock Alert",
    description: "Emerald Cut Diamonds (2.0ct+) inventory level critically low",
    timestamp: "2 hours ago",
    icon: <AlertTriangle className="h-5 w-5" />,
    actionRequired: true,
  },
  {
    id: "2",
    type: "success",
    title: "Order Shipped",
    description:
      "ORD-2024-001 from Luxe Diamond Retailers has been shipped via courier",
    timestamp: "4 hours ago",
    icon: <Package className="h-5 w-5" />,
  },
  {
    id: "3",
    type: "update",
    title: "Quotation Updated",
    description:
      "QT-2024-089 from Premier Jewelry Co. has been reviewed and updated",
    timestamp: "6 hours ago",
    icon: <MessageSquare className="h-5 w-5" />,
  },
  {
    id: "4",
    type: "info",
    title: "New Client Onboarded",
    description: "Elite Wedding Services has been added to your client list",
    timestamp: "1 day ago",
    icon: <User className="h-5 w-5" />,
  },
  {
    id: "5",
    type: "update",
    title: "Certificate of Authenticity Received",
    description: "GIA certificates received for 12 items in pending batch",
    timestamp: "2 days ago",
    icon: <CheckCircle className="h-5 w-5" />,
  },
];

const typeConfig = {
  alert: { iconBg: "bg-gem-bad/10", icon: "text-gem-bad" },
  update: { iconBg: "bg-gem-info/10", icon: "text-gem-info" },
  info: { iconBg: "bg-gem-bg", icon: "text-gem-subtle" },
  success: { iconBg: "bg-gem-good/10", icon: "text-gem-good" },
};

export function RecentActivities() {
  return (
    <div className="gem-card p-4 sm:p-6">
      <h2 className="mb-4 sm:mb-6 text-base sm:text-lg font-bold text-gem-ink">
        Recent Activities & Alerts
      </h2>

      <div className="space-y-2 sm:space-y-3">
        {activities.map((activity) => {
          const config = typeConfig[activity.type];
          return (
            <div
              key={activity.id}
              className="rounded-lg border border-gem-border p-2.5 sm:p-4 transition-colors hover:border-gem-accent/40"
            >
              <div className="flex items-start gap-2 sm:gap-4">
                {/* Icon */}
                <div
                  className={cn(
                    "flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-lg",
                    config.iconBg,
                    config.icon,
                  )}
                >
                  <span className="block h-4 w-4 sm:h-5 sm:w-5">
                    {activity.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xs sm:text-sm font-semibold text-gem-ink">
                      {activity.title}
                      {activity.actionRequired && (
                        <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-gem-bad" />
                      )}
                    </h3>
                    <p className="text-xs leading-relaxed text-gem-muted line-clamp-2">
                      {activity.description}
                    </p>

                    {/* Time */}
                    <div className="flex-shrink-0 text-xs font-medium flex items-center gap-1 whitespace-nowrap mt-1 sm:mt-0 text-gem-subtle">
                      <Clock className="h-3 w-3" />
                      {activity.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Load More Link */}
      <div className="mt-4 sm:mt-6 text-center">
        <button className="text-xs sm:text-sm font-medium text-gem-muted hover:text-gem-ink transition-colors">
          View all activities →
        </button>
      </div>
    </div>
  );
}
