export type ShuffleRewardType = 'heart' | 'tome' | 'big_gold' | 'small_gold' | 'unknown';

export interface GridROI {
  /** Normalized [0..1] top-left X */
  x: number;
  /** Normalized [0..1] top-left Y */
  y: number;
  /** Normalized [0..1] width */
  w: number;
  /** Normalized [0..1] height */
  h: number;
}

export interface CellState {
  /** Current grid index 0..23 (row * 6 + col) */
  index: number;
  reward: ShuffleRewardType;
  confidence: number;
  uncertain?: boolean;
}

export interface TrackedMarker {
  id: number;
  reward: ShuffleRewardType;
  /** Normalized [0..1] coordinates relative to ROI (0..1 across width/height) */
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  /** Latest matched grid cell 0..23 */
  cellIndex: number;
  confidence: number;
  uncertain: boolean;
  /** Small grayscale patch template for frame-to-frame matching */
  patch: Float32Array | null;
}

export interface ShuffleFrameSnapshot {
  timeSec: number;
  cells: CellState[];
  markers: Array<{
    id: number;
    reward: ShuffleRewardType;
    rx: number;
    ry: number;
    cellIndex: number;
    uncertain: boolean;
  }>;
}

export const GRID_ROWS = 4;
export const GRID_COLS = 6;
export const GRID_TOTAL = GRID_ROWS * GRID_COLS; // 24

export const POOL_QUOTAS: Record<Exclude<ShuffleRewardType, 'unknown'>, number> = {
  heart: 1,
  tome: 4,
  big_gold: 12,
  small_gold: 7,
};

export const DEFAULT_GRID_ROI: GridROI = {
  x: 0.24,
  y: 0.18,
  w: 0.52,
  h: 0.56,
};

export const REWARD_META: Record<
  ShuffleRewardType,
  { label: string; shortLabel: string; color: string; bg: string; priority: number }
> = {
  heart: {
    label: 'Сердце (+1 жизнь)',
    shortLabel: 'Сердце',
    color: '#f87171',
    bg: 'rgba(248, 113, 113, 0.20)',
    priority: 4,
  },
  tome: {
    label: 'Книга (+3 ко всем атрибутам)',
    shortLabel: 'Книга',
    color: '#c084fc',
    bg: 'rgba(192, 132, 252, 0.20)',
    priority: 3,
  },
  big_gold: {
    label: 'Большой мешок (500 з.)',
    shortLabel: '500 з.',
    color: '#f4be4f',
    bg: 'rgba(244, 190, 79, 0.20)',
    priority: 2,
  },
  small_gold: {
    label: 'Мелкий мешок (150 з.)',
    shortLabel: '150 з.',
    color: '#9ca3af',
    bg: 'rgba(156, 163, 175, 0.14)',
    priority: 1,
  },
  unknown: {
    label: 'Не отмечено',
    shortLabel: '?',
    color: '#9ca3af',
    bg: 'rgba(156, 163, 175, 0.08)',
    priority: 0,
  },
};

export function createEmptyBoard(): CellState[] {
  return Array.from({ length: GRID_TOTAL }, (_, index) => ({
    index,
    reward: 'unknown',
    confidence: 0,
    uncertain: false,
  }));
}

export function cellIndexToRC(index: number): { row: number; col: number } {
  return {
    row: Math.floor(index / GRID_COLS),
    col: index % GRID_COLS,
  };
}

export function cellCenterNormalized(index: number): { rx: number; ry: number } {
  const { row, col } = cellIndexToRC(index);
  return {
    rx: (col + 0.5) / GRID_COLS,
    ry: (row + 0.5) / GRID_ROWS,
  };
}

export function nearestCellIndex(rx: number, ry: number): number {
  const col = Math.max(0, Math.min(GRID_COLS - 1, Math.floor(rx * GRID_COLS)));
  const row = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor(ry * GRID_ROWS)));
  return row * GRID_COLS + col;
}

