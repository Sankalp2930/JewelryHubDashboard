import {
  Flame,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Gem,
  Users,
  UserX,
  Sparkles,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";

export type GemTone = "accent" | "good" | "warn" | "bad" | "info" | "violet";

export interface RiskStat {
  key: string;
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  tone: GemTone;
  href: string;
}

export const riskStats: RiskStat[] = [
  {
    key: "ultra-rush",
    label: "Ultra Rush",
    value: 9,
    description: "Admin-approved rush orders",
    icon: Flame,
    tone: "accent",
    href: "/customer-order-priority?risk=ULTRA_RUSH",
  },
  {
    key: "on-track",
    label: "On Track",
    value: 62,
    description: "Orders moving on schedule",
    icon: CheckCircle2,
    tone: "good",
    href: "/customer-order-priority?risk=ON_TRACK",
  },
  {
    key: "at-risk",
    label: "At Risk",
    value: 11,
    description: "Approaching their ship date",
    icon: AlertTriangle,
    tone: "warn",
    href: "/customer-order-priority?risk=AT_RISK",
  },
  {
    key: "overdue",
    label: "Overdue",
    value: 14,
    description: "Past ship date, needs attention",
    icon: XCircle,
    tone: "bad",
    href: "/customer-order-priority?risk=OVERDUE",
  },
];

export interface QuickViewListItem {
  id: string;
  code: string;
  meta?: string;
  tag?: string;
  detail?: string;
}

export interface QuickViewStat {
  key: string;
  icon: LucideIcon;
  tone: GemTone;
  title: string;
  subtitle: string;
  count: number;
  countLabel?: string;
  secondaryLine?: string;
  items?: QuickViewListItem[];
  href: string;
}

export const quickViewStats: QuickViewStat[] = [
  {
    key: "lab-stock-aging",
    icon: Gem,
    tone: "info",
    title: "Lab Stock Aging",
    subtitle: "In stock over a week without diamonds assigned",
    count: 84,
    countLabel: "orders",
    secondaryLine: "132 pcs",
    href: "/aging-analysis",
  },
  {
    key: "natural-stock-aging",
    icon: Gem,
    tone: "violet",
    title: "Natural Stock Aging",
    subtitle: "In stock over a week without diamonds assigned",
    count: 97,
    countLabel: "orders",
    secondaryLine: "140 pcs",
    href: "/aging-analysis",
  },
  {
    key: "customer-order-aging",
    icon: Users,
    tone: "warn",
    title: "Customer Order Aging",
    subtitle: "Waiting over 3 days without diamonds",
    count: 12,
    countLabel: "orders",
    secondaryLine: "15 pcs",
    href: "/customer-order-priority",
  },
  {
    key: "unassigned-customers",
    icon: UserX,
    tone: "bad",
    title: "Unassigned Customers",
    subtitle: "Open orders with no sales rep on file",
    count: 6,
    countLabel: "customers",
    secondaryLine: "of 52 total",
    href: "/sales-rep-mapping",
  },
  {
    key: "diamonds-assigned",
    icon: Sparkles,
    tone: "info",
    title: "Diamonds Assigned",
    subtitle: "In the last 24 hours",
    count: 27,
    href: "/sopo-diamond",
    items: [
      { id: "20145-RG", code: "RG2045-14KY", meta: "1.20 ct", tag: "Stock" },
      { id: "20188-EB", code: "EB3301-18WG", meta: "0.85 ct", tag: "Stock" },
      { id: "20203-BN", code: "BN5012-PLTX", meta: "2.00 ct", tag: "Stock" },
    ],
  },
  {
    key: "qc-passed",
    icon: CheckCircle2,
    tone: "good",
    title: "QC Passed",
    subtitle: "In the last 24 hours",
    count: 16,
    href: "/QC",
    items: [
      { id: "19980-ER", code: "ER1180-14WG", meta: "0.50 ct", tag: "Stock" },
      { id: "20011-PD", code: "PD2290-18YG", meta: "1.10 ct", tag: "Stock" },
      { id: "20067-NK", code: "NK4410-14RG", meta: "0.75 ct", tag: "Stock" },
    ],
  },
  {
    key: "new-rush-orders",
    icon: Flame,
    tone: "accent",
    title: "New Rush Orders",
    subtitle: "Flagged rush in the last 24 hours",
    count: 3,
    href: "/customer-order-priority?risk=ULTRA_RUSH",
    items: [
      {
        id: "20210-EB",
        code: "EB6071-14WD",
        meta: "0.90 ct",
        tag: "Customer",
      },
      {
        id: "20214-RG",
        code: "RG3390-18YG",
        meta: "1.50 ct",
        tag: "Customer",
      },
    ],
  },
  {
    key: "missing-stone-spec",
    icon: ShieldAlert,
    tone: "bad",
    title: "Missing Stone Specs",
    subtitle: "No stone spec on file yet",
    count: 10,
    href: "/diamond-overrides",
    items: [
      {
        id: "19902-BN",
        code: "BN2208-14WS",
        detail: "1/3ct 5-stone cluster, flexi bangle",
      },
      {
        id: "19904-BN",
        code: "BN2208-14YE",
        detail: "1/3ct 5-stone cluster, flexi bangle",
      },
      {
        id: "19911-BR",
        code: "BR5540-14WE",
        detail: "2ct gallery half-way flexi bangle",
      },
    ],
  },
];
