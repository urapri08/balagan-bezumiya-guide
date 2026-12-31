import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function loadTracker() {
  const absEntry = path.join(ROOT, 'src/engine/shuffleTracker.ts');
  const built = esbuild.buildSync({
    entryPoints: [absEntry],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    target: 'node20',
    logLevel: 'silent',
  });
  const mod = { exports: {} };
  const req = createRequire(absEntry);
  const wrapper = vm.runInThisContext(
    `(function(exports, require, module, __filename, __dirname) {\n${built.outputFiles[0].text}\n})`,
    { filename: absEntry }
  );
  wrapper(mod.exports, req, mod, absEntry, path.dirname(absEntry));
  return mod.exports;
}

const {
  DEFAULT_GRID_ROI,
  GRID_COLS,
  GRID_ROWS,
  GRID_TOTAL,
  analyzeFrameLiveness,
  classifyBoardFromRGBA,
  createDemoScenario,
  initMarkersFromBoard,
  normalizedToRoiCellPoint,
  rgbaToGrayscaleROI,
  roiCellPointToNormalized,
  snapMarkersToGrid,
} = loadTracker();

test('classifyBoardFromRGBA detects exact 1 Heart, 4 Tomes, 12 Big Gold, 7 Small Gold on 4x6 grid', () => {
  const W = 240;
  const H = 160;
  const rgba = new Uint8ClampedArray(W * H * 4);
  const roi = { x: 0, y: 0, w: 1, h: 1 };

  // Fill dark background
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = 20;
    rgba[i + 1] = 18;
    rgba[i + 2] = 16;
    rgba[i + 3] = 255;
  }

  // Known ground-truth board:
  // idx 3 = heart (bright red)
  // idx 1, 7, 14, 20 = tomes (vivid purple)
  // 12 big gold = large bright gold fill
  // 7 small gold = smaller dim gold center
  const truth = new Array(GRID_TOTAL).fill('small_gold');
  truth[3] = 'heart';
  for (const t of [1, 7, 14, 20]) truth[t] = 'tome';
  const bigGoldSlots = [0, 2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15];
  for (const b of bigGoldSlots) truth[b] = 'big_gold';

  const cellW = W / GRID_COLS;
  const cellH = H / GRID_ROWS;

  for (let idx = 0; idx < GRID_TOTAL; idx++) {
    const row = Math.floor(idx / GRID_COLS);
    const col = idx % GRID_COLS;
    const cx = Math.floor((col + 0.5) * cellW);
    const cy = Math.floor((row + 0.5) * cellH);
    const type = truth[idx];

    const rHalf = type === 'small_gold' ? 4 : 11;
    const color =
      type === 'heart'
        ? [235, 30, 35]
        : type === 'tome'
          ? [165, 75, 240]
          : type === 'big_gold'
            ? [250, 205, 35]
            : [175, 125, 25];

    for (let y = cy - rHalf; y <= cy + rHalf; y++) {
      for (let x = cx - rHalf; x <= cx + rHalf; x++) {
        if (x < 0 || x >= W || y < 0 || y >= H) continue;
        const off = (y * W + x) * 4;
        rgba[off] = color[0];
        rgba[off + 1] = color[1];
        rgba[off + 2] = color[2];
      }
    }
  }

  const classified = classifyBoardFromRGBA(rgba, W, H, roi);
  assert.equal(classified.length, 24);
  assert.equal(classified[3].reward, 'heart');
  for (const t of [1, 7, 14, 20]) {
    assert.equal(classified[t].reward, 'tome', `Expected tome at ${t}`);
  }
  const counts = { heart: 0, tome: 0, big_gold: 0, small_gold: 0 };
  for (const c of classified) counts[c.reward]++;
  assert.deepEqual(counts, { heart: 1, tome: 4, big_gold: 12, small_gold: 7 });
});

test('createDemoScenario generates valid 1/4/12/7 pool and 7 swap rounds', () => {
  const { initialRewards, swaps } = createDemoScenario();
  assert.equal(initialRewards.length, 24);
  assert.equal(swaps.length, 7);
  const counts = { heart: 0, tome: 0, big_gold: 0, small_gold: 0 };
  for (const r of initialRewards) counts[r]++;
  assert.deepEqual(counts, { heart: 1, tome: 4, big_gold: 12, small_gold: 7 });
});

