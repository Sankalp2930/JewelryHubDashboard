import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ACCENT,
  GOOD,
  BAD,
  Icon,
  Badge,
  FacetShell,
  FacetStyleTag,
  buildSpark,
  trendArrow,
  activityIcon,
} from "./facetShared";

type RangeKey = "week" | "month" | "quarter";

interface KpiDatum {
  value: string | number;
  trend: string;
  delta: number;
  good: "up" | "down";
  series: number[];
}

const KPI_BY_RANGE: Record<RangeKey, Record<"inv" | "orders" | "quotes" | "low" | "clients", KpiDatum>> = {
  week: {
    inv: { value: "$2.1M", trend: "+3.2%", delta: 3.2, good: "up", series: [2.02, 2.03, 2.05, 2.04, 2.07, 2.08, 2.09, 2.1] },
    orders: { value: 18, trend: "-1 this week", delta: -1, good: "down", series: [22, 21, 21, 20, 19, 20, 19, 18] },
    quotes: { value: 9, trend: "+2 this week", delta: 2, good: "up", series: [6, 6, 7, 7, 8, 7, 8, 9] },
    low: { value: 5, trend: "+1 this week", delta: 1, good: "down", series: [3, 3, 4, 3, 4, 4, 5, 5] },
    clients: { value: 142, trend: "+3 this week", delta: 3, good: "up", series: [136, 137, 138, 138, 139, 140, 141, 142] },
  },
  month: {
    inv: { value: "$2.4M", trend: "+8.6%", delta: 8.6, good: "up", series: [2.1, 2.15, 2.18, 2.22, 2.27, 2.31, 2.36, 2.4] },
    orders: { value: 31, trend: "-4 this month", delta: -4, good: "down", series: [39, 37, 36, 35, 34, 33, 32, 31] },
    quotes: { value: 14, trend: "+5 this month", delta: 5, good: "up", series: [8, 9, 9, 10, 11, 12, 13, 14] },
    low: { value: 8, trend: "+2 this month", delta: 2, good: "down", series: [5, 5, 6, 6, 7, 7, 8, 8] },
    clients: { value: 168, trend: "+11 this month", delta: 11, good: "up", series: [150, 153, 156, 159, 161, 163, 166, 168] },
  },
  quarter: {
    inv: { value: "$2.4M", trend: "+18.4%", delta: 18.4, good: "up", series: [1.98, 2.05, 2.12, 2.18, 2.24, 2.31, 2.37, 2.4] },
    orders: { value: 96, trend: "-12 this quarter", delta: -12, good: "down", series: [118, 112, 108, 104, 101, 99, 97, 96] },
    quotes: { value: 37, trend: "+9 this quarter", delta: 9, good: "up", series: [22, 25, 27, 29, 31, 33, 35, 37] },
    low: { value: 8, trend: "+1 this quarter", delta: 1, good: "down", series: [6, 6, 7, 7, 7, 8, 8, 8] },
    clients: { value: 168, trend: "+24 this quarter", delta: 24, good: "up", series: [138, 144, 150, 155, 158, 161, 165, 168] },
  },
};

const ORDERS = [
  { id: "OR-4821", client: "Meridian Jewelers", item: "Halo eternity band", stageLabel: "QC complete", stageBg: "#EAF2EC", stageFg: "#3F7A4F", due: "Jan 04", value: "$5,220" },
  { id: "OR-4820", client: "Bellweather Diamonds", item: "Three-stone pendant", stageLabel: "Stone setting", stageBg: "#F1ECF8", stageFg: "#5B4A99", due: "Jan 06", value: "$3,480" },
  { id: "OR-4817", client: "Harcourt & Vale", item: "Tennis bracelet, 14k", stageLabel: "Casting", stageBg: "#FDF3E3", stageFg: "#9A6A1F", due: "Jan 08", value: "$7,940" },
  { id: "OR-4814", client: "Solstice Fine Jewelry", item: "Signet ring, custom", stageLabel: "On hold", stageBg: "#FBEAE8", stageFg: "#A5493F", due: "Jan 09", value: "$2,150" },
  { id: "OR-4809", client: "Lior & Co.", item: "Drop earrings, pavé", stageLabel: "Shipping", stageBg: "#E9EEF8", stageFg: "#39588C", due: "Jan 03", value: "$4,610" },
];

