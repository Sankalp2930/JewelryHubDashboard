// Fictional vendor-pricing engine for the Facet quote calculator prototype.
// Ported from the Facet design-canvas artifact; not connected to any real
// pricing logic used elsewhere in this app.

export const GRAMS_PER_OZT = 31.10348;
export const KARAT_PURITY: Record<string, number> = { "14K": 0.585, "18K": 0.75, PT: 0.95 };
export const DEFAULT_MARKUP: Record<string, number> = { lab: 45, natural: 30 };
export const COLOR_QUALITY_CODES: Record<string, number> = { "CB+1": 1, T3: 1, EME: 1 };
export const METAL_MULTIPLIER: Record<string, number> = { "14K": 1, "18K": 1.19, PT: 1.65 };
export const TAG_ENDINGS: Record<string, [number, number]> = { natural: [40, 90], lab: [35, 85] };
export const TAG_MULTIPLIER = 2.35;
export const ALT_ROUND_THRESHOLD = 1899;
export const ALT_ROUND_MOD = 7;
export const DOMESTIC_SURCHARGE_PER_GRAM = 3.8;
export const VENDOR_LABELS: Record<string, string> = {
  a2: "A2", a6: "A6", a6v: "A6V", a4: "A4", a9: "A9", wk1: "WK1",
  a2wk: "A2+WK1", a6wk: "A6+WK1", a7: "A7", a5: "A5", a3: "A3", dm1: "DM1",
};

export interface StoneLine {
  id: number;
  origin: string;
  type: string;
  quality: string;
  shape: string;
  settingType: string;
  count: number | string;
  avgWeight: number | string;
  rate: number | string;
}

export interface ResolvedStone extends Omit<StoneLine, "count" | "avgWeight" | "rate"> {
  count: number;
  avgWeight: number;
  rate: number;
  amount: number;
}

export interface FindingLine {
  id: number;
  label: string;
  cost: number | string;
}

