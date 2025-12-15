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
  alert: {
    container: "bg-red-50 border-red-200",
    title: "text-red-900",
    desc: "text-red-700",
    icon: "text-red-600",
    time: "text-red-600",
  },
  update: {
    container: "bg-blue-50 border-blue-200",
    title: "text-blue-900",
    desc: "text-blue-700",
    icon: "text-blue-600",
    time: "text-blue-600",
  },
  info: {
    container: "bg-slate-50 border-slate-200",
    title: "text-slate-900",
    desc: "text-slate-700",
    icon: "text-slate-600",
    time: "text-slate-600",
  },
  success: {
    container: "bg-green-50 border-green-200",
    title: "text-green-900",
    desc: "text-green-700",
    icon: "text-green-600",
    time: "text-green-600",
  },
};

export function RecentActivities() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6">
      <h2 className="mb-4 sm:mb-6 text-base sm:text-lg font-bold text-slate-900">
        Recent Activities & Alerts
      </h2>

      <div className="space-y-2 sm:space-y-3">
        {activities.map((activity) => {
          const config = typeConfig[activity.type];
          return (
            <div
              key={activity.id}
              className={cn(
                "rounded-lg border p-2.5 sm:p-4 transition-colors hover:shadow-sm",
                config.container,
              )}
            >
              <div className="flex items-start gap-2 sm:gap-4">
                {/* Icon */}
                <div
                  className={cn("flex-shrink-0 mt-0.5 sm:mt-1", config.icon)}
                >
                  <span className="block h-4 w-4 sm:h-5 sm:w-5">
                    {activity.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col gap-1">
                    <h3
                      className={cn(
                        "text-xs sm:text-sm font-semibold",
                        config.title,
                      )}
                    >
                      {activity.title}
                      {activity.actionRequired && (
                        <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
                      )}
                    </h3>
                    <p
                      className={cn(
                        "text-xs leading-relaxed line-clamp-2",
                        config.desc,
                      )}
                    >
                      {activity.description}
                    </p>

                    {/* Time */}
                    <div
                      className={cn(
                        "flex-shrink-0 text-xs font-medium flex items-center gap-1 whitespace-nowrap mt-1 sm:mt-0",
                        config.time,
                      )}
                    >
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
        <button className="text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
          View all activities →
        </button>
      </div>
    </div>
  );
}