test('snapMarkersToGrid uniquely assigns all 24 markers to 24 grid cells', () => {
  const { initialRewards } = createDemoScenario();
  const board = initialRewards.map((reward, index) => ({
    index,
    reward,
    confidence: 0.9,
    uncertain: false,
  }));
  const markers = initMarkersFromBoard(board);
  // Swap coordinates of marker 0 and marker 23
  const tmpRx = markers[0].rx;
  const tmpRy = markers[0].ry;
  markers[0].rx = markers[23].rx;
  markers[0].ry = markers[23].ry;
  markers[23].rx = tmpRx;
  markers[23].ry = tmpRy;

  const snapped = snapMarkersToGrid(markers);
  assert.equal(snapped[0].reward, initialRewards[23]);
  assert.equal(snapped[23].reward, initialRewards[0]);
});

test('roiCellPointToNormalized supports trapezoidal topInset and round-trips with normalizedToRoiCellPoint', () => {
  // Rectangular backwards compatibility (no topInset)
  const rectRoi = { x: 0.2, y: 0.1, w: 0.6, h: 0.5 };
  const pRect = roiCellPointToNormalized(rectRoi, 0.5, 0.5);
  assert.ok(Math.abs(pRect.x - 0.5) < 1e-6);
  assert.ok(Math.abs(pRect.y - 0.35) < 1e-6);

  // Perspective trapezoid (default Dota 2 16:9 preset)
  assert.ok((DEFAULT_GRID_ROI.topInset ?? 0) > 0.1);
  const topLeft = roiCellPointToNormalized(DEFAULT_GRID_ROI, 0, 0);
  const topRight = roiCellPointToNormalized(DEFAULT_GRID_ROI, 1, 0);
  const botLeft = roiCellPointToNormalized(DEFAULT_GRID_ROI, 0, 1);
  const botRight = roiCellPointToNormalized(DEFAULT_GRID_ROI, 1, 1);

  assert.ok(topRight.x - topLeft.x < botRight.x - botLeft.x, 'Top row must be narrower than bottom row');
  assert.ok(Math.abs(topLeft.y - DEFAULT_GRID_ROI.y) < 1e-6);
  assert.ok(Math.abs(botLeft.y - (DEFAULT_GRID_ROI.y + DEFAULT_GRID_ROI.h)) < 1e-6);

  // Round-trip accuracy across all 24 cell centers
  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const rx = (c + 0.5) / GRID_COLS;
      const ry = (r + 0.5) / GRID_ROWS;
      const imgPt = roiCellPointToNormalized(DEFAULT_GRID_ROI, rx, ry);
      const back = normalizedToRoiCellPoint(DEFAULT_GRID_ROI, imgPt.x, imgPt.y);
      assert.ok(back !== null);
      assert.ok(Math.abs(back.rx - rx) < 1e-6, `rx mismatch at (${r},${c})`);
      assert.ok(Math.abs(back.ry - ry) < 1e-6, `ry mismatch at (${r},${c})`);
    }
  }

  // Outside trapezoid returns null
  assert.equal(normalizedToRoiCellPoint(DEFAULT_GRID_ROI, DEFAULT_GRID_ROI.x + 0.01, DEFAULT_GRID_ROI.y + 0.01), null);
});

test('rgbaToGrayscaleROI rectifies trapezoidal perspective into uniform 192x128 grid', () => {
  const W = 640;
  const H = 360;
  const rgba = new Uint8ClampedArray(W * H * 4);
  const roi = DEFAULT_GRID_ROI;

  // Draw bright marker dot at exact perspective center of (0,0) and (3,5)
  const cells = [
    [0, 0],
    [3, 5],
  ];
  for (const [r, c] of cells) {
    const pt = roiCellPointToNormalized(roi, (c + 0.5) / GRID_COLS, (r + 0.5) / GRID_ROWS);
    const cx = Math.floor(pt.x * W);
    const cy = Math.floor(pt.y * H);
    for (let y = cy - 4; y <= cy + 4; y++) {
      for (let x = cx - 4; x <= cx + 4; x++) {
        const off = (y * W + x) * 4;
        rgba[off] = 240;
        rgba[off + 1] = 240;
        rgba[off + 2] = 240;
        rgba[off + 3] = 255;
      }
    }
  }

  const gray = rgbaToGrayscaleROI(rgba, W, H, roi, 192, 128);
  for (const [r, c] of cells) {
    const gx = Math.floor(((c + 0.5) / GRID_COLS) * 192);
    const gy = Math.floor(((r + 0.5) / GRID_ROWS) * 128);
    assert.ok(gray[gy * 192 + gx] > 200, `Expected bright rectified pixel at cell (${r},${c})`);
  }
});

