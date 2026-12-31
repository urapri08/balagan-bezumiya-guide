/**
 * Unified Dota 2 screenshot importer for Balagan Bezumiya Guide (100% browser-only, zero backend).
 * Pure geometry, color classification, column segmentation, signature & reconciliation functions
 * run cleanly in Node without DOM for unit testing.
 */

import { ITEMS } from '../data/items';
import { SOUVENIRS } from '../data/souvenirs';
import { TRUTH_HEROES } from '../data/generated/truth_7041';
import {
  getAffixStacks,
  getAllowedSharedSouvenirIds,
  getHeroCraftableItemIds,
  getOwnedComponents,
  ITEM_ID_BY_NAME,
} from './advisor';
import {
  detectItemAffixCard,
  parseCursedSummaryPanel,
  recognizeCursedCard,
  recognizeNpcGuestCard,
  type ImportedCursedEntry,
  type ImportedNpcAffixEntry,
} from './affixCardRecognizer';
import { scoreSignatureSimilarity } from './souvenirMatcher';
import { CURSED_AFFIX_BY_ID } from '../data/guests';
import type {
  AttachedCursedAffix,
  CursedAffixLevel,
  HeroAffix,
  RunLoadout,
  Wave1HeroGuide,
} from '../types/game';

export type { ImportedCursedEntry, ImportedNpcAffixEntry };

export type ScreenshotKind = 'hud' | 'affixes' | 'unknown';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface HudRegions {
  hudScale: number;
  inventorySlots: Rect[]; // 6 slots (3 cols x 2 rows)
  shardOrb: Rect;
  souvenirStrip: Rect; // right-edge pinned scan band for dynamic circle detection
  souvenirRadius: number;
}

export interface AffixColumnRegion {
  index: number;
  headerRect: Rect;
  cardsRect: Rect;
  columnRect: Rect;
}

export interface AffixModalRegions {
  hudScale: number;
  modalRect: Rect;
  columnsAreaRect: Rect;
  columnWidth: number;
  columnStep: number;
  columns: AffixColumnRegion[]; // up to 6 possible left-aligned columns
}

export interface SouvenirCircleRegion {
  x: number; // center X
  y: number; // center Y
  radius: number;
  cropRect: Rect;
  peakScore: number;
}

export type AffixBannerGrade = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface AffixCardClassification {
  kind: 'empty' | 'cursed' | 'graded';
  level?: AffixBannerGrade;
}

export interface ScannedAffixCard {
  kind: 'graded' | 'cursed';
  level?: AffixBannerGrade;
  bodyRect: Rect;
  iconRect: Rect; // strictly inside card body, never overlaps banner or attached crimson strip
  bannerRect: Rect;
  hasAttachedCursedStrip: boolean;
  attachedCursedRect?: Rect;
  bannerClipped?: boolean;
}

export interface ScannedAffixColumn {
  slots: ScannedAffixCard[];
  cursedCount: number;
}

export interface SignatureOptions {
  maskCircle?: boolean;
  maskCenterWhiteDigits?: boolean;
  insetFrac?: number;
  centered?: boolean;
}

export interface IconTemplate {
  id: string;
  label: string;
  img: string;
  sig: Float32Array;
  sigCentered?: Float32Array;
  kind?: 'item' | 'component' | 'ability' | 'souvenir' | 'npc';
  priorityBonus?: number;
  minGrade?: number;
  maxGrade?: number;
  parentSouvenirId?: string;
}

export interface CandidateMatch {
  id: string;
  score: number;
  alternatives: Array<{ id: string; score: number }>;
}

export interface SlotItemDetection {
  slotIndex: number;
  kind: 'item' | 'component';
  id: string;
  name: string;
  img: string;
  score: number;
  source: 'hud' | 'modal';
}

export interface ImportedItemEntry {
  kind: 'item' | 'component';
  id: string; // itemId for 'item', component key (e.g. 'Wind Lace') for 'component'
  name: string;
  img: string;
  confidence: number;
  source: 'hud' | 'modal' | 'reconciled';
  slotIndex?: number;
}

export interface ImportedAffixEntry {
  id: string;
  abilityName: string;
  stat: string;
  img: string;
  level: AffixBannerGrade;
  confidence: number;
  sourceKind: 'ability' | 'souvenir';
  parentSouvenirId?: string;
  hasAttachedCursed: boolean;
  attachedCursed?: AttachedCursedAffix;
  alternatives: Array<{
    id: string;
    abilityName: string;
    stat: string;
    img: string;
    score: number;
  }>;
}

export interface ImportedSouvenirEntry {
  id: string;
  name: string;
  img: string;
  confidence: number;
  linkedFromAffix?: boolean;
}

export interface ParsedScreenshotResult {
  kind: ScreenshotKind;
  width: number;
  height: number;
  items: ImportedItemEntry[];
  hasShard: boolean;
  hudVisible: boolean;
  souvenirs: ImportedSouvenirEntry[];
  affixes: ImportedAffixEntry[];
  cursedCount: number;
  npcAffixes: string[];
  cursedDetails?: ImportedCursedEntry[];
  npcDetails?: ImportedNpcAffixEntry[];
  elapsedMs: number;
}

export interface ApplyImportOptions {
  previousImportedComponentKeys?: string[];
}

const SIG_GRID = 10;
const SIG_SPATIAL_LEN = SIG_GRID * SIG_GRID * 3; // 300
const SIG_HIST_LEN = 24;
const SIG_LEN = SIG_SPATIAL_LEN + SIG_HIST_LEN; // 324
const SAMPLE_SIZE = 32;

const TRUTH_HERO_BY_ID = new Map(TRUTH_HEROES.map((h) => [h.id, h]));

const EXTRA_COMPONENT_META: Record<string, { img: string; cost?: number }> = {
  'Orb of Blight': { img: './assets/items/blight-stone.webp', cost: 300 },
  'Blight Stone': { img: './assets/items/blight-stone.webp', cost: 300 },
  Splintmail: { img: './assets/items/splintmail.webp', cost: 950 },
  'Wind Lace': { img: './assets/items/wind-lace.webp', cost: 225 },
  'Boots of Speed': { img: './assets/items/boots.webp', cost: 500 },
  Hyperstone: { img: './assets/items/hyperstone.webp', cost: 2000 },
};

const COMPONENT_CATALOG: Map<string, { name: string; img: string; cost?: number }> = (() => {
  const map = new Map<string, { name: string; img: string; cost?: number }>();
  for (const item of Object.values(ITEMS)) {
    for (const part of item.recipeParts ?? []) {
      if (!part.name || part.name === 'Рецепт') continue;
      // Skip parts that are themselves full craftable items in ITEMS (like Kaya, Sange, Armlet)
      if (ITEM_ID_BY_NAME.has(part.name)) continue;
      const cleanName = part.name === 'Quelling Blade / Рецепт' ? 'Quelling Blade' : part.name;
      const existing = map.get(cleanName);
      if (!existing || (!existing.img && part.img)) {
        map.set(cleanName, { name: cleanName, img: part.img, cost: part.cost });
      }
    }
  }
  for (const [name, meta] of Object.entries(EXTRA_COMPONENT_META)) {
    if (!map.has(name)) {
      map.set(name, { name, img: meta.img, cost: meta.cost });
    }
  }
  for (const th of TRUTH_HEROES) {
    for (const baseName of th.shopPool.baseItems ?? []) {
      if (baseName === "Aghanim's Shard") continue;
      if (ITEM_ID_BY_NAME.has(baseName)) continue;
      if (!map.has(baseName)) {
        const slug = baseName
          .toLowerCase()
          .replace(/['’]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        map.set(baseName, {
          name: baseName,
          img: `./assets/items/${slug}.webp`,
        });
      }
    }
  }
  return map;
})();

export const KNOWN_HUD_COMPONENT_KEYS = new Set<string>(COMPONENT_CATALOG.keys());

