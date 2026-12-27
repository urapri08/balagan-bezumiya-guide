/**
 * Client-side 3-souvenir screenshot matcher for Balagan Bezumiya (100% browser-only, zero backend).
 * Pure math/geometry functions run cleanly in Node without DOM for unit testing.
 */

export interface CandidateRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SouvenirCandidate {
  id: string;
  img: string;
}

export interface SlotScore {
  id: string;
  score: number;
}

export interface SouvenirMatch {
  id: string;
  confidence: number;
}

export interface MatchResult {
  matches: SouvenirMatch[];
  elapsedMs: number;
}

const GRID_SIZE = 8;
const SPATIAL_LEN = GRID_SIZE * GRID_SIZE * 3; // 192
const HIST_LEN = 24;
const SIGNATURE_LEN = SPATIAL_LEN + HIST_LEN; // 216
const SAMPLE_SIZE = 32;

const signatureCache = new Map<string, Float32Array>();

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

/**
 * Computes a 216-float L2-normalized visual signature from raw RGBA pixels:
 * - 8x8 spatial RGB grid (192 floats)
 * - 24-bin coarse HSV hue/saturation histogram (24 floats: 10 hue x 2 saturation tiers + 4 value bins)
 */
export function computeIconSignature(
  rgba: Uint8ClampedArray | Uint8Array | number[],
  width: number,
  height: number
): Float32Array {
  const sig = new Float32Array(SIGNATURE_LEN);
  const w = Math.floor(width);
  const h = Math.floor(height);
  if (w <= 0 || h <= 0 || rgba.length < w * h * 4) {
    return sig;
  }

  // 1. 8x8 spatial RGB grid (192 floats)
  for (let gy = 0; gy < GRID_SIZE; gy++) {
    const y0 = Math.floor((gy * h) / GRID_SIZE);
    const y1 = Math.min(h, Math.max(y0 + 1, Math.floor(((gy + 1) * h) / GRID_SIZE)));

    for (let gx = 0; gx < GRID_SIZE; gx++) {
      const x0 = Math.floor((gx * w) / GRID_SIZE);
      const x1 = Math.min(w, Math.max(x0 + 1, Math.floor(((gx + 1) * w) / GRID_SIZE)));

      let rSum = 0;
      let gSum = 0;
      let bSum = 0;
      let weightSum = 0;

      for (let y = y0; y < y1; y++) {
        const rowOffset = y * w * 4;
        for (let x = x0; x < x1; x++) {
          const idx = rowOffset + x * 4;
          const a = (rgba[idx + 3] ?? 255) / 255;
          if (a <= 0.01) continue;
          rSum += (rgba[idx] / 255) * a;
          gSum += (rgba[idx + 1] / 255) * a;
          bSum += (rgba[idx + 2] / 255) * a;
          weightSum += a;
        }
      }

      const cellOffset = (gy * GRID_SIZE + gx) * 3;
      if (weightSum > 0) {
        sig[cellOffset] = rSum / weightSum;
        sig[cellOffset + 1] = gSum / weightSum;
        sig[cellOffset + 2] = bSum / weightSum;
      }
    }
  }

  // 2. 24-bin coarse HSV hue/saturation histogram (indices 192..215)
  // Bins 0..9:   10 hue buckets for medium saturation (0.18 <= s < 0.55)
  // Bins 10..19: 10 hue buckets for high saturation   (s >= 0.55)
  // Bins 20..23: 4 value buckets for low-saturation/achromatic pixels (s < 0.18)
  const hist = new Float32Array(HIST_LEN);
  let histWeight = 0;

  for (let i = 0; i < w * h * 4; i += 4) {
    const a = (rgba[i + 3] ?? 255) / 255;
    if (a <= 0.05) continue;

    const r = rgba[i] / 255;
    const g = rgba[i + 1] / 255;
    const b = rgba[i + 2] / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    const v = max;
    const s = max > 1e-6 ? delta / max : 0;

    let bin: number;
    if (s < 0.18 || delta < 1e-6) {
      bin = 20 + Math.min(3, Math.floor(v * 4));
    } else {
      let hue = 0;
      if (max === r) {
        hue = ((g - b) / delta) % 6;
      } else if (max === g) {
        hue = (b - r) / delta + 2;
      } else {
        hue = (r - g) / delta + 4;
      }
      if (hue < 0) hue += 6;
      const hueNorm = hue / 6; // [0, 1)
      const hueBin = Math.min(9, Math.floor(hueNorm * 10));
      bin = s >= 0.55 ? 10 + hueBin : hueBin;
    }

    hist[bin] += a;
    histWeight += a;
  }

  // Balance L2 energy between spatial RGB grid (60%) and HSV histogram (40%)
  // so distinct color palettes separate sharply even on dark-bordered icons.
  let spatialSumSq = 0;
  for (let i = 0; i < SPATIAL_LEN; i++) {
    spatialSumSq += sig[i] * sig[i];
  }
  const spatialNorm = Math.sqrt(spatialSumSq);
  if (spatialNorm > 1e-8) {
    const scale = Math.sqrt(0.6) / spatialNorm;
    for (let i = 0; i < SPATIAL_LEN; i++) {
      sig[i] *= scale;
    }
  }

  if (histWeight > 0) {
    let histSumSq = 0;
    for (let i = 0; i < HIST_LEN; i++) {
      histSumSq += hist[i] * hist[i];
    }
    const histNorm = Math.sqrt(histSumSq);
    if (histNorm > 1e-8) {
      const scale = Math.sqrt(0.4) / histNorm;
      for (let i = 0; i < HIST_LEN; i++) {
        sig[SPATIAL_LEN + i] = hist[i] * scale;
      }
    }
  }

  // 3. Final L2 normalization
  let sumSq = 0;
  for (let i = 0; i < SIGNATURE_LEN; i++) {
    sumSq += sig[i] * sig[i];
  }
  const norm = Math.sqrt(sumSq);
  if (norm > 1e-8) {
    const inv = 1 / norm;
    for (let i = 0; i < SIGNATURE_LEN; i++) {
      sig[i] *= inv;
    }
  }

  return sig;
}

