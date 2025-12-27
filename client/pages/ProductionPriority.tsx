import { ArrowLeft, List, Grid3x3, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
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

const statusColorMap: Record<Order["status"], string> = {
  "Not Initiated": "bg-red-50 border-red-200",
  "Pending Diamonds": "bg-yellow-50 border-yellow-200",
  "Pending Metal": "bg-orange-50 border-orange-200",
  "In Progress": "bg-blue-50 border-blue-200",
  "QC Complete": "bg-green-50 border-green-200",
  "Being Shipped": "bg-purple-50 border-purple-200",
  Delivered: "bg-slate-50 border-slate-200",
  Hold: "bg-slate-100 border-slate-300",
};

const statusBadgeMap: Record<Order["status"], string> = {
  "Not Initiated": "text-red-700 bg-red-100",
  "Pending Diamonds": "text-yellow-700 bg-yellow-100",
  "Pending Metal": "text-orange-700 bg-orange-100",
  "In Progress": "text-blue-700 bg-blue-100",
  "QC Complete": "text-green-700 bg-green-100",
  "Being Shipped": "text-purple-700 bg-purple-100",
  Delivered: "text-slate-700 bg-slate-100",
  Hold: "text-slate-700 bg-slate-200",
};

export default function ProductionPriority() {
  const navigate = useNavigate();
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
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            title="Go back to dashboard"
            className="hover:bg-slate-100 h-9 w-9 sm:h-10 sm:w-10"
          >
            <ArrowLeft className="h-4 sm:h-5 w-4 sm:w-5 text-slate-600" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
              Production Priority
            </h1>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-600 line-clamp-1">
              Track production priorities and manufacturing schedules
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
        {/* Filters Section */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 mb-4 sm:mb-6">
          {/* Filter Dropdowns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 mb-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                Origins
              </label>
              <div className="relative">
                <select
                  value={selectedOrigin}
                  onChange={(e) => setSelectedOrigin(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-slate-300 rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-slate-400"
                >
                  <option>All Origins</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
              <p className="text-xs text-slate-500 mt-1">Filter by Team No</p>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                Vendors
              </label>
              <div className="relative">
                <select
                  value={selectedVendor}
                  onChange={(e) => setSelectedVendor(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-slate-300 rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-slate-400"
                >
                  <option>All Vendors</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
              <p className="text-xs text-slate-500 mt-1">Filter by Item ID</p>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                Priority
              </label>
              <div className="relative">
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-slate-300 rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-slate-400"
                >
                  <option>All Priority</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
              <p className="text-xs text-slate-500 mt-1">Filter by Customer</p>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                Orders
              </label>
              <div className="relative">
                <select
                  value={selectedOrders}
                  onChange={(e) => setSelectedOrders(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-slate-300 rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-slate-400"
                >
                  <option>All Orders</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1">
                Status
              </label>
              <div className="relative">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full h-8 sm:h-9 px-3 border border-slate-300 rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-slate-400"
                >
                  <option>All Status</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex gap-2 pt-3 sm:pt-4 border-t border-slate-200">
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
          <div className="rounded-lg border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 whitespace-nowrap">
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      Customer
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      Team No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      Date
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      VPO
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      PO No
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      Ship t
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      ItemID
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      VD
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      Qty
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      PO
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      WE
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      CWTE
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      RTS
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      Status
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-700">
                      Priority
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-slate-700">
                      Comment
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sampleOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-900">
                        {order.customer}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600">
                        {order.teamNo}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600">
                        {order.date}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600">
                        {order.vpo}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600">
                        {order.poNo}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600">
                        {order.shipDate}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600">
                        {order.itemId}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-slate-600">
                        {order.vd}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-slate-600">
                        {order.qty}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-slate-600">
                        {order.po}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-slate-600">
                        {order.we}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-slate-600">
                        {order.cwte}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center text-slate-600">
                        {order.rts}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3">
                        <span
                          className={`inline-block px-2 py-1 rounded text-xs font-medium ${statusBadgeMap[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-slate-900">
                        {order.priority}
                      </td>
                      <td className="px-3 sm:px-4 py-2 sm:py-3 text-slate-600 max-w-xs truncate">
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
          <div className="overflow-x-auto -mx-3 sm:mx-0 px-3 sm:px-0">
            <div className="grid grid-cols-8 gap-3 sm:gap-4 min-w-full">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div
                  key={status}
                  className="flex flex-col flex-shrink-0 w-64 sm:w-80"
                >
                  {/* Column Header */}
                  <div className="mb-3 sm:mb-4">
                    <h3 className="font-semibold text-xs sm:text-sm text-slate-900 line-clamp-2">
                      {status}: {count}
                    </h3>
                  </div>

                  {/* Cards Container */}
                  <div className="space-y-2 sm:space-y-3 flex-1">
                    {sampleOrders
                      .filter((order) => order.status === status)
                      .map((order) => (
                        <div
                          key={order.id}
                          className={`rounded-lg border-2 p-2 sm:p-3 text-xs ${statusColorMap[status]}`}
                        >
                          <div className="mb-2">
                            <div className="font-semibold text-slate-900 line-clamp-1">
                              {order.shipDate}
                            </div>
                            <div className="text-slate-600 text-xs">
                              SKU ID: {order.id}
                            </div>
                          </div>
                          <div className="mb-2 pb-2 border-b border-current border-opacity-20">
                            <div className="text-slate-600 line-clamp-1">
                              PO: {order.poNo}
                            </div>
                            <div className="text-slate-600 line-clamp-1">
                              {order.customer}
                            </div>
                          </div>
                          <div className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="text-slate-600">Qty:</span>
                              <span className="font-medium">{order.qty}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Priority:</span>
                              <span className="font-medium">
                                {order.priority}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-6 sm:mt-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="text-xs sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </main>
    </div>
  );
}
