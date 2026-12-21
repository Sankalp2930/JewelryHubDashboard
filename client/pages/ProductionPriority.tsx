import {
  Grid3x3,
  List,
  ChevronDown,
  Search,
  X,
  Flame,
  Clock,
  TriangleAlert,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { cn } from "@/lib/utils";
import { useEffect, useMemo, useState } from "react";

type Status =
  | "Not Initiated"
  | "Pending Diamonds"
  | "Pending Metal"
  | "In Progress"
  | "QC Complete"
  | "Being Shipped"
  | "Delivered"
  | "Hold";

type Risk = "Ultra Rush" | "On Track" | "At Risk" | "Overdue" | "Needs Update";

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
  status: Status;
  priority: number;
  risk: Risk;
  lastEditedBy: string;
  lastEditedDate: string;
}

// One cycle of each field, in the same order as the original 8 hand-built
// rows — repeated below across a bigger set so every status/risk pill has
// enough rows behind it to be worth filtering.
const STATUS_CYCLE: Status[] = [
  "Not Initiated",
  "Pending Diamonds",
  "In Progress",
  "In Progress",
  "QC Complete",
  "QC Complete",
  "Being Shipped",
  "Hold",
];
const RISK_CYCLE: Risk[] = [
  "Overdue",
  "Ultra Rush",
  "On Track",
  "At Risk",
  "On Track",
  "Needs Update",
  "On Track",
  "Overdue",
];
const CUSTOMER_CYCLE = [
  "AMIR INC",
  "SUNRISE JEWELS CO",
  "NY DIAMOND HOUSE",
  "GOLDEN STAR TRADING",
];
const SHIP_CODE_CYCLE = [
  "NMSD217-14RE",
  "U88G025-14YGA",
  "U88G025-14YGA",
  "KUFQ916-14Y-E",
  "L8401300-14YGA",
  "U8314400-14YGA",
  "U8314400-14YGA",
  "U8314475-14YGA",
];
const ITEM_ID_CYCLE = ["SU193", "C3", "C3", "C5", "C3", "C3", "C3", "C3"];
const EDITOR_CYCLE = ["prodifj", "sahil", "sahil", "adit", "adit", "jainam", "sahil", "adit"];

// 40 rows = 5 full cycles, enough for two 20-row pages in the table view.
const ORDER_COUNT = 40;

const sampleOrders: Order[] = Array.from({ length: ORDER_COUNT }, (_, i) => {
  const cycle = i % STATUS_CYCLE.length;
  const month = 1 + (Math.floor(i / 28) % 12);
  const day = 1 + (i % 28);
  return {
    id: String(i + 1),
    customer: CUSTOMER_CYCLE[i % CUSTOMER_CYCLE.length],
    teamNo: String(10100 + i * 17),
    date: `2023-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    vpo: `500${200 + i}`,
    poNo: `2023-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    shipDate: SHIP_CODE_CYCLE[cycle],
    itemId: ITEM_ID_CYCLE[cycle],
    vd: (i % 4) + 1,
    qty: i % 6,
    po: i % 3,
    we: 0,
    cwte: 0,
    rts: 7 + (i % 10),
    status: STATUS_CYCLE[cycle],
    priority: (i % 4) + 1,
    risk: RISK_CYCLE[cycle],
    lastEditedBy: EDITOR_CYCLE[cycle],
    lastEditedDate: `12/${String(1 + (i % 28)).padStart(2, "0")}`,
  };
});

const statusBadgeMap: Record<Status, string> = {
  "Not Initiated": "text-gem-bad bg-gem-bad/10",
  "Pending Diamonds": "text-gem-warn bg-gem-warn/10",
  "Pending Metal": "text-gem-warn bg-gem-warn/10",
  "In Progress": "text-gem-info bg-gem-info/10",
  "QC Complete": "text-gem-good bg-gem-good/10",
  "Being Shipped": "text-gem-violet bg-gem-violet/10",
  Delivered: "text-gem-muted bg-gem-bg",
  Hold: "text-gem-muted bg-gem-border",
};

const ALL_STATUSES: Status[] = [
  "Not Initiated",
  "Pending Diamonds",
  "Pending Metal",
  "In Progress",
  "QC Complete",
  "Being Shipped",
  "Delivered",
  "Hold",
];

const RISK_META: Record<Risk, { dot: string; icon?: typeof Flame }> = {
  "Ultra Rush": { dot: "bg-orange-500", icon: Flame },
  "On Track": { dot: "bg-gem-good" },
  "At Risk": { dot: "bg-gem-warn" },
  Overdue: { dot: "bg-gem-bad" },
  "Needs Update": { dot: "bg-gem-muted", icon: Clock },
};

const ALL_RISKS: Risk[] = ["Ultra Rush", "On Track", "At Risk", "Overdue", "Needs Update"];