export function money(n: number): string {
  const v = Number.isFinite(n) ? n : 0;
  const sign = v < 0 ? "-" : "";
  return sign + "$" + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export function resolveSuggestedMarkup(origin: string, stones: ResolvedStone[], category: string): number {
  const o = String(origin || "").toLowerCase();
  const cat = String(category || "").trim().toLowerCase();
  if (o === "lab" && /^studs?$/.test(cat)) return 30;
  if (o !== "lab") {
    const hasColor = stones.some((s) => {
      const type = String(s.type || "").toLowerCase();
      const isColor = (type !== "" && type !== "diamond") || !!COLOR_QUALITY_CODES[String(s.quality || "").toUpperCase()];
      const stoneOrigin = String(s.origin || origin || "").toLowerCase();
      return isColor && stoneOrigin !== "lab";
    });
    if (hasColor) return 36;
    const hasLargeRound = stones.some((s) => {
      const stoneOrigin = String(s.origin || origin || "").toLowerCase();
      return String(s.shape || "").toLowerCase() === "rd" && (parseFloat(String(s.avgWeight)) || 0) > 0.2 && stoneOrigin !== "lab";
    });
    if (hasLargeRound) return 20;
  }
  return DEFAULT_MARKUP[o] != null ? DEFAULT_MARKUP[o] : DEFAULT_MARKUP.natural;
}

export function roundToTagEnding(rawValue: number, origin: string, useAltRounding: boolean): number {
  const b = Math.round(rawValue);
  const o = String(origin || "").toLowerCase();
  if (useAltRounding && o !== "natural" && b <= ALT_ROUND_THRESHOLD) {
    return Math.max(ALT_ROUND_MOD, Math.round((b - ALT_ROUND_MOD) / 10) * 10 + ALT_ROUND_MOD);
  }
  const pair = TAG_ENDINGS[o] || TAG_ENDINGS.natural;
  const lowOffset = pair[0], highOffset = pair[1];
  const baseHundred = Math.floor(b / 100) * 100;
  const candidates = baseHundred >= 100 ? [baseHundred - 100 + highOffset, baseHundred + lowOffset, baseHundred + highOffset] : [baseHundred + lowOffset, baseHundred + highOffset];
  return candidates.reduce((best, c) => (Math.abs(b - c) <= Math.abs(b - best) ? c : best));
}

export function sharedLocalSettingFee(stones: ResolvedStone[], category: string): number {
  let settingFee = 0;
  stones.forEach((s) => {
    const count = s.count, avgWeight = s.avgWeight;
    const shape = (s.shape || "").toLowerCase();
    const st = (s.settingType || "").toLowerCase();
    if (avgWeight <= 0) {
      // no fee
    } else if (category === "ring") {
      if (count === 1) {
        settingFee += ["rd", "ov", "pr"].indexOf(shape) !== -1
          ? (avgWeight < 3 ? 14 : 14 + Math.floor(avgWeight - 2) * 2.2)
          : (avgWeight < 3 ? 16 : 16 + Math.floor(avgWeight - 2) * 2.2);
      } else if (st === "prong") {
        settingFee += avgWeight > 0.75 ? 28 : avgWeight <= 0.2 ? 0.9 * count : avgWeight <= 0.3 ? 1.15 * count : avgWeight <= 0.4 ? 1.4 * count : 2.3 * count;
      } else {
        settingFee += st === "claw" ? 11.5 : st === "bezel" ? 2.8 * count : st === "channel" ? 4 * count : st === "pave" ? 5.2 * count : 0;
      }
    } else if (["earring", "pendant"].indexOf(category) !== -1) {
      if (st === "claw" && category === "earring") settingFee += 17;
      else if (["bezel", "channel", "pave"].indexOf(st) !== -1) settingFee += st === "bezel" ? 2.8 * count : st === "channel" ? 4 * count : st === "pave" ? 5.2 * count : 0;
      else if (["pr", "em"].indexOf(shape) !== -1) settingFee += avgWeight < 3 ? 10.5 : 10.5 + Math.floor(avgWeight - 2) * 2.2;
      else if (["rd", "ov", "ps"].indexOf(shape) !== -1) settingFee += avgWeight < 3 ? 9.2 : 9.2 + Math.floor(avgWeight - 2) * 2.2;
    } else if (["bracelet", "necklace"].indexOf(category) !== -1) {
      if (category === "bracelet" && ["ov", "em", "rad"].indexOf(shape) !== -1) settingFee += 3.4 * count;
      else if (["bezel", "channel", "pave"].indexOf(st) !== -1) settingFee += st === "bezel" ? 2.8 * count : st === "channel" ? 4 * count : st === "pave" ? 5.2 * count : 0;
      else if (shape === "rd" && st === "prong") settingFee += avgWeight <= 0.2 ? 0.9 * count : avgWeight <= 0.3 ? 1.15 * count : avgWeight <= 0.4 ? 1.4 * count : 2.3 * count;
    } else if (category === "hoop earring") {
      if (["bezel", "channel", "pave"].indexOf(st) !== -1) settingFee += st === "bezel" ? 2.8 * count : st === "channel" ? 4 * count : st === "pave" ? 5.2 * count : 0;
      else if (shape === "rd" && st === "prong") settingFee += avgWeight <= 0.2 ? 1.15 * count : avgWeight <= 0.3 ? 1.4 * count : avgWeight <= 0.4 ? 1.7 * count : 2.3 * count;
    }
  });
  return settingFee;
}

export function sharedLocalStoneFee(stones: ResolvedStone[]): number {
  let stoneFee = 0;
  stones.forEach((s) => { stoneFee += s.avgWeight * s.count + s.amount * 0.012; });
  return stoneFee;
}

export interface VendorFeesResult {
  castingFee: number;
  domesticSurchargeFee: number;
  rhodiumFee: number;
  settingFee: number;
  stoneFee: number;
  metalLossFee: number;
  vendorFeesTotal: number;
  unavailable: boolean;
}

export function vendorFees(
  vendor: string,
  category: string,
  isPlatinum: boolean,
  grams: number,
  stones: ResolvedStone[],
  origin: string,
  goldType: string,
  metalRate: number,
  cadType?: string,
  cfpType?: string,
): VendorFeesResult {
  let castingFee = 0, domesticSurchargeFee = 0, rhodiumFee = 0, settingFee = 0, stoneFee = 0, metalLossFee = 0, unavailable = false;

  if (vendor === "a2") {
    if (isPlatinum) {
      castingFee = (category === "earring" ? 10 : 8) * grams;
    } else {
      const table: Record<string, [number, number]> = { ring: [2.8, 7], pendant: [2.8, 7], earring: [3.4, 7], bracelet: [5.6, 14], bangle: [5.6, 14], necklace: [5.6, 11] };
      const pair = table[category] || [0, 0];
      let rate = pair[0], min = pair[1];
      stones.forEach((s) => { if (s.avgWeight > 0.75) { rate = 3.4; min = 9; } });
      castingFee = Math.max(rate * grams, min);
    }
    if (["ring", "pendant"].indexOf(category) !== -1) rhodiumFee = grams < 3 ? 4.25 : grams < 4 ? 5.75 : grams < 6 ? 7 : 1.4 * grams;
    else if (category === "earring") rhodiumFee = grams < 3 ? 5 : grams < 4 ? 6.25 : grams < 6 ? 8 : 1.55 * grams;
    else if (category === "bracelet") rhodiumFee = grams < 4 ? 9 : grams < 6 ? 10.25 : 1.65 * grams;
    stones.forEach((s) => {
      const caratWeight = s.count * s.avgWeight;
      settingFee += isPlatinum
        ? (s.avgWeight <= 0 ? 0 : s.avgWeight < 0.18 ? 0.55 * s.count : s.avgWeight <= 0.5 ? 3.4 * s.count : 11 * s.count)
        : (s.avgWeight <= 0 ? 0 : s.avgWeight < 0.18 ? 0.3 * s.count : s.avgWeight <= 0.5 ? 1.15 * s.count : 5.2 * s.count);
      stoneFee += caratWeight * (origin === "lab" ? 7.8 : 11);
    });
    const lossRate = isPlatinum ? 0.24 : ["bracelet", "bangle", "necklace"].indexOf(category) !== -1 ? 0.11 : 0.09;
    metalLossFee = grams * (metalRate / GRAMS_PER_OZT) * (isPlatinum ? 1 : KARAT_PURITY[goldType]) * lossRate;
  } else if (vendor === "a6") {
    if (isPlatinum) castingFee = 10 * grams;
    else if (["ring", "pendant"].indexOf(category) !== -1) castingFee = grams <= 0 ? 0 : grams <= 3.5 ? 9 : grams <= 5 ? 11 : grams < 10 ? 13 : 15;
    else if (category === "earring") castingFee = (grams <= 0 ? 0 : grams <= 3.5 ? 9 : grams <= 5 ? 11 : grams < 10 ? 13 : 15) * 2;
    else if (["necklace", "bracelet", "bangle"].indexOf(category) !== -1) {
      castingFee = grams <= 0 ? 0 : grams <= 10 ? 55 : 7.8 * grams;
      if (["bracelet", "bangle"].indexOf(category) !== -1) castingFee += 28;
    }
    castingFee += 3.4;
    if (!isPlatinum) {
      if (["ring", "pendant"].indexOf(category) !== -1) rhodiumFee = 5.6;
      else if (category === "earring") rhodiumFee = 8.8;
      else if (["bracelet", "bangle"].indexOf(category) !== -1) rhodiumFee = grams <= 20 ? 12.5 : 22;
      else if (category === "necklace") rhodiumFee = grams <= 25 ? 38 : 54;
    }
    stones.forEach((s) => {
      const caratWeight = s.count * s.avgWeight;
      const shape = (s.shape || "").toLowerCase(), st = (s.settingType || "").toLowerCase();
      if (s.avgWeight <= 0) {
        // none
      } else if (s.avgWeight <= 0.09) {
        settingFee += ["pr", "bg"].indexOf(shape) !== -1 && st === "channel" ? 0.9 * s.count
          : ["channel", "bezel"].indexOf(st) !== -1 && shape === "rd" ? 0.7 * s.count
          : st === "prong" && shape === "rd" ? 0.6 * s.count
          : st === "pressure" && shape === "rd" ? 1.15 * s.count
          : st === "microprong" && shape === "rd" ? 1.1 * s.count
          : st === "invisible" && shape === "pr" ? 2.8 * s.count : 0.85 * s.count;
      } else if (shape === "rd" && st === "prong") {
        settingFee += s.avgWeight <= 0.15 ? 0.75 * s.count : s.avgWeight <= 0.25 ? 0.9 * s.count : s.avgWeight <= 0.5 ? 1.15 * s.count : s.avgWeight <= 1 ? 1.5 * s.count : s.avgWeight <= 1.25 ? 1.75 * s.count : s.avgWeight <= 1.75 ? 2.4 * s.count : s.avgWeight <= 2 ? 2.6 * s.count : 3.4 * s.count;
      } else if (shape === "rd" && st === "bezel") {
        settingFee += s.avgWeight <= 0.15 ? 0.9 * s.count : s.avgWeight <= 0.25 ? 1 * s.count : s.avgWeight <= 0.5 ? 1.3 * s.count : s.avgWeight <= 1 ? 1.6 * s.count : s.avgWeight <= 1.25 ? 1.85 * s.count : s.avgWeight <= 1.75 ? 2.5 * s.count : s.avgWeight < 2 ? 2.7 * s.count : 3.6 * s.count;
      } else {
        settingFee += s.avgWeight <= 0.15 ? 1 * s.count : s.avgWeight <= 0.25 ? 1.15 * s.count : s.avgWeight <= 0.5 ? 1.45 * s.count : s.avgWeight <= 1 ? 1.75 * s.count : s.avgWeight <= 1.25 ? 2 * s.count : s.avgWeight <= 1.75 ? 2.7 * s.count : s.avgWeight < 2 ? 2.9 * s.count : 5.8 * s.count;
      }
      stoneFee += origin === "lab" ? s.amount * 0.11 : 17 * caratWeight;
    });
    const lossRate2 = isPlatinum ? 0.17 : category === "bracelet" ? 0.09 : 0.11;
    metalLossFee = grams * (metalRate / GRAMS_PER_OZT) * (isPlatinum ? 1 : KARAT_PURITY[goldType]) * lossRate2;
  } else if (vendor === "a6v") {
    settingFee += 10.5 * grams;
    metalLossFee = grams * (metalRate / GRAMS_PER_OZT) * (isPlatinum ? 1 : KARAT_PURITY[goldType]) * 0.012;
  } else if (vendor === "a4") {
    castingFee += ["bracelet", "pendant", "ring"].indexOf(category) !== -1 ? 18 * grams : 15 * grams;
    stones.forEach((s) => {
      const shape = (s.shape || "").toLowerCase(), st = (s.settingType || "").toLowerCase();
      if (s.avgWeight === 0) { /* none */ }
      else if (st === "bezel") settingFee += 2.3 * s.count;
      else if (shape === "rd" && s.avgWeight <= 0.1) settingFee += 1.15 * s.count;
      else settingFee += 1.7 * s.count;
    });
    const lossRate3 = isPlatinum ? 0.09 : 0.045;
    if (isPlatinum) metalLossFee = ((metalRate * 0.95 + 16) / GRAMS_PER_OZT) * lossRate3 * grams;
    else metalLossFee = (grams * (metalRate + 65)) / GRAMS_PER_OZT * KARAT_PURITY[goldType] * lossRate3 + (grams * 65) / GRAMS_PER_OZT * KARAT_PURITY[goldType];
  } else if (vendor === "a9") {
    if (isPlatinum) { unavailable = true; } else {
      castingFee += 15 * grams + (category === "bangle" ? 3 : 0);
      rhodiumFee = grams * 0.58;
      stones.forEach((s) => { settingFee += 0.35 * s.count; });
      const lossRate4 = 0.055;
      metalLossFee = (grams * (metalRate * 1.01)) / GRAMS_PER_OZT * KARAT_PURITY[goldType] * lossRate4 + (grams * 65) / GRAMS_PER_OZT * KARAT_PURITY[goldType];
    }
  } else if (vendor === "wk1") {
    castingFee += 15 * grams;
    if (!isPlatinum) {
      if (category === "ring") rhodiumFee = 11.5;
      else if (category === "bracelet") rhodiumFee = 17;
      else if (category === "necklace") rhodiumFee = 23;
    }
    settingFee += sharedLocalSettingFee(stones, category);
    stoneFee += sharedLocalStoneFee(stones);
    rhodiumFee = rhodiumFee / 0.82;
    settingFee = settingFee / 0.82;
  } else if (vendor === "a2wk") {
    const a2 = vendorFees("a2", category, isPlatinum, grams, stones, origin, goldType, metalRate);
    castingFee = 4.6 * grams * 1.15 + a2.castingFee;
    rhodiumFee = a2.rhodiumFee; settingFee = a2.settingFee; stoneFee = a2.stoneFee; metalLossFee = a2.metalLossFee;
  } else if (vendor === "a6wk") {
    const a6 = vendorFees("a6", category, isPlatinum, grams, stones, origin, goldType, metalRate);
    const wk1 = vendorFees("wk1", category, isPlatinum, grams, stones, origin, goldType, metalRate);
    castingFee = wk1.castingFee + a6.castingFee;
    rhodiumFee = a6.rhodiumFee; settingFee = a6.settingFee; stoneFee = a6.stoneFee; metalLossFee = wk1.metalLossFee;
  } else if (vendor === "a7") {
    castingFee += cadType === "complex" ? 50 : 34;
    castingFee += cfpType === "organic" ? 92 : 40;
    stones.forEach((s) => {
      const shape = (s.shape || "").toLowerCase();
      const isFancy = shape !== "rd";
      let per = 0;
      if (s.avgWeight <= 0.3) {
        const st = (s.settingType || "").toLowerCase();
        if (["pave", "prong", "microprong", "micropave", "flush", "bar"].indexOf(st) !== -1) per = 1.15;
        else if (["bezel", "channel"].indexOf(st) !== -1) per = 1.7;
      }
      if (isFancy) per += 1.15;
      settingFee += per * s.count;
      if (s.count === 1 && s.avgWeight > 0.3) settingFee += 17;
    });
    if (!isPlatinum) rhodiumFee = 3.4;
    metalLossFee = grams * (metalRate / GRAMS_PER_OZT) * (isPlatinum ? 1 : KARAT_PURITY[goldType]) * 0.17;
    const stoneBase = stones.reduce((sum, s) => sum + s.amount, 0);
    stoneFee += stoneBase * 0.055 + stoneBase * 0.012;
    castingFee += 3.4;
  } else if (vendor === "a5") {
    castingFee += 10.5 * grams;
    if (!isPlatinum) {
      if (category === "ring") rhodiumFee = 11.5;
      else if (category === "bracelet") rhodiumFee = 17;
      else if (category === "necklace") rhodiumFee = 23;
    }
    settingFee += sharedLocalSettingFee(stones, category);
    stoneFee += sharedLocalStoneFee(stones);
    metalLossFee = (grams * 11.5) / GRAMS_PER_OZT * KARAT_PURITY[goldType];
    rhodiumFee = rhodiumFee / 0.82;
    settingFee = settingFee / 0.82;
  } else if (vendor === "a3") {
    castingFee += 9.2 * grams;
    if (!isPlatinum) {
      if (category === "ring") rhodiumFee = 11.5;
      else if (category === "bracelet") rhodiumFee = 17;
      else if (category === "necklace") rhodiumFee = 23;
    }
    settingFee += sharedLocalSettingFee(stones, category);
    stoneFee += sharedLocalStoneFee(stones);
    const lossRate5 = isPlatinum || goldType === "18K" ? 0.37 : 0.315;
    metalLossFee = grams * (metalRate / GRAMS_PER_OZT) * (isPlatinum ? 1 : KARAT_PURITY[goldType]) * lossRate5;
    rhodiumFee = rhodiumFee / 0.82;
    settingFee = settingFee / 0.82;
  } else if (vendor === "dm1") {
    if (isPlatinum) { unavailable = true; } else {
      const is18k = goldType === "18K";
      if (["ring", "pendant"].indexOf(category) !== -1) castingFee += grams <= 3 ? 5.6 : (is18k ? 2 : 1.7) * grams;
      else if (category === "earring") castingFee += grams <= 3 ? 6.8 : (is18k ? 2 : 1.7) * grams;
      else if (["bracelet", "bangle"].indexOf(category) !== -1) castingFee += grams <= 12 ? 27 : (is18k ? 2.3 : 2) * grams;
      else if (category === "necklace") castingFee += grams <= 12 ? 29 : (is18k ? 2.3 : 2) * grams;
      domesticSurchargeFee = DOMESTIC_SURCHARGE_PER_GRAM * grams;
      castingFee += domesticSurchargeFee;
      rhodiumFee += ["ring", "pendant"].indexOf(category) !== -1 ? 2.3 : category === "earring" ? 4.6 : ["bracelet", "bangle"].indexOf(category) !== -1 ? 8 : category === "necklace" ? 11.5 : 0;
      stones.forEach((s) => {
        if (s.count <= 0) return;
        const caratWeight = s.count * s.avgWeight;
        const shape = (s.shape || "").toLowerCase(), st = (s.settingType || "").toLowerCase(), type = (s.type || "").toLowerCase();
        let per = 0;
        if (["ruby", "sapphire", "emerald"].indexOf(type) !== -1) per = s.avgWeight <= 0.3 ? 0.45 : 1.15;
        else if (shape === "mq") per = st === "combination" ? 2.8 : 2.3;
        else if (shape === "bg") per = st === "invisible" ? 1.7 : 0.6;
        else if (shape === "rd") {
          per = st === "prong" ? 0.3 : ["channel", "flush"].indexOf(st) !== -1 ? 0.3 : st === "pave" ? 0.4 : ["micropave", "microprong"].indexOf(st) !== -1 ? 0.5 : ["invisible", "compress"].indexOf(st) !== -1 ? 1.15 : 0.3;
          if (s.count === 1 && s.avgWeight > 1) per = 1.15;
        } else {
          per = st === "prong" ? 0.3 : st === "channel" ? 0.6 : st === "invisible" ? 1.7 : st === "micropave" ? 0.5 : 0.6;
        }
        settingFee += per * s.count;
        if (["ruby", "sapphire", "emerald"].indexOf(type) === -1) stoneFee += caratWeight * (s.avgWeight > 1 ? 9 : 4.6);
      });
      metalLossFee = grams * (metalRate / GRAMS_PER_OZT) * (isPlatinum ? 1 : KARAT_PURITY[goldType]) * 0.07;
    }
  }

  const vendorFeesTotal = castingFee + rhodiumFee + settingFee;
  return { castingFee, domesticSurchargeFee, rhodiumFee, settingFee, stoneFee, metalLossFee, vendorFeesTotal, unavailable };
}

export interface QcState {
  client: string;
  item: string;
  category: string;
  vendor: string;
  goldType: string;
  weight: number | string;
  metalRate: number | string;
  origin: string;
  stones: StoneLine[];
  findings: FindingLine[];
  cadType: string;
  cfpType: string;
  markup: number | string;
  showDuties: boolean;
  dutyMetal: number | string;
  dutyDiamond: number | string;
  dutyLabor: number | string;
  certify: boolean;
  altRounding: boolean;
}

export interface Totals {
  metalCost: number;
  totalStoneCost: number;
  findingCost: number;
  totalDuty: number;
  certFee: number;
  totalCost: number;
  tagPrice: number;
  priceA: number;
  marginPct: number;
  suggestedMarkup: number;
  vf: VendorFeesResult;
  totalCaratWeight: number;
  unavailable: boolean;
  findingsLocked: boolean;
}

export function computeTotals(s: QcState): Totals {
  const grams = Number(s.weight) || 0;
  const isPlatinum = s.goldType === "PT";
  const metalRate = Number(s.metalRate) || 0;
  const origin = s.origin;

  const stones: ResolvedStone[] = s.stones.map((st) => {
    const count = Number(st.count) || 0, avgWeight = Number(st.avgWeight) || 0, rate = Number(st.rate) || 0;
    return { ...st, count, avgWeight, rate, amount: count * avgWeight * rate };
  });

  const vf = vendorFees(s.vendor, s.category, isPlatinum, grams, stones, origin, s.goldType, metalRate, s.cadType, s.cfpType);

  const totalCaratWeight = stones.reduce((sum, st) => sum + st.count * st.avgWeight, 0);
  const totalStoneCost = stones.reduce((sum, st) => sum + st.amount, 0) + vf.stoneFee;

  let findingCost = s.findings.reduce((sum, f) => sum + (Number(f.cost) || 0), 0);
  const findingsLocked = s.vendor === "a2wk" || s.vendor === "a6wk";
  if (findingsLocked) {
    findingCost = 0 - ((grams * 0.2) / GRAMS_PER_OZT) * metalRate * (isPlatinum ? 1 : KARAT_PURITY[s.goldType]);
  }

  const baseMetalCost = (grams / GRAMS_PER_OZT) * metalRate * (isPlatinum ? 1 : KARAT_PURITY[s.goldType]) * METAL_MULTIPLIER[s.goldType];
  const metalCost = baseMetalCost + vf.metalLossFee;

  const dutyMetalCost = s.showDuties ? metalCost * ((Number(s.dutyMetal) || 0) / 100) : 0;
  const dutyDiamondCost = s.showDuties ? totalStoneCost * ((Number(s.dutyDiamond) || 0) / 100) : 0;
  const dutyLaborCost = s.showDuties ? vf.vendorFeesTotal * ((Number(s.dutyLabor) || 0) / 100) : 0;
  const totalDuty = dutyMetalCost + dutyDiamondCost + dutyLaborCost;

  let certFee = 0;
  if (s.certify) {
    if (origin === "lab") certFee = 6;
    else certFee = totalCaratWeight < 2 ? 10 : totalCaratWeight < 3 ? 19 : totalCaratWeight <= 5 ? 26 : 0;
  }

  const totalCost = vf.unavailable ? 0 : metalCost + totalStoneCost + findingCost + vf.vendorFeesTotal + totalDuty + certFee;
  const markupPct = Number(s.markup) || 0;
  const rawTag = totalCost * (1 + markupPct / 100) * TAG_MULTIPLIER;
  const tagPrice = vf.unavailable ? 0 : roundToTagEnding(rawTag, origin, s.altRounding);
  const priceA = tagPrice / TAG_MULTIPLIER;
  const marginPct = priceA ? ((priceA - totalCost) / priceA) * 100 : 0;

  const suggestedMarkup = resolveSuggestedMarkup(origin, stones, s.category);

  return {
    metalCost, totalStoneCost, findingCost, totalDuty, certFee,
    totalCost, tagPrice, priceA, marginPct,
    suggestedMarkup, vf, totalCaratWeight, unavailable: vf.unavailable, findingsLocked,
  };
}
