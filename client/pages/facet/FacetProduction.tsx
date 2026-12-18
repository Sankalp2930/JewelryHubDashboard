import { useState } from "react";
import { Icon, Badge, TabPill, FacetShell, FacetStyleTag } from "./facetShared";

const STAGE_STYLES: Record<string, { bg: string; fg: string }> = {
  "Design review": { bg: "#F0EEE8", fg: "#4A4740" },
  Casting: { bg: "#FDF3E3", fg: "#9A6A1F" },
  "Stone setting": { bg: "#F1ECF8", fg: "#5B4A99" },
  "Polishing & QC": { bg: "#EAF2EC", fg: "#3F7A4F" },
  Shipping: { bg: "#E9EEF8", fg: "#39588C" },
  "On hold": { bg: "#FBEAE8", fg: "#A5493F" },
};
const PRIO_COLORS: Record<string, string> = { High: "#A5493F", Medium: "#9A6A1F", Low: "#6B6862" };

const ALL_ORDERS = [
  { id: "OR-4821", client: "Meridian Jewelers", item: "Halo eternity band", stage: "Polishing & QC", priority: "Medium", due: "Jan 04", value: "$5,220" },
  { id: "OR-4820", client: "Bellweather Diamonds", item: "Three-stone pendant", stage: "Stone setting", priority: "High", due: "Jan 06", value: "$3,480" },
  { id: "OR-4817", client: "Harcourt & Vale", item: "Tennis bracelet, 14k", stage: "Casting", priority: "Medium", due: "Jan 08", value: "$7,940" },
  { id: "OR-4814", client: "Solstice Fine Jewelry", item: "Signet ring, custom", stage: "On hold", priority: "High", due: "Jan 09", value: "$2,150" },
  { id: "OR-4809", client: "Lior & Co.", item: "Drop earrings, pavé", stage: "Shipping", priority: "Low", due: "Jan 03", value: "$4,610" },
  { id: "OR-4802", client: "Castellan & Fox", item: "Wide stacking band", stage: "Design review", priority: "Low", due: "Jan 12", value: "$1,890" },
  { id: "OR-4798", client: "Meridian Jewelers", item: "Cluster cocktail ring", stage: "Stone setting", priority: "Medium", due: "Jan 11", value: "$6,340" },
  { id: "OR-4793", client: "Nordfeld & Row", item: "Baguette tennis necklace", stage: "Casting", priority: "High", due: "Jan 07", value: "$9,120" },
  { id: "OR-4788", client: "Harcourt & Vale", item: "Classic solitaire ring", stage: "Polishing & QC", priority: "Low", due: "Jan 05", value: "$4,075" },
  { id: "OR-4781", client: "Bellweather Diamonds", item: "Huggie hoop pair", stage: "Shipping", priority: "Medium", due: "Jan 02", value: "$1,460" },
  { id: "OR-4777", client: "Solstice Fine Jewelry", item: "Vintage filigree brooch", stage: "On hold", priority: "Medium", due: "Jan 14", value: "$3,290" },
  { id: "OR-4770", client: "Lior & Co.", item: "Rope chain, 18k", stage: "Design review", priority: "Low", due: "Jan 13", value: "$2,760" },
];

const STAGE_KEYS = ["Design review", "Casting", "Stone setting", "Polishing & QC", "Shipping", "On hold"];

export default function FacetProduction() {
  const [active, setActive] = useState("all");
  const tabDefs = [{ key: "all", label: "All" }, ...STAGE_KEYS.map((s) => ({ key: s, label: s }))];
  const rows = active === "all" ? ALL_ORDERS : ALL_ORDERS.filter((o) => o.stage === active);

  return (
    <FacetShell>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>Production board</h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>{rows.length} orders in the workshop right now.</p>
          </div>
          <button type="button" className="facet-tab" style={{ display: "flex", alignItems: "center", gap: 8, background: "#17171A", color: "#FFFFFF", border: "none", borderRadius: 9, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
            {Icon.plus}New order
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tabDefs.map((t) => (
            <TabPill
              key={t.key}
              label={t.label}
              count={t.key === "all" ? ALL_ORDERS.length : ALL_ORDERS.filter((o) => o.stage === t.key).length}
              active={active === t.key}
              onClick={() => setActive(t.key)}
            />
          ))}
        </div>
        <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: "18px 0 6px" }}>
          <div style={{ padding: "0 20px" }}>
            <table className="facet-table">
              <thead>
                <tr>
                  <th style={{ width: "11%" }}>Order</th>
                  <th style={{ width: "19%" }}>Client</th>
                  <th style={{ width: "21%" }}>Item</th>
                  <th style={{ width: "16%" }}>Stage</th>
                  <th style={{ width: "11%" }}>Priority</th>
                  <th style={{ width: "11%" }}>Due</th>
                  <th style={{ width: "11%" }}>Value</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => {
                  const stageStyle = STAGE_STYLES[o.stage];
                  const prioColor = PRIO_COLORS[o.priority];
                  return (
                    <tr key={o.id}>
                      <td style={{ fontWeight: 600 }}>{o.id}</td>
                      <td>{o.client}</td>
                      <td>{o.item}</td>
                      <td><Badge bg={stageStyle.bg} fg={stageStyle.fg} label={o.stage} /></td>
                      <td>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: prioColor }}>
                          <span style={{ width: 7, height: 7, borderRadius: "50%", background: prioColor, display: "inline-block" }} />
                          {o.priority}
                        </span>
                      </td>
                      <td>{o.due}</td>
                      <td>{o.value}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </FacetShell>
  );
}