const STAGES = [
  { label: "Design review", count: 12, pct: 18, color: "#8A867E" },
  { label: "Casting", count: 9, pct: 14, color: ACCENT },
  { label: "Stone setting", count: 21, pct: 32, color: "#5B4A99" },
  { label: "Polishing & QC", count: 15, pct: 23, color: "#3F7A4F" },
  { label: "Shipping", count: 8, pct: 13, color: "#39588C" },
];

const LOW_STOCK = [
  { name: "1.2mm round diamond, VS1", sub: "Setting stock", qty: "14 left", color: "#A5493F" },
  { name: "14k yellow gold wire, 2mm", sub: "Casting stock", qty: "22 left", color: "#A5493F" },
  { name: "18k white gold sheet", sub: "Casting stock", qty: "31 left", color: "#9A6A1F" },
  { name: "Oval sapphire, 6x4mm", sub: "Setting stock", qty: "9 left", color: "#A5493F" },
];

const ACTIVITY: { actor: string; text: string; when: string; type: "check" | "alert" | "approve" | "sync" }[] = [
  { actor: "Dana R.", text: "moved OR-4821 to QC complete", when: "12 minutes ago", type: "check" },
  { actor: "Workshop 2", text: "flagged a stone shortage on OR-4814", when: "48 minutes ago", type: "alert" },
  { actor: "Marcus T.", text: "approved quote Q-1182 for Lior & Co.", when: "1 hour ago", type: "approve" },
  { actor: "Dana R.", text: "logged QC pass for OR-4809", when: "2 hours ago", type: "check" },
  { actor: "System", text: "synced inventory counts from the floor scanner", when: "3 hours ago", type: "sync" },
];

const ACTIVITY_STYLE: Record<string, { color: string; bg: string }> = {
  check: { color: GOOD, bg: "#EAF2EC" },
  alert: { color: BAD, bg: "#FBEAE8" },
  approve: { color: "#5B4A99", bg: "#F1ECF8" },
  sync: { color: "#6B6862", bg: "#F6F5F1" },
};

function kpiCalc(d: KpiDatum) {
  const isGood = d.good === "up" ? d.delta >= 0 : d.delta <= 0;
  const spark = buildSpark(d.series, 68, 24);
  return {
    value: d.value,
    trend: d.trend,
    color: isGood ? GOOD : BAD,
    arrowTransform: d.delta >= 0 ? "none" : "scaleY(-1)",
    sparkLine: spark.line,
    sparkArea: spark.area,
  };
}

