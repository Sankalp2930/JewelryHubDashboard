import { useState } from "react";
import { ACCENT, Icon, FacetShell, FacetStyleTag } from "./facetShared";
import { QcState, StoneLine, FindingLine, VENDOR_LABELS, computeTotals, money } from "./facetPricing";

const INITIAL_STATE: QcState = {
  client: "",
  item: "",
  category: "ring",
  vendor: "a2",
  goldType: "14K",
  weight: 4.2,
  metalRate: 2650,
  origin: "natural",
  stones: [{ id: 1, origin: "natural", type: "diamond", quality: "", shape: "rd", settingType: "prong", count: 1, avgWeight: 0.5, rate: 2400 }],
  findings: [],
  cadType: "basic",
  cfpType: "basic",
  markup: 28,
  showDuties: false,
  dutyMetal: 0,
  dutyDiamond: 0,
  dutyLabor: 0,
  certify: false,
  altRounding: false,
};

interface SavedQuote {
  id: string;
  client: string;
  item: string;
  vendor: string;
  tagPrice: string;
  margin: string;
}

const CATEGORY_OPTS: [string, string][] = [
  ["ring", "Ring"], ["pendant", "Pendant"], ["earring", "Earring"], ["hoop earring", "Hoop earring"],
  ["bracelet", "Bracelet"], ["bangle", "Bangle"], ["necklace", "Necklace"],
];
const VENDOR_OPTS: [string, string][] = [
  ["a2", "A2 — overseas casting"], ["a6", "A6 — overseas casting"], ["a6v", "A6V — setting-only finisher"],
  ["a4", "A4 — overseas casting (premium)"], ["a9", "A9 — overseas casting (gold only)"], ["wk1", "WK1 — local workshop"],
  ["a2wk", "A2 + WK1 — hybrid finish"], ["a6wk", "A6 + WK1 — hybrid finish"], ["a7", "A7 — CAD / CFP specialist"],
  ["a5", "A5 — overseas casting"], ["a3", "A3 — overseas casting"], ["dm1", "DM1 — domestic manufacturer (gold only)"],
];
const STONE_TYPE_OPTS: [string, string][] = [["diamond", "Diamond"], ["ruby", "Ruby"], ["sapphire", "Sapphire"], ["emerald", "Emerald"], ["color", "Other color stone"]];
const STONE_SHAPE_OPTS: [string, string][] = [["rd", "Round"], ["ov", "Oval"], ["pr", "Princess"], ["em", "Emerald cut"], ["mq", "Marquise / pear"], ["bg", "Baguette"], ["rad", "Radiant"]];
const STONE_SETTING_OPTS: [string, string][] = [
  ["prong", "Prong"], ["bezel", "Bezel"], ["channel", "Channel"], ["pave", "Pavé"], ["claw", "Claw"], ["micropave", "Micro-pavé"],
  ["microprong", "Micro-prong"], ["invisible", "Invisible"], ["pressure", "Pressure"], ["flush", "Flush"], ["bar", "Bar"], ["compress", "Compress"], ["combination", "Combination"],
];

const fieldStyle: React.CSSProperties = {};

function Field({ label, suffix, children }: { label: string; suffix?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="facet-field" style={fieldStyle}>
      <label>
        {label}
        {suffix}
      </label>
      {children}
    </div>
  );
}

