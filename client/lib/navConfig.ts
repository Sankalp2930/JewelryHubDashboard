import {
  Hammer,
  MapPin,
  RefreshCw,
  Boxes,
  Truck,
  FolderCheck,
  Layers,
  Tag,
  ShoppingBag,
  Contact,
  CalendarDays,
  Receipt,
  Gem,
  ShieldCheck,
  TrendingUp,
  Megaphone,
  FlaskConical,
  Workflow,
  Wrench,
  Building2,
  CheckSquare,
  RotateCcw,
  Coins,
  AlertTriangle,
  PackageX,
  FileCheck,
  Beaker,
  Grid3x3,
  FileText,
  Stamp,
  Ship,
  ClipboardList,
  ScanLine,
  KanbanSquare,
  FileSignature,
  Calculator,
  ListTree,
  Gauge,
  Clock,
  Shapes,
  FolderOpen,
  BookOpen,
  Book,
  BookMarked,
  CircleDot,
  Fingerprint,
  Map,
  Box,
  History,
  Archive,
  GitBranch,
  DollarSign,
  UploadCloud,
  Tags,
  SearchCheck,
  Library,
  Settings2,
  LayoutGrid,
  UserCog,
  Images,
  Mail,
  Rss,
  Bot,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  key: string;
  label: string;
  path: string;
  desc: string;
  icon: LucideIcon;
}

export interface NavSubgroup {
  key: string;
  label: string;
  icon: LucideIcon;
  items: NavItem[];
}

export interface NavCategory {
  key: string;
  label: string;
  icon: LucideIcon;
  /** Has real functionality beyond the generic placeholder/table view. */
  built: boolean;
  items: NavItem[];
  subgroups?: NavSubgroup[];
}

