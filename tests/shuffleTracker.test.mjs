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
  GRID_COLS,
  GRID_ROWS,
  GRID_TOTAL,
  classifyBoardFromRGBA,
  createDemoScenario,
  initMarkersFromBoard,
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
