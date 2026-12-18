import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon, Badge, TabPill, FacetShell, FacetStyleTag } from "./facetShared";

const STATUS_STYLES: Record<string, { bg: string; fg: string }> = {
  Draft: { bg: "#F0EEE8", fg: "#6B6862" },
  Sent: { bg: "#E9EEF8", fg: "#39588C" },
  Approved: { bg: "#EAF2EC", fg: "#3F7A4F" },
  Expired: { bg: "#FBEAE8", fg: "#A5493F" },
};

const ALL_QUOTES = [
  { id: "Q-1182", client: "Lior & Co.", item: "Drop earrings, pavé", amount: "$4,610", status: "Approved", created: "Dec 20", expires: "Jan 20" },
  { id: "Q-1179", client: "Meridian Jewelers", item: "Halo eternity band", amount: "$5,220", status: "Sent", created: "Dec 22", expires: "Jan 22" },
  { id: "Q-1175", client: "Bellweather Diamonds", item: "Three-stone pendant custom", amount: "$3,900", status: "Sent", created: "Dec 23", expires: "Jan 23" },
  { id: "Q-1168", client: "Harcourt & Vale", item: "Tennis bracelet, 14k", amount: "$7,940", status: "Approved", created: "Dec 18", expires: "Jan 18" },
  { id: "Q-1162", client: "Solstice Fine Jewelry", item: "Signet ring, custom engraving", amount: "$2,150", status: "Draft", created: "Dec 26", expires: "Jan 26" },
  { id: "Q-1157", client: "Castellan & Fox", item: "Wide stacking band set", amount: "$1,890", status: "Draft", created: "Dec 27", expires: "Jan 27" },
  { id: "Q-1149", client: "Nordfeld & Row", item: "Baguette tennis necklace", amount: "$9,120", status: "Expired", created: "Nov 30", expires: "Dec 30" },
  { id: "Q-1142", client: "Meridian Jewelers", item: "Cluster cocktail ring", amount: "$6,340", status: "Approved", created: "Dec 12", expires: "Jan 12" },
  { id: "Q-1138", client: "Bellweather Diamonds", item: "Huggie hoop pair", amount: "$1,460", status: "Expired", created: "Nov 28", expires: "Dec 28" },
  { id: "Q-1130", client: "Lior & Co.", item: "Rope chain, 18k, 20in", amount: "$2,760", status: "Sent", created: "Dec 24", expires: "Jan 24" },
];

const STATUS_DEFS = [
  { key: "all", label: "All" },
  { key: "Draft", label: "Draft" },
  { key: "Sent", label: "Sent" },
  { key: "Approved", label: "Approved" },
  { key: "Expired", label: "Expired" },
];

export default function FacetQuotes() {
  const [active, setActive] = useState("all");
  const rows = active === "all" ? ALL_QUOTES : ALL_QUOTES.filter((q) => q.status === active);

  return (
    <FacetShell>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>Quotes</h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>{rows.length} quotations on file.</p>
          </div>
          <Link to="/facet/quote-calculator" className="facet-tab" style={{ display: "flex", alignItems: "center", gap: 8, background: "#17171A", color: "#FFFFFF", border: "none", borderRadius: 9, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer", textDecoration: "none" }}>
            {Icon.plus}New quote
          </Link>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {STATUS_DEFS.map((s) => (
            <TabPill
              key={s.key}
              label={s.label}
              count={s.key === "all" ? ALL_QUOTES.length : ALL_QUOTES.filter((q) => q.status === s.key).length}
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
                  <th style={{ width: "12%" }}>Quote</th>
                  <th style={{ width: "22%" }}>Client</th>
                  <th style={{ width: "24%" }}>Item</th>
                  <th style={{ width: "12%" }}>Amount</th>
                  <th style={{ width: "12%" }}>Status</th>
                  <th style={{ width: "9%" }}>Created</th>
                  <th style={{ width: "9%" }}>Expires</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((q) => {
                  const st = STATUS_STYLES[q.status];
                  return (
                    <tr key={q.id}>
                      <td style={{ fontWeight: 600 }}>{q.id}</td>
                      <td>{q.client}</td>
                      <td>{q.item}</td>
                      <td>{q.amount}</td>
                      <td><Badge bg={st.bg} fg={st.fg} label={q.status} /></td>
                      <td style={{ color: "#6B6862" }}>{q.created}</td>
                      <td style={{ color: "#6B6862" }}>{q.expires}</td>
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
