import {
  Gem,
  Users,
  UserX,
  CheckCircle2,
  Truck,
  AlertTriangle,
  Package,
  TrendingDown,
  ClipboardCheck,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuickViewItem {
  code: string;
  description: string;
  qty: string;
  tag?: string;
  ref?: string;
  overdueLabel?: string;
}

interface QuickViewCardData {
  title: string;
  subtitle: string;
  count: number;
  countColor: string;
  iconBg: string;
  iconColor: string;
  icon: React.ReactNode;
  items: QuickViewItem[];
  moreCount?: number;
}

const cards: QuickViewCardData[] = [
  {
    title: "Lab Stock Aging",
    subtitle: "Lab stock >1 wk without diamonds",
    count: 135,
    countColor: "text-blue-600",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    icon: <Gem className="h-4 w-4" />,
    items: [],
  },
  {
    title: "Natural Stock Aging",
    subtitle: "Natural stock >1 wk without diamonds",
    count: 152,
    countColor: "text-green-700",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    icon: <Gem className="h-4 w-4" />,
    items: [],
  },
  {
    title: "Customer Order Aging",
    subtitle: "Customer orders >3 days without diamonds",
    count: 5,
    countColor: "text-gem-ink",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
    icon: <Users className="h-4 w-4" />,
    items: [],
  },
  {
    title: "No Sales Rep",
    subtitle: "Customers with open customer orders and no rep picked",
    count: 9,
    countColor: "text-gem-ink",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    icon: <UserX className="h-4 w-4" />,
    items: [],
  },
  {
    title: "Diamonds Assigned",
    subtitle: "Last 24 hours",
    count: 43,
    countColor: "text-violet-600",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-500",
    icon: <Gem className="h-4 w-4" />,
    items: [
      { code: "104592-106", description: "BX5018F-14YNE", qty: "3.00 pcs", tag: "Stock", ref: "50022" },
      { code: "102364-102", description: "LBB060500-14YQA", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
      { code: "102364-106", description: "LAW06125-14YQA", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
    ],
    moreCount: 40,
  },
  {
    title: "QC Completed",
    subtitle: "Last 24 hours",
    count: 99,
    countColor: "text-green-700",
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
    icon: <CheckCircle2 className="h-4 w-4" />,
    items: [
      { code: "101946-138", description: "LAW02150-14WQA", qty: "2.00 pcs", tag: "Stock", ref: "50022" },
      { code: "102084-104", description: "LB431912-14WQA", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
      { code: "104470-115", description: "RSS048250X-14WE", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
    ],
    moreCount: 96,
  },
  {
    title: "New Diamond Orders",
    subtitle: "SO date today or yesterday",
    count: 19,
    countColor: "text-orange-600",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
    icon: <Truck className="h-4 w-4" />,
    items: [
      { code: "102519-106", description: "LES40100-14WQA", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
      { code: "102519-105", description: "LES40500-14WQA-IGI", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
      { code: "102519-104", description: "LB401200B-14YQA", qty: "1.00 pcs", tag: "Stock", ref: "50022" },
    ],
    moreCount: 16,
  },
  {
    title: "Needs Diamond Spec",
    subtitle: "No app-level stone spec on file",
    count: 8,
    countColor: "text-amber-700",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    icon: <AlertTriangle className="h-4 w-4" />,
    items: [
      { code: "104671-101", description: "BX2216-14W-S — 1/3CT 5QUAD-DIAM CLSTR FW BS FLEXI BANGL", qty: "", ref: "" },
      { code: "104671-103", description: "BX2216-14Y-E — 1/3CT 5QUAD-DIAM CLSTR FW EM FLEXI BANGL", qty: "", ref: "" },
      { code: "104684-107", description: "BX5025H-14WE — 2CT RD 4P GALLERY 1/2WAY FLEXI BANGLE", qty: "", ref: "" },
    ],
    moreCount: 5,
  },
  {
    title: "New Stock Pieces from India",
    subtitle: "QC complete · last 7 days",
    count: 127,
    countColor: "text-blue-600",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
    icon: <Package className="h-4 w-4" />,
    items: [
      { code: "103936-150", description: "HS181120-14WE-S-A", qty: "2.00 pcs", tag: "Stock", ref: "50244" },
      { code: "104099-111", description: "AW02070-14YE-R-A", qty: "2.00 pcs", tag: "Stock", ref: "50244" },
      { code: "101946-138", description: "LAW02150-14WQA", qty: "2.00 pcs", tag: "Stock", ref: "50022" },
    ],
  },
  {
    title: "Low Price — Stock & PD Orders",
    subtitle: "Retail < $2, open stock and PD orders, soonest ship first",
    count: 9,
    countColor: "text-red-600",
    iconBg: "bg-red-50",
    iconColor: "text-red-500",
    icon: <TrendingDown className="h-4 w-4" />,
    items: [
      { code: "BF07500-14WE-S", description: "5CT TENNIS BRAC WITH ACCENT ALT SAPPHIRE", qty: "", tag: "Stock", overdueLabel: "late Aug 2" },
      { code: "BF07500-14YE-E", description: "5CT TENNIS BRAC WITH ACCENT ALT EMERALD", qty: "", tag: "Stock", overdueLabel: "late Aug 2" },
      { code: "P0206150-14YNE", description: "", qty: "", tag: "Stock", overdueLabel: "late Aug 12" },
    ],
  },
];

function ListCard({ card }: { card: QuickViewCardData }) {
  return (
    <div className="gem-card p-4 flex flex-col">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <span
            className={cn(
              "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg",
              card.iconBg,
              card.iconColor,
            )}
          >
            {card.icon}
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-gem-ink leading-tight">
              {card.title}
            </h3>
            <p className="text-[11px] text-gem-subtle leading-tight mt-0.5">
              {card.subtitle}
            </p>
          </div>
        </div>
        <span className={cn("text-2xl font-bold flex-shrink-0", card.countColor)}>
          {card.count}
        </span>
      </div>

      {card.items.length > 0 && (
        <div className="flex flex-col gap-2.5 mt-1">
          {card.items.map((item, idx) => (
            <div key={idx} className="text-xs border-t border-gem-divider pt-2 first:border-t-0 first:pt-0">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex items-baseline gap-1.5 flex-wrap">
                  <span className="font-semibold text-gem-ink">{item.code}</span>
                  <span className="text-gem-muted truncate">{item.description}</span>
                  {item.qty && (
                    <span className="text-gem-muted whitespace-nowrap">{item.qty}</span>
                  )}
                </div>
                {item.ref ? (
                  <span className="text-gem-subtle flex-shrink-0">{item.ref}</span>
                ) : item.overdueLabel ? (
                  <span className="text-red-600 font-medium flex-shrink-0 whitespace-nowrap">
                    {item.overdueLabel}
                  </span>
                ) : null}
              </div>
              {item.tag && (
                <span className="inline-block mt-1 rounded bg-gem-bg px-1.5 py-0.5 text-[10px] font-medium text-gem-muted">
                  {item.tag}
                </span>
              )}
            </div>
          ))}
          {card.moreCount && (
            <button className="text-left text-xs font-medium text-gem-accent hover:underline mt-0.5">
              +{card.moreCount} more
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function ApprovalsCard() {
  return (
    <div className="gem-card p-4 flex flex-col">
      <div className="flex items-start gap-2.5 mb-3">
        <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
          <ClipboardCheck className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gem-ink leading-tight">
            Approvals
          </h3>
          <p className="text-[11px] text-gem-subtle leading-tight mt-0.5">
            Everything waiting on you, in one place
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600">
          <Flame className="h-3 w-3" /> Rush 1
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-gem-border bg-white px-2.5 py-1 text-xs font-medium text-gem-muted">
          <Gem className="h-3 w-3" /> Style 0
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-600">
          <Users className="h-3 w-3" /> Quote 4
        </span>
      </div>

      <div className="rounded-md bg-red-50 border border-red-100 p-2.5 flex items-center justify-between gap-2 mb-2">
        <div className="min-w-0">
          <div className="text-xs font-semibold text-gem-ink truncate">
            102528-101 LEJ07200-14WQA
          </div>
          <span className="inline-block mt-1 rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-medium text-orange-700">
            Ultra Rush (pending approval)
          </span>
        </div>
        <Button size="sm" className="flex-shrink-0 h-7 px-3 text-xs bg-red-500 hover:bg-red-600">
          Approve
        </Button>
      </div>

      <button className="text-left text-xs font-medium text-gem-accent hover:underline mt-auto">
        Open Rush →
      </button>
    </div>
  );
}

export function QuickViewGrid() {
  return (
    <div className="gem-card p-4 sm:p-6">
      <h2 className="text-base sm:text-lg font-bold text-gem-ink">
        Quick View
      </h2>
      <p className="text-xs sm:text-sm text-gem-subtle mt-0.5 mb-4 sm:mb-5">
        Aging, activity and approvals at a glance
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {cards.map((card) => (
          <ListCard key={card.title} card={card} />
        ))}
        <ApprovalsCard />
      </div>
    </div>
  );
}
