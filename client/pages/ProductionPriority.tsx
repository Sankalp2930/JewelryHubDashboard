import { List, Grid3x3, ChevronDown } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Order {
  id: string;
  customer: string;
  teamNo: string;
  date: string;
  vpo: string;
  poNo: string;
  shipDate: string;
  itemId: string;
  vd: number;
  qty: number;
  po: number;
  we: number;
  cwte: number;
  rts: number;
  gm: number;
  custom: string;
  status:
    | "Not Initiated"
    | "Pending Diamonds"
    | "Pending Metal"
    | "In Progress"
    | "QC Complete"
    | "Being Shipped"
    | "Delivered"
    | "Hold";
  priority: number;
  comment: string;
}

const sampleOrders: Order[] = [
  {
    id: "1",
    customer: "AMIR INC",
    teamNo: "10366",
    date: "2023-02-02",
    vpo: "RECD2507108",
    poNo: "2023-02-02",
    shipDate: "NMSD217-14RE",
    itemId: "SU193",
    vd: 1,
    qty: 0,
    po: 1,
    we: 0,
    cwte: 0,
    rts: 17,
    gm: 0,
    custom: "Hold",
    status: "Not Initiated",
    priority: 4,
    comment: "Have metalwork and new",
  },
  {
    id: "2",
    customer: "AMIR INC",
    teamNo: "10128",
    date: "2023-07-15",
    vpo: "500234",
    poNo: "2023-07-18",
    shipDate: "U88G025-14YGA",
    itemId: "C3",
    vd: 1,
    qty: 1,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "Hold",
    status: "Pending Diamonds",
    priority: 4,
    comment: "Design issue",
  },
  {
    id: "3",
    customer: "AMIR INC",
    teamNo: "10218",
    date: "2023-07-23",
    vpo: "500300",
    poNo: "2023-07-07",
    shipDate: "U88G025-14YGA",
    itemId: "C3",
    vd: 3,
    qty: 0,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "Hold",
    status: "In Progress",
    priority: 4,
    comment: "Design issue",
  },
  {
    id: "4",
    customer: "AMIR INC",
    teamNo: "10218",
    date: "2023-07-23",
    vpo: "500300",
    poNo: "2023-07-07",
    shipDate: "KUFQ916-14Y-E",
    itemId: "C5",
    vd: 1,
    qty: 0,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "In Progress",
    status: "In Progress",
    priority: 3,
    comment: "Please see our email ab",
  },
  {
    id: "5",
    customer: "AMIR INC",
    teamNo: "10326",
    date: "2023-07-29",
    vpo: "500304",
    poNo: "2023-07-28",
    shipDate: "L8401300-14YGA",
    itemId: "C3",
    vd: 4,
    qty: 8,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "QC Complete",
    status: "QC Complete",
    priority: 4,
    comment: "aitksah",
  },
  {
    id: "6",
    customer: "AMIR INC",
    teamNo: "10126",
    date: "2023-07-29",
    vpo: "500304",
    poNo: "2023-07-29",
    shipDate: "U8314400-14YGA",
    itemId: "C3",
    vd: 1,
    qty: 0,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "QC Complete",
    status: "QC Complete",
    priority: 2,
    comment: "aitksah",
  },
  {
    id: "7",
    customer: "AMIR INC",
    teamNo: "10126",
    date: "2023-07-29",
    vpo: "500304",
    poNo: "2023-07-29",
    shipDate: "U8314400-14YGA",
    itemId: "C3",
    vd: 1,
    qty: 0,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "In Progress",
    status: "In Progress",
    priority: 3,
    comment: "2023-12-10 - aitksah",
  },
  {
    id: "8",
    customer: "AMIR INC",
    teamNo: "10126",
    date: "2023-07-29",
    vpo: "500304",
    poNo: "2023-07-29",
    shipDate: "U8314475-14YGA",
    itemId: "C3",
    vd: 1,
    qty: 1,
    po: 0,
    we: 0,
    cwte: 0,
    rts: 7,
    gm: 0,
    custom: "QC Complete",
    status: "QC Complete",
    priority: 2,
    comment: "2023-12-10 - aitksah",
  },
];

const statusBadgeMap: Record<Order["status"], string> = {
  "Not Initiated": "text-gem-bad bg-gem-bad/10",
  "Pending Diamonds": "text-gem-warn bg-gem-warn/10",
  "Pending Metal": "text-gem-warn bg-gem-warn/10",
  "In Progress": "text-gem-info bg-gem-info/10",
  "QC Complete": "text-gem-good bg-gem-good/10",
  "Being Shipped": "text-gem-violet bg-gem-violet/10",
  Delivered: "text-gem-muted bg-gem-bg",
  Hold: "text-gem-muted bg-gem-border",
};