/**
 * Cosine similarity between two signatures, clamped to [0, 1].
 */
export function scoreSignatureSimilarity(a: Float32Array, b: Float32Array): number {
  if (a.length === 0 || a.length !== b.length) return 0;

  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    const av = a[i];
    const bv = b[i];
    dot += av * bv;
    normA += av * av;
    normB += bv * bv;
  }

  const denom = Math.sqrt(normA * normB);
  if (denom <= 1e-12) return 0;
  return clamp(dot / denom, 0, 1);
}

function makeSquareRect(
  cx: number,
  cy: number,
  size: number,
  imgW: number,
  imgH: number
): CandidateRect | null {
  const maxSide = Math.min(imgW, imgH);
  const side = Math.max(1, Math.min(maxSide, Math.round(size)));
  const x = clamp(Math.round(cx - side / 2), 0, imgW - side);
  const y = clamp(Math.round(cy - side / 2), 0, imgH - side);
  if (side <= 0 || x < 0 || y < 0 || x + side > imgW || y + side > imgH) {
    return null;
  }
  return { x, y, w: side, h: side };
}

function pushUniqueRect(
  list: CandidateRect[],
  seen: Set<string>,
  rect: CandidateRect | null
): void {
  if (!rect) return;
  const key = `${rect.x},${rect.y},${rect.w},${rect.h}`;
  if (!seen.has(key)) {
    seen.add(key);
    list.push(rect);
  }
}

/**
 * Returns 3 columns ([leftRegions, centerRegions, rightRegions]) of candidate
 * square icon crops adapted to image aspect ratio:
 * - Full-screen 16:9 Dota 2 screenshots (e.g. 1920x1080, 2560x1440)
 * - Ultrawide 21:9 Dota 2 screenshots (e.g. 2560x1080, 3440x1440 — centered 16:9 HUD frame)
 * - Cropped 3-card snips (e.g. 900x360, 1000x500)
 */
