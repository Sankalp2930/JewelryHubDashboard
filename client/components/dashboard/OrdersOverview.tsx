import {
  Eye,
  Download,
  MessageSquare,
  Calendar,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Order {
  id: string;
  customerName: string;
  orderType: "Order" | "Quotation" | "Request";
  description: string;
  value: number;
  status: "pending" | "approved" | "processing" | "completed";
  dueDate: string;
  priority: "high" | "normal" | "low";
}

const orders: Order[] = [
  {
    id: "ORD-2024-001",
    customerName: "Luxe Diamond Retailers",
    orderType: "Order",
    description: "Round brilliant diamonds assortment",
    value: 125000,
    status: "processing",
    dueDate: "Dec 20, 2024",
    priority: "high",
  },
  {
    id: "QT-2024-089",
    customerName: "Premier Jewelry Co.",
    orderType: "Quotation",
    description: "Custom engagement ring design",
    value: 45000,
    status: "pending",
    dueDate: "Dec 22, 2024",
    priority: "high",
  },
  {
    id: "ORD-2024-002",
    customerName: "Sapphire Boutique",
    orderType: "Order",
    description: "Emerald and ruby gemstone collection",
    value: 89500,
    status: "approved",
    dueDate: "Dec 25, 2024",
    priority: "normal",
  },
  {
    id: "REQ-2024-045",
    customerName: "Elite Wedding Services",
    orderType: "Request",
    description: "Bulk metal supplies (18k gold)",
    value: 32000,
    status: "pending",
    dueDate: "Jan 5, 2025",
    priority: "low",
  },
  {
    id: "ORD-2024-003",
    customerName: "Heritage Gems Ltd.",
    orderType: "Order",
    description: "Certified diamonds (GIA certified)",
    value: 210000,
    status: "completed",
    dueDate: "Dec 15, 2024",
    priority: "high",
  },
];

const statusConfig = {
  pending: { label: "Pending", badge: "bg-slate-100 text-slate-800" },
  approved: {
    label: "Approved",
    badge: "bg-blue-100 text-blue-800",
  },
  processing: {
    label: "Processing",
    badge: "bg-amber-100 text-amber-800",
  },
  completed: {
    label: "Completed",
    badge: "bg-green-100 text-green-800",
  },
};

const priorityConfig = {
  high: "border-l-4 border-l-red-500",
  normal: "border-l-4 border-l-slate-300",
  low: "border-l-4 border-l-slate-200",
};

export function OrdersOverview() {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Recent Orders & Quotations
        </h2>
        <Button variant="outline" size="sm" className="text-xs sm:text-sm">
          View All
        </Button>
      </div>

      <div className="space-y-2 sm:space-y-3">
        {orders.map((order) => (
          <div
            key={order.id}
            className={cn(
              "rounded-lg border border-slate-100 p-2.5 sm:p-4 hover:border-slate-300 transition-colors",
              priorityConfig[order.priority],
            )}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              {/* Order Info */}
              <div>
                <p className="text-xs text-slate-500 mb-1">Order ID</p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 break-all">
                  {order.id}
                </p>
                <p className="text-xs text-slate-600 mt-1 sm:mt-2 line-clamp-1">
                  {order.customerName}
                </p>
              </div>

              {/* Description & Type */}
              <div>
                <p className="text-xs text-slate-500 mb-1">Details</p>
                <p className="text-xs sm:text-sm font-medium text-slate-900 line-clamp-1">
                  {order.description}
                </p>
                <div className="mt-1.5 sm:mt-2 flex flex-wrap items-center gap-1">
                  <span className="text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-slate-50 text-slate-600 font-medium whitespace-nowrap">
                    {order.orderType}
                  </span>
                  <span
                    className={cn(
                      "text-xs font-semibold px-1.5 sm:px-2 py-0.5 sm:py-1 rounded whitespace-nowrap",
                      statusConfig[order.status].badge,
                    )}
                  >
                    {statusConfig[order.status].label}
                  </span>
                </div>
              </div>

              {/* Value & Date */}
              <div className="space-y-1.5 sm:space-y-3">
                <div>
                  <p className="text-xs text-slate-500 mb-0.5 sm:mb-1 flex items-center gap-1">
                    <DollarSign className="h-3 w-3" /> Value
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-slate-900">
                    ${order.value.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5 sm:mb-1 flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> Due Date
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    {order.dueDate}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-1">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  title="View details"
                >
                  <Eye className="h-3 sm:h-4 w-3 sm:w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  title="Add comment"
                >
                  <MessageSquare className="h-3 sm:h-4 w-3 sm:w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  title="Download details"
                >
                  <Download className="h-3 sm:h-4 w-3 sm:w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