export function resolveComponentAsset(name: string): { name: string; img: string; cost?: number } {
  const found = COMPONENT_CATALOG.get(name);
  if (found) return found;
  const extra = EXTRA_COMPONENT_META[name];
  if (extra) return { name, img: extra.img, cost: extra.cost };
  const slug = name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return {
    name,
    img: `./assets/items/${slug}.webp`,
  };
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function clampRect(r: Rect, width: number, height: number): Rect {
  const w = Math.max(1, Math.min(width, Math.round(r.w)));
  const h = Math.max(1, Math.min(height, Math.round(r.h)));
  const x = clamp(Math.round(r.x), 0, Math.max(0, width - w));
  const y = clamp(Math.round(r.y), 0, Math.max(0, height - h));
  return { x, y, w, h };
}

function rgbToHsv(r255: number, g255: number, b255: number): { h: number; s: number; v: number } {
  const r = r255 / 255;
  const g = g255 / 255;
  const b = b255 / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const v = max;
  const s = max > 1e-6 ? delta / max : 0;
  let h = 0;
  if (delta > 1e-6) {
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, v };
}

function cropRgba(
  rgba: Uint8ClampedArray | Uint8Array,
  srcW: number,
  srcH: number,
  rect: Rect
): { data: Uint8ClampedArray; w: number; h: number } {
  const r = clampRect(rect, srcW, srcH);
  const out = new Uint8ClampedArray(r.w * r.h * 4);
  for (let y = 0; y < r.h; y++) {
    const srcStart = ((r.y + y) * srcW + r.x) * 4;
    const dstStart = y * r.w * 4;
    out.set(rgba.subarray(srcStart, srcStart + r.w * 4), dstStart);
  }
  return { data: out, w: r.w, h: r.h };
}

function analyzeRectVisualStats(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  rect: Rect
): { meanV: number; stdV: number; meanS: number; coloredFrac: number } {
  const r = clampRect(rect, width, height);
  const vals: number[] = [];
  let sSum = 0;
  let colored = 0;
  const stepX = Math.max(1, Math.floor(r.w / 14));
  const stepY = Math.max(1, Math.floor(r.h / 14));

  for (let y = r.y + Math.floor(r.h * 0.1); y < r.y + Math.ceil(r.h * 0.9); y += stepY) {
    for (let x = r.x + Math.floor(r.w * 0.1); x < r.x + Math.ceil(r.w * 0.9); x += stepX) {
      const idx = (y * width + x) * 4;
      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      vals.push(hsv.v);
      sSum += hsv.s;
      if (hsv.s >= 0.22 && hsv.v >= 0.20) colored++;
    }
  }
  const n = vals.length;
  if (n === 0) return { meanV: 0, stdV: 0, meanS: 0, coloredFrac: 0 };
  const meanV = vals.reduce((a, b) => a + b, 0) / n;
  const variance = vals.reduce((a, b) => a + (b - meanV) * (b - meanV), 0) / n;
  return {
    meanV,
    stdV: Math.sqrt(variance),
    meanS: sSum / n,
    coloredFrac: colored / n,
  };
}

/**
 * Computes Dota 2 Panorama HUD scale factor: Math.min(w / 1920, h / 1080).
 */
export function computePanoramaHudScale(width: number, height: number): number {
  const w = Math.max(1, Math.floor(width));
  const h = Math.max(1, Math.floor(height));
  return Math.min(w / 1920, h / 1080);
}

/**
 * Computes aspect-ratio-aware bottom HUD regions (16:9, 16:10, 21:9 ultrawide):
 * - 6 inventory slots anchored to bottom-center (w / 2, h)
 * - Aghanim's Shard indicator orb anchored to bottom-center
 * - Souvenirs strip anchored to bottom-right edge (w, h)
 */
export function getHudRegions(width: number, height: number): HudRegions {
  const w = Math.max(1, Math.floor(width));
  const h = Math.max(1, Math.floor(height));
  const hudScale = computePanoramaHudScale(w, h);
  const refW = 1920 * hudScale;
  const refH = 1080 * hudScale;
  const cx = w / 2;

  // 6 inventory slots (3 cols x 2 rows) verified at 2000x1125
  const colCenterRel = [0.092, 0.1275, 0.1625]; // relative to 0.5 of 1920-ref
  const slotW = 0.0305 * refW;
  const slotH = 0.0395 * refH;
  const rowBottomRel = [0.126, 0.080]; // distance from bottom edge to row top

  const inventorySlots: Rect[] = [];
  for (let row = 0; row < 2; row++) {
    const topY = h - rowBottomRel[row] * refH;
    for (let col = 0; col < 3; col++) {
      const slotCx = cx + colCenterRel[col] * refW;
      inventorySlots.push(
        clampRect(
          {
            x: slotCx - slotW / 2,
            y: topY,
            w: slotW,
            h: slotH,
          },
          w,
          h
        )
      );
    }
  }

  // Shard orb indicator (below Scepter indicator left of inventory)
  const shardSize = Math.max(8, Math.round(0.020 * refH));
  const shardOrb = clampRect(
    {
      x: cx + 0.062 * refW - shardSize / 2,
      y: h - 0.084 * refH - shardSize / 2,
      w: shardSize,
      h: shardSize,
    },
    w,
    h
  );

  // Right-edge-pinned Souvenirs strip (СУВЕНИРЫ)
  const souvenirRadius = Math.max(8, Math.round(0.020 * refH));
  const stripLeft = w - 0.240 * refW;
  const stripRight = w - 0.130 * refW;
  const stripCenterY = h - 0.0418 * refH;
  const stripH = souvenirRadius * 2.5;

  const souvenirStrip = clampRect(
    {
      x: stripLeft,
      y: stripCenterY - stripH / 2,
      w: Math.max(16, stripRight - stripLeft),
      h: stripH,
    },
    w,
    h
  );

  return {
    hudScale,
    inventorySlots,
    shardOrb,
    souvenirStrip,
    souvenirRadius,
  };
}

/**
 * Computes aspect-ratio-aware All-Affixes modal geometry centered via hudScale,
 * or relative to explicit cropped modal bounds when provided.
 * Supports 1..6 left-aligned item columns inside the modal.
 */
export function getAffixModalRegions(
  width: number,
  height: number,
  modalBounds?: Rect
): AffixModalRegions {
  const w = Math.max(1, Math.floor(width));
  const h = Math.max(1, Math.floor(height));

  let refW: number;
  let refH: number;
  let hudScale: number;
  let modalLeft: number;
  let modalTop: number;

  if (modalBounds) {
    if (modalBounds.w / Math.max(1, modalBounds.h) >= 2.25) {
      refW = modalBounds.w / 0.774;
      refH = refW * (9 / 16);
    } else {
      refH = modalBounds.h / 0.515;
      refW = refH * (16 / 9);
    }
    hudScale = refW / 1920;
    modalLeft = modalBounds.x;
    modalTop = modalBounds.y;
  } else {
    hudScale = computePanoramaHudScale(w, h);
    refW = 1920 * hudScale;
    refH = 1080 * hudScale;
    modalLeft = w / 2 - (0.774 * refW) / 2 + 0.006 * refW;
    modalTop = h / 2 + 0.050 * refH - (0.515 * refH) / 2;
  }

  const modalW = 0.774 * refW;
  const modalH = 0.515 * refH;

  const modalRect = clampRect({ x: modalLeft, y: modalTop, w: modalW, h: modalH }, w, h);

  const columnsAreaRect = clampRect(
    {
      x: modalLeft + 0.010 * refW,
      y: modalTop + 0.022 * refH,
      w: 0.654 * refW,
      h: modalH - 0.032 * refH,
    },
    w,
    h
  );

  // Verified 5-column spacing (step = 0.1258 * refW, colW = 0.115 * refW),
  // plus optional 6th column if present in wider/compact layouts.
  const columnStep = 0.1258 * refW;
  const columnWidth = 0.115 * refW;
  const firstColCenterX = modalLeft + 0.077 * refW;
  const headerTopY = modalTop + 0.0355 * refH;
  const headerW = 0.032 * refW;
  const headerH = 0.042 * refH;
  const cardsTopY = modalTop + 0.105 * refH;
  const cardsH = 0.402 * refH;

  const columns: AffixColumnRegion[] = [];
  for (let i = 0; i < 6; i++) {
    const colCx = firstColCenterX + i * columnStep;
    const colLeft = colCx - columnWidth / 2;
    if (colLeft + columnWidth * 0.75 > columnsAreaRect.x + columnsAreaRect.w) break;

    const headerRect = clampRect(
      {
        x: colCx - headerW / 2,
        y: headerTopY,
        w: headerW,
        h: headerH,
      },
      w,
      h
    );
    const cardsRect = clampRect(
      {
        x: colLeft,
        y: cardsTopY,
        w: columnWidth,
        h: cardsH,
      },
      w,
      h
    );
    const columnRect = clampRect(
      {
        x: colLeft,
        y: headerTopY,
        w: columnWidth,
        h: cardsTopY + cardsH - headerTopY,
      },
      w,
      h
    );

    columns.push({
      index: i,
      headerRect,
      cardsRect,
      columnRect,
    });
  }

  return {
    hudScale,
    modalRect,
    columnsAreaRect,
    columnWidth,
    columnStep,
    columns,
  };
}

function isModalBorderPixel(r: number, g: number, b: number): boolean {
  // Bright synthetic/highlighted gold border
  if (r > 95 && r > g * 1.15 && g > b * 1.35 && r - b > 50) {
    return true;
  }
  // Real Dota 2 warm bronze/tan All-Affixes modal frame
  if (r >= 85 && r <= 235 && r > g + 8 && g > b + 6 && r - b >= 24) {
    return true;
  }
  return false;
}

function evaluateAffixModalCandidate(
  rgba: Uint8ClampedArray | Uint8Array,
  w: number,
  h: number,
  modal: AffixModalRegions,
  overrideHasGoldTopBorder?: boolean
): { matched: boolean; strong: boolean } {
  const mRect = modal.modalRect;
  let hasGoldTopBorder = overrideHasGoldTopBorder ?? false;

  if (overrideHasGoldTopBorder === undefined) {
    let goldBorderHits = 0;
    let borderSamples = 0;
    const topBorderY0 = Math.max(0, mRect.y - 6);
    const topBorderY1 = Math.min(h - 1, mRect.y + 18);
    for (let x = mRect.x + Math.round(mRect.w * 0.12); x < mRect.x + Math.round(mRect.w * 0.85); x += 12) {
      borderSamples++;
      let foundGold = false;
      for (let y = topBorderY0; y <= topBorderY1; y += 2) {
        const idx = (y * w + x) * 4;
        if (isModalBorderPixel(rgba[idx], rgba[idx + 1], rgba[idx + 2])) {
          foundGold = true;
          break;
        }
      }
      if (foundGold) goldBorderHits++;
    }
    hasGoldTopBorder = borderSamples > 0 && goldBorderHits / borderSamples >= 0.35;
  }

  // Check dark gap between column 0 & column 1 headers (always dark #0b0c12 in All-Affixes modal)
  const gapRect =
    modal.columns.length >= 2
      ? {
          x: modal.columns[0].headerRect.x + modal.columns[0].headerRect.w + 4,
          y: modal.columns[0].headerRect.y,
          w: Math.max(
            8,
            modal.columns[1].headerRect.x -
              (modal.columns[0].headerRect.x + modal.columns[0].headerRect.w) -
              8
          ),
          h: modal.columns[0].headerRect.h,
        }
      : {
          x: modal.columnsAreaRect.x + Math.round(modal.columnsAreaRect.w * 0.05),
          y: mRect.y + Math.round(mRect.h * 0.015),
          w: Math.round(modal.columnsAreaRect.w * 0.9),
          h: Math.max(6, Math.round(mRect.h * 0.045)),
        };
  const headerGapStats = analyzeRectVisualStats(rgba, w, h, gapRect);

  const col0HeaderStats = analyzeRectVisualStats(rgba, w, h, modal.columns[0].headerRect);
  const col0Cards = scanAffixColumnSlots(rgba, w, h, modal.columns[0].cardsRect);
  const col0Active =
    (col0HeaderStats.stdV >= 0.075 && col0HeaderStats.meanV >= 0.12) ||
    col0Cards.slots.length > 0;

  let modalCardsDetected = 0;
  let occupiedHeaders = 0;
  let darkSlateCols = 0;
  for (const col of modal.columns.slice(0, 5)) {
    const hStats = analyzeRectVisualStats(rgba, w, h, col.headerRect);
    if (hStats.stdV >= 0.085 && hStats.meanV >= 0.15) {
      occupiedHeaders++;
    }
    const scanned = scanAffixColumnSlots(rgba, w, h, col.cardsRect);
    modalCardsDetected += scanned.slots.length;
    const cStats = analyzeRectVisualStats(rgba, w, h, col.cardsRect);
    if (cStats.meanV >= 0.12 && cStats.meanV <= 0.34 && cStats.stdV <= 0.18) {
      darkSlateCols++;
    }
  }

  const hasDarkModalGap = headerGapStats.meanV <= 0.18 && headerGapStats.stdV <= 0.08;
  const strong =
    col0Active &&
    hasDarkModalGap &&
    ((modalCardsDetected >= 2 && occupiedHeaders >= 2) ||
      (darkSlateCols >= 3 && occupiedHeaders >= 1));
  const matched =
    col0Active &&
    ((hasGoldTopBorder && (modalCardsDetected > 0 || occupiedHeaders > 0)) ||
      (hasDarkModalGap && modalCardsDetected >= 2 && occupiedHeaders >= 2) ||
      (hasDarkModalGap && darkSlateCols >= 3 && occupiedHeaders >= 1) ||
      (modalCardsDetected >= 1 && occupiedHeaders >= 1 && hasDarkModalGap));

  return { matched, strong };
}

function detectCroppedAffixModalRegions(
  rgba: Uint8ClampedArray | Uint8Array,
  w: number,
  h: number
): {
  modal: AffixModalRegions;
  hasGoldTopBorder: boolean;
  hasBottomBorder: boolean;
  topY: number;
  hasBottomSpaceForHud: boolean;
} | null {
  const aspect = w / Math.max(1, h);
  if (w < 320 || h < 160 || aspect < 1.55 || aspect > 3.6) {
    return null;
  }

  const x0 = Math.round(w * 0.12);
  const x1 = Math.round(w * 0.85);
  const stepX = Math.max(4, Math.floor((x1 - x0) / 80));
  const maxTopY = Math.max(40, Math.min(h - 100, Math.round(h * 0.35)));
  const interiorDy = Math.min(12, Math.max(4, Math.round(h * 0.02)));

  let bestTopY = -1;
  let bestTopRatio = 0;

  for (let y = 0; y <= maxTopY; y++) {
    let hits = 0;
    let samples = 0;
    const iy = Math.min(h - 1, y + interiorDy);
    for (let x = x0; x < x1; x += stepX) {
      samples++;
      const idx = (y * w + x) * 4;
      const idxNext = (Math.min(h - 1, y + 1) * w + x) * 4;
      const borderHit =
        isModalBorderPixel(rgba[idx], rgba[idx + 1], rgba[idx + 2]) ||
        isModalBorderPixel(rgba[idxNext], rgba[idxNext + 1], rgba[idxNext + 2]);
      if (borderHit) {
        const iIdx = (iy * w + x) * 4;
        const maxC = Math.max(rgba[iIdx], rgba[iIdx + 1], rgba[iIdx + 2]) / 255;
        if (maxC <= 0.26) {
          hits++;
        }
      }
    }
    const ratio = samples > 0 ? hits / samples : 0;
    if (ratio > bestTopRatio) {
      bestTopRatio = ratio;
      bestTopY = y;
    }
  }

  if (bestTopY !== -1 && bestTopRatio >= 0.35) {
    const expectedHudRefW = 1920 * computePanoramaHudScale(w, h);

    // Measure horizontal span of top modal border
    let spanLeftX = w;
    let spanRightX = -1;
    for (let x = 0; x < w; x += 2) {
      const idx = (bestTopY * w + x) * 4;
      const idxNext = (Math.min(h - 1, bestTopY + 1) * w + x) * 4;
      if (
        isModalBorderPixel(rgba[idx], rgba[idx + 1], rgba[idx + 2]) ||
        isModalBorderPixel(rgba[idxNext], rgba[idxNext + 1], rgba[idxNext + 2])
      ) {
        if (x < spanLeftX) spanLeftX = x;
        if (x > spanRightX) spanRightX = x;
      }
    }
    if (
      spanRightX <= spanLeftX ||
      spanRightX - spanLeftX < Math.min(w * 0.50, expectedHudRefW * 0.50)
    ) {
      spanLeftX = 0;
      spanRightX = w - 1;
    }

    const spanW = spanRightX - spanLeftX + 1;

    // Probe downward past the top-right [X] close button notch to find the modal's true vertical right rim
    let rightRimX = -1;
    if (spanRightX < w - 10) {
      const probeX0 = Math.max(0, spanRightX - 4);
      const probeX1 = Math.min(w - 1, spanRightX + Math.round(spanW * 0.08));
      const probeY0 = bestTopY + Math.max(40, Math.round((h - bestTopY) * 0.15));
      const probeY1 = Math.min(h - 1, bestTopY + Math.round((h - bestTopY) * 0.65));
      for (let x = probeX0; x <= probeX1; x++) {
        let vHits = 0;
        let vTot = 0;
        const leftX = Math.max(0, x - 6);
        for (let y = probeY0; y <= probeY1; y += 6) {
          vTot++;
          const idx = (y * w + x) * 4;
          const v = Math.max(rgba[idx], rgba[idx + 1], rgba[idx + 2]) / 255;
          const lIdx = (y * w + leftX) * 4;
          const lV = Math.max(rgba[lIdx], rgba[lIdx + 1], rgba[lIdx + 2]) / 255;
          if (v >= 0.28 && lV <= 0.14 && v - lV >= 0.12) {
            vHits++;
          }
        }
        if (vTot > 0 && vHits / vTot >= 0.55) {
          rightRimX = x;
          break;
        }
      }
    }

    // Compute provisional refW / refH from horizontal modal width BEFORE searching for bottom border
    // so a docked ПРИМОЧКИ И ИНСТРУМЕНТЫ tray below the modal cannot stretch refH (including 21:9 ultrawide).
    let provisionalRefW: number | null = null;
    if (rightRimX !== -1 && spanLeftX > 2) {
      const fullModalSpanW = rightRimX - spanLeftX + 1;
      if (fullModalSpanW >= 0.65 * expectedHudRefW || spanW >= 0.65 * expectedHudRefW) {
        provisionalRefW = fullModalSpanW / 0.756;
      }
    } else if (
      spanLeftX > 2 &&
      spanW >= 0.65 * expectedHudRefW &&
      ((spanW >= 0.72 * expectedHudRefW && spanW <= 0.80 * expectedHudRefW) ||
        (spanW >= w * 0.72 && spanRightX < w - 6))
    ) {
      provisionalRefW = spanW / 0.746;
    }
    const provisionalRefH = provisionalRefW !== null ? provisionalRefW * (9 / 16) : null;

    // Check optional bottom border within the expected modal bottom window
    let bestBotY = h - 1;
    let bestBotRatio = 0;
    const minBotY =
      provisionalRefH !== null
        ? Math.max(bestTopY + 80, Math.round(bestTopY + 0.46 * provisionalRefH))
        : Math.max(bestTopY + 80, Math.round(h * 0.72));
    const maxBotY =
      provisionalRefH !== null
        ? Math.min(h, Math.round(bestTopY + 0.54 * provisionalRefH) + 1)
        : h;

    for (let y = minBotY; y < maxBotY; y++) {
      let hits = 0;
      let samples = 0;
      const aboveY = Math.max(0, y - 5);
      const belowY = Math.min(h - 1, y + 5);
      for (let x = x0; x < x1; x += stepX) {
        samples++;
        const idx = (y * w + x) * 4;
        const r = rgba[idx];
        const g = rgba[idx + 1];
        const b = rgba[idx + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const v = maxC / 255;
        const s = maxC > 0 ? (maxC - minC) / maxC : 0;
        const isRim =
          isModalBorderPixel(r, g, b) || (v >= 0.28 && v <= 0.65 && s <= 0.28);
        if (!isRim) continue;
        const aIdx = (aboveY * w + x) * 4;
        const aboveV = Math.max(rgba[aIdx], rgba[aIdx + 1], rgba[aIdx + 2]) / 255;
        const bIdx = (belowY * w + x) * 4;
        const belowV = Math.max(rgba[bIdx], rgba[bIdx + 1], rgba[bIdx + 2]) / 255;
        if (aboveV <= 0.30 && v - aboveV >= 0.06 && (y + 5 >= h || (belowV <= 0.24 && v - belowV >= 0.10))) {
          hits++;
        }
      }
      const ratio = samples > 0 ? hits / samples : 0;
      if (ratio > bestBotRatio) {
        bestBotRatio = ratio;
        bestBotY = y;
      }
    }
    const hasBottomBorder = bestBotRatio >= 0.40;
    if (!hasBottomBorder) {
      bestBotY = h - 1;
    }

    const innerH = Math.max(80, bestBotY - bestTopY);
    let refW: number;
    let refH: number;
    let modalLeft = spanLeftX;

    if (hasBottomBorder) {
      refH = innerH / 0.503;
      refW = refH * (16 / 9);
    } else if (provisionalRefW !== null && provisionalRefH !== null) {
      refW = provisionalRefW;
      refH = provisionalRefH;
    } else if (rightRimX !== -1) {
      refH = innerH / 0.503;
      refW = refH * (16 / 9);
      modalLeft = Math.min(0, rightRimX - Math.round(0.756 * refW));
    } else if (spanW >= 0.65 * expectedHudRefW && spanRightX < w - 6 && spanW / innerH >= 2.25) {
      refW = spanW / 0.774;
      refH = refW * (9 / 16);
    } else {
      refH = innerH / 0.503;
      refW = refH * (16 / 9);
    }

    const bounds: Rect = {
      x: modalLeft,
      y: bestTopY - 0.012 * refH,
      w: 0.774 * refW,
      h: 0.515 * refH,
    };
    const modalBottom = hasBottomBorder ? bestBotY : bestTopY + 0.503 * refH;
    const hasBottomSpaceForHud = h - modalBottom >= h * 0.12;
    return {
      modal: getAffixModalRegions(w, h, bounds),
      hasGoldTopBorder: true,
      hasBottomBorder,
      topY: bestTopY,
      hasBottomSpaceForHud,
    };
  }

  // Fallback for tight modal snips cropped just inside the top border
  if (aspect >= 1.85 && aspect <= 3.3) {
    const refW = aspect >= 2.25 ? w / 0.774 : (h / 0.515) * (16 / 9);
    const refH = refW * (9 / 16);
    return {
      modal: getAffixModalRegions(w, h, { x: 0, y: 0, w: 0.774 * refW, h: 0.515 * refH }),
      hasGoldTopBorder: false,
      hasBottomBorder: false,
      topY: 0,
      hasBottomSpaceForHud: false,
    };
  }

  return null;
}

function resolveAffixModalForImage(
  rgba: Uint8ClampedArray | Uint8Array,
  w: number,
  h: number
): { modal: AffixModalRegions; isCropped: boolean; matched: boolean } {
  const stdModal = getAffixModalRegions(w, h);
  const stdEval = evaluateAffixModalCandidate(rgba, w, h, stdModal);
  const cropped = detectCroppedAffixModalRegions(rgba, w, h);

  if (cropped && cropped.hasGoldTopBorder) {
    const cropEval = evaluateAffixModalCandidate(
      rgba,
      w,
      h,
      cropped.modal,
      cropped.hasGoldTopBorder
    );
    if (cropEval.matched) {
      // Distinguish full-viewport screenshots (top border at ~29-32% with bottom HUD visible)
      // from cropped modal snips with >20% top padding (no bottom HUD space or mismatched hudScale)
      const isFullViewportWithHud =
        cropped.topY > h * 0.20 &&
        stdEval.matched &&
        (!cropped.hasBottomBorder ||
          (cropped.hasBottomSpaceForHud &&
            Math.abs(cropped.modal.modalRect.w - stdModal.modalRect.w) <=
              stdModal.modalRect.w * 0.12)) &&
        Math.abs(cropped.topY - stdModal.modalRect.y) <= h * 0.04;

      if (isFullViewportWithHud) {
        return { modal: stdModal, isCropped: false, matched: true };
      }
      return { modal: cropped.modal, isCropped: true, matched: true };
    }
  }

  if (stdEval.matched) {
    return { modal: stdModal, isCropped: false, matched: true };
  }

  if (cropped && !cropped.hasGoldTopBorder) {
    const cropEval = evaluateAffixModalCandidate(
      rgba,
      w,
      h,
      cropped.modal,
      cropped.hasGoldTopBorder
    );
    if (cropEval.strong) {
      return { modal: cropped.modal, isCropped: true, matched: true };
    }
  }

  return { modal: stdModal, isCropped: false, matched: false };
}

/**
 * Classifies whether a screenshot is the open All-Affixes modal ('affixes'),
 * the standard gameplay HUD ('hud'), or unrecognized ('unknown').
 */
export function detectScreenshotKind(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number
): ScreenshotKind {
  const w = Math.floor(width);
  const h = Math.floor(height);
  if (w < 64 || h < 64 || rgba.length < w * h * 4) {
    return 'unknown';
  }

  // Check frame liveness / non-blank
  let minLuma = 255;
  let maxLuma = 0;
  const gx = 16;
  const gy = 12;
  for (let iy = 0; iy < gy; iy++) {
    const y = Math.floor(((iy + 0.5) * h) / gy);
    for (let ix = 0; ix < gx; ix++) {
      const x = Math.floor(((ix + 0.5) * w) / gx);
      const idx = (y * w + x) * 4;
      const l = 0.299 * rgba[idx] + 0.587 * rgba[idx + 1] + 0.114 * rgba[idx + 2];
      if (l < minLuma) minLuma = l;
      if (l > maxLuma) maxLuma = l;
    }
  }
  if (maxLuma - minLuma < 12) return 'unknown';

  // 1. Check All-Affixes modal (standard full-viewport or cropped modal-only snip)
  const resolved = resolveAffixModalForImage(rgba, w, h);
  if (resolved.matched) {
    return 'affixes';
  }

  // 2. Check bottom HUD 6-slot inventory or souvenir strip
  const hud = getHudRegions(w, h);
  let activeSlots = 0;
  for (const slot of hud.inventorySlots) {
    const st = analyzeRectVisualStats(rgba, w, h, slot);
    if (st.stdV >= 0.085 && st.meanV >= 0.15) {
      activeSlots++;
    }
  }
  const circles = detectSouvenirCircles(rgba, w, h);
  if (activeSlots >= 1 || circles.length >= 1) {
    return 'hud';
  }

  return 'unknown';
}

/**
 * Dynamically scans the right-edge-pinned СУВЕНИРЫ strip to locate active circular medallions.
 * Does not hardcode fixed X coordinates so 1..6+ souvenirs at varying horizontal alignments work.
 */
export function detectSouvenirCircles(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number
): SouvenirCircleRegion[] {
  const w = Math.floor(width);
  const h = Math.floor(height);
  if (w < 64 || h < 64 || rgba.length < w * h * 4) return [];

  const { souvenirStrip, souvenirRadius } = getHudRegions(w, h);
  const R = souvenirRadius;
  const xMin = Math.max(R, souvenirStrip.x + R);
  const xMax = Math.min(w - R - 1, souvenirStrip.x + souvenirStrip.w - R);
  const cyMid = Math.round(souvenirStrip.y + souvenirStrip.h / 2);
  const yOffsets = [-1, 0, 1];

  if (xMin >= xMax) return [];

  interface PeakCand {
    x: number;
    y: number;
    score: number;
  }

  const samples: PeakCand[] = [];
  const stepX = Math.max(1, Math.round(R / 10));
  const stepP = Math.max(1, Math.round(R / 9));

  for (let cx = xMin; cx <= xMax; cx += stepX) {
    let bestScore = -1;
    let bestY = cyMid;

    for (const dyCenter of yOffsets) {
      const cy = clamp(cyMid + dyCenter, R, h - R - 1);
      const innerR2 = (0.80 * R) * (0.80 * R);
      let vSum = 0;
      let vSqSum = 0;
      let centerVSum = 0;
      let centerCount = 0;
      let borderVSum = 0;
      let borderCount = 0;
      let satCount = 0;
      let count = 0;
      const centerR2 = (0.45 * R) * (0.45 * R);
      const outerR2 = (1.15 * R) * (1.15 * R);

      for (let dy = -Math.round(1.15 * R); dy <= Math.round(1.15 * R); dy += stepP) {
        const py = cy + dy;
        if (py < 0 || py >= h) continue;
        for (let dx = -Math.round(1.15 * R); dx <= Math.round(1.15 * R); dx += stepP) {
          const px = cx + dx;
          if (px < 0 || px >= w) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 > outerR2) continue;

          const idx = (py * w + px) * 4;
          const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
          if (d2 <= innerR2) {
            vSum += hsv.v;
            vSqSum += hsv.v * hsv.v;
            if (d2 <= centerR2) {
              centerVSum += hsv.v;
              centerCount++;
            }
            if (hsv.s >= 0.20 && hsv.v >= 0.18) satCount++;
            count++;
          } else if (d2 >= R * R * 0.90) {
            borderVSum += hsv.v;
            borderCount++;
          }
        }
      }

      if (count === 0) continue;
      const meanV = vSum / count;
      const centerMeanV = centerCount > 0 ? centerVSum / centerCount : 0;
      const borderMeanV = borderCount > 0 ? borderVSum / borderCount : 0;
      const stdV = Math.sqrt(Math.max(0, vSqSum / count - meanV * meanV));
      const satFrac = satCount / count;

      // Reject empty dark slots, gap fringes, or uniform background patches
      if (meanV < 0.20 || centerMeanV < 0.18 || (stdV < 0.06 && satFrac < 0.25)) continue;

      const score = centerMeanV * 1.1 + meanV * 1.0 + satFrac * 0.7 - borderMeanV * 0.5;
      if (score > bestScore) {
        bestScore = score;
        bestY = cy;
      }
    }

    samples.push({ x: cx, y: bestY, score: bestScore });
  }

  // Non-maximum suppression with minimum spacing 1.75 * R
  const minSpacing = Math.max(8, Math.round(R * 1.75));
  const sorted = samples
    .filter((s) => s.score >= 0.42)
    .sort((a, b) => b.score - a.score);

  const chosen: PeakCand[] = [];
  for (const cand of sorted) {
    if (chosen.every((c) => Math.abs(c.x - cand.x) >= minSpacing)) {
      chosen.push(cand);
    }
  }

  // Horizontal row consensus across detected medallions so top-heavy bright icons cannot drift upward
  if (chosen.length >= 2) {
    const ys = chosen.map((c) => c.y).sort((a, b) => a - b);
    const mid = Math.floor(ys.length / 2);
    const medianY =
      ys.length % 2 === 1 ? ys[mid] : Math.round((ys[mid - 1] + ys[mid]) / 2);
    const consensusY = clamp(medianY, R, h - R - 1);
    for (const c of chosen) {
      if (Math.abs(c.y - consensusY) <= 3) {
        c.y = consensusY;
      }
    }
  }

  return chosen
    .sort((a, b) => a.x - b.x)
    .map((p) => ({
      x: p.x,
      y: p.y,
      radius: R,
      cropRect: clampRect({ x: p.x - R, y: p.y - R, w: R * 2, h: R * 2 }, w, h),
      peakScore: Number(p.score.toFixed(3)),
    }));
}

/**
 * Classifies a grade banner rectangle (Ур. 1..7, ЖУТКАЯ, ПУСТО) from its HSV color distribution.
 */
export function classifyAffixBannerGrade(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  bannerRect: Rect
): AffixCardClassification {
  const w = Math.floor(width);
  const h = Math.floor(height);
  const r = clampRect(bannerRect, w, h);
  if (r.w < 4 || r.h < 2 || rgba.length < w * h * 4) {
    return { kind: 'empty' };
  }

  const x0 = r.x + Math.floor(r.w * 0.08);
  const x1 = r.x + Math.ceil(r.w * 0.92);
  const y0 = r.y + Math.floor(r.h * 0.10);
  const y1 = Math.max(y0 + 1, r.y + Math.ceil(r.h * 0.90));
  const stepX = Math.max(1, Math.floor((x1 - x0) / 28));
  const stepY = Math.max(1, Math.floor((y1 - y0) / 6));

  let cosSum = 0;
  let sinSum = 0;
  let colorWeight = 0;
  let coloredCount = 0;
  let totalCount = 0;
  let vSum = 0;

  for (let y = y0; y < y1; y += stepY) {
    for (let x = x0; x < x1; x += stepX) {
      const idx = (y * w + x) * 4;
      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      totalCount++;
      vSum += hsv.v;
      // Exclude dark shadows and white banner text
      if (hsv.s >= 0.36 && hsv.v >= 0.28) {
        const rad = (hsv.h * Math.PI) / 180;
        const wt = hsv.s * hsv.v;
        cosSum += Math.cos(rad) * wt;
        sinSum += Math.sin(rad) * wt;
        colorWeight += wt;
        coloredCount++;
      }
    }
  }

  if (totalCount === 0 || colorWeight <= 1e-6 || coloredCount / totalCount < 0.16) {
    return { kind: 'empty' };
  }
  const meanV = vSum / totalCount;
  if (meanV < 0.20) {
    return { kind: 'empty' };
  }

  let hue = (Math.atan2(sinSum, cosSum) * 180) / Math.PI;
  if (hue < 0) hue += 360;

  if (hue >= 342 || hue < 10) {
    return { kind: 'cursed' };
  }
  if (hue >= 10 && hue < 40) {
    return { kind: 'graded', level: 5 }; // Древняя (Orange-Red)
  }
  if (hue >= 40 && hue < 68) {
    return { kind: 'graded', level: 4 }; // Легендарная (Yellow-Gold)
  }
  if (hue >= 68 && hue < 157) {
    return { kind: 'graded', level: 1 }; // Обычная (Green)
  }
  if (hue >= 157 && hue < 190) {
    return { kind: 'graded', level: 6 }; // Божественная (Cyan)
  }
  if (hue >= 190 && hue < 245) {
    return { kind: 'graded', level: 2 }; // Необычная (Blue)
  }
  if (hue >= 245 && hue < 285) {
    return { kind: 'graded', level: 7 }; // Бессмертная (Purple)
  }
  return { kind: 'graded', level: 3 }; // Редкая (Pink/Magenta, 285..342)
}

/**
 * Dynamically segments a vertical affix column in the All-Affixes modal.
 * Handles:
 *  - [card body + right icon] -> [grade banner] -> [optional attached crimson cursed strip]
 *  - standalone ЖУТКАЯ cards
 *  - ПУСТО empty slots
 * Guarantees iconRect sits strictly inside [card body] and never bleeds into banners or attached crimson strips.
 */
export function scanAffixColumnSlots(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  colRect: Rect
): ScannedAffixColumn {
  const w = Math.floor(width);
  const h = Math.floor(height);
  const c = clampRect(colRect, w, h);
  if (c.w < 16 || c.h < 24 || rgba.length < w * h * 4) {
    return { slots: [], cursedCount: 0 };
  }

  // Scan strictly left-center 62% of column width so right-side card icons never pollute banner detection
  const scanX0 = c.x + Math.round(c.w * 0.08);
  const scanX1 = c.x + Math.round(c.w * 0.70);
  const stepX = Math.max(1, Math.floor((scanX1 - scanX0) / 48));

  const rowBannerFrac = new Float32Array(c.h);
  const rowCrimsonFrac = new Float32Array(c.h);
  const rowMeanV = new Float32Array(c.h);

  for (let ry = 0; ry < c.h; ry++) {
    const py = c.y + ry;
    let bannerHits = 0;
    let crimsonHits = 0;
    let vSum = 0;
    let n = 0;

    for (let px = scanX0; px < scanX1; px += stepX) {
      const idx = (py * w + px) * 4;
      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      // Banner pixels: bright saturated tint; crimson/orange-red card bodies (V < 0.42) are excluded
      const isWarmDarkHue = hsv.h >= 334 || hsv.h <= 34;
      if (hsv.s >= 0.48 && (isWarmDarkHue ? hsv.v >= 0.42 : hsv.v >= 0.32)) {
        bannerHits++;
      }
      // Attached crimson strip pixels: deep crimson red (V in 0.16..0.39, S >= 0.45)
      if ((hsv.h >= 335 || hsv.h <= 14) && hsv.s >= 0.45 && hsv.v >= 0.16 && hsv.v < 0.40) {
        crimsonHits++;
      }
      vSum += hsv.v;
      n++;
    }

    if (n > 0) {
      rowBannerFrac[ry] = bannerHits / n;
      rowCrimsonFrac[ry] = crimsonHits / n;
      rowMeanV[ry] = vSum / n;
    }
  }

  // Group contiguous banner rows (allowing 1-row anti-aliasing gap)
  const minBannerH = Math.max(4, Math.round(c.h * 0.020));
  const maxBannerH = Math.max(18, Math.round(c.h * 0.095));
  const bannerRuns: Array<{ y0: number; y1: number }> = [];

  const acceptBannerRun = (y0: number, y1: number) => {
    const len = y1 - y0 + 1;
    if (len < minBannerH || len > maxBannerH) return;
    let peakV = 0;
    let peakBf = 0;
    let sumV = 0;
    for (let ry = y0; ry <= y1; ry++) {
      if (rowMeanV[ry] > peakV) peakV = rowMeanV[ry];
      if (rowBannerFrac[ry] > peakBf) peakBf = rowBannerFrac[ry];
      sumV += rowMeanV[ry];
    }
    const meanV = sumV / len;
    if (peakBf >= 0.58 && peakV >= 0.34 && meanV >= 0.31) {
      bannerRuns.push({ y0, y1 });
    }
  };

  let inRun = false;
  let runStart = 0;
  let gap = 0;
  for (let ry = 0; ry < c.h; ry++) {
    const isBannerRow = rowBannerFrac[ry] >= 0.38;
    if (isBannerRow) {
      if (!inRun) {
        inRun = true;
        runStart = ry;
      }
      gap = 0;
    } else if (inRun) {
      gap++;
      if (gap > 2) {
        acceptBannerRun(runStart, ry - gap);
        inRun = false;
      }
    }
  }
  if (inRun) {
    acceptBannerRun(runStart, c.h - 1 - gap);
  }

  const slots: ScannedAffixCard[] = [];
  let cursedCount = 0;
  let cursorRy = 0;

  for (let bIdx = 0; bIdx < bannerRuns.length; bIdx++) {
    const run = bannerRuns[bIdx];
    let bodyTopRy = cursorRy + (cursorRy > 0 ? 2 : 0);
    const bodyBottomRy = run.y0 - 2;
    let bodyH = bodyBottomRy - bodyTopRy + 1;

    if (bodyH < Math.max(12, Math.round(c.h * 0.055))) {
      cursorRy = run.y1 + 1;
      continue;
    }

    // Trim any leading dark empty ПУСТО slot above a card body so iconRect stays on the card
    if (bodyH > Math.round(c.w * 0.42)) {
      let darkGapRun = 0;
      let firstBrightRy = -1;
      for (let ry = bodyTopRy; ry <= bodyBottomRy - Math.round(c.w * 0.20); ry++) {
        if (rowMeanV[ry] <= 0.14 && rowBannerFrac[ry] < 0.15) {
          darkGapRun++;
        } else if (darkGapRun >= 15 && rowMeanV[ry] >= 0.18) {
          firstBrightRy = ry;
          break;
        } else if (rowMeanV[ry] > 0.16) {
          darkGapRun = 0;
        }
      }
      if (firstBrightRy !== -1 && bodyBottomRy - firstBrightRy + 1 >= Math.max(18, Math.round(c.h * 0.07))) {
        bodyTopRy = Math.max(bodyTopRy, firstBrightRy - 2);
        bodyH = bodyBottomRy - bodyTopRy + 1;
      }
    }

    const bannerRect = clampRect(
      {
        x: c.x + 2,
        y: c.y + run.y0,
        w: c.w - 4,
        h: run.y1 - run.y0 + 1,
      },
      w,
      h
    );

    const cls = classifyAffixBannerGrade(rgba, w, h, bannerRect);
    if (cls.kind === 'empty') {
      cursorRy = run.y1 + 1;
      continue;
    }

    const bodyRect = clampRect(
      {
        x: c.x,
        y: c.y + bodyTopRy,
        w: c.w,
        h: bodyH,
      },
      w,
      h
    );

    // Top-right aligned strictly inside card body (never bleeds into banner or attached strip)
    const iconSize = Math.max(
      8,
      Math.min(Math.round(c.w * 0.170), Math.max(8, bodyRect.h - 6))
    );
    const iconRect = clampRect(
      {
        x: c.x + c.w - Math.round(c.w * 0.052) - iconSize,
        y:
          bodyRect.y +
          Math.min(Math.round(c.w * 0.048), Math.max(2, Math.floor((bodyRect.h - iconSize) / 2))),
        w: iconSize,
        h: iconSize,
      },
      w,
      h
    );

    // Check for optional attached crimson strip right below this graded banner
    let hasAttachedCursedStrip = false;
    let attachedCursedRect: Rect | undefined;
    let nextCursorRy = run.y1 + 1;

    if (cls.kind === 'graded') {
      const stripMaxRy =
        bIdx + 1 < bannerRuns.length ? bannerRuns[bIdx + 1].y0 - 4 : c.h - 1;
      const stripLimitRy = Math.min(stripMaxRy, run.y1 + Math.round(c.h * 0.090));
      let crimsonRows = 0;
      let lastCrimsonRy = run.y1;
      for (let ry = run.y1 + 2; ry <= stripLimitRy; ry++) {
        if (ry >= c.h) break;
        if (rowCrimsonFrac[ry] >= 0.45 && rowMeanV[ry] < 0.50 && rowBannerFrac[ry] < 0.35) {
          crimsonRows++;
          lastCrimsonRy = ry;
        } else if (crimsonRows > 0 && rowCrimsonFrac[ry] < 0.20) {
          break;
        }
      }
      const minStripRows = Math.max(4, Math.round(c.h * 0.018));
      const availStripRows = Math.max(0, stripLimitRy - (run.y1 + 1));
      const effectiveMinStripRows =
        bIdx === bannerRuns.length - 1 && availStripRows < minStripRows + 2
          ? Math.max(2, Math.min(minStripRows, availStripRows - 3))
          : minStripRows;

      if (crimsonRows >= effectiveMinStripRows) {
        hasAttachedCursedStrip = true;
        attachedCursedRect = clampRect(
          {
            x: c.x,
            y: c.y + run.y1 + 2,
            w: c.w,
            h: Math.max(12, lastCrimsonRy - run.y1),
          },
          w,
          h
        );
        nextCursorRy = lastCrimsonRy + 1;
      }
    }

    if (cls.kind === 'cursed') {
      cursedCount++;
    } else if (hasAttachedCursedStrip) {
      cursedCount++;
    }

    slots.push({
      kind: cls.kind === 'cursed' ? 'cursed' : 'graded',
      level: cls.level,
      bodyRect,
      iconRect,
      bannerRect,
      hasAttachedCursedStrip,
      attachedCursedRect,
    });

    cursorRy = nextCursorRy;
  }

  // Inspect trailing region after the final banner/strip for bottom-clipped Ancient NPC or ЖУТКАЯ cards
  let remStartRy = cursorRy + (cursorRy > 0 ? 2 : 0);
  if (c.h - remStartRy > Math.round(c.w * 0.45)) {
    // Advance past any empty ПУСТО slate gap between the last banner and a bottom-clipped card
    const minTrailingH = Math.max(24, Math.round(c.h * 0.11));
    for (let ry = remStartRy; ry <= c.h - minTrailingH; ry += 2) {
      let rowWarmOrCrim = 0;
      let rowTot = 0;
      for (let x = scanX0; x < scanX1; x += stepX) {
        const idx = ((c.y + ry) * w + x) * 4;
        const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
        rowTot++;
        if (
          (hsv.h >= 8 && hsv.h <= 34 && hsv.s >= 0.28 && hsv.v >= 0.20) ||
          ((hsv.h >= 335 || hsv.h <= 10) && hsv.s >= 0.22 && hsv.v >= 0.18)
        ) {
          rowWarmOrCrim++;
        }
      }
      if (rowTot > 0 && rowWarmOrCrim / rowTot >= 0.25) {
        remStartRy = ry;
        break;
      }
    }
  }
  const remH = c.h - remStartRy;
  if (remH >= Math.max(20, Math.round(c.h * 0.08))) {
    const trailingBodyRect = clampRect(
      { x: c.x, y: c.y + remStartRy, w: c.w, h: remH },
      w,
      h
    );
    const iconSize = Math.max(8, Math.min(Math.round(c.w * 0.170), Math.max(8, remH - 6)));
    const trailingIconRect = clampRect(
      {
        x: c.x + c.w - Math.round(c.w * 0.052) - iconSize,
        y:
          trailingBodyRect.y +
          Math.min(Math.round(c.w * 0.048), Math.max(2, Math.floor((remH - iconSize) / 2))),
        w: iconSize,
        h: iconSize,
      },
      w,
      h
    );

    let warmBodyPx = 0;
    let crimsonBodyPx = 0;
    let bodyTot = 0;
    const bx1 = trailingBodyRect.x + Math.round(trailingBodyRect.w * 0.65);
    for (let y = trailingBodyRect.y + 3; y < trailingBodyRect.y + trailingBodyRect.h - 2; y += 3) {
      for (let x = trailingBodyRect.x + 6; x < bx1; x += 4) {
        const idx = (y * w + x) * 4;
        const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
        bodyTot++;
        if (hsv.h >= 8 && hsv.h <= 34 && hsv.s >= 0.28 && hsv.v >= 0.20) {
          warmBodyPx++;
        } else if ((hsv.h >= 335 || hsv.h <= 10) && hsv.s >= 0.22 && hsv.v >= 0.18) {
          crimsonBodyPx++;
        }
      }
    }
    const warmBodyFrac = bodyTot > 0 ? warmBodyPx / bodyTot : 0;
    const crimsonBodyFrac = bodyTot > 0 ? crimsonBodyPx / bodyTot : 0;

    let orangeIconPx = 0;
    let crimsonIconPx = 0;
    let iconTot = 0;
    for (let y = trailingIconRect.y; y < trailingIconRect.y + trailingIconRect.h; y += 2) {
      for (let x = trailingIconRect.x; x < trailingIconRect.x + trailingIconRect.w; x += 2) {
        const idx = (y * w + x) * 4;
        const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
        iconTot++;
        if (hsv.h >= 8 && hsv.h <= 38 && hsv.s >= 0.45 && hsv.v >= 0.25) {
          orangeIconPx++;
        } else if ((hsv.h >= 338 || hsv.h <= 8) && hsv.s >= 0.45 && hsv.v >= 0.25) {
          crimsonIconPx++;
        }
      }
    }
    const orangeIconFrac = iconTot > 0 ? orangeIconPx / iconTot : 0;
    const crimsonIconFrac = iconTot > 0 ? crimsonIconPx / iconTot : 0;

    const trailingBannerRect = clampRect(
      { x: c.x + 2, y: c.y + c.h - 1, w: c.w - 4, h: 1 },
      w,
      h
    );

    if (remH >= Math.max(24, Math.round(c.h * 0.11)) && (warmBodyFrac >= 0.25 || orangeIconFrac >= 0.22)) {
      slots.push({
        kind: 'graded',
        level: 5,
        bodyRect: trailingBodyRect,
        iconRect: trailingIconRect,
        bannerRect: trailingBannerRect,
        hasAttachedCursedStrip: false,
        bannerClipped: true,
      });
    } else if (crimsonBodyFrac >= 0.22 || (crimsonIconFrac >= 0.25 && warmBodyFrac < 0.15)) {
      cursedCount++;
      slots.push({
        kind: 'cursed',
        bodyRect: trailingBodyRect,
        iconRect: trailingIconRect,
        bannerRect: trailingBannerRect,
        hasAttachedCursedStrip: false,
        bannerClipped: true,
      });
    }
  }

  return { slots, cursedCount };
}

/**
 * Computes a 324-float L2-normalized signature (10x10 spatial RGB + 24-bin HSV histogram)
 * with optional inner-border inset, circular masking, and central white-digit glare suppression.
 */
export function computeMaskedIconSignature(
  rgba: Uint8ClampedArray | Uint8Array | number[],
  width: number,
  height: number,
  options: SignatureOptions = {}
): Float32Array {
  const sig = new Float32Array(SIG_LEN);
  const fullW = Math.floor(width);
  const fullH = Math.floor(height);
  if (fullW <= 0 || fullH <= 0 || rgba.length < fullW * fullH * 4) {
    return sig;
  }

  const insetFrac = clamp(options.insetFrac ?? 0, 0, 0.35);
  const insetX = Math.floor(fullW * insetFrac);
  const insetY = Math.floor(fullH * insetFrac);
  const xStart = insetX;
  const xEnd = Math.max(xStart + 1, fullW - insetX);
  const yStart = insetY;
  const yEnd = Math.max(yStart + 1, fullH - insetY);
  const subW = xEnd - xStart;
  const subH = yEnd - yStart;

  const cx = xStart + (subW - 1) / 2;
  const cy = yStart + (subH - 1) / 2;
  const radius = Math.max(1, Math.min(subW, subH) / 2);

  const maskCircle = Boolean(options.maskCircle);
  const maskWhite = Boolean(options.maskCenterWhiteDigits);

  const cellValid = new Uint8Array(SIG_GRID * SIG_GRID);

  // 1. 10x10 spatial RGB grid (300 floats)
  for (let gy = 0; gy < SIG_GRID; gy++) {
    const gy0 = yStart + Math.floor((gy * subH) / SIG_GRID);
    const gy1 = Math.min(yEnd, Math.max(gy0 + 1, yStart + Math.floor(((gy + 1) * subH) / SIG_GRID)));

    for (let gx = 0; gx < SIG_GRID; gx++) {
      const gx0 = xStart + Math.floor((gx * subW) / SIG_GRID);
      const gx1 = Math.min(xEnd, Math.max(gx0 + 1, xStart + Math.floor(((gx + 1) * subW) / SIG_GRID)));

      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let weightSum = 0;

      for (let y = gy0; y < gy1; y++) {
        const rowOffset = y * fullW * 4;
        for (let x = gx0; x < gx1; x++) {
          const rn = Math.hypot(x - cx, y - cy) / radius;
          if (maskCircle && rn > 0.97) continue;

          const idx = rowOffset + x * 4;
          const a = (rgba[idx + 3] ?? 255) / 255;
          if (a <= 0.02) continue;

          if (maskWhite && rn < 0.65) {
            const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
            if (hsv.v > 0.78 && hsv.s < 0.28) continue;
          }

          rSum += (rgba[idx] / 255) * a;
          gSum += (rgba[idx + 1] / 255) * a;
          bSum += (rgba[idx + 2] / 255) * a;
          weightSum += a;
        }
      }

      const cellIdx = gy * SIG_GRID + gx;
      const cellOffset = cellIdx * 3;
      if (weightSum > 0) {
        sig[cellOffset] = rSum / weightSum;
        sig[cellOffset + 1] = gSum / weightSum;
        sig[cellOffset + 2] = bSum / weightSum;
        cellValid[cellIdx] = 1;
      }
    }
  }

  // Fill any totally masked cells (e.g. thick white digit stroke) from valid 4-neighbors
  for (let gy = 0; gy < SIG_GRID; gy++) {
    for (let gx = 0; gx < SIG_GRID; gx++) {
      const cellIdx = gy * SIG_GRID + gx;
      if (cellValid[cellIdx]) continue;
      let nr = 0;
      let ng = 0;
      let nb = 0;
      let nCount = 0;
      const neighbors = [
        [gx - 1, gy],
        [gx + 1, gy],
        [gx, gy - 1],
        [gx, gy + 1],
      ];
      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < SIG_GRID && ny >= 0 && ny < SIG_GRID) {
          const nIdx = ny * SIG_GRID + nx;
          if (cellValid[nIdx]) {
            nr += sig[nIdx * 3];
            ng += sig[nIdx * 3 + 1];
            nb += sig[nIdx * 3 + 2];
            nCount++;
          }
        }
      }
      if (nCount > 0) {
        sig[cellIdx * 3] = nr / nCount;
        sig[cellIdx * 3 + 1] = ng / nCount;
        sig[cellIdx * 3 + 2] = nb / nCount;
      }
    }
  }

  // Optional zero-mean centering (ZNCC) for tinted affix cards inside colored modal frames
  if (options.centered) {
    let mR = 0;
    let mG = 0;
    let mB = 0;
    let validCells = 0;
    for (let i = 0; i < SIG_GRID * SIG_GRID; i++) {
      if (cellValid[i] || sig[i * 3] + sig[i * 3 + 1] + sig[i * 3 + 2] > 0) {
        mR += sig[i * 3];
        mG += sig[i * 3 + 1];
        mB += sig[i * 3 + 2];
        validCells++;
      }
    }
    if (validCells > 0) {
      mR /= validCells;
      mG /= validCells;
      mB /= validCells;
      for (let i = 0; i < SIG_GRID * SIG_GRID; i++) {
        sig[i * 3] -= mR;
        sig[i * 3 + 1] -= mG;
        sig[i * 3 + 2] -= mB;
      }
    }
  }

  // 2. 24-bin HSV hue/saturation histogram
  const hist = new Float32Array(SIG_HIST_LEN);
  let histWeight = 0;

  for (let y = yStart; y < yEnd; y++) {
    const rowOffset = y * fullW * 4;
    for (let x = xStart; x < xEnd; x++) {
      const rn = Math.hypot(x - cx, y - cy) / radius;
      if (maskCircle && rn > 0.97) continue;

      const idx = rowOffset + x * 4;
      const a = (rgba[idx + 3] ?? 255) / 255;
      if (a <= 0.05) continue;

      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      if (maskWhite && rn < 0.65 && hsv.v > 0.78 && hsv.s < 0.28) continue;

      let bin: number;
      if (hsv.s < 0.18) {
        bin = 20 + Math.min(3, Math.floor(hsv.v * 4));
      } else {
        const hueBin = Math.min(9, Math.floor((hsv.h / 360) * 10));
        bin = hsv.s >= 0.55 ? 10 + hueBin : hueBin;
      }
      hist[bin] += a;
      histWeight += a;
    }
  }

  // Balance spatial RGB and HSV histogram (82/18 for centered ZNCC, 90/10 for uncentered)
  let spatialSumSq = 0;
  for (let i = 0; i < SIG_SPATIAL_LEN; i++) {
    spatialSumSq += sig[i] * sig[i];
  }
  const spatialNorm = Math.sqrt(spatialSumSq);
  const targetSpatialEnergy = options.centered ? 0.82 : 0.90;
  const spatialEnergy = spatialNorm > 1e-6 ? targetSpatialEnergy : 0;
  if (spatialNorm > 1e-6) {
    const scale = Math.sqrt(spatialEnergy) / spatialNorm;
    for (let i = 0; i < SIG_SPATIAL_LEN; i++) {
      sig[i] *= scale;
    }
  }

  if (histWeight > 0) {
    let histSumSq = 0;
    for (let i = 0; i < SIG_HIST_LEN; i++) {
      histSumSq += hist[i] * hist[i];
    }
    const histNorm = Math.sqrt(histSumSq);
    if (histNorm > 1e-8) {
      const histEnergy = spatialEnergy > 0 ? 1 - spatialEnergy : 1.0;
      const scale = Math.sqrt(histEnergy) / histNorm;
      for (let i = 0; i < SIG_HIST_LEN; i++) {
        sig[SIG_SPATIAL_LEN + i] = hist[i] * scale;
      }
    }
  }

  // 3. Final L2 normalization
  let sumSq = 0;
  for (let i = 0; i < SIG_LEN; i++) {
    sumSq += sig[i] * sig[i];
  }
  const norm = Math.sqrt(sumSq);
  if (norm > 1e-8) {
    const inv = 1 / norm;
    for (let i = 0; i < SIG_LEN; i++) {
      sig[i] *= inv;
    }
  }

  return sig;
}