export function detectCandidateRegions(
  imgWidth: number,
  imgHeight: number
): Array<Array<CandidateRect>> {
  const w = Math.floor(imgWidth);
  const h = Math.floor(imgHeight);
  if (w < 3 || h < 3) {
    return [[], [], []];
  }

  const aspect = w / h;
  const columns: [CandidateRect[], CandidateRect[], CandidateRect[]] = [[], [], []];
  const seen: [Set<string>, Set<string>, Set<string>] = [new Set(), new Set(), new Set()];

  // 1. Full-screen Dota 2 HUD layout (16:9 native or 21:9 centered 16:9 virtual frame)
  const hudW = aspect >= 1.9 ? h * (16 / 9) : w;
  const hudOffsetX = (w - hudW) / 2;

  // 1a. Verified in-game Crumpy / Backstage 3-card layout (Crumpy model stands on the left,
  //     3 circular medallions sit at x = [0.420, 0.584, 0.748], y = 0.331 of 16:9 HUD frame)
  const crumpyColsX = [0.42, 0.584, 0.748];
  const crumpyYs = [0.331, 0.342];
  const crumpySizes = [0.052, 0.066];

  for (let col = 0; col < 3; col++) {
    const cx = hudOffsetX + crumpyColsX[col] * hudW;
    for (const fy of crumpyYs) {
      const cy = fy * h;
      for (const fs of crumpySizes) {
        pushUniqueRect(columns[col], seen[col], makeSquareRect(cx, cy, fs * h, w, h));
      }
    }
  }

  // 1b. Centered 3-card modal centers in 16:9 HUD coordinates (no NPC on left)
  const fullscreenColsX = [
    [0.255, 0.285],
    [0.5],
    [0.745, 0.715],
  ];
  const fullscreenYs = [0.33, 0.38, 0.43];
  const fullscreenSizes = [0.065, 0.085, 0.11];

  for (let col = 0; col < 3; col++) {
    for (const fx of fullscreenColsX[col]) {
      const cx = hudOffsetX + fx * hudW;
      for (const fy of fullscreenYs) {
        const cy = fy * h;
        for (const fs of fullscreenSizes) {
          pushUniqueRect(columns[col], seen[col], makeSquareRect(cx, cy, fs * h, w, h));
        }
      }
    }
  }

  // 2. Cropped 3-card snip layout (3 cards fill most of the image width)
  const snipColsX = [
    [0.165, 0.195],
    [0.5, 0.5],
    [0.835, 0.805],
  ];
  const snipYs = aspect >= 2.0 ? [0.28, 0.4, 0.52] : [0.24, 0.34, 0.44];
  const maxSnipIcon = Math.min(h * 0.42, w * 0.24);
  const snipSizes = [Math.min(h * 0.24, maxSnipIcon), Math.min(h * 0.34, maxSnipIcon)];

  for (let col = 0; col < 3; col++) {
    for (const sx of snipColsX[col]) {
      const cx = sx * w;
      for (const sy of snipYs) {
        const cy = sy * h;
        for (const size of snipSizes) {
          pushUniqueRect(columns[col], seen[col], makeSquareRect(cx, cy, size, w, h));
        }
      }
    }
  }

  // Fallback guarantee: ensure every column has at least 1 valid in-bounds square
  const fallbackCenters = [w / 6, w / 2, (5 * w) / 6];
  const fallbackSide = Math.max(1, Math.min(Math.floor(w / 3), h));
  for (let col = 0; col < 3; col++) {
    if (columns[col].length === 0) {
      pushUniqueRect(
        columns[col],
        seen[col],
        makeSquareRect(fallbackCenters[col], h / 2, fallbackSide, w, h)
      );
    }
  }

  return columns;
}

/**
 * Finds the optimal assignment of up to 3 distinct souvenir IDs across 3 slots
 * maximizing the sum of similarity scores.
 */
