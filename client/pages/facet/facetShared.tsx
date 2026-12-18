import { Link, useLocation } from "react-router-dom";
import type { ReactNode } from "react";

export const ACCENT = "#C8933E";
export const GOOD = "#3F7A4F";
export const BAD = "#A5493F";

export function money(n: number): string {
  const v = Number.isFinite(n) ? n : 0;
  const sign = v < 0 ? "-" : "";
  return (
    sign +
    "$" +
    Math.abs(v).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })
  );
}

export function buildSpark(values: number[], w: number, h: number, pad = 2) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const stepX = (w - pad * 2) / (values.length - 1 || 1);
  const pts = values.map((v, i) => [
    pad + i * stepX,
    pad + (h - pad * 2) * (1 - (v - min) / span),
  ]);
  const line = pts
    .map((p, i) => (i === 0 ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1))
    .join(" ");
  const area =
    line +
    ` L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
  return { line, area };
}

// ---------- Icons ----------
export const Icon = {
  overview: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
  ),
  production: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></svg>
  ),
  inventory: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
  ),
  catalog: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></svg>
  ),
  quotes: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
  ),
  clients: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  settings: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
  ),
  search: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A867E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
  ),
  bell: (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#4A4740" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
  ),
  exportIcon: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
  ),
  plus: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
  ),
  plusSmall: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
  ),
  chevronRight: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
  ),
  back: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
  ),
  trash: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
  ),
  save: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" /><polyline points="17 21 17 13 7 13 7 21" /><polyline points="7 3 7 8 15 8" /></svg>
  ),
  clientsSmall: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4A4740" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
  ),
  quotesSmall: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4A4740" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
  ),
  invSmall: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4A4740" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
  ),
  ordersSmall: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4A4740" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
  ),
  alertSmall: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#A5493F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
  ),
};

export function trendArrow(color: string, transform: string) {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform }}>
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

export function activityIcon(type: "check" | "alert" | "approve" | "sync", color: string) {
  switch (type) {
    case "check":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="8 12 11 15 16 9" /></svg>
      );
    case "alert":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
      );
    case "approve":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
      );
    case "sync":
      return (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" /></svg>
      );
  }
}

export const CATALOG_ICON_TYPE = [
  "ringSolitaire",
  "ringStack",
  "ringSignet",
  "braceletTennis",
  "braceletBeads",
  "necklacePendant",
  "necklaceChain",
  "earringDrop",
  "earringHoop",
] as const;
export type CatalogIconType = (typeof CATALOG_ICON_TYPE)[number];

export function CatalogDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="facetGoldMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3D6" />
          <stop offset="35%" stopColor="#E8B968" />
          <stop offset="68%" stopColor="#B8862F" />
          <stop offset="100%" stopColor="#7A5A1E" />
        </linearGradient>
        <radialGradient id="facetDiamondGem" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#F3F1EC" />
          <stop offset="80%" stopColor="#CFCBC0" />
          <stop offset="100%" stopColor="#A39C8C" />
        </radialGradient>
        <radialGradient id="facetSapphireGem" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#9BB3DD" />
          <stop offset="45%" stopColor="#4A6FA8" />
          <stop offset="100%" stopColor="#20355C" />
        </radialGradient>
        <radialGradient id="facetEmeraldGem" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#9FD6AE" />
          <stop offset="45%" stopColor="#4E9361" />
          <stop offset="100%" stopColor="#235030" />
        </radialGradient>
        <radialGradient id="facetPearlGem" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFFCF4" />
          <stop offset="55%" stopColor="#EFE3C8" />
          <stop offset="100%" stopColor="#C9B789" />
        </radialGradient>
        <filter id="facetSoftShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="1.6" floodColor="#000000" floodOpacity="0.22" />
        </filter>
      </defs>
    </svg>
  );
}

export function CatalogIcon({ icon, gem }: { icon: CatalogIconType; gem: string }) {
  switch (icon) {
    case "ringSolitaire":
      return (
        <svg width="56" height="56" viewBox="0 0 56 56"><ellipse cx="28" cy="48" rx="16" ry="3" fill="#000000" opacity="0.10" /><circle cx="28" cy="36" r="13" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="5" /><path d="M28 10 L35 21 L28 28 L21 21 Z" fill={gem} stroke="#5A4A33" strokeWidth="1" filter="url(#facetSoftShadow)" /><path d="M21 21 L28 10 L35 21 M28 10 L28 28" fill="none" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.5" /><path d="M25 15 L27 18 L24 19 Z" fill="#FFFFFF" opacity="0.85" /></svg>
      );
    case "ringStack":
      return (
        <svg width="56" height="56" viewBox="0 0 56 56"><ellipse cx="28" cy="48" rx="17" ry="3" fill="#000000" opacity="0.10" /><ellipse cx="28" cy="24" rx="15" ry="5" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="3.5" /><ellipse cx="28" cy="32" rx="15" ry="5" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="3.5" /><ellipse cx="28" cy="40" rx="15" ry="5" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="3.5" /></svg>
      );
    case "ringSignet":
      return (
        <svg width="56" height="56" viewBox="0 0 56 56"><ellipse cx="28" cy="48" rx="16" ry="3" fill="#000000" opacity="0.10" /><circle cx="28" cy="36" r="12" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="5" /><rect x="18" y="12" width="20" height="14" rx="2.5" fill="url(#facetGoldMetal)" stroke="#5A4A33" strokeWidth="0.8" filter="url(#facetSoftShadow)" /><rect x="21" y="15" width="14" height="8" rx="1" fill="none" stroke="#5A4A33" strokeWidth="0.6" opacity="0.5" /></svg>
      );
    case "braceletTennis":
      return (
        <svg width="64" height="52" viewBox="0 0 64 52"><ellipse cx="32" cy="46" rx="22" ry="3" fill="#000000" opacity="0.10" /><ellipse cx="32" cy="28" rx="24" ry="15" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="4" /><circle cx="14" cy="14" r="3.2" fill={gem} stroke="#5A4A33" strokeWidth="0.6" /><circle cx="23" cy="8" r="3.2" fill={gem} stroke="#5A4A33" strokeWidth="0.6" /><circle cx="33" cy="6" r="3.2" fill={gem} stroke="#5A4A33" strokeWidth="0.6" /><circle cx="43" cy="8" r="3.2" fill={gem} stroke="#5A4A33" strokeWidth="0.6" /><circle cx="51" cy="14" r="3.2" fill={gem} stroke="#5A4A33" strokeWidth="0.6" /><path d="M12 12 L15 15 M21 7 L24 9 M31 5 L34 7 M41 7 L44 9" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.6" /></svg>
      );
    case "braceletBeads":
      return (
        <svg width="64" height="52" viewBox="0 0 64 52"><ellipse cx="32" cy="46" rx="22" ry="3" fill="#000000" opacity="0.10" /><ellipse cx="32" cy="28" rx="24" ry="15" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="2" opacity="0.55" /><circle cx="12" cy="15" r="5" fill={gem} stroke="#5A4A33" strokeWidth="0.8" /><circle cx="23" cy="8" r="5" fill={gem} stroke="#5A4A33" strokeWidth="0.8" /><circle cx="35" cy="6" r="5" fill={gem} stroke="#5A4A33" strokeWidth="0.8" /><circle cx="47" cy="10" r="5" fill={gem} stroke="#5A4A33" strokeWidth="0.8" /><path d="M10 13 L12 15 M21 6 L23 8 M33 4 L35 6" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.7" /></svg>
      );
    case "necklacePendant":
      return (
        <svg width="56" height="60" viewBox="0 0 56 60"><ellipse cx="28" cy="56" rx="16" ry="3" fill="#000000" opacity="0.08" /><path d="M6 6 C6 30, 20 34, 28 34 C36 34, 50 30, 50 6" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="2" /><path d="M28 34 L35 44 L28 52 L21 44 Z" fill={gem} stroke="#5A4A33" strokeWidth="1" filter="url(#facetSoftShadow)" /><path d="M25 40 L27 43 L24 44 Z" fill="#FFFFFF" opacity="0.85" /></svg>
      );
    case "necklaceChain":
      return (
        <svg width="56" height="60" viewBox="0 0 56 60"><ellipse cx="28" cy="40" rx="18" ry="3" fill="#000000" opacity="0.08" /><path d="M6 6 C6 30, 20 34, 28 34 C36 34, 50 30, 50 6" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="2.2" /><path d="M10 7 C10 26, 20 30, 28 30 C36 30, 46 26, 46 7" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="1.2" opacity="0.6" /></svg>
      );
    case "earringDrop":
      return (
        <svg width="56" height="56" viewBox="0 0 56 56"><ellipse cx="28" cy="52" rx="18" ry="3" fill="#000000" opacity="0.08" /><circle cx="18" cy="10" r="3" fill="url(#facetGoldMetal)" /><line x1="18" y1="13" x2="18" y2="24" stroke="url(#facetGoldMetal)" strokeWidth="1.6" /><path d="M11 24 L18 24 L25 24 L18 36 Z" fill={gem} stroke="#5A4A33" strokeWidth="1" filter="url(#facetSoftShadow)" /><circle cx="38" cy="10" r="3" fill="url(#facetGoldMetal)" /><line x1="38" y1="13" x2="38" y2="24" stroke="url(#facetGoldMetal)" strokeWidth="1.6" /><path d="M31 24 L38 24 L45 24 L38 36 Z" fill={gem} stroke="#5A4A33" strokeWidth="1" filter="url(#facetSoftShadow)" /><path d="M15 27 L17 29 L14 30 Z M35 27 L37 29 L34 30 Z" fill="#FFFFFF" opacity="0.85" /></svg>
      );
    case "earringHoop":
      return (
        <svg width="56" height="56" viewBox="0 0 56 56"><ellipse cx="28" cy="48" rx="18" ry="3" fill="#000000" opacity="0.08" /><circle cx="18" cy="26" r="12" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="3.4" /><circle cx="38" cy="26" r="12" fill="none" stroke="url(#facetGoldMetal)" strokeWidth="3.4" /></svg>
      );
  }
}

// ---------- Nav / Shell ----------
const NAV_ITEMS = [
  { route: "/facet", label: "Overview", icon: Icon.overview },
  { route: "/facet/production", label: "Production", icon: Icon.production },
  { route: "/facet/inventory", label: "Inventory", icon: Icon.inventory },
  { route: "/facet/catalog", label: "Catalog", icon: Icon.catalog },
  { route: "/facet/quotes", label: "Quotes", icon: Icon.quotes },
  { route: "/facet/clients", label: "Clients", icon: Icon.clients },
];

function FacetSidebar() {
  const location = useLocation();
  return (
    <aside style={{ flex: "0 1 264px", minWidth: 240, boxSizing: "border-box", background: "#17171A", color: "#E9E7E2", padding: "26px 20px", display: "flex", flexDirection: "column", gap: 30 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, color: "#17171A", flexShrink: 0 }}>F</div>
        <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: "0.01em" }}>Facet</span>
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.route;
          return (
            <Link
              key={item.route}
              to={item.route}
              className="facet-navitem"
              style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8,
                background: active ? "rgba(255,255,255,0.08)" : undefined,
                color: active ? "#FFFFFF" : "#C9C6C0",
                textDecoration: "none", fontSize: 14, fontWeight: active ? 600 : 500,
              }}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", flexDirection: "column", gap: 10 }}>
        <a href="#" className="facet-navitem" style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 8, color: "#C9C6C0", textDecoration: "none", fontSize: 14, fontWeight: 500 }}>
          {Icon.settings}Settings
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 12px" }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#2B2A27", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, color: "#E9E7E2", flexShrink: 0 }}>PS</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#FFFFFF", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Priya Shah</div>
            <div style={{ fontSize: 11, color: "#8A867E" }}>Operations Lead</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function FacetShell({
  title,
  headerRight,
  rangeHtml,
  backLink,
  children,
}: {
  title?: string;
  headerRight?: ReactNode;
  rangeHtml?: ReactNode;
  backLink?: { to: string; label: string };
  children: ReactNode;
}) {
  return (
    <div style={{ width: "100%", minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "#F6F5F1", fontFamily: "Inter,system-ui,-apple-system,sans-serif", color: "#1C1B1A" }}>
      <FacetSidebar />
      <div style={{ flex: "999 1 640px", minWidth: 0, display: "flex", flexDirection: "column" }}>
        <header style={{ minHeight: 72, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap", padding: "14px 32px", borderBottom: "1px solid #E7E4DD", background: "#FFFFFF" }}>
          {backLink ? (
            <Link to={backLink.to} className="facet-link" style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, fontWeight: 600 }}>
              {Icon.back}
              {backLink.label}
            </Link>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F6F5F1", border: "1px solid #E7E4DD", borderRadius: 9, padding: "8px 12px", minWidth: 220, maxWidth: 340, flex: "1 1 220px" }}>
              {Icon.search}
              <span style={{ fontSize: 13, color: "#8A867E" }}>Search orders, clients, SKUs…</span>
            </div>
          )}
          {!backLink && (
            <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
              {rangeHtml}
              <div style={{ position: "relative" }}>
                {Icon.bell}
                <div style={{ position: "absolute", top: -3, right: -4, width: 15, height: 15, borderRadius: "50%", background: ACCENT, color: "#17171A", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>3</div>
              </div>
            </div>
          )}
        </header>
        {children}
      </div>
    </div>
  );
}

export function Badge({ bg, fg, label }: { bg: string; fg: string; label: string | number }) {
  return (
    <span style={{ background: bg, color: fg, fontSize: 11, fontWeight: 600, padding: "4px 9px", borderRadius: 99, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

export function TabPill({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="facet-tab"
      style={{
        border: `1px solid ${active ? "#17171A" : "#E7E4DD"}`,
        cursor: "pointer", display: "flex", alignItems: "center", gap: 7, padding: "8px 14px",
        borderRadius: 99, fontSize: 12.5, fontWeight: 600,
        background: active ? "#17171A" : "#FFFFFF", color: active ? "#FFFFFF" : "#4A4740",
      }}
    >
      {label}
      <span style={{ background: active ? "rgba(255,255,255,0.18)" : "#F0EEE8", color: active ? "#FFFFFF" : "#6B6862", fontSize: 10.5, fontWeight: 700, padding: "1px 6px", borderRadius: 99 }}>
        {count}
      </span>
    </button>
  );
}

export const fcTableStyles = `
  .facet-link { color: #6B6862; text-decoration: none; transition: color 150ms ease; }
  .facet-link:hover { color: #1C1B1A; }
  .facet-navitem { transition: background 150ms ease; }
  .facet-navitem:hover { background: rgba(255,255,255,0.06); }
  .facet-tab { transition: background 150ms ease, color 150ms ease; }
  .facet-tab:hover { background: #F0EEE8; }
  .facet-rangebtn { transition: background 150ms ease, color 150ms ease; }
  .facet-rangebtn:hover { background: #F0EEE8; }
  .facet-card { transition: box-shadow 180ms ease, transform 180ms ease; }
  .facet-card:hover { box-shadow: 0 6px 20px rgba(23,23,26,0.08); transform: translateY(-1px); }
  .facet-catalogcard { transition: border-color .15s; }
  .facet-catalogcard:hover { border-color: #D9D5CC; box-shadow: 0 1px 2px rgba(0,0,0,0.04); }
  .facet-table { border-collapse: separate; border-spacing: 0; overflow: clip; width: 100%; }
  .facet-table th { font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: #8A867E; text-align: left; padding: 0 14px 10px; border-bottom: 1px solid #E7E4DD; }
  .facet-table td { font-size: 13px; color: #1C1B1A; padding: 12px 14px; border-bottom: 1px solid #F0EEE8; }
  .facet-table tbody tr:last-child td { border-bottom: none; }
  .facet-table tbody tr td { transition: background 120ms ease; }
  .facet-table tbody tr:hover td { background: #FBFAF7; }
  .facet-field { display: flex; flex-direction: column; gap: 5px; }
  .facet-field label { font-size: 11.5px; font-weight: 600; color: #6B6862; }
  .facet-input, .facet-select {
    font-family: inherit; font-size: 13px; border: 1px solid #E7E4DD; border-radius: 7px;
    padding: 8px 10px; background: #FFFFFF; color: #1C1B1A; width: 100%; box-sizing: border-box;
  }
  .facet-input:focus, .facet-select:focus { outline: 2px solid #C8933E33; border-color: #C8933E; }
  .facet-suggest:hover { text-decoration: underline; }
  .facet-row { background: #FBFAF7; border: 1px solid #E7E4DD; border-radius: 9px; padding: 14px; position: relative; }
  .facet-rm { position: absolute; top: 10px; right: 10px; background: none; border: none; color: #8A867E; cursor: pointer; padding: 2px; border-radius: 5px; line-height: 0; }
  .facet-rm:hover { background: #F0EEE8; color: #A5493F; }
  .facet-addbtn { display: flex; align-items: center; gap: 6px; background: none; border: 1px dashed #D9D5CC; border-radius: 8px; padding: 9px 12px; font-size: 12.5px; font-weight: 600; color: #6B6862; cursor: pointer; justify-content: center; width: 100%; }
  .facet-addbtn:hover { border-color: #C8933E; color: #1C1B1A; }
  .facet-savebtn:hover { filter: brightness(1.06); transform: translateY(-1px); }
`;

export function FacetStyleTag() {
  return <style>{fcTableStyles}</style>;
}