/**
 * Matches an array of crop signatures (or single signature) against templates,
 * returning best match and top alternatives.
 */
export function matchCandidates(
  cropSigs: Float32Array[],
  templates: IconTemplate[],
  options?: { minScore?: number; topK?: number }
): CandidateMatch | null {
  if (cropSigs.length === 0 || templates.length === 0) return null;
  const minScore = options?.minScore ?? 0.55;
  const topK = options?.topK ?? 4;

  const scored: Array<{ id: string; rawScore: number; effectiveScore: number }> = [];
  for (const tpl of templates) {
    let bestRaw = 0;
    for (const cropSig of cropSigs) {
      const s = scoreSignatureSimilarity(cropSig, tpl.sig);
      if (s > bestRaw) bestRaw = s;
    }
    const effectiveScore = clamp(bestRaw + (tpl.priorityBonus ?? 0), 0, 1);
    scored.push({ id: tpl.id, rawScore: bestRaw, effectiveScore });
  }

  scored.sort((a, b) => b.effectiveScore - a.effectiveScore);
  const top = scored[0];
  if (!top || top.rawScore < minScore) return null;

  return {
    id: top.id,
    score: Number(top.rawScore.toFixed(4)),
    alternatives: scored.slice(0, topK).map((s) => ({
      id: s.id,
      score: Number(s.rawScore.toFixed(4)),
    })),
  };
}