function KpiCard({ label, icon, iconBg, kpi }: { label: string; icon: React.ReactNode; iconBg: string; kpi: ReturnType<typeof kpiCalc> }) {
  return (
    <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 17 }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>{label}</span>
        <div style={{ width: 30, height: 30, borderRadius: 8, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{icon}</div>
      </div>
      <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>{kpi.value}</div>
      <div style={{ marginTop: 9, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 600, color: kpi.color }}>
          {trendArrow(kpi.color, kpi.arrowTransform)}
          {kpi.trend}
        </div>
        <svg width="68" height="24" viewBox="0 0 68 24" style={{ flexShrink: 0 }}>
          <path d={kpi.sparkArea} fill={kpi.color} opacity={0.14} />
          <path d={kpi.sparkLine} fill="none" stroke={kpi.color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export default function FacetOverview() {
  const [range, setRange] = useState<RangeKey>("month");
  const rangeDefs: { key: RangeKey; label: string }[] = [
    { key: "week", label: "Week" },
    { key: "month", label: "Month" },
    { key: "quarter", label: "Quarter" },
  ];
  const rangeLabel = rangeDefs.find((r) => r.key === range)!.label.toLowerCase();

  const rangeHtml = (
    <div style={{ display: "flex", background: "#F6F5F1", borderRadius: 8, padding: 3, gap: 2 }}>
      {rangeDefs.map((r) => {
        const isActive = range === r.key;
        return (
          <button
            key={r.key}
            type="button"
            onClick={() => setRange(r.key)}
            className="facet-rangebtn"
            style={{ border: "none", cursor: "pointer", padding: "7px 13px", borderRadius: 6, fontSize: 12.5, fontWeight: 600, background: isActive ? "#17171A" : "transparent", color: isActive ? "#FFFFFF" : "#6B6862" }}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );

  const kpiSrc = KPI_BY_RANGE[range];
  const invK = kpiCalc(kpiSrc.inv);
  const ordersK = kpiCalc(kpiSrc.orders);
  const quotesK = kpiCalc(kpiSrc.quotes);
  const lowK = kpiCalc(kpiSrc.low);
  const clientsK = kpiCalc(kpiSrc.clients);

  return (
    <FacetShell rangeHtml={rangeHtml}>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 26, boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>Good afternoon, Priya</h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>Here's what's moving across the floor — {rangeLabel} view.</p>
          </div>
          <button type="button" className="facet-btn-primary" style={{ display: "flex", alignItems: "center", gap: 8, background: "#17171A", color: "#FFFFFF", border: "none", borderRadius: 9, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
            {Icon.exportIcon}Export report
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14 }}>
          <KpiCard label="Inventory value" icon={Icon.invSmall} iconBg="#F0EEE8" kpi={invK} />
          <KpiCard label="Open orders" icon={Icon.ordersSmall} iconBg="#F0EEE8" kpi={ordersK} />
          <KpiCard label="Active quotes" icon={Icon.quotesSmall} iconBg="#F0EEE8" kpi={quotesK} />
          <KpiCard label="Low stock alerts" icon={Icon.alertSmall} iconBg="#FBEAE8" kpi={lowK} />
          <KpiCard label="Active clients" icon={Icon.clientsSmall} iconBg="#F0EEE8" kpi={clientsK} />
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
          <div style={{ flex: "2 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ fontSize: 14.5, fontWeight: 650 }}>Production pipeline</span>
                <Link to="/facet/production" className="facet-link" style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12.5, fontWeight: 600 }}>
                  View board{Icon.chevronRight}
                </Link>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12 }}>
                {STAGES.map((s) => (
                  <div key={s.label}>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 7 }}>
                      <span style={{ fontSize: 19, fontWeight: 650 }}>{s.count}</span>
                      <span style={{ fontSize: 10.5, color: "#8A867E" }}>{s.pct}%</span>
                    </div>
                    <div style={{ height: 6, borderRadius: 4, background: "#F0EEE8", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${s.pct}%`, background: s.color, borderRadius: 4 }} />
                    </div>
                    <div style={{ marginTop: 8, fontSize: 11.5, fontWeight: 600, color: "#6B6862" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: "20px 0 6px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, padding: "0 20px" }}>
                <span style={{ fontSize: 14.5, fontWeight: 650 }}>Recent orders</span>
                <Link to="/facet/production" className="facet-link" style={{ fontSize: 12.5, fontWeight: 600 }}>View all</Link>
              </div>
              <div style={{ padding: "0 20px" }}>
                <table className="facet-table">
                  <thead>
                    <tr>
                      <th style={{ width: "14%" }}>Order</th>
                      <th style={{ width: "24%" }}>Client</th>
                      <th style={{ width: "22%" }}>Item</th>
                      <th style={{ width: "18%" }}>Stage</th>
                      <th style={{ width: "12%" }}>Due</th>
                      <th style={{ width: "10%" }}>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ORDERS.map((o) => (
                      <tr key={o.id}>
                        <td style={{ fontWeight: 600 }}>{o.id}</td>
                        <td>{o.client}</td>
                        <td>{o.item}</td>
                        <td><Badge bg={o.stageBg} fg={o.stageFg} label={o.stageLabel} /></td>
                        <td>{o.due}</td>
                        <td>{o.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div style={{ flex: "1 1 320px", minWidth: 280, display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 14.5, fontWeight: 650, marginBottom: 14 }}>Low stock alerts</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {LOW_STOCK.map((it) => (
                  <div key={it.name} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: it.color, flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.name}</div>
                      <div style={{ fontSize: 11.5, color: "#8A867E" }}>{it.sub}</div>
                    </div>
                    <div style={{ fontSize: 12.5, fontWeight: 650, color: it.color, flexShrink: 0 }}>{it.qty}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 14.5, fontWeight: 650, marginBottom: 14 }}>Recent activity</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
                {ACTIVITY.map((ev, idx) => {
                  const style = ACTIVITY_STYLE[ev.type];
                  return (
                    <div key={idx} style={{ display: "flex", gap: 11 }}>
                      <div style={{ width: 26, height: 26, borderRadius: 7, background: style.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        {activityIcon(ev.type, style.color)}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, lineHeight: 1.4 }}>
                          <span style={{ fontWeight: 650 }}>{ev.actor}</span> {ev.text}
                        </div>
                        <div style={{ fontSize: 11.5, color: "#8A867E", marginTop: 2 }}>{ev.when}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", fontSize: 12, color: "#8A867E", paddingTop: 6 }}>
          Last synced just now · all figures reflect the current session
        </div>
      </main>
    </FacetShell>
  );
}