function rgbToHsv(r: number, g: number, b: number): { h: number; s: number; v: number } {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, v: max };
}

export interface CellFeatureScores {
  index: number;
  redScore: number;
  tomeScore: number;
  goldAreaScore: number;
  brightnessScore: number;
}

/**
 * Извлекает цветовые и яркостные сигнатуры 24 ячеек внутри ROI из RGBA-буфера кадра.
 * Учитывает фиксированный пул Mystery Shuffle: 1 Сердце, 4 Книги, 12 Больших мешков, 7 Мелких.
 */
export function classifyBoardFromRGBA(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  roi: GridROI
): CellState[] {
  const roiX = Math.max(0, Math.floor(roi.x * width));
  const roiY = Math.max(0, Math.floor(roi.y * height));
  const roiW = Math.max(GRID_COLS * 4, Math.floor(roi.w * width));
  const roiH = Math.max(GRID_ROWS * 4, Math.floor(roi.h * height));
  const cellW = roiW / GRID_COLS;
  const cellH = roiH / GRID_ROWS;

  const features: CellFeatureScores[] = [];

  for (let idx = 0; idx < GRID_TOTAL; idx++) {
    const { row, col } = cellIndexToRC(idx);
    // Берём центральные 60% ячейки, чтобы края/рамки не мешали
    const x0 = Math.max(0, Math.floor(roiX + (col + 0.2) * cellW));
    const x1 = Math.min(width - 1, Math.floor(roiX + (col + 0.8) * cellW));
    const y0 = Math.max(0, Math.floor(roiY + (row + 0.2) * cellH));
    const y1 = Math.min(height - 1, Math.floor(roiY + (row + 0.8) * cellH));

    let samples = 0;
    let redHits = 0;
    let tomeHits = 0;
    let goldHits = 0;
    let lumSum = 0;

    const stepX = Math.max(1, Math.floor((x1 - x0) / 14));
    const stepY = Math.max(1, Math.floor((y1 - y0) / 14));

    for (let y = y0; y <= y1; y += stepY) {
      for (let x = x0; x <= x1; x += stepX) {
        const off = (y * width + x) * 4;
        const r = data[off];
        const g = data[off + 1];
        const b = data[off + 2];
        const { h, s, v } = rgbToHsv(r, g, b);
        samples++;
        lumSum += v;

        // Сердце: насыщенный алый / малиновый
        if ((h <= 18 || h >= 336) && s >= 0.42 && v >= 0.28) {
          redHits += s * v;
        }
        // Книга (Attribute Tome): сине-бирюзово-фиолетовое свечение / обложка
        if (h >= 175 && h <= 315 && s >= 0.28 && v >= 0.25) {
          tomeHits += s * v;
        }
        // Золотой мешок / монеты: тёплый жёлто-янтарный спектр
        if (h >= 22 && h <= 64 && s >= 0.32 && v >= 0.34) {
          goldHits += s * v;
        }
      }
    }

    const denom = Math.max(1, samples);
    features.push({
      index: idx,
      redScore: redHits / denom,
      tomeScore: tomeHits / denom,
      goldAreaScore: goldHits / denom,
      brightnessScore: lumSum / denom,
    });
  }

  const assigned = new Map<number, { reward: ShuffleRewardType; confidence: number }>();

  // 1. Ровно 1 Сердце — максимум по redScore
  const byRed = features.slice().sort((a, b) => b.redScore - a.redScore);
  const heartCell = byRed[0];
  const secondRed = byRed[1]?.redScore ?? 0;
  const heartConf =
    heartCell.redScore > 0.015
      ? Math.min(1, 0.55 + (heartCell.redScore - secondRed) * 6)
      : 0.3;
  assigned.set(heartCell.index, { reward: 'heart', confidence: heartConf });

  // 2. Ровно 4 Книги — максимум по tomeScore среди оставшихся
  const remainingAfterHeart = features.filter((f) => !assigned.has(f.index));
  const byTome = remainingAfterHeart.slice().sort((a, b) => b.tomeScore - a.tomeScore);
  const fifthTome = byTome[4]?.tomeScore ?? 0;
  for (let i = 0; i < POOL_QUOTAS.tome && i < byTome.length; i++) {
    const f = byTome[i];
    const conf =
      f.tomeScore > 0.015 ? Math.min(1, 0.5 + (f.tomeScore - fifthTome) * 5) : 0.35;
    assigned.set(f.index, { reward: 'tome', confidence: conf });
  }

  // 3. Оставшиеся 19 ячеек: топ-12 по золотой площади/яркости -> Большой мешок (500), 7 -> Мелкий (150)
  const remainingGold = features
    .filter((f) => !assigned.has(f.index))
    .map((f) => ({
      ...f,
      combinedGold: f.goldAreaScore * 0.72 + f.brightnessScore * 0.28,
    }))
    .sort((a, b) => b.combinedGold - a.combinedGold);

  const boundaryGold = remainingGold[POOL_QUOTAS.big_gold]?.combinedGold ?? 0;
  for (let i = 0; i < remainingGold.length; i++) {
    const f = remainingGold[i];
    const isBig = i < POOL_QUOTAS.big_gold;
    const margin = Math.abs(f.combinedGold - boundaryGold);
    const conf = Math.min(0.95, Math.max(0.35, 0.5 + margin * 4));
    assigned.set(f.index, {
      reward: isBig ? 'big_gold' : 'small_gold',
      confidence: conf,
    });
  }

  return Array.from({ length: GRID_TOTAL }, (_, index) => {
    const hit = assigned.get(index);
    return {
      index,
      reward: hit?.reward ?? 'unknown',
      confidence: hit?.confidence ?? 0,
      uncertain: (hit?.confidence ?? 0) < 0.42,
    };
  });
}