/**
 * Reconciles 1..6 modal column items with bottom HUD 6-slot inventory detections
 * when both are visible in the same screenshot.
 */
export function reconcileItemDetections(
  modalDetections: SlotItemDetection[],
  hudDetections: SlotItemDetection[]
): ImportedItemEntry[] {
  const bySlot = new Map<number, { modal?: SlotItemDetection; hud?: SlotItemDetection }>();
  for (const d of modalDetections) {
    const entry = bySlot.get(d.slotIndex) ?? {};
    entry.modal = d;
    bySlot.set(d.slotIndex, entry);
  }
  for (const d of hudDetections) {
    const entry = bySlot.get(d.slotIndex) ?? {};
    entry.hud = d;
    bySlot.set(d.slotIndex, entry);
  }

  const orderedSlots = [...bySlot.keys()].sort((a, b) => a - b);
  const result: ImportedItemEntry[] = [];

  for (const slotIdx of orderedSlots) {
    const pair = bySlot.get(slotIdx)!;
    if (pair.modal && pair.hud) {
      if (pair.modal.kind === pair.hud.kind && pair.modal.id === pair.hud.id) {
        result.push({
          kind: pair.modal.kind,
          id: pair.modal.id,
          name: pair.modal.name,
          img: pair.modal.img,
          confidence: clamp(Math.round(Math.max(pair.modal.score, pair.hud.score) * 100), 0, 100),
          source: 'reconciled',
          slotIndex: slotIdx,
        });
      } else {
        const winner = pair.hud.score >= pair.modal.score ? pair.hud : pair.modal;
        result.push({
          kind: winner.kind,
          id: winner.id,
          name: winner.name,
          img: winner.img,
          confidence: clamp(Math.round(winner.score * 100), 0, 100),
          source: winner.source,
          slotIndex: slotIdx,
        });
      }
    } else {
      const only = pair.modal ?? pair.hud!;
      result.push({
        kind: only.kind,
        id: only.id,
        name: only.name,
        img: only.img,
        confidence: clamp(Math.round(only.score * 100), 0, 100),
        source: only.source,
        slotIndex: slotIdx,
      });
    }
  }

  return result;
}