test('classifyBoardFromRGBA ignores hero green HP bars and adjacent blue nameplates under perspective ROI', () => {
  const W = 640;
  const H = 360;
  const rgba = new Uint8ClampedArray(W * H * 4);
  // Dark arena background
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = 18;
    rgba[i + 1] = 22;
    rgba[i + 2] = 20;
    rgba[i + 3] = 255;
  }

  const roi = DEFAULT_GRID_ROI;
  const truth = new Array(GRID_TOTAL).fill('small_gold');
  truth[17] = 'heart';
  for (const idx of [3, 6, 13, 19]) truth[idx] = 'tome';
  for (const idx of [0, 1, 5, 10, 11, 12, 14, 15, 16, 18, 20, 22]) truth[idx] = 'big_gold';

  const paintBox = (r, c, sx0, sx1, sy0, sy1, rgb) => {
    const p0 = roiCellPointToNormalized(roi, (c + sx0) / GRID_COLS, (r + sy0) / GRID_ROWS);
    const p1 = roiCellPointToNormalized(roi, (c + sx1) / GRID_COLS, (r + sy1) / GRID_ROWS);
    for (let y = Math.floor(p0.y * H); y <= Math.floor(p1.y * H); y++) {
      for (let x = Math.floor(p0.x * W); x <= Math.floor(p1.x * W); x++) {
        if (x < 0 || x >= W || y < 0 || y >= H) continue;
        const off = (y * W + x) * 4;
        rgba[off] = rgb[0];
        rgba[off + 1] = rgb[1];
        rgba[off + 2] = rgb[2];
      }
    }
  };

  for (let idx = 0; idx < GRID_TOTAL; idx++) {
    const r = Math.floor(idx / GRID_COLS);
    const c = idx % GRID_COLS;
    const t = truth[idx];
    if (t === 'heart') paintBox(r, c, 0.32, 0.68, 0.54, 0.92, [235, 25, 30]);
    else if (t === 'tome') paintBox(r, c, 0.32, 0.68, 0.54, 0.92, [45, 95, 225]);
    else if (t === 'big_gold') paintBox(r, c, 0.3, 0.7, 0.52, 0.92, [252, 232, 65]);
    else paintBox(r, c, 0.44, 0.56, 0.66, 0.8, [245, 220, 60]);
  }

  // Inject hero neon-green HP bar + blue nameplate right over small_gold cell (1,3) = idx 9
  paintBox(1, 3, 0.24, 0.76, 0.56, 0.66, [60, 230, 50]); // bright green HP bar
  paintBox(1, 3, 0.24, 0.76, 0.46, 0.55, [45, 130, 250]); // blue player nameplate above HP bar

  const result = classifyBoardFromRGBA(rgba, W, H, roi);
  assert.equal(result[9].reward, 'small_gold', 'Hero green HP bar + blue nameplate must not misclassify cell as tome');
  assert.equal(result[17].reward, 'heart');
  for (const idx of [3, 6, 13, 19]) {
    assert.equal(result[idx].reward, 'tome', `Expected tome at ${idx}`);
  }
});

test('analyzeFrameLiveness returns empty for invalid dimensions or undersized buffer', () => {
  assert.equal(analyzeFrameLiveness(new Uint8ClampedArray(0), 0, 0).status, 'empty');
  assert.equal(analyzeFrameLiveness(new Uint8ClampedArray(100), -10, 10).status, 'empty');
  assert.equal(analyzeFrameLiveness(new Uint8ClampedArray(100), Number.NaN, 10).status, 'empty');
  assert.equal(analyzeFrameLiveness(new Uint8ClampedArray(100), Number.POSITIVE_INFINITY, 10).status, 'empty');
  assert.equal(analyzeFrameLiveness(new Uint8ClampedArray(100), 0.9, 10).status, 'empty');
  assert.equal(analyzeFrameLiveness(new Uint8ClampedArray(64 * 36 * 4 - 1), 64, 36).status, 'empty');
});