const PATCH_RADIUS = 5; // 11x11 grayscale patch
const PATCH_SIZE = PATCH_RADIUS * 2 + 1;

function extractGrayscalePatch(
  gray: Uint8Array,
  w: number,
  h: number,
  cx: number,
  cy: number
): Float32Array {
  const out = new Float32Array(PATCH_SIZE * PATCH_SIZE);
  let mean = 0;
  let k = 0;
  for (let dy = -PATCH_RADIUS; dy <= PATCH_RADIUS; dy++) {
    const y = Math.max(0, Math.min(h - 1, cy + dy));
    for (let dx = -PATCH_RADIUS; dx <= PATCH_RADIUS; dx++) {
      const x = Math.max(0, Math.min(w - 1, cx + dx));
      const v = gray[y * w + x];
      out[k++] = v;
      mean += v;
    }
  }
  mean /= out.length;
  let normSq = 0;
  for (let i = 0; i < out.length; i++) {
    out[i] -= mean;
    normSq += out[i] * out[i];
  }
  const invNorm = normSq > 1e-4 ? 1 / Math.sqrt(normSq) : 0;
  for (let i = 0; i < out.length; i++) {
    out[i] *= invNorm;
  }
  return out;
}

function patchCorrelation(a: Float32Array, b: Float32Array): number {
  let dot = 0;
  for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
  return dot; // [-1..1], 1 = identical
}

export function rgbaToGrayscaleROI(
  data: Uint8ClampedArray,
  fullW: number,
  fullH: number,
  roi: GridROI,
  targetW = 192,
  targetH = 128
): Uint8Array {
  const gray = new Uint8Array(targetW * targetH);
  const startX = roi.x * fullW;
  const startY = roi.y * fullH;
  const spanX = roi.w * fullW;
  const spanY = roi.h * fullH;

  for (let ty = 0; ty < targetH; ty++) {
    const sy = Math.max(0, Math.min(fullH - 1, Math.floor(startY + ((ty + 0.5) / targetH) * spanY)));
    for (let tx = 0; tx < targetW; tx++) {
      const sx = Math.max(0, Math.min(fullW - 1, Math.floor(startX + ((tx + 0.5) / targetW) * spanX)));
      const off = (sy * fullW + sx) * 4;
      gray[ty * targetW + tx] = Math.round(
        data[off] * 0.299 + data[off + 1] * 0.587 + data[off + 2] * 0.114
      );
    }
  }
  return gray;
}