/**
 * Deterministic merge/replace rules applying parsed screenshot state onto previous RunLoadout.
 * Preserves affixes/cursedAffixes/npcAffixes on 'hud' imports and preserves souvenirs on modal-only snips.
 */
export function applyImportedScreenshotToLoadout(
  prevLoadout: RunLoadout,
  imported: ParsedScreenshotResult,
  options: ApplyImportOptions = {}
): RunLoadout {
  const prevComponents = getOwnedComponents(prevLoadout);
  const nextComponents: Record<string, number> = {};

  // Preserve manual recipe:* keys and non-HUD component tracking unless replaced by imported HUD components
  const keysToReplace = new Set<string>([
    ...KNOWN_HUD_COMPONENT_KEYS,
    ...(options.previousImportedComponentKeys ?? []),
  ]);
  for (const [k, count] of Object.entries(prevComponents)) {
    if (k.startsWith('recipe:') || !keysToReplace.has(k)) {
      nextComponents[k] = count;
    }
  }

  const nextItems: string[] = [];
  const seenItems = new Set<string>();
  for (const entry of imported.items) {
    if (entry.kind === 'item') {
      if (!seenItems.has(entry.id) && entry.id !== 'aghanims-shard') {
        seenItems.add(entry.id);
        nextItems.push(entry.id);
      }
    } else {
      nextComponents[entry.id] = (nextComponents[entry.id] ?? 0) + 1;
    }
  }

  if (imported.hasShard) {
    nextItems.push('aghanims-shard');
  } else if (
    imported.kind === 'affixes' &&
    !imported.hudVisible &&
    prevLoadout.items.includes('aghanims-shard')
  ) {
    nextItems.push('aghanims-shard');
  }

  // Souvenirs: replace when HUD souvenir strip is visible; merge linked souvenir affixes if HUD is hidden
  const nextSouvenirs =
    imported.souvenirs.length > 0
      ? imported.hudVisible
        ? Array.from(new Set(imported.souvenirs.map((s) => s.id)))
        : Array.from(new Set([...prevLoadout.souvenirs, ...imported.souvenirs.map((s) => s.id)]))
      : [...prevLoadout.souvenirs];

  // Affixes & cursed: update on 'affixes' modal; preserve on 'hud'
  let nextAffixStacks = getAffixStacks(prevLoadout);
  let nextCursedAffixes = prevLoadout.cursedAffixes ? { ...prevLoadout.cursedAffixes } : undefined;
  let nextAttachedCursedAffixes: Record<string, Array<AttachedCursedAffix | null>> | undefined =
    prevLoadout.attachedCursedAffixes
      ? Object.fromEntries(
          Object.entries(prevLoadout.attachedCursedAffixes).map(([k, arr]) => [
            k,
            arr.map((item) => (item ? { ...item } : null)),
          ])
        )
      : undefined;
  let nextNpcAffixes = prevLoadout.npcAffixes ? [...prevLoadout.npcAffixes] : undefined;

  if (imported.kind === 'affixes') {
    nextAffixStacks = {};
    const builtAttached: Record<string, Array<AttachedCursedAffix | null>> = {};
    const transferredCounts = new Map<string, number>();

    for (const af of imported.affixes) {
      if (!nextAffixStacks[af.id]) nextAffixStacks[af.id] = [];
      const copyIdx = nextAffixStacks[af.id].length;
      nextAffixStacks[af.id].push(af.level);

      if (af.attachedCursed) {
        if (!builtAttached[af.id]) {
          builtAttached[af.id] = Array<AttachedCursedAffix | null>(copyIdx).fill(null);
        }
        while (builtAttached[af.id].length < copyIdx) {
          builtAttached[af.id].push(null);
        }
        const validId =
          af.attachedCursed.id === 'cursed' || af.attachedCursed.id in CURSED_AFFIX_BY_ID
            ? af.attachedCursed.id
            : 'cursed';
        const rawLv = Math.round(af.attachedCursed.level);
        const validLevel = (rawLv <= 1 ? 1 : rawLv === 2 ? 2 : rawLv === 3 ? 3 : 4) as CursedAffixLevel;
        builtAttached[af.id].push({ id: validId, level: validLevel });
        transferredCounts.set(validId, (transferredCounts.get(validId) ?? 0) + 1);
      } else if (builtAttached[af.id]) {
        builtAttached[af.id].push(null);
      }
    }
    nextAttachedCursedAffixes = Object.keys(builtAttached).length > 0 ? builtAttached : undefined;

    if (imported.cursedDetails && imported.cursedDetails.length > 0) {
      const remainingToConsume = new Map(transferredCounts);
      const consumedIdx = new Set<number>();

      for (let i = 0; i < imported.cursedDetails.length; i++) {
        const entry = imported.cursedDetails[i];
        if (!entry.attached) continue;
        const rem = remainingToConsume.get(entry.id) ?? 0;
        if (rem > 0) {
          remainingToConsume.set(entry.id, rem - 1);
          consumedIdx.add(i);
        }
      }
      for (let i = 0; i < imported.cursedDetails.length; i++) {
        if (consumedIdx.has(i)) continue;
        const entry = imported.cursedDetails[i];
        const rem = remainingToConsume.get(entry.id) ?? 0;
        if (rem > 0) {
          remainingToConsume.set(entry.id, rem - 1);
          consumedIdx.add(i);
        }
      }

      const counts: Record<string, number> = {};
      for (let i = 0; i < imported.cursedDetails.length; i++) {
        if (consumedIdx.has(i)) continue;
        const entry = imported.cursedDetails[i];
        counts[entry.id] = (counts[entry.id] ?? 0) + 1;
      }
      nextCursedAffixes = Object.keys(counts).length > 0 ? counts : undefined;
    } else {
      nextCursedAffixes = imported.cursedCount > 0 ? { cursed: imported.cursedCount } : undefined;
    }
    if (imported.npcDetails && imported.npcDetails.length > 0) {
      nextNpcAffixes = imported.npcDetails.map((n) =>
        n.id && n.id !== 'NPC_UNKNOWN' ? n.id : n.label
      );
    } else {
      nextNpcAffixes = imported.npcAffixes.length > 0 ? [...imported.npcAffixes] : undefined;
    }
  }

  return {
    souvenirs: nextSouvenirs,
    items: nextItems,
    components: nextComponents,
    affixStacks: nextAffixStacks,
    cursedAffixes: nextCursedAffixes,
    attachedCursedAffixes: nextAttachedCursedAffixes,
    npcAffixes: nextNpcAffixes,
  };
}

