import { useState } from "react";
import { Icon, Badge, TabPill, FacetShell, FacetStyleTag } from "./facetShared";

const STATUS_STYLES: Record<string, { bg: string; fg: string }> = {
  OK: { bg: "#EAF2EC", fg: "#3F7A4F" },
  Low: { bg: "#FDF3E3", fg: "#9A6A1F" },
  Critical: { bg: "#FBEAE8", fg: "#A5493F" },
};

const ALL_ITEMS = [
  { sku: "GM-1021", material: "1.2mm round diamond, VS1", category: "Gemstones", onHand: "14 ct", reorderAt: "25 ct", status: "Critical", cost: "$410/ct" },
  { sku: "GM-1034", material: "Oval sapphire, 6x4mm", category: "Gemstones", onHand: "9 pcs", reorderAt: "20 pcs", status: "Critical", cost: "$68/pc" },
  { sku: "GM-1048", material: "Princess-cut CZ, 3mm", category: "Gemstones", onHand: "340 pcs", reorderAt: "150 pcs", status: "OK", cost: "$1.10/pc" },
  { sku: "GM-1056", material: "Emerald, 5x3mm oval", category: "Gemstones", onHand: "18 pcs", reorderAt: "25 pcs", status: "Low", cost: "$145/pc" },
  { sku: "MT-2011", material: "14k yellow gold wire, 2mm", category: "Metals", onHand: "22 oz", reorderAt: "40 oz", status: "Low", cost: "$1,340/oz" },
  { sku: "MT-2019", material: "18k white gold sheet", category: "Metals", onHand: "31 oz", reorderAt: "50 oz", status: "Low", cost: "$1,620/oz" },
  { sku: "MT-2027", material: "Sterling silver casting grain", category: "Metals", onHand: "140 oz", reorderAt: "80 oz", status: "OK", cost: "$28/oz" },
  { sku: "MT-2033", material: "Platinum 950 wire", category: "Metals", onHand: "6 oz", reorderAt: "12 oz", status: "Critical", cost: "$1,180/oz" },
  { sku: "FN-3014", material: "Lobster clasps, 14k", category: "Findings", onHand: "860 pcs", reorderAt: "400 pcs", status: "OK", cost: "$6.20/pc" },
  { sku: "FN-3022", material: "Jump rings, 18k, 4mm", category: "Findings", onHand: "220 pcs", reorderAt: "300 pcs", status: "Low", cost: "$3.40/pc" },
  { sku: "FN-3031", material: "Earring posts, sterling", category: "Findings", onHand: "510 pairs", reorderAt: "200 pairs", status: "OK", cost: "$1.80/pr" },
  { sku: "FN-3038", material: "Box clasps, platinum", category: "Findings", onHand: "48 pcs", reorderAt: "60 pcs", status: "Low", cost: "$42/pc" },
];

const CAT_DEFS = [
  { key: "all", label: "All" },
  { key: "Gemstones", label: "Gemstones" },
  { key: "Metals", label: "Metals" },
  { key: "Findings", label: "Findings" },
];

export default function FacetInventory() {
  const [active, setActive] = useState("all");
  const rows = active === "all" ? ALL_ITEMS : ALL_ITEMS.filter((i) => i.category === active);

  return (
    <FacetShell>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>Inventory</h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>Raw material stock across the workshop. Last count 2 hours ago.</p>
          </div>
          <button type="button" className="facet-tab" style={{ display: "flex", alignItems: "center", gap: 8, background: "#17171A", color: "#FFFFFF", border: "none", borderRadius: 9, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
            {Icon.plus}New purchase order
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14 }}>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>Total stock value</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>$1.86M</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>Below reorder point</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650, color: "#A5493F" }}>8 items</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>Open purchase orders</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>6</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>SKUs tracked</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>{ALL_ITEMS.length}</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CAT_DEFS.map((c) => (
            <TabPill
              key={c.key}
              label={c.label}
              count={c.key === "all" ? ALL_ITEMS.length : ALL_ITEMS.filter((i) => i.category === c.key).length}
              active={active === c.key}
              onClick={() => setActive(c.key)}
            />
          ))}
        </div>

        <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: "18px 0 6px" }}>
          <div style={{ padding: "0 20px" }}>
            <table className="facet-table">
              <thead>
                <tr>
                  <th style={{ width: "12%" }}>SKU</th>
                  <th style={{ width: "26%" }}>Material</th>
                  <th style={{ width: "16%" }}>Category</th>
                  <th style={{ width: "12%" }}>On hand</th>
                  <th style={{ width: "12%" }}>Reorder at</th>
                  <th style={{ width: "12%" }}>Status</th>
                  <th style={{ width: "10%" }}>Unit cost</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((i) => {
                  const st = STATUS_STYLES[i.status];
                  return (
                    <tr key={i.sku}>
                      <td style={{ fontWeight: 600 }}>{i.sku}</td>
                      <td>{i.material}</td>
                      <td style={{ color: "#6B6862" }}>{i.category}</td>
                      <td>{i.onHand}</td>
                      <td style={{ color: "#6B6862" }}>{i.reorderAt}</td>
                      <td><Badge bg={st.bg} fg={st.fg} label={i.status} /></td>
                      <td>{i.cost}</td>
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