export default function ProductionPriority() {
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [selectedOrigin, setSelectedOrigin] = useState("All Origins");
  const [selectedVendor, setSelectedVendor] = useState("All Vendors");
  const [selectedPriority, setSelectedPriority] = useState("All Priority");
  const [selectedOrders, setSelectedOrders] = useState("All Orders");
  const [selectedStatus, setSelectedStatus] = useState("All Status");

  const getStatusCounts = () => {
    const counts: Record<Order["status"], number> = {
      "Not Initiated": 0,
      "Pending Diamonds": 0,
      "Pending Metal": 0,
      "In Progress": 0,
      "QC Complete": 0,
      "Being Shipped": 0,
      Delivered: 0,
      Hold: 0,
    };
    sampleOrders.forEach((order) => {
      counts[order.status]++;
    });
    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <DashboardShell
      title="Production priority"
      subtitle="Track production priorities and manufacturing schedules."
    >
      <div>
        {/* Filters Section */}
        <div className="rounded-lg border border-gem-border bg-white p-3 sm:p-6 mb-4 sm:mb-6">
          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-1">
                Origins
              </label>
              <div className="relative">
                <select
                  value={selectedOrigin}
                  onChange={(e) => setSelectedOrigin(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-subtle"
                >
                  <option>All Origins</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
              <p className="text-xs text-gem-subtle mt-1">Filter by Team No</p>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-1">
                Vendors
              </label>
              <div className="relative">
                <select
                  value={selectedVendor}
                  onChange={(e) => setSelectedVendor(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-subtle"
                >
                  <option>All Vendors</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
              <p className="text-xs text-gem-subtle mt-1">Filter by Item ID</p>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-1">
                Priority
              </label>
              <div className="relative">
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-subtle"
                >
                  <option>All Priority</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
              <p className="text-xs text-gem-subtle mt-1">Filter by Customer</p>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-1">
                Orders
              </label>
              <div className="relative">
                <select
                  value={selectedOrders}
                  onChange={(e) => setSelectedOrders(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-subtle"
                >
                  <option>All Orders</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-1">
                Status
              </label>
              <div className="relative">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-subtle"
                >
                  <option>All Status</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 pt-3 sm:pt-4 border-t border-gem-border">
            <Button
              onClick={() => setViewMode("list")}
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              className="text-xs sm:text-sm"
            >
              <List className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
              Table View
            </Button>
            <Button
              onClick={() => setViewMode("kanban")}
              variant={viewMode === "kanban" ? "default" : "outline"}
              size="sm"
              className="text-xs sm:text-sm"
            >
              <Grid3x3 className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
              Kanban View
            </Button>
          </div>
        </div>

        {/* List View */}
        {viewMode === "list" && (
          <div className="rounded-lg border border-gem-border bg-white overflow-hidden">
            <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gem-border bg-gem-bg whitespace-nowrap">
                    <th className="sticky left-0 z-10 bg-gem-bg px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted shadow-[1px_0_0_#ECE9E2]">
                      Customer
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      Team No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      Date
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      VPO
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      PO No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      Ship t
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      ItemID
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      VD
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      Qty
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      PO
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      WE
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      CWTE
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      RTS
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      Status
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      Priority
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      Comment
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sampleOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="group whitespace-nowrap border-b border-gem-divider hover:bg-gem-bg"
                    >
                      <td className="sticky left-0 bg-white px-3 sm:px-4 py-2 sm:py-3 font-medium text-gem-ink shadow-[1px_0_0_#ECE9E2] group-hover:bg-gem-bg">
                        {order.customer}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                        {order.teamNo}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                        {order.date}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                        {order.vpo}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                        {order.poNo}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                        {order.shipDate}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                        {order.itemId}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-gem-muted">
                        {order.vd}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-gem-muted">
                        {order.qty}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-gem-muted">
                        {order.po}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-gem-muted">
                        {order.we}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-gem-muted">
                        {order.cwte}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-gem-muted">
                        {order.rts}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusBadgeMap[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-ink">
                        {order.priority}
                      </td>
                      <td
                        className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted max-w-xs truncate"
                        title={order.comment}
                      >
                        {order.comment}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Kanban View */}
        {viewMode === "kanban" && (
          <div className="overflow-x-auto pb-2">
            <div className="flex items-start gap-4">
              {Object.entries(statusCounts).map(([status, count]) => {
                const orders = sampleOrders.filter(
                  (order) => order.status === status,
                );
                return (
                  <div
                    key={status}
                    className="flex w-64 flex-shrink-0 flex-col rounded-xl border border-gem-border bg-white/60"
                  >
                    {/* Column Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-gem-border px-3 py-2.5">
                      <h3 className="truncate text-sm font-semibold text-gem-ink">
                        {status}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusBadgeMap[status as Order["status"]]}`}
                      >
                        {count}
                      </span>
                    </div>

                    {/* Cards */}
                    <div className="flex flex-col gap-2 p-2">
                      {orders.length === 0 && (
                        <p className="px-1 py-4 text-center text-xs text-gem-subtle">
                          No orders
                        </p>
                      )}
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="rounded-lg border border-gem-border bg-white p-3 text-xs shadow-sm"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-gem-ink">
                                {order.shipDate}
                              </div>
                              <div className="truncate text-gem-muted">
                                {order.customer}
                              </div>
                            </div>
                            <span
                              className="flex-shrink-0 rounded-md bg-gem-bg px-1.5 py-0.5 font-semibold text-gem-ink"
                              title="Priority"
                            >
                              P{order.priority}
                            </span>
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-gem-border pt-2 text-gem-muted">
                            <span>PO {order.poNo}</span>
                            <span>
                              Qty{" "}
                              <span className="font-semibold text-gem-ink">
                                {order.qty}
                              </span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