export function buildImportedLoadoutPatch(
  currentLoadout: RunLoadout,
  _guide: Pick<Wave1HeroGuide, 'heroId'>,
  parsedResult: ParsedScreenshotResult,
  options: ApplyImportOptions = {}
): RunLoadout {
  return applyImportedScreenshotToLoadout(currentLoadout, parsedResult, options);
}

/**
 * Checks whether an icon crop inside an Ancient (Ур. 5 Древняя) card looks like the
 * NPC deal skull/jester emblem (e.g. Стеклянная пушка / Заклятая сделка) rather than a hero ability.
 */
export function isLikelyNpcDealCrop(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  bodyRect: Rect,
  iconRect: Rect,
  bestHeroScore: number
): boolean {
  const iconStats = clampRect(iconRect, width, height);
  const bodyStats = clampRect(bodyRect, width, height);

  // Measure warm orange/crimson concentration in the icon and card body
  let orangeIconPx = 0;
  let iconTot = 0;
  for (let y = iconStats.y; y < iconStats.y + iconStats.h; y += 2) {
    for (let x = iconStats.x; x < iconStats.x + iconStats.w; x += 2) {
      const idx = (y * width + x) * 4;
      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      iconTot++;
      if ((hsv.h <= 34 || hsv.h >= 342) && hsv.s >= 0.45 && hsv.v >= 0.25) {
        orangeIconPx++;
      }
    }
  }
  const orangeIconFrac = iconTot > 0 ? orangeIconPx / iconTot : 0;

  // Measure card body hue in left-center text area
  let warmBodyPx = 0;
  let bodyTot = 0;
  const bx1 = bodyStats.x + Math.round(bodyStats.w * 0.65);
  for (let y = bodyStats.y + 4; y < bodyStats.y + bodyStats.h - 4; y += 3) {
    for (let x = bodyStats.x + 6; x < bx1; x += 4) {
      const idx = (y * width + x) * 4;
      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      bodyTot++;
      if (hsv.h >= 8 && hsv.h <= 32 && hsv.s >= 0.28 && hsv.v >= 0.20) {
        warmBodyPx++;
      }
    }
  }
  const warmBodyFrac = bodyTot > 0 ? warmBodyPx / bodyTot : 0;

  // If the icon is strongly orange/crimson (NPC deal skull) and doesn't strongly match a hero spell
  if (orangeIconFrac >= 0.42 && bestHeroScore < 0.72) {
    return true;
  }
  if (warmBodyFrac >= 0.30 && orangeIconFrac >= 0.28 && bestHeroScore < 0.75) {
    return true;
  }
  if (bestHeroScore < 0.35 && orangeIconFrac >= 0.22) {
    return true;
  }
  return false;
}

/**
 * Checks whether the Shard orb in the bottom HUD is lit blue/cyan (Shard owned).
 */
export function detectHudShardOwned(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number
): boolean {
  const hud = getHudRegions(width, height);
  const orb = clampRect(hud.shardOrb, width, height);
  let litBlue = 0;
  let tot = 0;
  for (let y = orb.y; y < orb.y + orb.h; y++) {
    for (let x = orb.x; x < orb.x + orb.w; x++) {
      const idx = (y * width + x) * 4;
      const hsv = rgbToHsv(rgba[idx], rgba[idx + 1], rgba[idx + 2]);
      tot++;
      if (hsv.h >= 180 && hsv.h <= 235 && hsv.s >= 0.45 && hsv.v >= 0.55) {
        litBlue++;
      }
    }
  }
  return tot > 0 && litBlue / tot >= 0.20;
}

/**
 * Ranks compatible affixes sharing the same ability/souvenir icon using active hero archetypes.
 */
function pickBestAffixForIcon(
  candidates: HeroAffix[],
  level: AffixBannerGrade,
  guide: Wave1HeroGuide,
  loadout: RunLoadout
): {
  chosen: HeroAffix;
  alternatives: HeroAffix[];
} {
  const gradeCompatible = candidates.filter((af) => {
    const minG = af.minGrade ?? 1;
    const maxG = af.maxGrade ?? (af.level4Cap ? 4 : 7);
    return level >= minG && level <= maxG;
  });
  const pool = gradeCompatible.length > 0 ? gradeCompatible : candidates;

  const ownedS = new Set(loadout.souvenirs);
  const activeArchetypes = guide.archetypes.filter((a) => ownedS.has(a.souvenirId));
  const ruleSets = activeArchetypes.length > 0 ? activeArchetypes : [guide.planB, guide.archetypes[0]].filter(Boolean);

  const ranked = [...pool].sort((a, b) => {
    let scoreA = a.sourceKind === 'souvenir' ? 92 : 65;
    let scoreB = b.sourceKind === 'souvenir' ? 92 : 65;
    for (const rs of ruleSets) {
      if (rs.keyAffixes[a.id]?.score && rs.keyAffixes[a.id].score > scoreA) {
        scoreA = rs.keyAffixes[a.id].score;
      }
      if (rs.keyAffixes[b.id]?.score && rs.keyAffixes[b.id].score > scoreB) {
        scoreB = rs.keyAffixes[b.id].score;
      }
    }
    return scoreB - scoreA;
  });

  return {
    chosen: ranked[0],
    alternatives: ranked,
  };
}

/**
 * Pure core parser operating on raw RGBA pixels + precomputed template signatures.
 * Used both in browser orchestrator and deterministic Node tests.
 */
