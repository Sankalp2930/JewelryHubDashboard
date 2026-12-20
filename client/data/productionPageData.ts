import type { DataTableColumn } from "@/components/dashboard/DataTablePage";

export interface PageTableData {
  columns: DataTableColumn[];
  rows: Record<string, string | number>[];
}

export const productionPageData: Record<string, PageTableData> = {
  "lab-repair-tracking": {
    columns: [
      { key: "packet", header: "Packet #" },
      { key: "style", header: "Style" },
      { key: "reason", header: "Reason" },
      { key: "sentTo", header: "Sent to" },
      { key: "outSince", header: "Out since" },
      { key: "expected", header: "Expected back" },
    ],
    rows: [
      { packet: "PK-55812", style: "RG-118", reason: "GIA certification", sentTo: "GIA New York", outSince: "Dec 03", expected: "Jan 02" },
      { packet: "PK-55790", style: "BR-204", reason: "Prong repair", sentTo: "Workshop 2", outSince: "Dec 10", expected: "Dec 22" },
      { packet: "PK-55771", style: "NK-315", reason: "IGI certification", sentTo: "IGI Antwerp", outSince: "Nov 28", expected: "Dec 30" },
      { packet: "PK-55804", style: "ER-412", reason: "Resize + polish", sentTo: "Workshop 1", outSince: "Dec 14", expected: "Dec 21" },
    ],
  },
  "at-the-contractor": {
    columns: [
      { key: "packet", header: "Packet #" },
      { key: "style", header: "Style" },
      { key: "contractor", header: "Contractor" },
      { key: "stage", header: "Stage" },
      { key: "sent", header: "Sent" },
      { key: "due", header: "Due" },
    ],
    rows: [
      { packet: "PK-55820", style: "BR-211", contractor: "A2", stage: "Casting", sent: "Dec 15", due: "Dec 23" },
      { packet: "PK-55822", style: "NK-322", contractor: "WK1", stage: "Stone setting", sent: "Dec 16", due: "Dec 24" },
      { packet: "PK-55809", style: "RG-124", contractor: "A6", stage: "Polishing", sent: "Dec 12", due: "Dec 20" },
      { packet: "PK-55815", style: "ER-407", contractor: "A4", stage: "Casting", sent: "Dec 14", due: "Dec 22" },
    ],
  },
  "closed-orders": {
    columns: [
      { key: "order", header: "Order #" },
      { key: "style", header: "Style" },
      { key: "customer", header: "Customer" },
      { key: "outcome", header: "Outcome" },
      { key: "closed", header: "Closed" },
    ],
    rows: [
      { order: "OR-4701", style: "RG-109", customer: "Harcourt & Vale", outcome: "Delivered", closed: "Dec 11" },
      { order: "OR-4688", style: "BR-198", customer: "Castellan & Fox", outcome: "Delivered", closed: "Dec 09" },
      { order: "OR-4672", style: "NK-301", customer: "Solstice Fine Jewelry", outcome: "Cancelled", closed: "Dec 05" },
      { order: "OR-4659", style: "ER-407", customer: "Meridian Jewelers", outcome: "Delivered (ultra rush)", closed: "Dec 02" },
    ],
  },
  reord: {
    columns: [
      { key: "style", header: "Style" },
      { key: "onHand", header: "On hand", align: "right" },
      { key: "minimum", header: "Minimum", align: "right" },
      { key: "toMake", header: "To make", align: "right" },
      { key: "diamondsNeeded", header: "Diamonds needed" },
    ],
    rows: [
      { style: "RG-118", onHand: 6, minimum: 12, toMake: 6, diamondsNeeded: "6 \u00d7 0.50ct round" },
      { style: "BR-204", onHand: 2, minimum: 8, toMake: 6, diamondsNeeded: "72 \u00d7 0.05ct round" },
      { style: "ER-412", onHand: 9, minimum: 10, toMake: 1, diamondsNeeded: "14 \u00d7 0.03ct round" },
      { style: "NK-315", onHand: 1, minimum: 6, toMake: 5, diamondsNeeded: "25 \u00d7 0.08ct baguette" },
    ],
  },
  "stone-lot-reorder": {
    columns: [
      { key: "lot", header: "Stone lot" },
      { key: "onHand", header: "On hand (bags)", align: "right" },
      { key: "minimum", header: "Minimum (bags)", align: "right" },
      { key: "bagsToOrder", header: "Bags to order", align: "right" },
      { key: "looseNeeded", header: "Loose stones needed" },
    ],
    rows: [
      { lot: "1.2mm round, VS1", onHand: 3, minimum: 8, bagsToOrder: 5, looseNeeded: "250 pcs" },
      { lot: "Oval sapphire 6x4", onHand: 1, minimum: 4, bagsToOrder: 3, looseNeeded: "30 pcs" },
      { lot: "Princess CZ 3mm", onHand: 6, minimum: 6, bagsToOrder: 0, looseNeeded: "\u2014" },
      { lot: "Emerald 5x3 oval", onHand: 2, minimum: 5, bagsToOrder: 3, looseNeeded: "18 pcs" },
    ],
  },
  "metal-reorder": {
    columns: [
      { key: "metal", header: "Metal" },
      { key: "onHand", header: "On hand", align: "right" },
      { key: "minimum", header: "Minimum", align: "right" },
      { key: "suggested", header: "Suggested qty", align: "right" },
      { key: "unit", header: "Unit" },
    ],
    rows: [
      { metal: "14k yellow gold wire", onHand: 22, minimum: 40, suggested: 20, unit: "oz" },
      { metal: "18k white gold sheet", onHand: 31, minimum: 50, suggested: 20, unit: "oz" },
      { metal: "Platinum 950 wire", onHand: 6, minimum: 12, suggested: 8, unit: "oz" },
      { metal: "Sterling silver grain", onHand: 140, minimum: 80, suggested: 0, unit: "oz" },
    ],
  },
  "over-ordered": {
    columns: [
      { key: "style", header: "Style" },
      { key: "effectiveStock", header: "Effective stock", align: "right" },
      { key: "openOrders", header: "Open orders", align: "right" },
      { key: "minimum", header: "Minimum", align: "right" },
      { key: "excess", header: "Excess", align: "right" },
    ],
    rows: [
      { style: "RG-131", effectiveStock: 18, openOrders: 4, minimum: 15, excess: 7 },
      { style: "NK-322", effectiveStock: 9, openOrders: 2, minimum: 8, excess: 3 },
      { style: "ER-407", effectiveStock: 22, openOrders: 1, minimum: 20, excess: 3 },
    ],
  },
  "over-ordered-bags": {
    columns: [
      { key: "lot", header: "Stone lot" },
      { key: "openPOs", header: "Open Extra Bags POs", align: "right" },
      { key: "minimum", header: "Minimum", align: "right" },
      { key: "excessBags", header: "Excess bags", align: "right" },
    ],
    rows: [
      { lot: "Princess CZ 3mm", openPOs: 9, minimum: 6, excessBags: 3 },
      { lot: "Round CZ 2mm", openPOs: 14, minimum: 10, excessBags: 4 },
      { lot: "Oval CZ 5x3", openPOs: 5, minimum: 4, excessBags: 1 },
    ],
  },
  "jewelry-certificates": {
    columns: [
      { key: "certificate", header: "Certificate #" },
      { key: "packet", header: "Packet #" },
      { key: "style", header: "Style" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { certificate: "GIA-2240199831", packet: "PK-55690", style: "RG-118", status: "In stock" },
      { certificate: "IGI-LG719042", packet: "PK-55701", style: "ER-412", status: "Ship" },
      { certificate: "GIA-6221184450", packet: "PK-55714", style: "NK-315", status: "In stock" },
      { certificate: "GIA-2209981102", packet: "PK-55602", style: "BR-204", status: "Get rid of" },
    ],
  },
  retagging: {
    columns: [
      { key: "packet", header: "Packet #" },
      { key: "style", header: "Style" },
      { key: "oldTag", header: "Old tag", align: "right" },
      { key: "newTag", header: "New tag", align: "right" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { packet: "PK-55640", style: "RG-109", oldTag: "$980", newTag: "$1,045", status: "To retag" },
      { packet: "PK-55651", style: "BR-198", oldTag: "$4,050", newTag: "$3,890", status: "Waiting on ERP" },
      { packet: "PK-55662", style: "NK-301", oldTag: "$3,480", newTag: "$3,600", status: "Done" },
    ],
  },
  "sample-line": {
    columns: [
      { key: "samp", header: "SAMP #" },
      { key: "style", header: "Style" },
      { key: "hasMinimum", header: "Minimum set?" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { samp: "SAMP-2201", style: "RG-124", hasMinimum: "Yes", status: "Covered" },
      { samp: "SAMP-2198", style: "ER-407", hasMinimum: "No", status: "Needs ordering" },
      { samp: "SAMP-2190", style: "NK-322", hasMinimum: "Yes", status: "Needs ordering" },
    ],
  },
  "cz-mapping": {
    columns: [
      { key: "czStyle", header: "CZ style" },
      { key: "baseCode", header: "Base code" },
      { key: "matchedParent", header: "Matched parent" },
      { key: "confidence", header: "Confidence" },
    ],
    rows: [
      { czStyle: "CZ-RG-118", baseCode: "RG118", matchedParent: "RG-118", confidence: "High" },
      { czStyle: "CZ-BR-204", baseCode: "BR204A", matchedParent: "BR-204", confidence: "High" },
      { czStyle: "CZ-NK-390", baseCode: "NK390", matchedParent: "\u2014", confidence: "No match" },
    ],
  },
  "auto-po": {
    columns: [
      { key: "po", header: "PO #" },
      { key: "vendor", header: "Vendor" },
      { key: "style", header: "Style" },
      { key: "qty", header: "Qty", align: "right" },
      { key: "status", header: "Status" },
    ],
    rows: [
      { po: "APO-9931", vendor: "A2", style: "RG-118", qty: 6, status: "Sent" },
      { po: "APO-9928", vendor: "WK1", style: "BR-211", qty: 4, status: "Acknowledged" },
      { po: "APO-9920", vendor: "A6", style: "NK-315", qty: 3, status: "Draft" },
    ],
  },
  "stamping-rules": {
    columns: [
      { key: "customer", header: "Customer" },
      { key: "stampText", header: "Stamp text" },
      { key: "location", header: "Location" },
      { key: "appliesTo", header: "Applies to" },
    ],
    rows: [
      { customer: "Meridian Jewelers", stampText: "14K MJ", location: "Inside shank", appliesTo: "All rings" },
      { customer: "Harcourt & Vale", stampText: "750 H&V", location: "Clasp", appliesTo: "Bracelets, necklaces" },
      { customer: "Default", stampText: "Karat only", location: "Inside shank", appliesTo: "Everything else" },
    ],
  },
  "k5-shipment": {
    columns: [
      { key: "lineType", header: "Line type" },
      { key: "style", header: "Style" },
      { key: "qty", header: "Qty", align: "right" },
      { key: "shipDay", header: "Ship day" },
    ],
    rows: [
      { lineType: "Stock", style: "RG-118", qty: 4, shipDay: "Monday" },
      { lineType: "PD", style: "ER-412", qty: 2, shipDay: "Monday" },
      { lineType: "Customer order", style: "NK-315", qty: 1, shipDay: "Friday" },
      { lineType: "Preorder", style: "BR-211", qty: 3, shipDay: "Monday" },
    ],
  },
  sopo: {
    columns: [
      { key: "po", header: "PO #" },
      { key: "style", header: "Style" },
      { key: "vendor", header: "Vendor" },
      { key: "qcStage", header: "QC stage" },
      { key: "due", header: "Due" },
    ],
    rows: [
      { po: "PO-7731", style: "RG-118", vendor: "A2", qcStage: "Pending inspection", due: "Dec 22" },
      { po: "PO-7728", style: "BR-204", vendor: "WK1", qcStage: "In QC", due: "Dec 21" },
      { po: "PO-7719", style: "NK-315", vendor: "A6", qcStage: "Passed", due: "Dec 20" },
    ],
  },
  "invoice-parser": {
    columns: [
      { key: "invoice", header: "Invoice #" },
      { key: "vendor", header: "Vendor" },
      { key: "po", header: "PO" },
      { key: "style", header: "Style" },
      { key: "matched", header: "Matched" },
    ],
    rows: [
      { invoice: "KS-88213", vendor: "A6", po: "PO-7719", style: "NK-315", matched: "Yes" },
      { invoice: "KS-88190", vendor: "A2", po: "PO-7731", style: "RG-118", matched: "Yes" },
      { invoice: "KS-88177", vendor: "A9", po: "PO-7702", style: "\u2014", matched: "No match" },
    ],
  },
};
