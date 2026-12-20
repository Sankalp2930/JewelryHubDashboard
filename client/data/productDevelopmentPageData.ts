import type { PageTableData } from "@/data/productionPageData";

export const productDevelopmentPageData: Record<string, PageTableData> = {
  pdtracker: {
    columns: [
      { key: "client", header: "Client" },
      { key: "open", header: "Open requests", align: "right" },
      { key: "inCad", header: "In CAD", align: "right" },
      { key: "approved", header: "Approved", align: "right" },
      { key: "lastUpdate", header: "Last update" },
    ],
    rows: [
      { client: "Meridian Jewelers", open: 3, inCad: 1, approved: 2, lastUpdate: "Dec 18" },
      { client: "Harcourt & Vale", open: 2, inCad: 2, approved: 0, lastUpdate: "Dec 17" },
      { client: "Lior & Co.", open: 1, inCad: 0, approved: 1, lastUpdate: "Dec 14" },
    ],
  },
  "sales-quote": {
    columns: [
      { key: "styleMatch", header: "Style match" },
      { key: "similarity", header: "Similarity" },
      { key: "metal", header: "Metal" },
      { key: "ctw", header: "Carat total" },
      { key: "estimatedTag", header: "Estimated tag" },
    ],
    rows: [
      { styleMatch: "RG-118", similarity: "94%", metal: "14K", ctw: "0.50ct", estimatedTag: "$2,180" },
      { styleMatch: "RG-124", similarity: "88%", metal: "18K", ctw: "0.75ct", estimatedTag: "$3,450" },
      { styleMatch: "RG-131", similarity: "81%", metal: "14K", ctw: "0.30ct", estimatedTag: "$1,290" },
    ],
  },
  "bom-details": {
    columns: [
      { key: "sku", header: "SKU" },
      { key: "metal", header: "Metal" },
      { key: "diamondSpec", header: "Diamond spec" },
      { key: "vendor", header: "Vendor" },
      { key: "vendorCode", header: "Vendor code" },
      { key: "sell", header: "Sell price", align: "right" },
    ],
    rows: [
      { sku: "RG-118-14K", metal: "14K", diamondSpec: "0.50ct VS1", vendor: "A2", vendorCode: "A2-RG118", sell: "$2,180" },
      { sku: "BR-204-14K", metal: "14K", diamondSpec: "3.60ct total", vendor: "WK1", vendorCode: "WK1-BR204", sell: "$7,940" },
      { sku: "NK-315-18K", metal: "18K", diamondSpec: "2.10ct total", vendor: "A6", vendorCode: "A6-NK315", sell: "$9,120" },
    ],
  },
  "minimums-review": {
    columns: [
      { key: "style", header: "Style" },
      { key: "quarterlySales", header: "Q sales (avg)", align: "right" },
      { key: "minimum", header: "Minimum", align: "right" },
      { key: "fit", header: "Fit?" },
    ],
    rows: [
      { style: "RG-118", quarterlySales: 14, minimum: 12, fit: "Yes" },
      { style: "BR-198", quarterlySales: 3, minimum: 8, fit: "No \u2014 lower minimum" },
      { style: "NK-301", quarterlySales: 9, minimum: 6, fit: "Yes" },
      { style: "ER-407", quarterlySales: 2, minimum: 10, fit: "No \u2014 lower minimum" },
    ],
  },
  "aging-analysis": {
    columns: [
      { key: "category", header: "Category" },
      { key: "avgAge", header: "Avg age (days)", align: "right" },
      { key: "units", header: "Units in stock", align: "right" },
      { key: "turns", header: "Turns/yr", align: "right" },
    ],
    rows: [
      { category: "Rings", avgAge: 62, units: 184, turns: 5.9 },
      { category: "Bracelets", avgAge: 94, units: 71, turns: 3.9 },
      { category: "Necklaces", avgAge: 118, units: 48, turns: 3.1 },
      { category: "Earrings", avgAge: 55, units: 102, turns: 6.6 },
    ],
  },
  styles: {
    columns: [
      { key: "style", header: "Style #" },
      { key: "category", header: "Category" },
      { key: "status", header: "Status" },
      { key: "created", header: "Created" },
    ],
    rows: [
      { style: "RG-131", category: "Rings", status: "Active", created: "Nov 02" },
      { style: "BR-211", category: "Bracelets", status: "Active", created: "Nov 14" },
      { style: "NK-322", category: "Necklaces", status: "Draft", created: "Dec 05" },
      { style: "ER-409", category: "Earrings", status: "Active", created: "Dec 10" },
    ],
  },
  "style-approvals": {
    columns: [
      { key: "style", header: "Style #" },
      { key: "submittedBy", header: "Submitted by" },
      { key: "stage", header: "Stage" },
      { key: "daysPending", header: "Days pending", align: "right" },
    ],
    rows: [
      { style: "NK-322", submittedBy: "Dana R.", stage: "Design review", daysPending: 2 },
      { style: "ER-409", submittedBy: "Marcus T.", stage: "Costing review", daysPending: 5 },
      { style: "RG-135", submittedBy: "Priya S.", stage: "Final approval", daysPending: 1 },
    ],
  },
  "program-style-guide": {
    columns: [
      { key: "collection", header: "Collection" },
      { key: "category", header: "Category" },
      { key: "skuCount", header: "SKU count", align: "right" },
      { key: "lastUpdated", header: "Last updated" },
    ],
    rows: [
      { collection: "Eternity", category: "Rings", skuCount: 38, lastUpdated: "Dec 12" },
      { collection: "Tennis", category: "Bracelets", skuCount: 21, lastUpdated: "Dec 08" },
      { collection: "Halo", category: "Necklaces", skuCount: 17, lastUpdated: "Nov 29" },
    ],
  },
  booklets: {
    columns: [
      { key: "booklet", header: "Booklet" },
      { key: "audience", header: "Audience" },
      { key: "styles", header: "Styles", align: "right" },
      { key: "lastBuilt", header: "Last built" },
    ],
    rows: [
      { booklet: "Winter trade show", audience: "Trade", styles: 64, lastBuilt: "Dec 05" },
      { booklet: "Private client preview", audience: "Private clients", styles: 22, lastBuilt: "Dec 15" },
      { booklet: "Wholesale Q1", audience: "Wholesale", styles: 110, lastBuilt: "Nov 20" },
    ],
  },
  "century-booklets": {
    columns: [
      { key: "booklet", header: "Booklet" },
      { key: "coverTheme", header: "Cover theme" },
      { key: "pages", header: "Pages", align: "right" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { booklet: "Century 2026 Spring", coverTheme: "Ivory & gold", pages: 48, status: "Draft" },
      { booklet: "Century Best Sellers", coverTheme: "Deep emerald", pages: 32, status: "Published" },
    ],
  },
  "eternity-ring-builder": {
    columns: [
      { key: "shape", header: "Shape" },
      { key: "ringSize", header: "Ring size" },
      { key: "bandCoverage", header: "Band coverage" },
      { key: "estCtw", header: "Est. CTW" },
    ],
    rows: [
      { shape: "Round", ringSize: "6", bandCoverage: "Full", estCtw: "2.10ct" },
      { shape: "Baguette", ringSize: "7", bandCoverage: "3/4", estCtw: "1.60ct" },
      { shape: "Princess", ringSize: "5.5", bandCoverage: "Full", estCtw: "2.40ct" },
    ],
  },
  "style-id-creator": {
    columns: [
      { key: "newId", header: "New style ID" },
      { key: "baseCategory", header: "Base category" },
      { key: "sourceDesign", header: "Source design" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { newId: "RG-139", baseCategory: "Rings", sourceDesign: "RG-118", status: "Generated" },
      { newId: "BR-215", baseCategory: "Bracelets", sourceDesign: "BR-204", status: "Generated" },
      { newId: "NK-326", baseCategory: "Necklaces", sourceDesign: "New", status: "Pending sync" },
    ],
  },
  "vendor-sku-map": {
    columns: [
      { key: "style", header: "Style" },
      { key: "vendor", header: "Vendor" },
      { key: "vendorSku", header: "Vendor SKU" },
      { key: "model3d", header: "3D model" },
    ],
    rows: [
      { style: "RG-118", vendor: "A2", vendorSku: "A2-4471", model3d: "Yes" },
      { style: "BR-204", vendor: "A6", vendorSku: "A6-9102", model3d: "Yes" },
      { style: "NK-315", vendor: "WK1", vendorSku: "WK1-2208", model3d: "No" },
    ],
  },
  "cad-organization": {
    columns: [
      { key: "style", header: "Style" },
      { key: "vendorSku", header: "Vendor SKU" },
      { key: "cadFile", header: "CAD file" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { style: "NK-322", vendorSku: "A6-9144", cadFile: "nk322_v3.3dm", status: "Matched" },
      { style: "ER-409", vendorSku: "A4-5523", cadFile: "er409_v1.3dm", status: "Matched" },
      { style: "RG-135", vendorSku: "\u2014", cadFile: "\u2014", status: "Needs file" },
    ],
  },
  "change-log": {
    columns: [
      { key: "style", header: "Style" },
      { key: "field", header: "Field changed" },
      { key: "oldValue", header: "Old value" },
      { key: "newValue", header: "New value" },
      { key: "by", header: "By" },
      { key: "when", header: "When" },
    ],
    rows: [
      { style: "RG-118", field: "Tag price", oldValue: "$2,050", newValue: "$2,180", by: "Priya S.", when: "Dec 17" },
      { style: "BR-204", field: "Status", oldValue: "Draft", newValue: "Active", by: "Marcus T.", when: "Dec 16" },
      { style: "NK-301", field: "Category", oldValue: "Pendant", newValue: "Necklace", by: "Dana R.", when: "Dec 10" },
    ],
  },
  "style-graveyard": {
    columns: [
      { key: "style", header: "Style" },
      { key: "type", header: "Type" },
      { key: "deletedBy", header: "Deleted by" },
      { key: "deletedOn", header: "Deleted on" },
      { key: "reason", header: "Reason" },
    ],
    rows: [
      { style: "RG-087", type: "Parent", deletedBy: "Marcus T.", deletedOn: "Nov 18", reason: "Duplicate of RG-109" },
      { style: "BR-150", type: "Child", deletedBy: "Dana R.", deletedOn: "Nov 22", reason: "Discontinued metal option" },
    ],
  },
  "pricing-pipeline": {
    columns: [
      { key: "stage", header: "Stage" },
      { key: "styles", header: "Styles queued", align: "right" },
      { key: "avgDays", header: "Avg days in stage", align: "right" },
    ],
    rows: [
      { stage: "Open orders", styles: 12, avgDays: 1.2 },
      { stage: "$1 packets", styles: 8, avgDays: 2.5 },
      { stage: "Styles not covered", styles: 5, avgDays: 4.1 },
      { stage: "ERP hand-off", styles: 14, avgDays: 0.5 },
    ],
  },
  stylesp: {
    columns: [
      { key: "style", header: "Style" },
      { key: "variant", header: "Variant" },
      { key: "metal", header: "Metal" },
      { key: "size", header: "Size" },
      { key: "tag", header: "Tag price", align: "right" },
    ],
    rows: [
      { style: "RG-118", variant: "Standard", metal: "14K", size: "6", tag: "$2,180" },
      { style: "RG-118", variant: "Standard", metal: "18K", size: "6", tag: "$2,590" },
      { style: "BR-204", variant: "Standard", metal: "14K", size: "7in", tag: "$7,940" },
    ],
  },
  "style-cost": {
    columns: [
      { key: "style", header: "Style" },
      { key: "weightedCost", header: "Weighted cost", align: "right" },
      { key: "tag", header: "Tag price", align: "right" },
      { key: "margin", header: "Margin", align: "right" },
      { key: "unitsMoved", header: "Units moved", align: "right" },
    ],
    rows: [
      { style: "RG-118", weightedCost: "$1,526", tag: "$2,180", margin: "30%", unitsMoved: 14 },
      { style: "BR-204", weightedCost: "$5,558", tag: "$7,940", margin: "30%", unitsMoved: 6 },
      { style: "NK-315", weightedCost: "$6,384", tag: "$9,120", margin: "30%", unitsMoved: 3 },
    ],
  },
  "erp-upload": {
    columns: [
      { key: "batch", header: "Batch" },
      { key: "styles", header: "Styles", align: "right" },
      { key: "queued", header: "Queued" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { batch: "ERP-2026-12-18", styles: 24, queued: "Dec 18", status: "Downloaded" },
      { batch: "ERP-2026-12-15", styles: 19, queued: "Dec 15", status: "Downloaded" },
      { batch: "ERP-2026-12-20", styles: 11, queued: "Dec 20", status: "Pending" },
    ],
  },
  "individual-pricing": {
    columns: [
      { key: "style", header: "Style" },
      { key: "reason", header: "Reason" },
      { key: "price", header: "Price", align: "right" },
      { key: "setBy", header: "Set by" },
    ],
    rows: [
      { style: "RG-109", reason: "One-off custom engraving", price: "$980", setBy: "Priya S." },
      { style: "BR-150", reason: "Vintage filigree, hand-made", price: "$3,290", setBy: "Marcus T." },
    ],
  },
  "stone-cost-editor": {
    columns: [
      { key: "stone", header: "Stone" },
      { key: "shape", header: "Shape" },
      { key: "perCt", header: "$/ct", align: "right" },
      { key: "updated", header: "Updated" },
    ],
    rows: [
      { stone: "Round melee VS1", shape: "Round", perCt: "$410", updated: "Dec 15" },
      { stone: "Fancy yellow", shape: "Cushion", perCt: "$1,250", updated: "Dec 10" },
      { stone: "Natural sapphire", shape: "Oval", perCt: "$680", updated: "Dec 08" },
    ],
  },
  "findings-audit": {
    columns: [
      { key: "finding", header: "Finding (as typed)" },
      { key: "occurrences", header: "Occurrences", align: "right" },
      { key: "mappedTo", header: "Mapped to" },
    ],
    rows: [
      { finding: "lobster clasp 14k", occurrences: 212, mappedTo: "Lobster clasp \u2014 14K" },
      { finding: "Lobster Clasp, 14K", occurrences: 86, mappedTo: "Lobster clasp \u2014 14K" },
      { finding: "jump ring 18k 4mm", occurrences: 54, mappedTo: "Jump ring \u2014 18K 4mm" },
    ],
  },
  "combo-library": {
    columns: [
      { key: "combo", header: "Combo name" },
      { key: "websiteCode", header: "Website code" },
      { key: "slotQualities", header: "Slot qualities" },
    ],
    rows: [
      { combo: "Signature VS", websiteCode: "SIG-VS", slotQualities: "Center: VS1 \u00b7 Sides: VS2" },
      { combo: "Value SI", websiteCode: "VAL-SI", slotQualities: "Center: SI1 \u00b7 Sides: SI2" },
    ],
  },
  "vendor-settings": {
    columns: [
      { key: "vendor", header: "Vendor" },
      { key: "metalDuty", header: "Metal duty %", align: "right" },
      { key: "diamondDuty", header: "Diamond duty %", align: "right" },
      { key: "laborDuty", header: "Labor duty %", align: "right" },
    ],
    rows: [
      { vendor: "A2", metalDuty: 0, diamondDuty: 0, laborDuty: 0 },
      { vendor: "A4", metalDuty: 2.5, diamondDuty: 4, laborDuty: 2 },
      { vendor: "DM1", metalDuty: 0, diamondDuty: 0, laborDuty: 0 },
    ],
  },
  "price-history": {
    columns: [
      { key: "styleOrSku", header: "Style/SKU" },
      { key: "oldPrice", header: "Old price", align: "right" },
      { key: "newPrice", header: "New price", align: "right" },
      { key: "changed", header: "Changed" },
      { key: "by", header: "By" },
    ],
    rows: [
      { styleOrSku: "RG-118", oldPrice: "$2,050", newPrice: "$2,180", changed: "Dec 17", by: "Priya S." },
      { styleOrSku: "BR-204", oldPrice: "$7,600", newPrice: "$7,940", changed: "Dec 11", by: "Marcus T." },
      { styleOrSku: "NK-315", oldPrice: "$8,950", newPrice: "$9,120", changed: "Dec 05", by: "Dana R." },
    ],
  },
};