export function parseScreenshotFromRgba(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number,
  context: {
    guide: Wave1HeroGuide;
    loadout: RunLoadout;
    itemTemplates: IconTemplate[];
    souvenirTemplates: IconTemplate[];
    affixTemplates: IconTemplate[];
    affixesByImg: Map<string, HeroAffix[]>;
    souvenirIdByAffixImg: Map<string, string>;
  }
): ParsedScreenshotResult {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const kind = detectScreenshotKind(rgba, width, height);

  if (kind === 'unknown') {
    const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      kind: 'unknown',
      width,
      height,
      items: [],
      hasShard: false,
      hudVisible: false,
      souvenirs: [],
      affixes: [],
      cursedCount: 0,
      npcAffixes: [],
      elapsedMs: Math.max(1, Math.round(end - start)),
    };
  }

  const resolvedModal = resolveAffixModalForImage(rgba, width, height);
  const isCroppedModal = kind === 'affixes' && resolvedModal.isCropped;

  const hud = getHudRegions(width, height);
  const hudDetections: SlotItemDetection[] = [];
  let hudSlotActiveCount = 0;

  // 1. Scan bottom HUD 6 inventory slots (skipped on cropped modal-only snips)
  if (!isCroppedModal) {
    for (let i = 0; i < hud.inventorySlots.length; i++) {
      const slotRect = hud.inventorySlots[i];
      const stats = analyzeRectVisualStats(rgba, width, height, slotRect);
      if (stats.stdV < 0.085 || stats.meanV < 0.15) continue;
      hudSlotActiveCount++;

      const crop = cropRgba(rgba, width, height, slotRect);
      const sigInset = computeMaskedIconSignature(crop.data, crop.w, crop.h, { insetFrac: 0.06 });
      const sigFull = computeMaskedIconSignature(crop.data, crop.w, crop.h, { insetFrac: 0.02 });
      const match = matchCandidates([sigInset, sigFull], context.itemTemplates, { minScore: 0.62 });
      if (match) {
        const tpl = context.itemTemplates.find((t) => t.id === match.id);
        if (tpl) {
          hudDetections.push({
            slotIndex: i,
            kind: tpl.kind === 'component' ? 'component' : 'item',
            id: tpl.id,
            name: tpl.label,
            img: tpl.img,
            score: match.score,
            source: 'hud',
          });
        }
      }
    }
  }

  // 2. Scan bottom-right Souvenirs strip dynamically (skipped on cropped modal-only snips)
  const souvenirCircles = isCroppedModal ? [] : detectSouvenirCircles(rgba, width, height);
  const matchedSouvenirs: ImportedSouvenirEntry[] = [];
  const usedSouvIds = new Set<string>();

  // Score each circle against souvenir templates, enforcing distinctness greedily by best score
  const circleRankings: Array<{
    circleIdx: number;
    scores: Array<{ id: string; label: string; img: string; score: number }>;
  }> = [];

  for (let cIdx = 0; cIdx < souvenirCircles.length; cIdx++) {
    const circle = souvenirCircles[cIdx];
    const jitterX = Math.max(1, Math.round(circle.radius / 10));
    const dxOffsets = [0, -jitterX, jitterX];
    const dyOffsets = [0, -1, 1];
    const cropSigs: Array<{
      sigMasked: Float32Array;
      sigCircleOnly: Float32Array;
      sigCenteredMasked: Float32Array;
      sigCenteredOnly: Float32Array;
    }> = [];
    for (const dy of dyOffsets) {
      for (const dx of dxOffsets) {
        const shiftedRect = clampRect(
          {
            x: circle.cropRect.x + dx,
            y: circle.cropRect.y + dy,
            w: circle.cropRect.w,
            h: circle.cropRect.h,
          },
          width,
          height
        );
        const crop = cropRgba(rgba, width, height, shiftedRect);
        cropSigs.push({
          sigMasked: computeMaskedIconSignature(crop.data, crop.w, crop.h, {
            maskCircle: true,
            maskCenterWhiteDigits: true,
            insetFrac: 0.02,
          }),
          sigCircleOnly: computeMaskedIconSignature(crop.data, crop.w, crop.h, {
            maskCircle: true,
            maskCenterWhiteDigits: false,
            insetFrac: 0.02,
          }),
          sigCenteredMasked: computeMaskedIconSignature(crop.data, crop.w, crop.h, {
            maskCircle: true,
            maskCenterWhiteDigits: true,
            insetFrac: 0.03,
            centered: true,
          }),
          sigCenteredOnly: computeMaskedIconSignature(crop.data, crop.w, crop.h, {
            maskCircle: true,
            maskCenterWhiteDigits: false,
            insetFrac: 0.03,
            centered: true,
          }),
        });
      }
    }

    const scored = context.souvenirTemplates
      .map((tpl) => {
        let bestCombo = 0;
        let bestRaw = 0;
        for (const cs of cropSigs) {
          const s1 = scoreSignatureSimilarity(cs.sigMasked, tpl.sig);
          const s2 = scoreSignatureSimilarity(cs.sigCircleOnly, tpl.sig);
          const raw = Math.max(s2, s1 * 0.97);
          let combo = raw;
          if (tpl.sigCentered) {
            const c1 = scoreSignatureSimilarity(cs.sigCenteredMasked, tpl.sigCentered);
            const c2 = scoreSignatureSimilarity(cs.sigCenteredOnly, tpl.sigCentered);
            const cent = Math.max(c2, c1 * 0.97);
            combo = 0.70 * raw + 0.30 * cent;
          }
          if (combo > bestCombo) {
            bestCombo = combo;
            bestRaw = raw;
          }
        }
        const eff = clamp(bestCombo + (tpl.priorityBonus ?? 0), 0, 1);
        return { id: tpl.id, label: tpl.label, img: tpl.img, score: bestRaw, eff };
      })
      .sort((a, b) => b.eff - a.eff);

    circleRankings.push({ circleIdx: cIdx, scores: scored });
  }

  // Assign best distinct souvenir per circle in order of peak confidence
  const assignedByCircle = new Map<number, ImportedSouvenirEntry>();
  const sortedCirclesByTop = [...circleRankings].sort(
    (a, b) => (b.scores[0]?.score ?? 0) - (a.scores[0]?.score ?? 0)
  );
  for (const cr of sortedCirclesByTop) {
    const pick = cr.scores.find((s) => !usedSouvIds.has(s.id) && s.score >= 0.62);
    if (pick) {
      usedSouvIds.add(pick.id);
      assignedByCircle.set(cr.circleIdx, {
        id: pick.id,
        name: pick.label,
        img: pick.img,
        confidence: clamp(Math.round(pick.score * 100), 0, 100),
      });
    }
  }
  for (let cIdx = 0; cIdx < souvenirCircles.length; cIdx++) {
    const item = assignedByCircle.get(cIdx);
    if (item) matchedSouvenirs.push(item);
  }

  const hudVisible = !isCroppedModal && (hudSlotActiveCount > 0 || souvenirCircles.length > 0);
  const hasShard = hudVisible ? detectHudShardOwned(rgba, width, height) : false;

  if (kind === 'hud') {
    const items = reconcileItemDetections([], hudDetections);
    const end = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      kind: 'hud',
      width,
      height,
      items,
      hasShard,
      hudVisible,
      souvenirs: matchedSouvenirs,
      affixes: [],
      cursedCount: 0,
      npcAffixes: [],
      elapsedMs: Math.max(1, Math.round(end - start)),
    };
  }

  // 3. 'affixes' modal: scan 1..6 occupied columns + reconcile items + match graded/cursed/npc/item affixes
  const modal = resolvedModal.modal;
  const modalDetections: SlotItemDetection[] = [];
  const importedAffixes: ImportedAffixEntry[] = [];
  const npcAffixes: string[] = [];
  const npcDetails: ImportedNpcAffixEntry[] = [];
  const cursedDetails: ImportedCursedEntry[] = [];
  let totalCursedCount = 0;

  const summaryCursed = parseCursedSummaryPanel(rgba, width, height, modal.modalRect);
  const linkedAttachedCursed: Array<{ affixIdx: number; cursedEntry: ImportedCursedEntry }> = [];

  for (const col of modal.columns) {
    const hStats = analyzeRectVisualStats(rgba, width, height, col.headerRect);
    const colScan = scanAffixColumnSlots(rgba, width, height, col.cardsRect);
    const hasHeaderItem = hStats.stdV >= 0.08 && hStats.meanV >= 0.14;
    if (!hasHeaderItem && colScan.slots.length === 0) continue;

    if (hasHeaderItem) {
      const hCrop = cropRgba(rgba, width, height, col.headerRect);
      const hSig = computeMaskedIconSignature(hCrop.data, hCrop.w, hCrop.h, { insetFrac: 0.05 });
      const hSigFull = computeMaskedIconSignature(hCrop.data, hCrop.w, hCrop.h, { insetFrac: 0.01 });
      const match = matchCandidates([hSig, hSigFull], context.itemTemplates, { minScore: 0.62 });
      if (match) {
        const tpl = context.itemTemplates.find((t) => t.id === match.id);
        if (tpl) {
          modalDetections.push({
            slotIndex: col.index,
            kind: tpl.kind === 'component' ? 'component' : 'item',
            id: tpl.id,
            name: tpl.label,
            img: tpl.img,
            score: match.score,
            source: 'modal',
          });
        }
      }
    }

    totalCursedCount += colScan.cursedCount;

    for (const slot of colScan.slots) {
      if (slot.kind === 'cursed') {
        cursedDetails.push(recognizeCursedCard(rgba, width, height, slot.bodyRect, false));
        continue;
      }

      let slotAttachedCursedEntry: ImportedCursedEntry | undefined;
      if (slot.hasAttachedCursedStrip) {
        if (slot.attachedCursedRect) {
          slotAttachedCursedEntry = recognizeCursedCard(
            rgba,
            width,
            height,
            slot.attachedCursedRect,
            true
          );
          cursedDetails.push(slotAttachedCursedEntry);
        } else {
          slotAttachedCursedEntry = {
            id: 'cursed',
            label: 'Жуткая примочка',
            confidence: 50,
            attached: true,
          };
          cursedDetails.push(slotAttachedCursedEntry);
        }
      }

      if (slot.kind !== 'graded' || !slot.level) continue;

      // Filter souvenir affix templates to owned HUD souvenirs AND enforce minGrade/maxGrade
      const ownedHudSouvSet = new Set(matchedSouvenirs.map((s) => s.id));
      const level = slot.level;
      const scopedAffixTemplates = context.affixTemplates.filter((t) => {
        if (t.kind === 'souvenir' && hudVisible && ownedHudSouvSet.size > 0 && t.parentSouvenirId) {
          if (!ownedHudSouvSet.has(t.parentSouvenirId)) return false;
        }
        const group = context.affixesByImg.get(t.img) ?? [];
        if (group.length > 0) {
          const anyFitsGrade = group.some((af) => {
            const minG = af.minGrade ?? 1;
            const maxG = af.maxGrade ?? (af.level4Cap ? 4 : 7);
            return level >= minG && level <= maxG;
          });
          if (!anyFitsGrade) return false;
        }
        return true;
      });

      // Mask out thick colored outer gear ring and card background; sample slight downward/leftward shifts
      // to align with real Dota 2 Panorama card gear center while preserving synthetic (0,0) center alignment.
      const leftShiftRect = clampRect(
        {
          x: slot.iconRect.x - Math.round(col.cardsRect.w * 0.015),
          y: slot.iconRect.y,
          w: slot.iconRect.w,
          h: slot.iconRect.h,
        },
        width,
        height
      );
      const downY = Math.min(
        slot.bannerRect.y - slot.iconRect.h - 1,
        slot.iconRect.y + Math.round(col.cardsRect.w * 0.022)
      );
      const downY2 = Math.min(
        slot.bannerRect.y - slot.iconRect.h - 1,
        slot.iconRect.y + Math.round(col.cardsRect.w * 0.026)
      );
      const downShiftRect = clampRect(
        {
          x: slot.iconRect.x,
          y: Math.max(slot.bodyRect.y, downY),
          w: slot.iconRect.w,
          h: slot.iconRect.h,
        },
        width,
        height
      );
      const downShiftRect2 = clampRect(
        {
          x: slot.iconRect.x,
          y: Math.max(slot.bodyRect.y, downY2),
          w: slot.iconRect.w,
          h: slot.iconRect.h,
        },
        width,
        height
      );
      const downLeftShiftRect = clampRect(
        {
          x: slot.iconRect.x - Math.round(col.cardsRect.w * 0.015),
          y: Math.max(slot.bodyRect.y, downY),
          w: slot.iconRect.w,
          h: slot.iconRect.h,
        },
        width,
        height
      );
      const iCrop = cropRgba(rgba, width, height, slot.iconRect);
      const iCropL = cropRgba(rgba, width, height, leftShiftRect);
      const iCropD = cropRgba(rgba, width, height, downShiftRect);
      const iCropD2 = cropRgba(rgba, width, height, downShiftRect2);
      const iCropDL = cropRgba(rgba, width, height, downLeftShiftRect);

      const iSigRaw14 = computeMaskedIconSignature(iCrop.data, iCrop.w, iCrop.h, {
        maskCircle: true,
        insetFrac: 0.14,
        centered: false,
      });
      const iSigCircle16 = computeMaskedIconSignature(iCrop.data, iCrop.w, iCrop.h, {
        maskCircle: true,
        insetFrac: 0.16,
        centered: true,
      });
      const iSigCircle14 = computeMaskedIconSignature(iCrop.data, iCrop.w, iCrop.h, {
        maskCircle: true,
        insetFrac: 0.14,
        centered: true,
      });
      const iSigCircleL = computeMaskedIconSignature(iCropL.data, iCropL.w, iCropL.h, {
        maskCircle: true,
        insetFrac: 0.16,
        centered: true,
      });
      const iSigCircleD = computeMaskedIconSignature(iCropD.data, iCropD.w, iCropD.h, {
        maskCircle: true,
        insetFrac: 0.16,
        centered: true,
      });
      const iSigCircleD2 = computeMaskedIconSignature(iCropD2.data, iCropD2.w, iCropD2.h, {
        maskCircle: true,
        insetFrac: 0.18,
        centered: true,
      });
      const iSigCircleDL = computeMaskedIconSignature(iCropDL.data, iCropDL.w, iCropDL.h, {
        maskCircle: true,
        insetFrac: 0.14,
        centered: true,
      });
      const match = matchCandidates(
        [
          iSigCircle16,
          iSigCircle14,
          iSigCircleL,
          iSigCircleD,
          iSigCircleD2,
          iSigCircleDL,
        ],
        scopedAffixTemplates,
        { minScore: 0.22 }
      );
      const bestHeroScore = match?.score ?? 0;

      // 3a. Detect Ancient Guest deal card (N001-N020, Ур. 5 Древняя or bottom-clipped NPC card)
      if (
        slot.level === 5 &&
        (slot.bannerClipped ||
          isLikelyNpcDealCrop(rgba, width, height, slot.bodyRect, slot.iconRect, bestHeroScore))
      ) {
        const npcEntry = recognizeNpcGuestCard(
          rgba,
          width,
          height,
          slot.bodyRect,
          slot.iconRect,
          iSigRaw14
        );
        npcDetails.push(npcEntry);
        npcAffixes.push(npcEntry.id !== 'NPC_UNKNOWN' ? npcEntry.id : npcEntry.label);
        continue;
      }

      // 3b. Detect & exclude Item Affixes (I001-I006) so they never pollute hero ability affixes
      const itemAffix = detectItemAffixCard(
        rgba,
        width,
        height,
        slot.bodyRect,
        iSigRaw14,
        bestHeroScore
      );
      if (itemAffix) {
        continue;
      }

      if (!match) continue;
      const tpl = context.affixTemplates.find((t) => t.id === match.id);
      if (!tpl) continue;

      const group = context.affixesByImg.get(tpl.img) ?? [];
      if (group.length === 0) continue;

      const { chosen, alternatives } = pickBestAffixForIcon(
        group,
        slot.level,
        context.guide,
        context.loadout
      );

      // Link parent souvenir if this is a souvenir affix (e.g. King's Pincer S105)
      let parentSouvenirId = tpl.parentSouvenirId;
      if (chosen.sourceKind === 'souvenir' && !parentSouvenirId) {
        parentSouvenirId = context.souvenirIdByAffixImg.get(chosen.abilityImg);
      }
      if (parentSouvenirId && !usedSouvIds.has(parentSouvenirId)) {
        const sEntry = SOUVENIRS[parentSouvenirId];
        if (sEntry) {
          usedSouvIds.add(parentSouvenirId);
          matchedSouvenirs.push({
            id: sEntry.id,
            name: sEntry.name,
            img: sEntry.img,
            confidence: clamp(Math.round(match.score * 100), 0, 100),
            linkedFromAffix: true,
          });
        }
      }

      const attachedCursed: AttachedCursedAffix | undefined =
        slot.hasAttachedCursedStrip && slotAttachedCursedEntry
          ? {
              id: slotAttachedCursedEntry.id,
              level: clamp(slot.level, 1, 4) as CursedAffixLevel,
            }
          : undefined;

      const affixIdx = importedAffixes.length;
      importedAffixes.push({
        id: chosen.id,
        abilityName: chosen.abilityName,
        stat: chosen.stat,
        img: chosen.abilityImg,
        level: slot.level,
        confidence: clamp(Math.round(match.score * 100), 0, 100),
        sourceKind: chosen.sourceKind === 'souvenir' ? 'souvenir' : 'ability',
        parentSouvenirId,
        hasAttachedCursed: slot.hasAttachedCursedStrip,
        attachedCursed,
        alternatives: alternatives.map((alt) => ({
          id: alt.id,
          abilityName: alt.abilityName,
          stat: alt.stat,
          img: alt.abilityImg,
          score: match.score,
        })),
      });
      if (attachedCursed && slotAttachedCursedEntry) {
        linkedAttachedCursed.push({ affixIdx, cursedEntry: slotAttachedCursedEntry });
      }
    }
  }

  // Cross-check any unreadable/clipped 'cursed' entries against the ЖУТКИЕ summary panel
  if (summaryCursed.length > 0 && cursedDetails.some((c) => c.id === 'cursed')) {
    const matchedIds = new Set<string>(cursedDetails.map((c) => c.id));
    // Account for C011 (ВСЕ АТРИБУТЫ) covering C008/C009/C010 in summary
    if (matchedIds.has('C011')) {
      matchedIds.add('C008');
      matchedIds.add('C009');
      matchedIds.add('C010');
    }
    const missingSummary = summaryCursed.filter((s) => !matchedIds.has(s.id));
    if (missingSummary.length === 1) {
      const target = missingSummary[0];
      const meta = CURSED_AFFIX_BY_ID[target.id];
      for (const c of cursedDetails) {
        if (c.id === 'cursed') {
          c.id = target.id;
          c.label = meta ? meta.stat : target.id;
          c.confidence = Math.max(c.confidence, target.confidence);
          break;
        }
      }
    }
  }

  for (const link of linkedAttachedCursed) {
    const af = importedAffixes[link.affixIdx];
    if (af?.attachedCursed) {
      af.attachedCursed.id = link.cursedEntry.id;
    }
  }

  const items = reconcileItemDetections(modalDetections, hudDetections);
  const end = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    kind: 'affixes',
    width,
    height,
    items,
    hasShard,
    hudVisible,
    souvenirs: matchedSouvenirs,
    affixes: importedAffixes,
    cursedCount: totalCursedCount,
    npcAffixes,
    cursedDetails,
    npcDetails,
    elapsedMs: Math.max(1, Math.round(end - start)),
  };
}