/**
 * Создаёт активные маркеры трекинга из разметки сетки 4×6.
 */
export function initMarkersFromBoard(
  board: CellState[],
  gray?: Uint8Array,
  grayW = 192,
  grayH = 128
): TrackedMarker[] {
  return board.map((cell) => {
    const { rx, ry } = cellCenterNormalized(cell.index);
    const patch = gray
      ? extractGrayscalePatch(gray, grayW, grayH, Math.round(rx * grayW), Math.round(ry * grayH))
      : null;
    return {
      id: cell.index,
      reward: cell.reward,
      rx,
      ry,
      vx: 0,
      vy: 0,
      cellIndex: cell.index,
      confidence: cell.confidence,
      uncertain: Boolean(cell.uncertain),
      patch,
    };
  });
}

/**
 * Один шаг трекинга маркеров между соседними кадрами (NCC + предсказание скорости).
 * Работает как в реальном времени, так и при прогоне записанного видео.
 */
export function stepTrackMarkers(
  markers: TrackedMarker[],
  prevGray: Uint8Array,
  currGray: Uint8Array,
  w = 192,
  h = 128
): { markers: TrackedMarker[]; motionLevel: number } {
  // Оценка общего движения в ROI
  let diffSum = 0;
  for (let i = 0; i < currGray.length; i += 4) {
    diffSum += Math.abs(currGray[i] - prevGray[i]);
  }
  const motionLevel = diffSum / (currGray.length / 4) / 255;

  // Если кадр почти неподвижен — только обновляем эталонные патчи без дрейфа
  if (motionLevel < 0.008) {
    const refreshed = markers.map((m) => ({
      ...m,
      vx: m.vx * 0.5,
      vy: m.vy * 0.5,
      patch: extractGrayscalePatch(currGray, w, h, Math.round(m.rx * w), Math.round(m.ry * h)),
    }));
    return { markers: refreshed, motionLevel };
  }

  const searchRadius = 14;
  const step = 2;

  const updated = markers.map((m) => {
    const prevX = m.rx * w;
    const prevY = m.ry * h;
    // Предсказание позиции с учётом инерции скорости (не сбивается на пересечениях)
    const predX = Math.max(PATCH_RADIUS, Math.min(w - PATCH_RADIUS - 1, Math.round(prevX + m.vx * w)));
    const predY = Math.max(PATCH_RADIUS, Math.min(h - PATCH_RADIUS - 1, Math.round(prevY + m.vy * h)));

    const template =
      m.patch ?? extractGrayscalePatch(prevGray, w, h, Math.round(prevX), Math.round(prevY));

    let bestScore = -2;
    let bestX = predX;
    let bestY = predY;

    for (let dy = -searchRadius; dy <= searchRadius; dy += step) {
      const cy = predY + dy;
      if (cy < PATCH_RADIUS || cy >= h - PATCH_RADIUS) continue;
      for (let dx = -searchRadius; dx <= searchRadius; dx += step) {
        const cx = predX + dx;
        if (cx < PATCH_RADIUS || cx >= w - PATCH_RADIUS) continue;
        const cand = extractGrayscalePatch(currGray, w, h, cx, cy);
        const corr = patchCorrelation(template, cand);
        // Небольшое предпочтение плавному движению вдоль предсказанного вектора
        const distPenalty = (dx * dx + dy * dy) / (searchRadius * searchRadius * 18);
        const score = corr - distPenalty;
        if (score > bestScore) {
          bestScore = score;
          bestX = cx;
          bestY = cy;
        }
      }
    }

    const nextRx = Math.max(0.02, Math.min(0.98, bestX / w));
    const nextRy = Math.max(0.02, Math.min(0.98, bestY / h));
    const newVx = (nextRx - m.rx) * 0.65 + m.vx * 0.35;
    const newVy = (nextRy - m.ry) * 0.65 + m.vy * 0.35;
    const nextPatch =
      bestScore > 0.45
        ? extractGrayscalePatch(currGray, w, h, bestX, bestY)
        : m.patch;

    return {
      ...m,
      rx: nextRx,
      ry: nextRy,
      vx: newVx,
      vy: newVy,
      cellIndex: nearestCellIndex(nextRx, nextRy),
      confidence: Math.max(0, Math.min(1, bestScore)),
      uncertain: m.uncertain || bestScore < 0.32,
      patch: nextPatch,
    };
  });

  // Проверка коллизий: если два маркера сблизились слишком сильно, помечаем как требующие внимания
  for (let i = 0; i < updated.length; i++) {
    for (let j = i + 1; j < updated.length; j++) {
      const dx = updated[i].rx - updated[j].rx;
      const dy = updated[i].ry - updated[j].ry;
      if (dx * dx + dy * dy < 0.0018) {
        updated[i].uncertain = true;
        updated[j].uncertain = true;
      }
    }
  }

  return { markers: updated, motionLevel };
}