test('analyzeFrameLiveness detects solid pure/near-black frames and alpha===0 transparent black', () => {
  const W = 96;
  const H = 64;

  // 1. Pure black (0, 0, 0, 255)
  const pureBlack = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < pureBlack.length; i += 4) {
    pureBlack[i + 3] = 255;
  }
  const resPure = analyzeFrameLiveness(pureBlack, W, H);
  assert.equal(resPure.status, 'black');
  assert.equal(resPure.meanLuma, 0);
  assert.equal(resPure.maxLuma, 0);
  assert.equal(resPure.lumaRange, 0);

  // 2. Near-black compression artifact (uniform 6, 7, 6, 255)
  const nearBlack = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < nearBlack.length; i += 4) {
    nearBlack[i] = 6;
    nearBlack[i + 1] = 7;
    nearBlack[i + 2] = 6;
    nearBlack[i + 3] = 255;
  }
  const resNear = analyzeFrameLiveness(nearBlack, W, H);
  assert.equal(resNear.status, 'black');
  assert.ok(resNear.maxLuma <= 10 && resNear.lumaRange <= 4);

  // 3. Transparent pixels (alpha === 0) treated as 0 luma even if RGB bytes are bright
  const transparent = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < transparent.length; i += 4) {
    transparent[i] = 240;
    transparent[i + 1] = 200;
    transparent[i + 2] = 150;
    transparent[i + 3] = 0;
  }
  const resAlphaZero = analyzeFrameLiveness(transparent, W, H);
  assert.equal(resAlphaZero.status, 'black');
  assert.equal(resAlphaZero.meanLuma, 0);
  assert.equal(resAlphaZero.maxLuma, 0);
});

test('analyzeFrameLiveness distinguishes low-luma dark non-black arena board from pure/near-black frame', () => {
  const W = 240;
  const H = 160;
  const rgba = new Uint8ClampedArray(W * H * 4);
  // Dark arena floor (~20 luma)
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = 18;
    rgba[i + 1] = 22;
    rgba[i + 2] = 20;
    rgba[i + 3] = 255;
  }
  // Subtle chest/reward highlights
  for (let y = 50; y < 90; y++) {
    for (let x = 80; x < 140; x++) {
      const off = (y * W + x) * 4;
      rgba[off] = 85;
      rgba[off + 1] = 65;
      rgba[off + 2] = 40;
    }
  }

  const res = analyzeFrameLiveness(rgba, W, H);
  assert.equal(res.status, 'ok');
  assert.ok(res.meanLuma > 10);
  assert.ok(res.lumaRange > 20);
});

test('analyzeFrameLiveness returns ok even for very dark board with visible contrast accents', () => {
  const W = 120;
  const H = 80;
  const rgba = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = 4;
    rgba[i + 1] = 5;
    rgba[i + 2] = 5;
    rgba[i + 3] = 255;
  }
  // Bright reward icon inside an otherwise very dark frame
  for (let y = 20; y < 44; y++) {
    for (let x = 40; x < 64; x++) {
      const off = (y * W + x) * 4;
      rgba[off] = 220;
      rgba[off + 1] = 175;
      rgba[off + 2] = 50;
    }
  }

  const res = analyzeFrameLiveness(rgba, W, H);
  assert.equal(res.status, 'ok');
  assert.ok(res.maxLuma > 150);
  assert.ok(res.lumaRange > 150);
});

test('Gate 2 regression: analyzeFrameLiveness rejects black 1080p frame with single stuck bright pixel or tiny corner watermark', () => {
  const W = 1920;
  const H = 1080;
  const rgba = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i + 3] = 255;
  }
  // Tiny 50x50 corner watermark (hits only 1 sample point out of 384)
  for (let y = 0; y < 50; y++) {
    for (let x = 0; x < 50; x++) {
      const off = (y * W + x) * 4;
      rgba[off] = 255;
      rgba[off + 1] = 255;
      rgba[off + 2] = 255;
    }
  }
  const res = analyzeFrameLiveness(rgba, W, H);
  assert.equal(res.status, 'black');

  // Single stuck bright pixel right on a sample coordinate (x=40, y=33)
  const stuckPixel = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < stuckPixel.length; i += 4) {
    stuckPixel[i + 3] = 255;
  }
  const pxOff = (33 * W + 40) * 4;
  stuckPixel[pxOff] = 255;
  stuckPixel[pxOff + 1] = 255;
  stuckPixel[pxOff + 2] = 255;
  assert.equal(analyzeFrameLiveness(stuckPixel, W, H).status, 'black');
});
