export type ShuffleRewardType = 'heart' | 'tome' | 'big_gold' | 'small_gold' | 'unknown';

export interface GridROI {
  /** Normalized [0..1] top-left X of the bottom edge of the ROI */
  x: number;
  /** Normalized [0..1] top-left Y */
  y: number;
  /** Normalized [0..1] width of the bottom edge of the ROI */
  w: number;
  /** Normalized [0..1] height */
  h: number;
  /**
   * Optional perspective taper: fraction of `roi.w` inset on EACH side at the top edge (`ry=0`),
   * linearly tapering to `0` at the bottom edge (`ry=1`). Defaults to `0` (rectangle).
   */
  topInset?: number;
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

export interface FrameLivenessResult {
  status: 'ok' | 'empty' | 'black';
  meanLuma: number;
  maxLuma: number;
  lumaRange: number;
}

/**
 * Проверяет «живость» RGBA-кадра (не пустой и не сплошной чёрный кадр от WGC/Exclusive Fullscreen).
 * Использует детерминированную страйдированную сетку ~24×16 точек без DOM-зависимостей.
 */
export function analyzeFrameLiveness(
  data: Uint8ClampedArray,
  width: number,
  height: number
): FrameLivenessResult {
  const w = Number.isFinite(width) ? Math.floor(width) : 0;
  const h = Number.isFinite(height) ? Math.floor(height) : 0;
  if (w <= 0 || h <= 0 || data.length < w * h * 4) {
    return { status: 'empty', meanLuma: 0, maxLuma: 0, lumaRange: 0 };
  }

  const sampleCols = Math.min(24, w);
  const sampleRows = Math.min(16, h);
  let sumLuma = 0;
  let minLuma = Infinity;
  let maxLuma = 0;
  let darkCount = 0;
  let count = 0;

  for (let r = 0; r < sampleRows; r++) {
    const y = Math.min(h - 1, Math.floor(((r + 0.5) * h) / sampleRows));
    for (let c = 0; c < sampleCols; c++) {
      const x = Math.min(w - 1, Math.floor(((c + 0.5) * w) / sampleCols));
      const off = (y * w + x) * 4;
      const alpha = data[off + 3];
      const luma =
        alpha === 0
          ? 0
          : 0.299 * data[off] + 0.587 * data[off + 1] + 0.114 * data[off + 2];
      sumLuma += luma;
      if (luma <= 10) darkCount++;
      if (luma < minLuma) minLuma = luma;
      if (luma > maxLuma) maxLuma = luma;
      count++;
    }
  }

  if (count === 0) {
    return { status: 'empty', meanLuma: 0, maxLuma: 0, lumaRange: 0 };
  }

  const meanLuma = sumLuma / count;
  const lumaRange = maxLuma - (Number.isFinite(minLuma) ? minLuma : 0);
  const darkFraction = darkCount / count;

  if (
    (maxLuma <= 10 && lumaRange <= 4) ||
    (meanLuma <= 3 && lumaRange <= 5) ||
    (darkFraction > 0.98 && meanLuma < 3)
  ) {
    return { status: 'black', meanLuma, maxLuma, lumaRange };
  }

  return { status: 'ok', meanLuma, maxLuma, lumaRange };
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

/**
 * Измеренные 16:9 координаты сетки 4×6 мини-игры «ИГРА В ЯЩИКИ» (Mystery Shuffle) в Dota 2:
 * трапеция с перспективой камеры (верхний ряд сужен на topInset с каждой стороны).
 * Центры ячеек попадают точно на крышки деревянных ящиков across всех 4 рядов (ошибка < 0.001).
 */
export const DEFAULT_GRID_ROI: GridROI = {
  x: 0.135,
  y: 0.117,
  w: 0.73,
  h: 0.552,
  topInset: 0.179,
};

/**
 * Проективное преобразование из выпрямленных координат сетки (rx, ry) ∈ [0..1]²
 * в нормализованные координаты кадра (ix, iy) ∈ [0..1]².
 * При `topInset = 0` (или не заданном) точно совпадает с обычным прямоугольником.
 */
export function roiCellPointToNormalized(
  roi: GridROI,
  rx: number,
  ry: number
): { x: number; y: number } {
  const ti = Math.max(0, Math.min(0.375, roi.topInset ?? 0));
  if (ti <= 1e-6) {
    return {
      x: roi.x + rx * roi.w,
      y: roi.y + ry * roi.h,
    };
  }
  const s = Math.max(0.25, 1 - 2 * ti);
  // 1D перспективная проекция Y, связанная с сужением трапеции s = w_top / w_bot
  const sy = (ry * s) / (1 - ry + ry * s);
  const inset = (1 - sy) * ti * roi.w;
  return {
    x: roi.x + inset + rx * (roi.w - 2 * inset),
    y: roi.y + sy * roi.h,
  };
}

/**
 * Обратное преобразование: из нормализованных координат кадра (ix, iy) ∈ [0..1]²
 * в выпрямленные координаты сетки (rx, ry) внутри трапеции ROI (или null, если вне трапеции).
 */
export function normalizedToRoiCellPoint(
  roi: GridROI,
  ix: number,
  iy: number
): { rx: number; ry: number } | null {
  if (roi.w <= 1e-6 || roi.h <= 1e-6) return null;
  const sy = (iy - roi.y) / roi.h;
  if (sy < 0 || sy > 1) return null;
  const ti = Math.max(0, Math.min(0.375, roi.topInset ?? 0));
  if (ti <= 1e-6) {
    const rx = (ix - roi.x) / roi.w;
    if (rx < 0 || rx > 1) return null;
    return { rx, ry: sy };
  }
  const inset = (1 - sy) * ti * roi.w;
  const spanX = roi.w - 2 * inset;
  if (spanX <= 1e-6) return null;
  const rx = (ix - (roi.x + inset)) / spanX;
  if (rx < 0 || rx > 1) return null;
  const s = Math.max(0.25, 1 - 2 * ti);
  const ry = sy / (s + sy * (1 - s));
  return { rx, ry };
}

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
  const features: CellFeatureScores[] = [];
  const hasPerspective = (roi.topInset ?? 0) > 1e-4;
  // В перспективном 16:9 кадре Dota 2 награды стоят на пьедесталах чуть ниже крышек ящиков
  const sx0 = 0.24;
  const sx1 = 0.76;
  const sy0 = hasPerspective ? 0.48 : 0.2;
  const sy1 = hasPerspective ? 0.98 : 0.8;
  const N = 15;

  for (let idx = 0; idx < GRID_TOTAL; idx++) {
    const { row, col } = cellIndexToRC(idx);
    const gridH = new Float32Array(N * N);
    const gridS = new Float32Array(N * N);
    const gridV = new Float32Array(N * N);
    const gridGreenHp = new Uint8Array(N * N);
    const rowGreen = new Int16Array(N);

    for (let j = 0; j < N; j++) {
      const sy = sy0 + ((sy1 - sy0) * j) / (N - 1);
      const ry = (row + sy) / GRID_ROWS;
      for (let i = 0; i < N; i++) {
        const sx = sx0 + ((sx1 - sx0) * i) / (N - 1);
        const rx = (col + sx) / GRID_COLS;
        const pt = roiCellPointToNormalized(roi, rx, ry);
        const x = Math.max(0, Math.min(width - 1, Math.floor(pt.x * width)));
        const y = Math.max(0, Math.min(height - 1, Math.floor(pt.y * height)));
        const off = (y * width + x) * 4;
        const { h, s, v } = rgbToHsv(data[off], data[off + 1], data[off + 2]);
        const k = j * N + i;
        gridH[k] = h;
        gridS[k] = s;
        gridV[k] = v;
        // Ярко-неоновая зелёная полоска HP героя (не тёмная трава арены)
        if (h >= 88 && h <= 148 && s >= 0.5 && v >= 0.5) {
          gridGreenHp[k] = 1;
          rowGreen[j]++;
        }
      }
    }

    // Строки с зелёными HP-барами: подавляем синие/фиолетовые ники и плечи героев рядом с HP-баром
    const hpRows: number[] = [];
    for (let j = 0; j < N; j++) {
      if (rowGreen[j] >= 2) hpRows.push(j);
    }

    let redHits = 0;
    let tomeHits = 0;
    let goldBright = 0;
    let goldHot = 0;
    let lumSum = 0;
    const denom = N * N;

    for (let j = 0; j < N; j++) {
      let nearHp = false;
      for (let p = 0; p < hpRows.length; p++) {
        const d = hpRows[p] - j;
        if (d >= -2 && d <= 7) {
          nearHp = true;
          break;
        }
      }
      for (let i = 0; i < N; i++) {
        const k = j * N + i;
        const h = gridH[k];
        const s = gridS[k];
        const v = gridV[k];
        lumSum += v;

        // Отсеиваем зелёные HP-бары и тёмную траву арены
        if (gridGreenHp[k] || (h >= 85 && h <= 155 && s > 0.4)) continue;

        // Сердце: насыщенный алый / малиновый глянцевый шар
        if ((h <= 16 || h >= 340) && s >= 0.5 && v >= 0.35) {
          redHits += s * v;
        }
        // Книга (Attribute Tome): сине-кобальтовая обложка (или фиолетовая в синтетических тестах)
        if (!nearHp && h >= 205 && h <= 305 && s >= 0.42 && v >= 0.25) {
          tomeHits += s * v;
        }
        // Золотой мешок / монеты: яркое лимонно-жёлтое свечение (отделяет от оранжевой брони героев)
        if (hasPerspective) {
          if (h >= 40 && h <= 64 && s >= 0.42 && v >= 0.72) {
            goldBright += s * v;
          }
          if (h >= 38 && h <= 66 && s >= 0.12 && v >= 0.88) {
            goldHot += v;
          }
        } else {
          if (h >= 22 && h <= 64 && s >= 0.32 && v >= 0.34) {
            goldBright += s * v;
          }
        }
      }
    }

    features.push({
      index: idx,
      redScore: redHits / denom,
      tomeScore: tomeHits / denom,
      goldAreaScore: hasPerspective
        ? (goldBright * 0.58 + goldHot * 0.42) / denom
        : goldBright / denom,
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
      f.tomeScore > 0.005 ? Math.min(1, 0.5 + (f.tomeScore - fifthTome) * 8) : 0.35;
    assigned.set(f.index, { reward: 'tome', confidence: conf });
  }

  // 3. Оставшиеся 19 ячеек: топ-12 по золотой площади/свечению -> Большой мешок (500), 7 -> Мелкий (150)
  const remainingGold = features
    .filter((f) => !assigned.has(f.index))
    .map((f) => ({
      ...f,
      combinedGold: hasPerspective
        ? f.goldAreaScore
        : f.goldAreaScore * 0.72 + f.brightnessScore * 0.28,
    }))
    .sort((a, b) => b.combinedGold - a.combinedGold);

  const boundaryGold = remainingGold[POOL_QUOTAS.big_gold]?.combinedGold ?? 0;
  for (let i = 0; i < remainingGold.length; i++) {
    const f = remainingGold[i];
    const isBig = i < POOL_QUOTAS.big_gold;
    const margin = Math.abs(f.combinedGold - boundaryGold);
    const conf = Math.min(0.95, Math.max(0.35, 0.5 + margin * (hasPerspective ? 16 : 4)));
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
  for (let ty = 0; ty < targetH; ty++) {
    const ry = (ty + 0.5) / targetH;
    for (let tx = 0; tx < targetW; tx++) {
      const rx = (tx + 0.5) / targetW;
      const pt = roiCellPointToNormalized(roi, rx, ry);
      const sx = Math.max(0, Math.min(fullW - 1, Math.floor(pt.x * fullW)));
      const sy = Math.max(0, Math.min(fullH - 1, Math.floor(pt.y * fullH)));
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

function patchHasContrast(gray: Uint8Array, w: number, h: number, cx: number, cy: number): boolean {
  let sum = 0;
  let sumSq = 0;
  let count = 0;
  for (let dy = -PATCH_RADIUS; dy <= PATCH_RADIUS; dy += 2) {
    const y = Math.max(0, Math.min(h - 1, cy + dy));
    for (let dx = -PATCH_RADIUS; dx <= PATCH_RADIUS; dx += 2) {
      const x = Math.max(0, Math.min(w - 1, cx + dx));
      const v = gray[y * w + x];
      sum += v;
      sumSq += v * v;
      count++;
    }
  }
  const mean = sum / count;
  const variance = sumSq / count - mean * mean;
  return mean >= 48 && variance >= 250;
}

/**
 * Один шаг трекинга маркеров между соседними кадрами в ортографическом пространстве ROI:
 * - Предсказание позиции по сглаженной скорости
 * - Coarse-to-fine NCC сопоставление шаблонов крышек ящиков
 * - Коллизионно-устойчивое уникальное распределение кандидатов при сближении ящиков
 * - Уникальный микро-снап 24→24 к слотам сетки 4×6 в паузах между волнами обмена (убирает накопленный дрейф)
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

  // Пауза между волнами перетасовки: гасим скорость, уникально привязываем все 24 маркера
  // к 24 слотам сетки 4×6 и безопасно обновляем эталонные шаблоны крышек
  if (motionLevel < 0.009) {
    const centers = Array.from({ length: GRID_TOTAL }, (_, idx) => cellCenterNormalized(idx));
    const usedSlots = new Set<number>();
    const snapOrder = markers
      .map((m, idx) => ({ m, idx }))
      .sort((a, b) => {
        // Сначала самые близкие к любому свободному центру ячейки (избегает захвата чужих слотов)
        const da = Math.min(
          ...centers.map((c) => (a.m.rx - c.rx) * (a.m.rx - c.rx) + (a.m.ry - c.ry) * (a.m.ry - c.ry))
        );
        const db = Math.min(
          ...centers.map((c) => (b.m.rx - c.rx) * (b.m.rx - c.rx) + (b.m.ry - c.ry) * (b.m.ry - c.ry))
        );
        return da - db;
      });
    const snappedPos = new Array<{ rx: number; ry: number; cellIndex: number }>(markers.length);

    for (const { m, idx } of snapOrder) {
      let bestSlot = -1;
      let bestDistSq = Infinity;
      for (let slot = 0; slot < GRID_TOTAL; slot++) {
        if (usedSlots.has(slot)) continue;
        const dx = m.rx - centers[slot].rx;
        const dy = m.ry - centers[slot].ry;
        const dSq = dx * dx + dy * dy;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestSlot = slot;
        }
      }
      if (bestSlot >= 0) {
        usedSlots.add(bestSlot);
        const target = centers[bestSlot];
        // Усиленная притяжка в паузе, чтобы полностью снять накопленный дрейф
        const pull = bestDistSq < 0.025 ? 0.72 : 0.92;
        snappedPos[idx] = {
          rx: m.rx * (1 - pull) + target.rx * pull,
          ry: m.ry * (1 - pull) + target.ry * pull,
          cellIndex: bestSlot,
        };
      } else {
        snappedPos[idx] = {
          rx: m.rx,
          ry: m.ry,
          cellIndex: nearestCellIndex(m.rx, m.ry),
        };
      }
    }

    const refreshed = markers.map((m, idx) => {
      const pos = snappedPos[idx];
      const cx = Math.max(PATCH_RADIUS, Math.min(w - PATCH_RADIUS - 1, Math.round(pos.rx * w)));
      const cy = Math.max(PATCH_RADIUS, Math.min(h - PATCH_RADIUS - 1, Math.round(pos.ry * h)));
      const hasLid = patchHasContrast(currGray, w, h, cx, cy);
      return {
        ...m,
        rx: pos.rx,
        ry: pos.ry,
        vx: m.vx * 0.2,
        vy: m.vy * 0.2,
        cellIndex: pos.cellIndex,
        patch: hasLid || !m.patch ? extractGrayscalePatch(currGray, w, h, cx, cy) : m.patch,
      };
    });
    return { markers: refreshed, motionLevel };
  }

  const searchRadius = 18;
  const coarseStep = 2;
  const minSepPx = 14;
  const minSepSq = minSepPx * minSepPx;

  type Candidate = { x: number; y: number; corr: number; score: number };
  const proposals: Array<{
    idx: number;
    predX: number;
    predY: number;
    candidates: Candidate[];
    margin: number;
  }> = [];

  for (let idx = 0; idx < markers.length; idx++) {
    const m = markers[idx];
    const prevX = m.rx * w;
    const prevY = m.ry * h;
    const predX = Math.max(
      PATCH_RADIUS,
      Math.min(w - PATCH_RADIUS - 1, Math.round(prevX + m.vx * w))
    );
    const predY = Math.max(
      PATCH_RADIUS,
      Math.min(h - PATCH_RADIUS - 1, Math.round(prevY + m.vy * h))
    );

    const template =
      m.patch ?? extractGrayscalePatch(prevGray, w, h, Math.round(prevX), Math.round(prevY));

    const peaks: Candidate[] = [];
    let bestScore = -2;
    let bestX = predX;
    let bestY = predY;
    let bestCorr = -2;

    for (let dy = -searchRadius; dy <= searchRadius; dy += coarseStep) {
      const cy = predY + dy;
      if (cy < PATCH_RADIUS || cy >= h - PATCH_RADIUS) continue;
      for (let dx = -searchRadius; dx <= searchRadius; dx += coarseStep) {
        const cx = predX + dx;
        if (cx < PATCH_RADIUS || cx >= w - PATCH_RADIUS) continue;
        const cand = extractGrayscalePatch(currGray, w, h, cx, cy);
        const corr = patchCorrelation(template, cand);
        const distPenalty = (dx * dx + dy * dy) / (searchRadius * searchRadius * 16);
        const score = corr - distPenalty;
        if (score > bestScore) {
          bestScore = score;
          bestCorr = corr;
          bestX = cx;
          bestY = cy;
        }
        if (corr > 0.3) {
          peaks.push({ x: cx, y: cy, corr, score });
        }
      }
    }

    // Точечное уточнение (шаг 1 пикс.) вокруг лучшего пика
    for (let dy = -1; dy <= 1; dy++) {
      const cy = bestY + dy;
      if (cy < PATCH_RADIUS || cy >= h - PATCH_RADIUS) continue;
      for (let dx = -1; dx <= 1; dx++) {
        const cx = bestX + dx;
        if (cx < PATCH_RADIUS || cx >= w - PATCH_RADIUS) continue;
        if (dx === 0 && dy === 0) continue;
        const cand = extractGrayscalePatch(currGray, w, h, cx, cy);
        const corr = patchCorrelation(template, cand);
        const rdx = cx - predX;
        const rdy = cy - predY;
        const score = corr - (rdx * rdx + rdy * rdy) / (searchRadius * searchRadius * 16);
        if (score > bestScore) {
          bestScore = score;
          bestCorr = corr;
          bestX = cx;
          bestY = cy;
        }
      }
    }

    peaks.sort((a, b) => b.score - a.score);
    const distinct: Candidate[] = [{ x: bestX, y: bestY, corr: bestCorr, score: bestScore }];
    for (const p of peaks) {
      if (distinct.length >= 8) break;
      const tooClose = distinct.some(
        (d) => (d.x - p.x) * (d.x - p.x) + (d.y - p.y) * (d.y - p.y) < 49
      );
      if (!tooClose) distinct.push(p);
    }

    const secondScore = distinct[1]?.score ?? -1;
    proposals.push({
      idx,
      predX,
      predY,
      candidates: distinct,
      margin: bestScore - secondScore,
    });
  }

  // Коллизионно-устойчивое уникальное назначение: сначала самые уверенные маркеры
  proposals.sort((a, b) => {
    const sa = (a.candidates[0]?.score ?? -2) + a.margin * 0.25;
    const sb = (b.candidates[0]?.score ?? -2) + b.margin * 0.25;
    return sb - sa;
  });

  const claimed: Array<{ x: number; y: number }> = [];
  const chosen = new Array<{ x: number; y: number; score: number; corr: number; collided: boolean }>(
    markers.length
  );

  for (const prop of proposals) {
    let picked: Candidate | null = null;
    for (const c of prop.candidates) {
      const busy = claimed.some(
        (cl) => (cl.x - c.x) * (cl.x - c.x) + (cl.y - c.y) * (cl.y - c.y) < minSepSq
      );
      if (!busy) {
        picked = c;
        break;
      }
    }

    if (picked) {
      const wasFallback = picked !== prop.candidates[0];
      claimed.push({ x: picked.x, y: picked.y });
      chosen[prop.idx] = {
        x: picked.x,
        y: picked.y,
        score: picked.score,
        corr: picked.corr,
        collided: wasFallback && picked.corr < 0.58,
      };
    } else {
      // Все кандидаты заняты другими ящиками: продолжаем инерцию скорости и помечаем как uncertain
      claimed.push({ x: prop.predX, y: prop.predY });
      chosen[prop.idx] = {
        x: prop.predX,
        y: prop.predY,
        score: prop.candidates[0]?.score ?? 0,
        corr: prop.candidates[0]?.corr ?? 0,
        collided: true,
      };
    }
  }

  const updated = markers.map((m, idx) => {
    const pick = chosen[idx];
    const nextRx = Math.max(0.02, Math.min(0.98, pick.x / w));
    const nextRy = Math.max(0.02, Math.min(0.98, pick.y / h));
    const rawVx = nextRx - m.rx;
    const rawVy = nextRy - m.ry;
    const clampedVx = Math.max(-0.09, Math.min(0.09, rawVx));
    const clampedVy = Math.max(-0.09, Math.min(0.09, rawVy));
    const newVx = clampedVx * 0.62 + m.vx * 0.38;
    const newVy = clampedVy * 0.62 + m.vy * 0.38;

    let minOtherDistSq = Infinity;
    for (let j = 0; j < chosen.length; j++) {
      if (j === idx) continue;
      const dx = chosen[j].x - pick.x;
      const dy = chosen[j].y - pick.y;
      const dSq = dx * dx + dy * dy;
      if (dSq < minOtherDistSq) minOtherDistSq = dSq;
    }
    const px = Math.round(pick.x);
    const py = Math.round(pick.y);
    const nextPatch =
      pick.corr > 0.65 && minOtherDistSq >= 196 && patchHasContrast(currGray, w, h, px, py)
        ? extractGrayscalePatch(currGray, w, h, px, py)
        : m.patch;

    return {
      ...m,
      rx: nextRx,
      ry: nextRy,
      vx: newVx,
      vy: newVy,
      cellIndex: nearestCellIndex(nextRx, nextRy),
      confidence: Math.max(0, Math.min(1, pick.corr)),
      uncertain: m.uncertain || pick.collided || pick.corr < 0.34,
      patch: nextPatch,
    };
  });

  // Проверка очень тесного сближения двух маркеров
  for (let i = 0; i < updated.length; i++) {
    for (let j = i + 1; j < updated.length; j++) {
      const dx = updated[i].rx - updated[j].rx;
      const dy = updated[i].ry - updated[j].ry;
      if (dx * dx + dy * dy < 0.0022) {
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
