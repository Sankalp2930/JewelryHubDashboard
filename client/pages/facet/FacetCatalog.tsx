import { useState } from "react";
import { Icon, Badge, TabPill, FacetShell, FacetStyleTag, CatalogDefs, CatalogIcon, CatalogIconType } from "./facetShared";

const TILE_COLORS: Record<string, { bg: string; edge: string }> = {
  Rings: { bg: "#F1ECF8", edge: "#E3D9F0" },
  Bracelets: { bg: "#FDF3E3", edge: "#F5E2C0" },
  Necklaces: { bg: "#E9EEF8", edge: "#D7E1F2" },
  Earrings: { bg: "#EAF2EC", edge: "#D3E8DC" },
};
const STATUS_STYLES: Record<string, { bg: string; fg: string }> = {
  Active: { bg: "#EAF2EC", fg: "#3F7A4F" },
  Draft: { bg: "#F0EEE8", fg: "#6B6862" },
  Archived: { bg: "#FBEAE8", fg: "#A5493F" },
};

const GEM = {
  diamond: "url(#facetDiamondGem)",
  sapphire: "url(#facetSapphireGem)",
  emerald: "url(#facetEmeraldGem)",
  pearl: "url(#facetPearlGem)",
  none: "",
};

const ALL_PRODUCTS: { sku: string; name: string; category: string; price: string; status: string; icon: CatalogIconType; gem: string }[] = [
  { sku: "RG-118", name: "Halo eternity band, 14k", category: "Rings", price: "$2,180", status: "Active", icon: "ringSolitaire", gem: GEM.diamond },
  { sku: "RG-124", name: "Vintage filigree solitaire", category: "Rings", price: "$3,450", status: "Active", icon: "ringSolitaire", gem: GEM.diamond },
  { sku: "RG-131", name: "Wide stacking band set", category: "Rings", price: "$1,290", status: "Draft", icon: "ringStack", gem: GEM.none },
  { sku: "RG-109", name: "Signet ring, engravable", category: "Rings", price: "$980", status: "Archived", icon: "ringSignet", gem: GEM.none },
  { sku: "BR-204", name: "Tennis bracelet, 14k", category: "Bracelets", price: "$7,940", status: "Active", icon: "braceletTennis", gem: GEM.diamond },
  { sku: "BR-211", name: "Half-bead column bracelet", category: "Bracelets", price: "$5,990", status: "Active", icon: "braceletBeads", gem: GEM.pearl },
  { sku: "BR-198", name: "Three-line bead bracelet", category: "Bracelets", price: "$4,050", status: "Draft", icon: "braceletBeads", gem: GEM.emerald },
  { sku: "NK-315", name: "Baguette tennis necklace", category: "Necklaces", price: "$9,120", status: "Active", icon: "necklacePendant", gem: GEM.diamond },
  { sku: "NK-322", name: "Rope chain, 18k, 20in", category: "Necklaces", price: "$2,760", status: "Active", icon: "necklaceChain", gem: GEM.none },
  { sku: "NK-301", name: "Three-stone pendant", category: "Necklaces", price: "$3,480", status: "Archived", icon: "necklacePendant", gem: GEM.sapphire },
  { sku: "ER-407", name: "Huggie hoop pair", category: "Earrings", price: "$1,460", status: "Active", icon: "earringHoop", gem: GEM.none },
  { sku: "ER-412", name: "Drop earrings, pavé", category: "Earrings", price: "$4,610", status: "Active", icon: "earringDrop", gem: GEM.diamond },
];

const CAT_DEFS = [
  { key: "all", label: "All" },
  { key: "Rings", label: "Rings" },
  { key: "Bracelets", label: "Bracelets" },
  { key: "Necklaces", label: "Necklaces" },
  { key: "Earrings", label: "Earrings" },
];

export default function FacetCatalog() {
  const [active, setActive] = useState("all");
  const rows = active === "all" ? ALL_PRODUCTS : ALL_PRODUCTS.filter((p) => p.category === active);

  return (
    <FacetShell>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>Catalog</h1>
            <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>{ALL_PRODUCTS.length} styles across the active line.</p>
          </div>
          <button type="button" className="facet-tab" style={{ display: "flex", alignItems: "center", gap: 8, background: "#17171A", color: "#FFFFFF", border: "none", borderRadius: 9, padding: "11px 18px", fontSize: 13.5, fontWeight: 600, cursor: "pointer" }}>
            {Icon.plus}New style
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {CAT_DEFS.map((c) => (
            <TabPill
              key={c.key}
              label={c.label}
              count={c.key === "all" ? ALL_PRODUCTS.length : ALL_PRODUCTS.filter((p) => p.category === c.key).length}
              active={active === c.key}
              onClick={() => setActive(c.key)}
            />
          ))}
        </div>
        <CatalogDefs />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 16 }}>
          {rows.map((p) => {
            const tile = TILE_COLORS[p.category];
            const st = STATUS_STYLES[p.status];
            return (
              <div key={p.sku} className="facet-catalogcard" style={{ background: "#FFFFFF", border: "1px solid #E7E4DD", borderRadius: 12, padding: 16 }}>
                <div
                  style={{
                    height: 132,
                    borderRadius: 9,
                    background: `radial-gradient(ellipse at 50% 28%, #FFFFFF 0%, ${tile.bg} 72%, ${tile.edge} 100%)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 13,
                  }}
                >
                  <CatalogIcon icon={p.icon} gem={p.gem} />
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 650, lineHeight: 1.3 }}>{p.name}</span>
                  <Badge bg={st.bg} fg={st.fg} label={p.status} />
                </div>
                <div style={{ marginTop: 4, fontSize: 11.5, color: "#8A867E" }}>{p.sku} · {p.category}</div>
                <div style={{ marginTop: 10, fontSize: 16, fontWeight: 650 }}>{p.price}</div>
              </div>
            );
          })}
        </div>
      </main>
    </FacetShell>
  );
}