const statusActiveClass: Record<Status, string> = {
  "Not Initiated": "border-gem-bad bg-gem-bad text-white",
  "Pending Diamonds": "border-gem-warn bg-gem-warn text-white",
  "Pending Metal": "border-gem-warn bg-gem-warn text-white",
  "In Progress": "border-gem-info bg-gem-info text-white",
  "QC Complete": "border-gem-good bg-gem-good text-white",
  "Being Shipped": "border-gem-violet bg-gem-violet text-white",
  Delivered: "border-gem-muted bg-gem-muted text-white",
  Hold: "border-gem-muted bg-gem-muted text-white",
};

const riskActiveClass: Record<Risk, string> = {
  "Ultra Rush": "border-orange-500 bg-orange-500 text-white",
  "On Track": "border-gem-good bg-gem-good text-white",
  "At Risk": "border-gem-warn bg-gem-warn text-white",
  Overdue: "border-gem-bad bg-gem-bad text-white",
  "Needs Update": "border-gem-muted bg-gem-muted text-white",
};

function pillClass(active: boolean, activeColorClass?: string) {
  return cn(
    "flex flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
    active
      ? (activeColorClass ?? "border-gem-sidebar bg-gem-sidebar text-white")
      : "border-gem-border bg-white text-gem-muted hover:border-gem-subtle",
  );
}

function FilterSelect({ label }: { label: string }) {
  return (
    <div className="relative">
      <select
        defaultValue={label}
        className="h-9 w-full appearance-none rounded-lg border border-gem-border bg-white px-3 pr-8 text-sm text-gem-ink hover:border-gem-subtle"
      >
        <option>{label}</option>
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gem-subtle" />
    </div>
  );
}