/**
 * Уникально привязывает 24 маркера к 24 слотам сетки 4×6 по минимальному суммарному расстоянию.
 */
export function snapMarkersToGrid(markers: TrackedMarker[]): CellState[] {
  const centers = Array.from({ length: GRID_TOTAL }, (_, idx) => cellCenterNormalized(idx));
  const usedCells = new Set<number>();
  const board = createEmptyBoard();

  // Сортируем по приоритету награды (Сердце и Книги получают слоты первыми при конфликте)
  const ordered = markers.slice().sort((a, b) => {
    const pDiff = REWARD_META[b.reward].priority - REWARD_META[a.reward].priority;
    if (pDiff !== 0) return pDiff;
    return b.confidence - a.confidence;
  });

  for (const m of ordered) {
    let bestIdx = -1;
    let bestDist = Infinity;
    for (let idx = 0; idx < GRID_TOTAL; idx++) {
      if (usedCells.has(idx)) continue;
      const dx = m.rx - centers[idx].rx;
      const dy = m.ry - centers[idx].ry;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    }
    if (bestIdx >= 0) {
      usedCells.add(bestIdx);
      board[bestIdx] = {
        index: bestIdx,
        reward: m.reward,
        confidence: m.confidence,
        uncertain: m.uncertain || bestDist > 0.025,
      };
    }
  }

  return board;
}

/**
 * Создаёт реалистичную демо-раскладку Mystery Shuffle (1 Сердце, 4 Книги, 12 Больших, 7 Мелких)
 * и последовательность из 7 раундов парных обменов для тестирования прямо в браузере.
 */
export function createDemoScenario(): {
  initialRewards: ShuffleRewardType[];
  swaps: Array<Array<[number, number]>>;
} {
  const pool: ShuffleRewardType[] = [
    'heart',
    'tome', 'tome', 'tome', 'tome',
    ...Array.from({ length: 12 }, () => 'big_gold' as const),
    ...Array.from({ length: 7 }, () => 'small_gold' as const),
  ];
  // Fisher-Yates
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  // 7 раундов обменов (по 4–6 непересекающихся пар за раунд)
  const swaps: Array<Array<[number, number]>> = [];
  for (let round = 0; round < 7; round++) {
    const indices = Array.from({ length: GRID_TOTAL }, (_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const pairCount = round < 3 ? 4 : 6;
    const roundPairs: Array<[number, number]> = [];
    for (let p = 0; p < pairCount; p++) {
      roundPairs.push([indices[p * 2], indices[p * 2 + 1]]);
    }
    swaps.push(roundPairs);
  }

  return { initialRewards: pool, swaps };
}