// ============================================================================
// Browser Canvas Orchestrator (lazy-loaded by HeroAdvisor)
// ============================================================================

const TEMPLATE_SIG_CACHE_VERSION = 2;
let templateSigCacheVersion = 0;

const templateSigCache = new Map<
  string,
  { full: Float32Array; circle: Float32Array; centered: Float32Array; centeredCircle: Float32Array }
>();

function ensureTemplateSigCacheVersion(): void {
  if (templateSigCacheVersion !== TEMPLATE_SIG_CACHE_VERSION) {
    templateSigCache.clear();
    templateSigCacheVersion = TEMPLATE_SIG_CACHE_VERSION;
  }
}

function loadBrowserImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

async function decodeBlobToRgba(blob: Blob): Promise<{
  rgba: Uint8ClampedArray;
  width: number;
  height: number;
}> {
  if (typeof document === 'undefined') {
    throw new Error('importScreenshotFromBlob requires a browser environment');
  }

  let source: CanvasImageSource;
  let width = 0;
  let height = 0;
  let cleanup = () => {};

  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      source = bitmap;
      width = bitmap.width;
      height = bitmap.height;
      cleanup = () => bitmap.close();
    } catch {
      const url = URL.createObjectURL(blob);
      try {
        const img = await loadBrowserImage(url);
        source = img;
        width = img.naturalWidth || img.width;
        height = img.naturalHeight || img.height;
        cleanup = () => URL.revokeObjectURL(url);
      } catch (err) {
        URL.revokeObjectURL(url);
        throw err;
      }
    }
  } else {
    const url = URL.createObjectURL(blob);
    try {
      const img = await loadBrowserImage(url);
      source = img;
      width = img.naturalWidth || img.width;
      height = img.naturalHeight || img.height;
      cleanup = () => URL.revokeObjectURL(url);
    } catch (err) {
      URL.revokeObjectURL(url);
      throw err;
    }
  }

  try {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('2D canvas context unavailable');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, width, height);
    const { data } = ctx.getImageData(0, 0, width, height);
    return { rgba: data, width, height };
  } finally {
    cleanup();
  }
}

async function preloadTemplateSignatures(urls: string[]): Promise<void> {
  ensureTemplateSigCacheVersion();
  const missing = Array.from(new Set(urls.map((u) => u.trim()).filter((u) => u && !templateSigCache.has(u))));
  if (missing.length === 0) return;

  const canvas = document.createElement('canvas');
  canvas.width = SAMPLE_SIZE;
  canvas.height = SAMPLE_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const loaded = await Promise.all(
    missing.map(async (url) => {
      try {
        const img = await loadBrowserImage(url);
        return { url, img };
      } catch {
        return null;
      }
    })
  );

  for (const entry of loaded) {
    if (!entry) continue;
    ctx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    ctx.drawImage(entry.img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    templateSigCache.set(entry.url, {
      full: computeMaskedIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE, { insetFrac: 0.02 }),
      circle: computeMaskedIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE, {
        maskCircle: true,
        insetFrac: 0.02,
      }),
      centered: computeMaskedIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE, {
        insetFrac: 0.02,
        centered: true,
      }),
      centeredCircle: computeMaskedIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE, {
        maskCircle: true,
        insetFrac: 0.03,
        centered: true,
      }),
    });
  }
}

export async function importScreenshotFromBlob(
  blob: Blob,
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  options: ApplyImportOptions = {}
): Promise<{ parsed: ParsedScreenshotResult; nextLoadout: RunLoadout }> {
  const heroId = guide.heroId;
  const heroPoolSet = new Set(getHeroCraftableItemIds(heroId, guide));
  const truthHero = TRUTH_HERO_BY_ID.get(heroId);
  const heroBaseSet = new Set(truthHero?.shopPool.baseItems ?? []);

  // Build item + base component template list
  const itemEntries: Array<{
    id: string;
    label: string;
    img: string;
    kind: 'item' | 'component';
    priorityBonus: number;
  }> = [];

  for (const item of Object.values(ITEMS)) {
    if (!item.img) continue;
    itemEntries.push({
      id: item.id,
      label: item.name,
      img: item.img,
      kind: 'item',
      priorityBonus: heroPoolSet.has(item.id) ? 0.06 : 0,
    });
  }
  for (const comp of COMPONENT_CATALOG.values()) {
    if (!comp.img) continue;
    itemEntries.push({
      id: comp.name,
      label: comp.name,
      img: comp.img,
      kind: 'component',
      priorityBonus: heroBaseSet.has(comp.name) ? 0.06 : 0,
    });
  }

  // Build hero legal souvenir templates
  const allowedShared = getAllowedSharedSouvenirIds(heroId, guide);
  const legalSouvenirIds = Array.from(new Set([...guide.personalSouvenirIds, ...allowedShared]));
  const personalSet = new Set(guide.personalSouvenirIds);

  const souvenirEntries: Array<{
    id: string;
    label: string;
    img: string;
    priorityBonus: number;
  }> = [];
  const souvenirIdByAffixImg = new Map<string, string>();
  const affixesByImg = new Map<string, HeroAffix[]>();

  for (const af of guide.affixes) {
    if (!af.abilityImg) continue;
    const list = affixesByImg.get(af.abilityImg) ?? [];
    list.push(af);
    affixesByImg.set(af.abilityImg, list);
  }

  for (const sid of legalSouvenirIds) {
    const s = SOUVENIRS[sid];
    if (!s || !s.img || s.disabledGlobally || s.disabledForHeroes?.includes(heroId)) continue;
    souvenirEntries.push({
      id: s.id,
      label: s.name,
      img: s.img,
      priorityBonus: personalSet.has(s.id) ? 0.03 : 0,
    });
    if (s.affixes?.length) {
      souvenirIdByAffixImg.set(s.img, s.id);
      for (const sa of s.affixes) {
        const list = affixesByImg.get(s.img) ?? [];
        if (!list.some((x) => x.id === sa.id)) {
          list.push({
            id: sa.id,
            abilityName: s.name,
            abilityImg: s.img,
            stat: sa.stat,
            values: sa.values,
            why: sa.why,
            tags: [s.isHeroOnly ? 'personal_souvenir' : 'optional_souvenir'],
            sourceKind: 'souvenir',
            souvenirName: s.name,
            stats: sa.stats,
            minGrade: sa.minGrade,
            maxGrade: sa.maxGrade,
            level4Cap: sa.tags?.level4Cap,
            requiresShard: sa.tags?.shard,
            requiresScepter: sa.tags?.scepter,
            isInnate: sa.tags?.innate,
          });
          affixesByImg.set(s.img, list);
        }
      }
    }
  }

  const allUrls = [
    ...itemEntries.map((x) => x.img),
    ...souvenirEntries.map((x) => x.img),
    ...affixesByImg.keys(),
  ];

  const [decoded] = await Promise.all([decodeBlobToRgba(blob), preloadTemplateSignatures(allUrls)]);

  const itemTemplates: IconTemplate[] = [];
  for (const e of itemEntries) {
    const cached = templateSigCache.get(e.img);
    if (cached) {
      itemTemplates.push({
        id: e.id,
        label: e.label,
        img: e.img,
        sig: cached.full,
        kind: e.kind,
        priorityBonus: e.priorityBonus,
      });
    }
  }

  const souvenirTemplates: IconTemplate[] = [];
  for (const e of souvenirEntries) {
    const cached = templateSigCache.get(e.img);
    if (cached) {
      souvenirTemplates.push({
        id: e.id,
        label: e.label,
        img: e.img,
        sig: cached.circle,
        sigCentered: cached.centeredCircle,
        kind: 'souvenir',
        priorityBonus: e.priorityBonus,
      });
    }
  }

  const affixTemplates: IconTemplate[] = [];
  for (const [imgUrl, list] of affixesByImg.entries()) {
    const cached = templateSigCache.get(imgUrl);
    if (!cached) continue;
    const first = list[0];
    affixTemplates.push({
      id: first.id,
      label: first.abilityName,
      img: imgUrl,
      sig: cached.centeredCircle,
      kind: first.sourceKind === 'souvenir' ? 'souvenir' : 'ability',
      parentSouvenirId: souvenirIdByAffixImg.get(imgUrl),
    });
  }

  const parsed = parseScreenshotFromRgba(decoded.rgba, decoded.width, decoded.height, {
    guide,
    loadout,
    itemTemplates,
    souvenirTemplates,
    affixTemplates,
    affixesByImg,
    souvenirIdByAffixImg,
  });

  const nextLoadout = applyImportedScreenshotToLoadout(loadout, parsed, options);
  return { parsed, nextLoadout };
}