// The two priority categories (Production, Product Development) carry the
// real page catalog, labels and descriptions from prod.amipi.com's own
// pagesConfig.js — the other categories are nav-shell only, so their items
// render as a quiet "not built in this preview" placeholder instead of a
// live tool.
export const NAV_CATEGORIES: NavCategory[] = [
  {
    key: "production",
    label: "Production",
    icon: Hammer,
    built: true,
    items: [],
    subgroups: [
      {
        key: "tracking",
        label: "Tracking",
        icon: MapPin,
        items: [
          {
            key: "production-priority",
            label: "Production Priority",
            path: "/production-priority",
            desc: "Track production priorities and updates",
            icon: Workflow,
          },
          {
            key: "lab-repair-tracking",
            label: "Lab & Repair Tracking",
            path: "/lab-repair-tracking",
            desc: "Pieces out for certification or repair, from the Open Container Memo upload",
            icon: Wrench,
          },
          {
            key: "at-the-contractor",
            label: "At The Contractor",
            path: "/at-the-contractor",
            desc: "Pieces out for genuine production/casting work, from the Open Container Memo upload",
            icon: Building2,
          },
          {
            key: "closed-orders",
            label: "Completed / Cancelled Orders",
            path: "/closed-orders",
            desc: "Orders hidden by the daily ERP upload (closed in ERP) with delivered/cancelled outcome, plus ultra rush history",
            icon: CheckSquare,
          },
        ],
      },
      {
        key: "reorder",
        label: "Reorder",
        icon: RefreshCw,
        items: [
          {
            key: "reord",
            label: "Jewelry Reorder",
            path: "/reord",
            desc: "Calculate what to make and what diamonds to buy",
            icon: RotateCcw,
          },
          {
            key: "stone-lot-reorder",
            label: "Stone Lot Reorder",
            path: "/stone-lot-reorder",
            desc: "Extra-bag minimums vs open Extra Bags NY POs \u2192 bags to order \u2192 loose stones needed; order extra bags",
            icon: Gem,
          },
          {
            key: "metal-reorder",
            label: "Metal Reorder",
            path: "/metal-reorder",
            desc: "Merge reorder minimums into the metal names you choose, and set a final quantity to stock",
            icon: Coins,
          },
          {
            key: "over-ordered",
            label: "Over-Ordered",
            path: "/reorder/over-ordered",
            desc: "Styles where effective stock + open orders already exceed the minimum \u2014 flags styles whose minimum was lowered in the last 14 days",
            icon: AlertTriangle,
          },
          {
            key: "over-ordered-bags",
            label: "Over-Ordered Bags",
            path: "/reorder/over-ordered-bags",
            desc: "Styles where open Extra Bags NY POs exceed the extra-bag minimum \u2014 flags styles updated in the last 14 days",
            icon: PackageX,
          },
        ],
      },
      {
        key: "inventory",
        label: "Inventory Management",
        icon: Boxes,
        items: [
          {
            key: "jewelry-certificates",
            label: "Jewelry Certificates",
            path: "/jewelry-certificates",
            desc: "Check a list of packet or certificate numbers against inventory \u2014 in stock, ship, or get rid of",
            icon: FileCheck,
          },
          {
            key: "retagging",
            label: "Retagging",
            path: "/retagging",
            desc: "Packets whose tag price changed: what to retag now, what is waiting on the ERP, and what is done",
            icon: Tag,
          },
          {
            key: "sample-line",
            label: "Sample Line",
            path: "/sample-line",
            desc: "Sample-line (SAMP) packets vs. reorder minimums: which have a minimum, which don't, and which need ordering",
            icon: Beaker,
          },
          {
            key: "cz-mapping",
            label: "CZ Ordering",
            path: "/cz-mapping",
            desc: "Map on-hand CZ styles from style_info against prod2 parent designs via base-code matching",
            icon: Grid3x3,
          },
        ],
      },
      {
        key: "vendor",
        label: "Vendor Management",
        icon: Truck,
        items: [
          {
            key: "auto-po",
            label: "Auto PO",
            path: "/auto-po",
            desc: "Vendor-facing auto PO list (MVP)",
            icon: FileText,
          },
          {
            key: "stamping-rules",
            label: "Stamping Rules",
            path: "/stamping-rules",
            desc: "What is stamped on each order and where, with customer-specific rules",
            icon: Stamp,
          },
          {
            key: "k5-shipment",
            label: "K5 Shipment (Work in Progress)",
            path: "/k5-shipment",
            desc: "Rough shipment plan for K5: stock, PD, preorder and customer lines on Monday shipments",
            icon: Ship,
          },
          {
            key: "sopo",
            label: "QC Tracking",
            path: "/QC",
            desc: "See open POs and details for QC team",
            icon: ClipboardList,
          },
          {
            key: "invoice-parser",
            label: "Invoice Parser",
            path: "/invoice-parser",
            desc: "Locally parse vendor BOM statements into one searchable table, matched against real orders",
            icon: ScanLine,
          },
        ],
      },
    ],
  },
  {
    key: "product-development",
    label: "Product Development",
    icon: FolderCheck,
    built: true,
    items: [
      {
        key: "pdtracker",
        label: "PD Tracker",
        path: "/pdtracker",
        desc: "Client-wise product development overview",
        icon: KanbanSquare,
      },
      {
        key: "sales-quote",
        label: "AI Ring Estimate (AIR)",
        path: "/sales-quote",
        desc: "Instant tag price for lab-grown rings and anniversary bands, from the catalog's closest styles",
        icon: FileSignature,
      },
      {
        key: "quoter",
        label: "Quoter",
        path: "/quoter",
        desc: "Generate and edit jewelry quotes",
        icon: Calculator,
      },
      {
        key: "bom-details",
        label: "BOM Details",
        path: "/bom-details",
        desc: "Selling, metal, diamonds, vendor and vendor code for any child SKU",
        icon: ListTree,
      },
      {
        key: "minimums-review",
        label: "Minimums Review",
        path: "/minimums-review",
        desc: "Sales by quarter against the minimums on file, and where they don't fit",
        icon: Gauge,
      },
      {
        key: "aging-analysis",
        label: "Aging Analysis",
        path: "/aging-analysis",
        desc: "Which kinds of designs sit in stock and which move: stock age by category, style group, vendor, origin, price and more",
        icon: Clock,
      },
    ],
    subgroups: [
      {
        key: "styles-catalog",
        label: "Styles & Catalog",
        icon: Layers,
        items: [
          {
            key: "styles",
            label: "Styles",
            path: "/styles",
            desc: "View and manage jewelry styles",
            icon: Shapes,
          },
          {
            key: "style-approvals",
            label: "Style Approvals",
            path: "/style-approvals",
            desc: "Review and approve pending style changes",
            icon: CheckSquare,
          },
          {
            key: "catalog",
            label: "Style Bank",
            path: "/catalog",
            desc: "Browse, tag, and manage catalog items",
            icon: FolderOpen,
          },
          {
            key: "program-style-guide",
            label: "Program Style Guide",
            path: "/program-style-guide",
            desc: "A booklet of every child SKU we keep to a minimum, by collection and category, with pictures",
            icon: BookOpen,
          },
          {
            key: "booklets",
            label: "Booklets",
            path: "/booklets",
            desc: "Build trade-show and sales booklets from design program blocks with live pricing",
            icon: Book,
          },
          {
            key: "century-booklets",
            label: "Century Booklets",
            path: "/century-booklets",
            desc: "Visual booklet builder: cover, chapter pages and one page per best-selling design",
            icon: BookMarked,
          },
          {
            key: "eternity-ring-builder",
            label: "Eternity Ring Builder",
            path: "/eternity-ring-builder",
            desc: "Custom diamond CTW calculator \u2014 stone shape, ring size, and band coverage",
            icon: CircleDot,
          },
          {
            key: "style-id-creator",
            label: "Style ID Creator",
            path: "/style-id-creator",
            desc: "Generate standardized jewelry style IDs and sync used design IDs with live style data",
            icon: Fingerprint,
          },
          {
            key: "vendor-sku-map",
            label: "Vendor SKU Map",
            path: "/vendor-sku-map",
            desc: "Map extra vendor SKUs, sizes, and 3D models per style",
            icon: Map,
          },
          {
            key: "cad-organization",
            label: "CAD Organization",
            path: "/cad-organization",
            desc: "Match each style to its vendor SKUs and 3D model files",
            icon: Box,
          },
          {
            key: "change-log",
            label: "Change Log",
            path: "/change-log",
            desc: "Every logged edit across every style \u2014 who changed what, when",
            icon: History,
          },
          {
            key: "style-graveyard",
            label: "Style Graveyard",
            path: "/style-graveyard",
            desc: "Deleted parents and children, kept with who/when/why \u2014 restore any of them",
            icon: Archive,
          },
        ],
      },
      {
        key: "pricing",
        label: "Pricing",
        icon: Tag,
        items: [
          {
            key: "pricing-pipeline",
            label: "Pricing Pipeline",
            path: "/pricing-pipeline",
            desc: "Work pricing in order: open orders, $1 packets, then styles not covered, ending in an ERP hand-off",
            icon: GitBranch,
          },
          {
            key: "stylesp",
            label: "Style Pricing",
            path: "/stylesp",
            desc: "Manage style pricing variants",
            icon: DollarSign,
          },
          {
            key: "style-cost",
            label: "Style Cost & Price",
            path: "/style-cost",
            desc: "Pricing, weighted cost, and inventory movement per active style",
            icon: Receipt,
          },
          {
            key: "erp-upload",
            label: "ERP Upload",
            path: "/erp-upload",
            desc: "Download the queued price updates for the ERP import and record the run",
            icon: UploadCloud,
          },
          {
            key: "individual-pricing",
            label: "Individual Pricing",
            path: "/individual-pricing",
            desc: "Styles priced per piece rather than by the standard formula",
            icon: Tags,
          },
          {
            key: "stone-cost-editor",
            label: "Stone Cost Editor",
            path: "/stone-cost-editor",
            desc: "Edit $/ct lot pricing for round melee, fancy diamonds, and color stones \u2014 feeds all costing",
            icon: Gem,
          },
          {
            key: "findings-audit",
            label: "Findings Audit",
            path: "/findings-audit",
            desc: "Every finding on every design, grouped by what was typed, to map onto standard findings",
            icon: SearchCheck,
          },
          {
            key: "combo-library",
            label: "Quality Combos",
            path: "/combo-library",
            desc: "Define the fixed quality combos once; styles then pick which combos they allow",
            icon: Library,
          },
          {
            key: "vendor-settings",
            label: "Vendor Settings",
            path: "/vendor-settings",
            desc: "Edit per-vendor import duties \u2014 applies to all pricing calculations",
            icon: Settings2,
          },
          {
            key: "price-history",
            label: "Price History",
            path: "/price-history",
            desc: "Look up every price change recorded for any style or SKU",
            icon: History,
          },
        ],
      },
    ],
  },
  {
    key: "sales",
    label: "Sales",
    icon: ShoppingBag,
    built: false,
    items: [
      {
        key: "style-catalog",
        label: "Price Catalog",
        path: "/style-catalog",
        desc: "Interactive price catalog grouped by design with photo grids",
        icon: ShoppingBag,
      },
      {
        key: "sales-booklets",
        label: "Sales Booklets",
        path: "/sales-booklets",
        desc: "Make a customer booklet from a template: pick the discount, add the customer name, download the print PDF",
        icon: Book,
      },
      {
        key: "virtual-show-book",
        label: "Virtual Show Book",
        path: "/virtual-show-book",
        desc: "Build show memos and customer bills with inventory search, notes, and PDF/Excel export",
        icon: BookOpen,
      },
      {
        key: "customer-order-priority",
        label: "Customer Order Priority",
        path: "/customer-order-priority",
        desc: "Track customer order priorities with on-track / at-risk / overdue risk levels",
        icon: AlertTriangle,
      },
      {
        key: "sales-rep-mapping",
        label: "Sales Rep Mapping",
        path: "/sales-rep-mapping",
        desc: "Who owns each customer \u2014 for the customer update emails and the sales person filter",
        icon: Contact,
      },
      {
        key: "style-search",
        label: "Style Packet",
        path: "/style-search",
        desc: "Show mode packet and memo tools",
        icon: FileText,
      },
      {
        key: "web-order-processing",
        label: "Web Order Processing",
        path: "/web-order-processing",
        desc: "Process orders placed on the shop website: review line items, update status, track fulfillment",
        icon: ShoppingBag,
      },
      {
        key: "deals",
        label: "Deals",
        path: "/deals",
        desc: "SKU-level deal pricing \u2014 admins manage active/upcoming/backlog deals, everyone can browse active deals and history",
        icon: Tag,
      },
      {
        key: "ask-amipi",
        label: "Ask Amipi",
        path: "/ask-amipi",
        desc: "Internal assistant: order status, style finder, and vendor follow-up drafts from live data",
        icon: Bot,
      },
    ],
    subgroups: [
      {
        key: "private-clients",
        label: "Private Clients",
        icon: Contact,
        items: [
          {
            key: "private-orders",
            label: "Private Orders",
            path: "/private-orders",
            desc: "Order tracking for private client pieces \u2014 same risk view as Customer Order Priority",
            icon: Contact,
          },
          {
            key: "private-design-requests",
            label: "Private Design Requests",
            path: "/private-design-requests",
            desc: "Simplified custom design request tracker for private clients, backed by PD Tracker",
            icon: FileSignature,
          },
          {
            key: "private-show-book",
            label: "Private Show Book",
            path: "/private-show-book",
            desc: "Invoice/show-bill builder for private client visits",
            icon: BookOpen,
          },
        ],
      },
      {
        key: "trade-shows",
        label: "Trade Shows",
        icon: CalendarDays,
        items: [
          {
            key: "show-planner",
            label: "Show Planner",
            path: "/show-planner",
            desc: "Plan what to take to a trade show by section: new arrivals, closeouts, display / backstock / sampling",
            icon: CalendarDays,
          },
          {
            key: "show-visualizer",
            label: "Show Visualizer",
            path: "/show-visualizer",
            desc: "Plan the physical booth display layout by tag group",
            icon: LayoutGrid,
          },
        ],
      },
    ],
  },
  {
    key: "accounting",
    label: "Accounting",
    icon: Receipt,
    built: false,
    items: [
      {
        key: "accounting-inbox",
        label: "Accounting Inbox",
        path: "/accounting-inbox",
        desc: "Review, process, and release show book invoices sent by the sales team",
        icon: Receipt,
      },
      {
        key: "shipping",
        label: "Shipping",
        path: "/shipping",
        desc: "Upload carrier reports, email customers their tracking, mark shipments delivered",
        icon: Truck,
      },
    ],
  },
  {
    key: "diamond",
    label: "Diamond",
    icon: Gem,
    built: false,
    items: [
      {
        key: "sopo-diamond",
        label: "Diamond Details",
        path: "/sopo-diamond",
        desc: "Orders organized by diamond quality and per-style diamond details",
        icon: Gem,
      },
      {
        key: "colorstone-details",
        label: "Colorstone Details",
        path: "/colorstone-details",
        desc: "Colorstone-only orders, tracked and marked the same way Diamond Details tracks diamonds",
        icon: Gem,
      },
      {
        key: "diamond-exits",
        label: "Diamond Exits",
        path: "/diamond-exits",
        desc: "Orders that left the diamond view without the diamonds marked given",
        icon: PackageX,
      },
      {
        key: "diamond-bagging",
        label: "Diamond Style Finder",
        path: "/diamond-bagging",
        desc: "Find styles for spare diamonds, or look up a style's diamonds by name or vendor code",
        icon: SearchCheck,
      },
      {
        key: "ny-buying-sheet",
        label: "NY Buying Sheet",
        path: "/ny-buying-sheet",
        desc: "Colorstone POs needed and uninitiated diamond orders for NY buying",
        icon: FileText,
      },
      {
        key: "natural-stud-planner",
        label: "Natural Stud Planner",
        path: "/natural-stud-planner",
        desc: "Reorder & coverage view for natural diamond studs 2.5ct+",
        icon: Gauge,
      },
      {
        key: "stone-cost-view",
        label: "Stone Costs (view only)",
        path: "/stone-cost-view",
        desc: "Read-only view of the stone $/ct lot pricing \u2014 round melee, fancy diamonds, color stones",
        icon: Receipt,
      },
    ],
    subgroups: [
      {
        key: "diamond-accounting",
        label: "Diamond Accounting",
        icon: Receipt,
        items: [
          {
            key: "diamond-invoice",
            label: "Diamond Invoice Import",
            path: "/diamond-invoice",
            desc: "Match a vendor packing list to orders and mark diamond dates",
            icon: UploadCloud,
          },
          {
            key: "diamond-invoice-history",
            label: "Diamond Invoice History",
            path: "/diamond-invoice-history",
            desc: "Browse every imported diamond invoice and drill into its matched line items",
            icon: History,
          },
          {
            key: "diamond-discrepancy-report",
            label: "Diamond Discrepancy Report",
            path: "/diamond-discrepancy-report",
            desc: "Orders where total delivered carats differ from what the style's diamond spec expects",
            icon: AlertTriangle,
          },
        ],
      },
    ],
  },
  {
    key: "admin",
    label: "Admin",
    icon: ShieldCheck,
    built: false,
    items: [
      {
        key: "user-admin",
        label: "Admin",
        path: "/user-admin",
        desc: "Manage users, roles, and access control",
        icon: UserCog,
      },
      {
        key: "agents",
        label: "Agents",
        path: "/agents",
        desc: "Your team of agents: org chart, what each one found, its rules, and run history",
        icon: Bot,
      },
      {
        key: "diamond-overrides",
        label: "Diamond Overrides",
        path: "/diamond-overrides",
        desc: "Manual diamond-spec overrides for discontinued/one-off styles with no catalog parent",
        icon: Settings2,
      },
      {
        key: "app-orders",
        label: "App Orders",
        path: "/app-orders",
        desc: "Review and manage every order placed natively by this app",
        icon: ClipboardList,
      },
    ],
  },
  {
    key: "analytics",
    label: "Analytics",
    icon: TrendingUp,
    built: false,
    items: [],
  },
  {
    key: "marketing",
    label: "Website & Marketing",
    icon: Megaphone,
    built: false,
    items: [
      {
        key: "marketing",
        label: "Website Manager",
        path: "/website-manager",
        desc: "Control SEO, product copy, and promotional flags for website styles",
        icon: Megaphone,
      },
      {
        key: "media",
        label: "Media Manager",
        path: "/media",
        desc: "Browse, upload, and manage website photos and assets",
        icon: Images,
      },
      {
        key: "newsletterManager",
        label: "Newsletter Manager",
        path: "/newsletter-manager",
        desc: "Draft the weekly sales newsletter \u2014 new approved styles, new in-stock items, and closeouts",
        icon: Mail,
      },
      {
        key: "related-designs",
        label: "Related Designs",
        path: "/related-designs",
        desc: "Pick which designs are related to each other for the website",
        icon: Layers,
      },
      {
        key: "trend-scout",
        label: "Trend Scout",
        path: "/trend-scout",
        desc: "Find the strongest ring trends from social hashtags and get original concepts per trend",
        icon: TrendingUp,
      },
      {
        key: "sync-dumps",
        label: "Sync Dumps",
        path: "/sync-dumps",
        desc: "Inspect the exact payload each website sync sent, and what the website answered",
        icon: Rss,
      },
    ],
  },
  {
    key: "testing",
    label: "Testing",
    icon: FlaskConical,
    built: false,
    items: [],
  },
];

export const MISC_ITEM: NavItem = {
  key: "file-upload",
  label: "File Upload",
  path: "/file-upload",
  desc: "Merge and convert Excel files for inventory and order management",
  icon: UploadCloud,
};

export function findNavItem(pathname: string): { item: NavItem; category: NavCategory } | null {
  for (const category of NAV_CATEGORIES) {
    for (const item of category.items) {
      if (item.path === pathname) return { item, category };
    }
    for (const sg of category.subgroups ?? []) {
      for (const item of sg.items) {
        if (item.path === pathname) return { item, category };
      }
    }
  }
  if (MISC_ITEM.path === pathname) return { item: MISC_ITEM, category: NAV_CATEGORIES[0] };
  return null;
}
