import { useState } from "react";
import { Icon, Badge, TabPill, FacetShell, FacetStyleTag } from "./facetShared";

const STATUS_STYLES: Record<string, { bg: string; fg: string }> = {
  Active: { bg: "#EAF2EC", fg: "#3F7A4F" },
  Prospect: { bg: "#FDF3E3", fg: "#9A6A1F" },
  Inactive: { bg: "#F0EEE8", fg: "#6B6862" },
};

const ALL_CLIENTS = [
  { name: "Meridian Jewelers", contact: "Alina Cho", region: "Northeast", orders: 24, ltv: "$186,400", rep: "Marcus T.", status: "Active" },
  { name: "Bellweather Diamonds", contact: "Owen Price", region: "Midwest", orders: 19, ltv: "$142,900", rep: "Dana R.", status: "Active" },
  { name: "Harcourt & Vale", contact: "Renée Faure", region: "Northeast", orders: 31, ltv: "$254,100", rep: "Marcus T.", status: "Active" },
  { name: "Solstice Fine Jewelry", contact: "Jonas Webb", region: "West", orders: 8, ltv: "$61,300", rep: "Priya S.", status: "Active" },
  { name: "Lior & Co.", contact: "Tamar Lior", region: "West", orders: 14, ltv: "$98,750", rep: "Priya S.", status: "Active" },
  { name: "Castellan & Fox", contact: "Mireille Fox", region: "South", orders: 3, ltv: "$18,600", rep: "Dana R.", status: "Prospect" },
  { name: "Nordfeld & Row", contact: "Elin Berg", region: "Midwest", orders: 2, ltv: "$12,200", rep: "Marcus T.", status: "Prospect" },
  { name: "Ashworth Collective", contact: "Dev Patel", region: "Northeast", orders: 0, ltv: "$0", rep: "Priya S.", status: "Prospect" },
  { name: "Vireo & Sons", contact: "Clara Vance", region: "South", orders: 11, ltv: "$73,900", rep: "Dana R.", status: "Active" },
  { name: "Kessler Atelier", contact: "Mathis Keller", region: "West", orders: 6, ltv: "$44,500", rep: "Priya S.", status: "Inactive" },
];

const STATUS_DEFS = [
  { key: "all", label: "All" },
  { key: "Active", label: "Active" },
  { key: "Prospect", label: "Prospect" },
  { key: "Inactive", label: "Inactive" },
];

export default function FacetClients() {
  const [active, setActive] = useState("all");
  const rows = active === "all" ? ALL_CLIENTS : ALL_CLIENTS.filter((c) => c.status === active);

  return (
    <FacetShell>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>Clients</h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>{ALL_CLIENTS.length} accounts on file.</p>
          </div>
          <button type="button" className="facet-tab" style={{ display: "flex", alignItems: "center", gap: 8, background: "#17171A", color: "#FFFFFF", border: "none", borderRadius: 9, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
            {Icon.plus}New client
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 14 }}>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>Active clients</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>168</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>New this month</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650, color: "#3F7A4F" }}>+11</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>Avg. order value</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>$4,120</div>
          </div>
          <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 17 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#8A867E" }}>Top region</span>
            <div style={{ marginTop: 12, fontSize: 23, fontWeight: 650 }}>Northeast</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {STATUS_DEFS.map((s) => (
            <TabPill
              key={s.key}
              label={s.label}
              count={s.key === "all" ? ALL_CLIENTS.length : ALL_CLIENTS.filter((c) => c.status === s.key).length}
              active={active === s.key}
              onClick={() => setActive(s.key)}
            />
          ))}
        </div>

        <div style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: "18px 0 6px" }}>
          <div style={{ padding: "0 20px" }}>
            <table className="facet-table">
              <thead>
                <tr>
                  <th style={{ width: "20%" }}>Client</th>
                  <th style={{ width: "16%" }}>Contact</th>
                  <th style={{ width: "12%" }}>Region</th>
                  <th style={{ width: "12%" }}>Orders YTD</th>
                  <th style={{ width: "14%" }}>Lifetime value</th>
                  <th style={{ width: "14%" }}>Sales rep</th>
                  <th style={{ width: "12%" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const st = STATUS_STYLES[c.status];
                  return (
                    <tr key={c.name}>
                      <td style={{ fontWeight: 600 }}>{c.name}</td>
                      <td style={{ color: "#6B6862" }}>{c.contact}</td>
                      <td>{c.region}</td>
                      <td>{c.orders}</td>
                      <td>{c.ltv}</td>
                      <td style={{ color: "#6B6862" }}>{c.rep}</td>
                      <td><Badge bg={st.bg} fg={st.fg} label={c.status} /></td>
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
