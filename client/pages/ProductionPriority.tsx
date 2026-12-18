import { List, Grid3x3, ChevronDown, Search } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  "Not Initiated": "text-red-700 bg-red-100",
  "Pending Diamonds": "text-yellow-700 bg-yellow-100",
  "Pending Metal": "text-orange-700 bg-orange-100",
  "In Progress": "text-blue-700 bg-blue-100",
  "QC Complete": "text-green-700 bg-green-100",
  "Being Shipped": "text-purple-700 bg-purple-100",
  Delivered: "text-gem-ink bg-gem-divider",
  Hold: "text-gem-ink bg-gem-border",
};

interface PillColor {
  border: string;
  bg: string;
  text: string;
  active: string;
}

const statusPillMap: Record<Order["status"], PillColor> = {
  "Not Initiated": {
    border: "border-red-200",
    bg: "bg-red-50",
    text: "text-red-700",
    active: "bg-red-600",
  },
  "Pending Diamonds": {
    border: "border-yellow-200",
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    active: "bg-yellow-500",
  },
  "Pending Metal": {
    border: "border-orange-200",
    bg: "bg-orange-50",
    text: "text-orange-700",
    active: "bg-orange-500",
  },
  "In Progress": {
    border: "border-blue-200",
    bg: "bg-blue-50",
    text: "text-blue-700",
    active: "bg-blue-600",
  },
  "QC Complete": {
    border: "border-green-200",
    bg: "bg-green-50",
    text: "text-green-700",
    active: "bg-green-600",
  },
  "Being Shipped": {
    border: "border-purple-200",
    bg: "bg-purple-50",
    text: "text-purple-700",
    active: "bg-purple-600",
  },
  Delivered: {
    border: "border-gem-border",
    bg: "bg-gem-divider",
    text: "text-gem-ink",
    active: "bg-gem-ink",
  },
  Hold: {
    border: "border-gem-border",
    bg: "bg-gem-border",
    text: "text-gem-ink",
    active: "bg-gem-muted",
  },
};

const ALL = "All";