export function assignTopThreeDistinct(slotScores: Array<Array<SlotScore>>): SouvenirMatch[] {
  if (slotScores.length === 0) return [];

  // Deduplicate and sort each slot descending by score, keeping top K (5 is plenty for 3 slots)
  const topPerSlot = slotScores.slice(0, 3).map((scores) => {
    const bestById = new Map<string, number>();
    for (const entry of scores) {
      const prev = bestById.get(entry.id);
      if (prev === undefined || entry.score > prev) {
        bestById.set(entry.id, entry.score);
      }
    }
    return Array.from(bestById.entries())
      .map(([id, score]) => ({ id, score: clamp(score, 0, 1) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  });

  // Exact search over 3 slots for globally optimal distinct assignment
  if (topPerSlot.length === 3 && topPerSlot.every((s) => s.length > 0)) {
    let bestTotal = -1;
    let bestTriple: [SlotScore, SlotScore, SlotScore] | null = null;

    for (const c0 of topPerSlot[0]) {
      for (const c1 of topPerSlot[1]) {
        if (c1.id === c0.id) continue;
        for (const c2 of topPerSlot[2]) {
          if (c2.id === c0.id || c2.id === c1.id) continue;
          const total = c0.score + c1.score + c2.score;
          if (total > bestTotal) {
            bestTotal = total;
            bestTriple = [c0, c1, c2];
          }
        }
      }
    }

    if (bestTriple) {
      return bestTriple.map((item) => ({
        id: item.id,
        confidence: clamp(Math.round(item.score * 100), 0, 100),
      }));
    }
  }

  // Graceful fallback when fewer than 3 distinct candidates exist across slots
  const used = new Set<string>();
  const result: SouvenirMatch[] = [];
  for (const slot of topPerSlot) {
    const pick = slot.find((item) => !used.has(item.id));
    if (pick) {
      used.add(pick.id);
      result.push({
        id: pick.id,
        confidence: clamp(Math.round(pick.score * 100), 0, 100),
      });
    }
  }
  return result;
}

// ============================================================================
// Browser helpers (DOM / Canvas / ImageBitmap)
// ============================================================================

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

async function decodeBlobToSource(
  blob: Blob
): Promise<{
  source: CanvasImageSource;
  width: number;
  height: number;
  cleanup: () => void;
}> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(blob);
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        cleanup: () => bitmap.close(),
      };
    } catch {
      // Fallback to HTMLImageElement below
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  try {
    const img = await loadImageElement(objectUrl);
    return {
      source: img,
      width: img.naturalWidth || img.width,
      height: img.naturalHeight || img.height,
      cleanup: () => URL.revokeObjectURL(objectUrl),
    };
  } catch (err) {
    URL.revokeObjectURL(objectUrl);
    throw err;
  }
}

async function getCachedIconSignature(
  imgUrl: string,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D
): Promise<Float32Array | null> {
  const key = imgUrl.trim();
  if (!key) return null;

  const cached = signatureCache.get(key);
  if (cached) return cached;

  try {
    const img = await loadImageElement(key);
    ctx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
    const sig = computeIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE);
    signatureCache.set(key, sig);
    return sig;
  } catch {
    return null;
  }
}

/**
 * Matches a pasted or uploaded Dota 2 screenshot Blob against candidate souvenir icons.
 * Caches icon signatures in a module-level Map so subsequent pastes complete in <100ms.
 */
export async function matchSouvenirsFromImageBlob(
  blob: Blob,
  candidates: SouvenirCandidate[]
): Promise<MatchResult> {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();

  if (typeof document === 'undefined') {
    throw new Error('matchSouvenirsFromImageBlob requires a browser environment');
  }

  const canvas = document.createElement('canvas');
  canvas.width = SAMPLE_SIZE;
  canvas.height = SAMPLE_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('2D canvas context is unavailable');
  }

  // Load uncached candidate icons in parallel (drawing is serialized per cached entry)
  const validCandidates = candidates.filter((c) => c.img && c.img.trim().length > 0);
  const uncachedUrls = Array.from(
    new Set(
      validCandidates
        .map((c) => c.img.trim())
        .filter((url) => !signatureCache.has(url))
    )
  );

  // Preload uncached images in parallel, then compute their signatures on the reusable canvas
  if (uncachedUrls.length > 0) {
    const loaded = await Promise.all(
      uncachedUrls.map(async (url) => {
        try {
          const img = await loadImageElement(url);
          return { url, img };
        } catch {
          return null;
        }
      })
    );
    for (const item of loaded) {
      if (!item) continue;
      ctx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      ctx.drawImage(item.img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
      signatureCache.set(item.url, computeIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE));
    }
  }

  const indexedCandidates: Array<{ id: string; sig: Float32Array }> = [];
  for (const c of validCandidates) {
    const sig = await getCachedIconSignature(c.img, canvas, ctx);
    if (sig) {
      indexedCandidates.push({ id: c.id, sig });
    }
  }

  const decoded = await decodeBlobToSource(blob);
  try {
    const regionsBySlot = detectCandidateRegions(decoded.width, decoded.height);

    const slotScores: SlotScore[][] = regionsBySlot.map((regions) => {
      const cropSigs: Float32Array[] = [];
      for (const rect of regions) {
        ctx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        ctx.drawImage(
          decoded.source,
          rect.x,
          rect.y,
          rect.w,
          rect.h,
          0,
          0,
          SAMPLE_SIZE,
          SAMPLE_SIZE
        );
        const { data } = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        cropSigs.push(computeIconSignature(data, SAMPLE_SIZE, SAMPLE_SIZE));
      }

      return indexedCandidates.map(({ id, sig }) => {
        let best = 0;
        for (const cropSig of cropSigs) {
          const score = scoreSignatureSimilarity(cropSig, sig);
          if (score > best) best = score;
        }
        return { id, score: best };
      });
    });

    const matches = assignTopThreeDistinct(slotScores);
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      matches,
      elapsedMs: Math.max(1, Math.round(now - start)),
    };
  } finally {
    decoded.cleanup();
  }
}