export default function ProductionPriority() {
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | "All">("All");
  const [riskFilter, setRiskFilter] = useState<Risk | "All">("All");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 20;

  const normalizedSearch = search.trim().toLowerCase();

  const searchFiltered = useMemo(() => {
    if (!normalizedSearch) return sampleOrders;
    return sampleOrders.filter((o) =>
      [o.customer, o.teamNo, o.poNo, o.itemId, o.vpo].some((f) =>
        f.toLowerCase().includes(normalizedSearch),
      ),
    );
  }, [normalizedSearch]);

  const riskOnlyFiltered = useMemo(
    () => (riskFilter === "All" ? searchFiltered : searchFiltered.filter((o) => o.risk === riskFilter)),
    [searchFiltered, riskFilter],
  );

  const statusOnlyFiltered = useMemo(
    () =>
      statusFilter === "All" ? searchFiltered : searchFiltered.filter((o) => o.status === statusFilter),
    [searchFiltered, statusFilter],
  );

  const visibleOrders = useMemo(
    () => riskOnlyFiltered.filter((o) => statusFilter === "All" || o.status === statusFilter),
    [riskOnlyFiltered, statusFilter],
  );

  // Back to page 1 whenever the result set changes underneath the pager.
  useEffect(() => {
    setPage(1);
  }, [normalizedSearch, statusFilter, riskFilter]);

  const pageCount = Math.max(1, Math.ceil(visibleOrders.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pagedOrders = useMemo(
    () => visibleOrders.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [visibleOrders, currentPage],
  );

  const statusCounts = useMemo(() => {
    const counts: Record<Status, number> = Object.fromEntries(
      ALL_STATUSES.map((s) => [s, 0]),
    ) as Record<Status, number>;
    riskOnlyFiltered.forEach((o) => counts[o.status]++);
    return counts;
  }, [riskOnlyFiltered]);

  const riskCounts = useMemo(() => {
    const counts: Record<Risk, number> = Object.fromEntries(
      ALL_RISKS.map((r) => [r, 0]),
    ) as Record<Risk, number>;
    statusOnlyFiltered.forEach((o) => counts[o.risk]++);
    return counts;
  }, [statusOnlyFiltered]);

  const kanbanCounts = useMemo(() => {
    const counts: Record<Status, number> = Object.fromEntries(
      ALL_STATUSES.map((s) => [s, 0]),
    ) as Record<Status, number>;
    visibleOrders.forEach((o) => counts[o.status]++);
    return counts;
  }, [visibleOrders]);

  return (
    <DashboardShell
      title="Production priority"
      subtitle="Track production priorities and manufacturing schedules."
    >
      <div className="flex flex-col gap-4">
        {/* Toolbar: search + filter dropdowns + stuck toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gem-subtle" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search orders…"
              className="h-9 w-full rounded-lg border border-gem-border bg-white pl-9 pr-8 text-sm text-gem-ink outline-none placeholder:text-gem-subtle focus:border-gem-accent"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-4 w-4 -translate-y-1/2 items-center justify-center text-gem-subtle hover:text-gem-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div className="w-[130px]">
            <FilterSelect label="Origin" />
          </div>
          <div className="w-[130px]">
            <FilterSelect label="Vendor" />
          </div>
          <div className="w-[130px]">
            <FilterSelect label="Orders" />
          </div>
          <div className="w-[130px]">
            <FilterSelect label="Status" />
          </div>
          <div className="w-[130px]">
            <FilterSelect label="Location" />
          </div>
          <button
            type="button"
            className="flex h-9 flex-shrink-0 items-center gap-1.5 rounded-lg border border-gem-border bg-white px-3 text-sm font-medium text-gem-subtle transition-colors hover:border-gem-subtle hover:text-gem-ink"
          >
            <TriangleAlert className="h-4 w-4" />
            Stuck
          </button>
        </div>

        {/* Status pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setStatusFilter("All")}
            className={pillClass(statusFilter === "All")}
          >
            All
          </button>
          {ALL_STATUSES.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={pillClass(statusFilter === status, statusActiveClass[status])}
            >
              {status}
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[11px]",
                  statusFilter === status ? "bg-white/15" : "bg-gem-bg",
                )}
              >
                {statusCounts[status]}
              </span>
            </button>
          ))}
        </div>

        {/* Risk pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setRiskFilter("All")}
            className={pillClass(riskFilter === "All")}
          >
            All Risk
          </button>
          {ALL_RISKS.map((risk) => {
            const meta = RISK_META[risk];
            const RiskIcon = meta.icon;
            return (
              <button
                key={risk}
                type="button"
                onClick={() => setRiskFilter(risk)}
                className={pillClass(riskFilter === risk, riskActiveClass[risk])}
              >
                {RiskIcon ? (
                  <RiskIcon className={cn("h-3.5 w-3.5", riskFilter === risk ? "text-white" : meta.dot.replace("bg-", "text-"))} />
                ) : (
                  <span className={cn("h-1.5 w-1.5 rounded-full", meta.dot)} />
                )}
                {risk}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px]",
                    riskFilter === risk ? "bg-white/15" : "bg-gem-bg",
                  )}
                >
                  {riskCounts[risk]}
                </span>
              </button>
            );
          })}
        </div>

        {/* View tabs */}
        <div className="flex gap-5 border-b border-gem-border">
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={cn(
              "flex items-center gap-1.5 border-b-2 pb-2.5 text-sm font-semibold transition-colors",
              viewMode === "list"
                ? "border-gem-sidebar text-gem-ink"
                : "border-transparent text-gem-subtle hover:text-gem-ink",
            )}
          >
            <List className="h-4 w-4" />
            Table View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("kanban")}
            className={cn(
              "flex items-center gap-1.5 border-b-2 pb-2.5 text-sm font-semibold transition-colors",
              viewMode === "kanban"
                ? "border-gem-sidebar text-gem-ink"
                : "border-transparent text-gem-subtle hover:text-gem-ink",
            )}
          >
            <Grid3x3 className="h-4 w-4" />
            Kanban View
          </button>
        </div>

        {/* List View */}
        {viewMode === "list" && (
          <>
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
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-muted">
                      Risk
                    </th>
                    <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gem-muted">
                      Last Edited
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pagedOrders.map((order) => {
                    const riskMeta = RISK_META[order.risk];
                    const RiskIcon = riskMeta.icon;
                    return (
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
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusBadgeMap[order.status]}`}
                          >
                            {order.status}
                            <ChevronDown className="h-3 w-3 opacity-60" />
                          </span>
                        </td>
                        <td className="px-3 sm:px-4 py-2 sm:py-3 text-center font-semibold text-gem-ink">
                          {order.priority}
                        </td>
                        <td className="px-3 sm:px-4 py-2 sm:py-3 text-center" title={order.risk}>
                          {RiskIcon ? (
                            <RiskIcon className={cn("mx-auto h-4 w-4", riskMeta.dot.replace("bg-", "text-"))} />
                          ) : (
                            <span className={cn("mx-auto block h-2 w-2 rounded-full", riskMeta.dot)} />
                          )}
                        </td>
                        <td className="px-3 sm:px-4 py-2 sm:py-3 text-gem-muted">
                          <span className="font-medium text-gem-ink">{order.lastEditedBy}</span>{" "}
                          {order.lastEditedDate}
                        </td>
                      </tr>
                    );
                  })}
                  {visibleOrders.length === 0 && (
                    <tr>
                      <td colSpan={16} className="px-4 py-10 text-center text-sm text-gem-subtle">
                        No orders match these filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {visibleOrders.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-gem-muted">
              <span>
                Showing{" "}
                <span className="font-medium text-gem-ink">
                  {(currentPage - 1) * PAGE_SIZE + 1}–
                  {Math.min(currentPage * PAGE_SIZE, visibleOrders.length)}
                </span>{" "}
                of <span className="font-medium text-gem-ink">{visibleOrders.length}</span> orders
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="rounded-lg border border-gem-border px-3 py-1.5 text-sm font-medium text-gem-ink transition-colors hover:border-gem-subtle disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-1 text-xs text-gem-subtle">
                  Page {currentPage} of {pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  disabled={currentPage === pageCount}
                  className="rounded-lg border border-gem-border px-3 py-1.5 text-sm font-medium text-gem-ink transition-colors hover:border-gem-subtle disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
        )}

        {/* Kanban View */}
        {viewMode === "kanban" && (
          <div className="overflow-x-auto pb-2">
            <div className="flex items-start gap-4">
              {ALL_STATUSES.map((status) => {
                const orders = visibleOrders.filter((order) => order.status === status);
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
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusBadgeMap[status]}`}
                      >
                        {kanbanCounts[status]}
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