export default function ProductionPriority() {
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(ALL);
  const [selectedTeamNo, setSelectedTeamNo] = useState(ALL);
  const [selectedItemId, setSelectedItemId] = useState(ALL);
  const [selectedStatus, setSelectedStatus] = useState<Order["status"] | typeof ALL>(ALL);
  const [selectedPriority, setSelectedPriority] = useState<number | typeof ALL>(ALL);

  const customers = Array.from(new Set(sampleOrders.map((o) => o.customer)));
  const teamNos = Array.from(new Set(sampleOrders.map((o) => o.teamNo)));
  const itemIds = Array.from(new Set(sampleOrders.map((o) => o.itemId)));
  const statuses = Array.from(new Set(sampleOrders.map((o) => o.status)));
  const priorities = Array.from(
    new Set(sampleOrders.map((o) => o.priority)),
  ).sort((a, b) => a - b);

  const matchesSearch = (o: Order) => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return true;
    return [
      o.customer,
      o.teamNo,
      o.vpo,
      o.poNo,
      o.shipDate,
      o.itemId,
      o.comment,
    ].some((field) => field.toLowerCase().includes(term));
  };

  const filteredOrders = sampleOrders
    .filter(matchesSearch)
    .filter((o) => selectedCustomer === ALL || o.customer === selectedCustomer)
    .filter((o) => selectedTeamNo === ALL || o.teamNo === selectedTeamNo)
    .filter((o) => selectedItemId === ALL || o.itemId === selectedItemId)
    .filter((o) => selectedStatus === ALL || o.status === selectedStatus)
    .filter((o) => selectedPriority === ALL || o.priority === selectedPriority)
    // P1 is the most urgent, so sort ascending by priority number
    .sort((a, b) => a.priority - b.priority);

  const countByStatus = (orders: Order[]) => {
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
    orders.forEach((order) => {
      counts[order.status]++;
    });
    return counts;
  };

  const statusCounts = countByStatus(filteredOrders);
  // Pills count against every order matching the non-status filters, so the
  // numbers stay meaningful no matter which status pill is active.
  const pillCounts = countByStatus(
    sampleOrders
      .filter(matchesSearch)
      .filter((o) => selectedCustomer === ALL || o.customer === selectedCustomer)
      .filter((o) => selectedTeamNo === ALL || o.teamNo === selectedTeamNo)
      .filter((o) => selectedItemId === ALL || o.itemId === selectedItemId)
      .filter((o) => selectedPriority === ALL || o.priority === selectedPriority),
  );
  const pillTotal = Object.values(pillCounts).reduce((a, b) => a + b, 0);

  return (
    <DashboardShell
      title="Production priority"
      subtitle="Track production priorities and manufacturing schedules."
    >
      <div>
        {/* Filters Section */}
        <div className="gem-card p-3 sm:p-6 mb-4 sm:mb-6">
          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-ink mb-1">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gem-subtle" />
                <Input
                  placeholder="Search orders…"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 h-8 sm:h-9 text-xs sm:text-sm border-gem-border"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-ink mb-1">
                Customer
              </label>
              <div className="relative">
                <select
                  value={selectedCustomer}
                  onChange={(e) => setSelectedCustomer(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  <option value={ALL}>All Customers</option>
                  {customers.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-ink mb-1">
                Team No
              </label>
              <div className="relative">
                <select
                  value={selectedTeamNo}
                  onChange={(e) => setSelectedTeamNo(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  <option value={ALL}>All Team Nos</option>
                  {teamNos.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-ink mb-1">
                Item ID
              </label>
              <div className="relative">
                <select
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  <option value={ALL}>All Item IDs</option>
                  {itemIds.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-ink mb-1">
                Priority
              </label>
              <div className="relative">
                <select
                  value={selectedPriority}
                  onChange={(e) =>
                    setSelectedPriority(
                      e.target.value === ALL ? ALL : Number(e.target.value),
                    )
                  }
                  className="w-full h-8 sm:h-9 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  <option value={ALL}>All Priorities</option>
                  {priorities.map((p) => (
                    <option key={p} value={p}>
                      P{p}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Status Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            <button
              onClick={() => setSelectedStatus(ALL)}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedStatus === ALL
                  ? "border-transparent bg-gem-sidebar text-white"
                  : "border-gem-border bg-white text-gem-ink hover:border-gem-accent/50"
              }`}
            >
              All
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  selectedStatus === ALL
                    ? "bg-white/20 text-white"
                    : "bg-gem-bg text-gem-muted"
                }`}
              >
                {pillTotal}
              </span>
            </button>
            {statuses.map((status) => {
              const colors = statusPillMap[status];
              const isActive = selectedStatus === status;
              return (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? `border-transparent ${colors.active} text-white`
                      : `${colors.border} ${colors.bg} ${colors.text} hover:brightness-95`
                  }`}
                >
                  {status}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                      isActive ? "bg-white/20 text-white" : "bg-white/60"
                    }`}
                  >
                    {pillCounts[status]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 sm:pt-4 border-t border-gem-border">
            <div className="flex gap-2">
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
            <span className="text-xs text-gem-subtle">
              Showing {filteredOrders.length} of {sampleOrders.length} orders
              · sorted by priority
            </span>
          </div>
        </div>

        {/* List View */}
        {viewMode === "list" && filteredOrders.length === 0 && (
          <div className="rounded-lg border border-gem-border bg-white p-12 text-center">
            <p className="text-gem-muted text-sm">
              No orders match the selected filters.
            </p>
          </div>
        )}
        {viewMode === "list" && filteredOrders.length > 0 && (
          <div className="rounded-lg border border-gem-border bg-white overflow-hidden">
            <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-gem-border bg-gem-sidebar whitespace-nowrap">
                    <th className="sticky left-0 z-10 bg-gem-sidebar px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white shadow-[1px_0_0_rgba(255,255,255,0.08)]">
                      Status
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      Customer
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      Team No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      Date
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      VPO
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      PO No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      Style No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      ItemID
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      VD
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      Qty
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      PO
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      WE
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      CWTE
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      RTS
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-white">
                      Priority
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-white">
                      Comment
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="group whitespace-nowrap border-b border-gem-divider hover:bg-gem-bg"
                    >
                      <td className="sticky left-0 bg-white px-3 sm:px-4 py-2 sm:py-3 shadow-[1px_0_0_#ECE9E2] group-hover:bg-gem-bg">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusBadgeMap[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 font-medium text-gem-ink">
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
                const orders = filteredOrders.filter(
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