export default function FacetQuoteCalculator() {
  const [state, setState] = useState<QcState>(INITIAL_STATE);
  const [saved, setSaved] = useState<SavedQuote[]>([]);
  const [savedMessage, setSavedMessage] = useState("");

  const t = computeTotals(state);
  const findingsLocked = state.vendor === "a2wk" || state.vendor === "a6wk";

  function patch(fields: Partial<QcState>) {
    setSavedMessage("");
    setState((s) => ({ ...s, ...fields }));
  }

  function patchStone(idx: number, key: keyof StoneLine, value: string) {
    setSavedMessage("");
    setState((s) => {
      const stones = s.stones.slice();
      stones[idx] = { ...stones[idx], [key]: value } as StoneLine;
      return { ...s, stones };
    });
  }

  function patchFinding(idx: number, key: keyof FindingLine, value: string) {
    setSavedMessage("");
    setState((s) => {
      const findings = s.findings.slice();
      findings[idx] = { ...findings[idx], [key]: value } as FindingLine;
      return { ...s, findings };
    });
  }

  function addStone() {
    setState((s) => {
      const maxId = s.stones.reduce((m, r) => Math.max(m, r.id), 0);
      return { ...s, stones: [...s.stones, { id: maxId + 1, origin: s.origin, type: "diamond", quality: "", shape: "rd", settingType: "prong", count: 1, avgWeight: 0.3, rate: 1800 }] };
    });
  }

  function removeStone(idx: number) {
    setState((s) => ({ ...s, stones: s.stones.filter((_, i) => i !== idx) }));
  }

  function addFinding() {
    setState((s) => {
      const maxId = s.findings.reduce((m, r) => Math.max(m, r.id), 0);
      return { ...s, findings: [...s.findings, { id: maxId + 1, label: "", cost: 0 }] };
    });
  }

  function removeFinding(idx: number) {
    setState((s) => ({ ...s, findings: s.findings.filter((_, i) => i !== idx) }));
  }

  function useSuggestedMarkup() {
    setState((s) => ({ ...s, markup: t.suggestedMarkup }));
  }

  function saveQuote() {
    const id = "Q-" + (1300 + saved.length);
    setSaved((rows) => [
      ...rows,
      {
        id,
        client: state.client || "Unnamed client",
        item: state.item || "Untitled piece",
        vendor: VENDOR_LABELS[state.vendor] || state.vendor.toUpperCase(),
        tagPrice: money(t.tagPrice),
        margin: t.marginPct.toFixed(1),
      },
    ]);
    setSavedMessage(id + " saved to this session.");
  }

  const lineDefs = [
    { label: "Metal cost", raw: t.metalCost },
    { label: "Stone cost", raw: t.totalStoneCost },
    { label: t.findingsLocked ? "Local finishing credit" : "Findings", raw: t.findingCost },
    { label: "Casting / finishing", raw: t.vf.castingFee },
    { label: "Rhodium", raw: t.vf.rhodiumFee },
    { label: "Setting", raw: t.vf.settingFee },
    { label: "Import duties", raw: t.totalDuty },
    { label: "Certification", raw: t.certFee },
  ];
  const maxAbsLine = Math.max(1, ...lineDefs.map((l) => Math.abs(l.raw)));
  const marginColor = t.unavailable ? "#E9E7E2" : t.marginPct < 12 ? "#E8A0A0" : t.marginPct < 20 ? "#E9E7E2" : "#8FD1A4";

  return (
    <FacetShell backLink={{ to: "/facet/quotes", label: "Back to Quotes" }}>
      <FacetStyleTag />
      <main style={{ padding: "30px 32px 40px", display: "flex", flexDirection: "column", gap: 22, boxSizing: "border-box" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 650, letterSpacing: "-0.01em" }}>New quote</h1>
          <p style={{ margin: "6px 0 0", fontSize: 14, color: "#6B6862" }}>Cost build-up, vendor fees and suggested tag price, computed live.</p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, alignItems: "flex-start" }}>
          {/* Form column */}
          <div style={{ flex: "1 1 480px", minWidth: 320, display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13.5, fontWeight: 650, marginBottom: 14 }}>Client &amp; item</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div className="facet-field" style={{ gridColumn: "1 / -1" }}>
                  <label>Client</label>
                  <input className="facet-input" value={state.client} placeholder="Client name" onChange={(e) => patch({ client: e.target.value })} />
                </div>
                <div className="facet-field" style={{ gridColumn: "1 / -1" }}>
                  <label>Item description</label>
                  <input className="facet-input" value={state.item} placeholder="e.g. Halo eternity band, 14k" onChange={(e) => patch({ item: e.target.value })} />
                </div>
                <Field label="Category">
                  <select className="facet-select" value={state.category} onChange={(e) => patch({ category: e.target.value })}>
                    {CATEGORY_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
                <Field label="Vendor">
                  <select className="facet-select" value={state.vendor} onChange={(e) => patch({ vendor: e.target.value })}>
                    {VENDOR_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </Field>
              </div>
              {state.vendor === "a7" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  <Field label="CAD complexity">
                    <select className="facet-select" value={state.cadType} onChange={(e) => patch({ cadType: e.target.value })}>
                      <option value="basic">Basic</option>
                      <option value="complex">Complex</option>
                    </select>
                  </Field>
                  <Field label="CFP finish">
                    <select className="facet-select" value={state.cfpType} onChange={(e) => patch({ cfpType: e.target.value })}>
                      <option value="basic">Basic</option>
                      <option value="organic">Organic</option>
                    </select>
                  </Field>
                </div>
              )}
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13.5, fontWeight: 650, marginBottom: 14 }}>Metal</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <Field label="Karat / type">
                  <select className="facet-select" value={state.goldType} onChange={(e) => patch({ goldType: e.target.value })}>
                    <option value="14K">14K gold</option>
                    <option value="18K">18K gold</option>
                    <option value="PT">Platinum</option>
                  </select>
                </Field>
                <Field label="Weight (g)">
                  <input className="facet-input" type="number" step="0.1" value={state.weight} onChange={(e) => patch({ weight: e.target.value })} />
                </Field>
                <Field label={state.goldType === "PT" ? "Platinum rate ($/oz)" : "Gold rate ($/oz)"}>
                  <input className="facet-input" type="number" step="1" value={state.metalRate} onChange={(e) => patch({ metalRate: e.target.value })} />
                </Field>
              </div>
              <div className="facet-field" style={{ marginTop: 12, maxWidth: 220 }}>
                <label>Primary stone origin</label>
                <select className="facet-select" value={state.origin} onChange={(e) => patch({ origin: e.target.value })}>
                  <option value="natural">Natural</option>
                  <option value="lab">Lab-grown</option>
                </select>
              </div>
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 13.5, fontWeight: 650 }}>Stones</span>
                <span style={{ fontSize: 11.5, color: "#8A867E" }}>{state.stones.length} {state.stones.length === 1 ? "line" : "lines"}</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {state.stones.map((row, idx) => {
                  const count = Number(row.count) || 0, avgWeight = Number(row.avgWeight) || 0, rate = Number(row.rate) || 0;
                  const removable = state.stones.length > 1;
                  return (
                    <div key={row.id} className="facet-row">
                      <div style={{ position: "absolute", top: 10, left: 14, fontSize: 10.5, fontWeight: 700, color: "#8A867E", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                        Stone {idx + 1}
                      </div>
                      {removable && (
                        <button type="button" className="facet-rm" aria-label="Remove stone" onClick={() => removeStone(idx)}>
                          {Icon.trash}
                        </button>
                      )}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 18 }}>
                        <Field label="Origin">
                          <select className="facet-select" value={row.origin} onChange={(e) => patchStone(idx, "origin", e.target.value)}>
                            <option value="natural">Natural</option>
                            <option value="lab">Lab-grown</option>
                          </select>
                        </Field>
                        <Field label="Material">
                          <select className="facet-select" value={row.type} onChange={(e) => patchStone(idx, "type", e.target.value)}>
                            {STONE_TYPE_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                          </select>
                        </Field>
                        <Field label="Shape">
                          <select className="facet-select" value={row.shape} onChange={(e) => patchStone(idx, "shape", e.target.value)}>
                            {STONE_SHAPE_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                          </select>
                        </Field>
                        <Field label="Setting type">
                          <select className="facet-select" value={row.settingType} onChange={(e) => patchStone(idx, "settingType", e.target.value)}>
                            {STONE_SETTING_OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                          </select>
                        </Field>
                        <Field label="Count">
                          <input className="facet-input" type="number" step="1" value={row.count} onChange={(e) => patchStone(idx, "count", e.target.value)} />
                        </Field>
                        <Field label="Avg. weight (ct)">
                          <input className="facet-input" type="number" step="0.01" value={row.avgWeight} onChange={(e) => patchStone(idx, "avgWeight", e.target.value)} />
                        </Field>
                        <Field label="Rate ($/ct)">
                          <input className="facet-input" type="number" step="1" value={row.rate} onChange={(e) => patchStone(idx, "rate", e.target.value)} />
                        </Field>
                        <Field label="Quality code (optional)">
                          <input className="facet-input" value={row.quality} placeholder="e.g. fancy color" onChange={(e) => patchStone(idx, "quality", e.target.value)} />
                        </Field>
                        <Field label="Line amount">
                          <input className="facet-input" value={money(count * avgWeight * rate)} disabled />
                        </Field>
                      </div>
                    </div>
                  );
                })}
                <button type="button" className="facet-addbtn" onClick={addStone}>{Icon.plusSmall}Add stone line</button>
              </div>
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13.5, fontWeight: 650, marginBottom: 14 }}>Findings</div>
              {findingsLocked ? (
                <div style={{ fontSize: 12.5, color: "#6B6862", background: "#F6F5F1", borderRadius: 8, padding: "10px 12px" }}>
                  This vendor applies an automatic local-finishing metal credit instead of itemized findings — see the cost build-up.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {state.findings.map((fr, idx) => (
                    <div key={fr.id} className="facet-row">
                      <button type="button" className="facet-rm" aria-label="Remove finding" onClick={() => removeFinding(idx)}>
                        {Icon.trash}
                      </button>
                      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10 }}>
                        <Field label="Finding">
                          <input className="facet-input" value={fr.label} placeholder="e.g. clasp, post, jump ring" onChange={(e) => patchFinding(idx, "label", e.target.value)} />
                        </Field>
                        <Field label="Cost">
                          <input className="facet-input" type="number" step="0.5" value={fr.cost} onChange={(e) => patchFinding(idx, "cost", e.target.value)} />
                        </Field>
                      </div>
                    </div>
                  ))}
                  <button type="button" className="facet-addbtn" onClick={addFinding}>{Icon.plusSmall}Add finding</button>
                </div>
              )}
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 13.5, fontWeight: 650 }}>Markup &amp; duties</span>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6B6862", cursor: "pointer" }}>
                  <input type="checkbox" checked={state.showDuties} onChange={(e) => patch({ showDuties: e.target.checked })} /> Include import duties
                </label>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                <Field
                  label="Markup %"
                  suffix={
                    <span className="facet-link facet-suggest" style={{ marginLeft: 6, cursor: "pointer" }} onClick={useSuggestedMarkup}>
                      (use suggested {t.suggestedMarkup}%)
                    </span>
                  }
                >
                  <input className="facet-input" type="number" step="0.5" value={state.markup} onChange={(e) => patch({ markup: e.target.value })} />
                </Field>
                {state.showDuties && (
                  <>
                    <Field label="Duty — metal %">
                      <input className="facet-input" type="number" step="0.5" value={state.dutyMetal} onChange={(e) => patch({ dutyMetal: e.target.value })} />
                    </Field>
                    <Field label="Duty — stones %">
                      <input className="facet-input" type="number" step="0.5" value={state.dutyDiamond} onChange={(e) => patch({ dutyDiamond: e.target.value })} />
                    </Field>
                    <Field label="Duty — labor %">
                      <input className="facet-input" type="number" step="0.5" value={state.dutyLabor} onChange={(e) => patch({ dutyLabor: e.target.value })} />
                    </Field>
                  </>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6B6862", cursor: "pointer" }}>
                  <input type="checkbox" checked={state.certify} onChange={(e) => patch({ certify: e.target.checked })} /> Add certification fee
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "#6B6862", cursor: "pointer" }}>
                  <input type="checkbox" checked={state.altRounding} onChange={(e) => patch({ altRounding: e.target.checked })} /> Use alternate rounding for lab-grown pieces under $1,900
                </label>
              </div>
            </div>
          </div>

          {/* Summary column */}
          <div style={{ flex: "1 1 340px", minWidth: 300, position: "sticky", top: 20, display: "flex", flexDirection: "column", gap: 16 }}>
            {t.unavailable && (
              <div style={{ background: "#FBEAE8", border: "1px solid #F1C7C1", color: "#A5493F", borderRadius: 10, padding: "14px 16px", fontSize: 12.5, fontWeight: 600 }}>
                {(VENDOR_LABELS[state.vendor] || state.vendor.toUpperCase())} does not price platinum pieces — choose another vendor or switch the metal to gold.
              </div>
            )}

            <div className="facet-card" style={{ background: "#17171A", color: "#FFFFFF", borderRadius: 12, padding: 22, border: "1px solid #17171A" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#C9C6C0", textTransform: "uppercase", letterSpacing: "0.04em" }}>Suggested tag price</div>
              <div style={{ marginTop: 8, fontSize: 34, fontWeight: 700 }}>{t.unavailable ? "—" : money(t.tagPrice)}</div>
              <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "9px 11px" }}>
                  <div style={{ fontSize: 10, color: "#8A867E", textTransform: "uppercase", letterSpacing: "0.04em" }}>Wholesale equiv.</div>
                  <div style={{ marginTop: 3, fontSize: 14, fontWeight: 650 }}>{t.unavailable ? "—" : money(t.priceA)}</div>
                </div>
                <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 8, padding: "9px 11px" }}>
                  <div style={{ fontSize: 10, color: "#8A867E", textTransform: "uppercase", letterSpacing: "0.04em" }}>Margin</div>
                  <div style={{ marginTop: 3, fontSize: 14, fontWeight: 650, color: marginColor }}>{t.unavailable ? "0.0" : t.marginPct.toFixed(1)}%</div>
                </div>
              </div>
            </div>

            <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: 20 }}>
              <div style={{ fontSize: 13.5, fontWeight: 650, marginBottom: 12 }}>Cost build-up</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {lineDefs.map((l) => {
                  const muted = l.raw < 0 ? "#A5493F" : "#6B6862";
                  const barColor = l.raw < 0 ? "#A5493F" : ACCENT;
                  const barPct = Math.min(100, Math.round((Math.abs(l.raw) / maxAbsLine) * 100));
                  return (
                    <div key={l.label} style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12.5, padding: "5px 0" }}>
                      <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, background: barColor, opacity: 0.08, borderRadius: 4, width: `${barPct}%` }} />
                      <span style={{ position: "relative", color: muted }}>{l.label}</span>
                      <span style={{ position: "relative", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{money(l.raw)}</span>
                    </div>
                  );
                })}
                <div style={{ height: 1, background: "#F0EEE8", margin: "5px 0" }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13, fontWeight: 700, background: "#F6F5F1", margin: "0 -8px", padding: "10px 8px", borderRadius: 8 }}>
                  <span>Total cost</span>
                  <span>{money(t.totalCost)}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="facet-savebtn"
              onClick={saveQuote}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: ACCENT, color: "#17171A", borderRadius: 9, padding: "13px 18px", fontSize: 14, fontWeight: 650, cursor: "pointer", border: "none" }}
            >
              {Icon.save}Save quote
            </button>
            {savedMessage && <div style={{ fontSize: 12.5, color: "#3F7A4F", textAlign: "center" }}>{savedMessage}</div>}
          </div>
        </div>

        <div className="facet-card" style={{ background: "#FFFFFF", border: "1px solid #ECE9E2", boxShadow: "0 1px 2px rgba(23,23,26,0.03)", borderRadius: 12, padding: "18px 0 6px" }}>
          <div style={{ padding: "0 20px 2px", fontSize: 13.5, fontWeight: 650 }}>Saved this session</div>
          <div style={{ padding: "0 20px" }}>
            <table className="facet-table">
              <thead>
                <tr>
                  <th style={{ width: "12%" }}>Quote</th>
                  <th style={{ width: "22%" }}>Client</th>
                  <th style={{ width: "28%" }}>Item</th>
                  <th style={{ width: "12%" }}>Vendor</th>
                  <th style={{ width: "13%" }}>Tag price</th>
                  <th style={{ width: "13%" }}>Margin</th>
                </tr>
              </thead>
              <tbody>
                {saved.map((row) => (
                  <tr key={row.id}>
                    <td style={{ fontWeight: 600 }}>{row.id}</td>
                    <td>{row.client}</td>
                    <td>{row.item}</td>
                    <td style={{ color: "#6B6862" }}>{row.vendor}</td>
                    <td>{row.tagPrice}</td>
                    <td>{row.margin}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </FacetShell>
  );
}
