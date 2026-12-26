import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assignTopThreeDistinct,
  computeIconSignature,
  detectCandidateRegions,
  scoreSignatureSimilarity,
} from '../src/engine/souvenirMatcher.ts';

function makeSolidRgba(width, height, r, g, b, a = 255) {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < buf.length; i += 4) {
    buf[i] = r;
    buf[i + 1] = g;
    buf[i + 2] = b;
    buf[i + 3] = a;
  }
  return buf;
}

function makePatternRgba(width, height, pixelFn) {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b, a = 255] = pixelFn(x, y, width, height);
      const idx = (y * width + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }
  return buf;
}

test('computeIconSignature returns 216-float L2-normalized vector', () => {
  const img = makePatternRgba(32, 32, (x, y) => [
    (x * 8) % 256,
    (y * 8) % 256,
    ((x + y) * 4) % 256,
  ]);
  const sig = computeIconSignature(img, 32, 32);
  assert.ok(sig instanceof Float32Array);
  assert.equal(sig.length, 216);

  let sumSq = 0;
  for (let i = 0; i < sig.length; i++) sumSq += sig[i] * sig[i];
  assert.ok(Math.abs(Math.sqrt(sumSq) - 1) < 1e-5, `expected unit L2 norm, got ${Math.sqrt(sumSq)}`);
});

test('computeIconSignature gives >= 0.99 for identical patterns and low score for distinct colors', () => {
  const patternA = makePatternRgba(32, 32, (x, y) =>
    x < 16 ? [220, 40, 30] : [245, 195, 65]
  );
  const patternACopy = makePatternRgba(32, 32, (x, y) =>
    x < 16 ? [220, 40, 30] : [245, 195, 65]
  );
  const red = makeSolidRgba(32, 32, 230, 25, 25);
  const green = makeSolidRgba(32, 32, 25, 220, 40);
  const blue = makeSolidRgba(32, 32, 25, 50, 235);

  const sigA = computeIconSignature(patternA, 32, 32);
  const sigACopy = computeIconSignature(patternACopy, 32, 32);
  const sigRed = computeIconSignature(red, 32, 32);
  const sigGreen = computeIconSignature(green, 32, 32);
  const sigBlue = computeIconSignature(blue, 32, 32);

  assert.ok(scoreSignatureSimilarity(sigA, sigACopy) >= 0.99);
  assert.ok(scoreSignatureSimilarity(sigRed, sigGreen) < 0.35);
  assert.ok(scoreSignatureSimilarity(sigRed, sigBlue) < 0.35);
  assert.ok(scoreSignatureSimilarity(sigGreen, sigBlue) < 0.35);
});

test('computeIconSignature handles invalid/empty inputs gracefully', () => {
  const empty = computeIconSignature(new Uint8ClampedArray(0), 0, 0);
  assert.equal(empty.length, 216);
  assert.equal(scoreSignatureSimilarity(empty, empty), 0);
});

test('detectCandidateRegions returns 3 valid in-bounds columns for 16:9, 21:9, and cropped snips', () => {
  const cases = [
    { label: '16:9 1920x1080', w: 1920, h: 1080 },
    { label: '21:9 2560x1080', w: 2560, h: 1080 },
    { label: 'snip 900x360', w: 900, h: 360 },
  ];

  for (const { label, w, h } of cases) {
    const columns = detectCandidateRegions(w, h);
    assert.equal(columns.length, 3, `${label}: expected 3 columns`);

    const avgCenterX = [];
    for (let col = 0; col < 3; col++) {
      const rects = columns[col];
      assert.ok(rects.length > 0, `${label}: column ${col} should be non-empty`);
      let cxSum = 0;
      for (const r of rects) {
        assert.ok(r.w > 0 && r.h > 0, `${label}: positive size`);
        assert.equal(r.w, r.h, `${label}: square crop`);
        assert.ok(r.x >= 0 && r.y >= 0, `${label}: non-negative coords`);
        assert.ok(r.x + r.w <= w, `${label}: x+w <= ${w}, got ${r.x + r.w}`);
        assert.ok(r.y + r.h <= h, `${label}: y+h <= ${h}, got ${r.y + r.h}`);
        cxSum += r.x + r.w / 2;
      }
      avgCenterX.push(cxSum / rects.length);
    }

    assert.ok(
      avgCenterX[0] < avgCenterX[1] && avgCenterX[1] < avgCenterX[2],
      `${label}: expected left < center < right, got ${avgCenterX.join(', ')}`
    );
  }
});

test('assignTopThreeDistinct picks globally optimal 3 distinct IDs even with #1 collision', () => {
  // Slot 0 and Slot 1 both prefer 'alpha' as #1, but assigning 'beta' to Slot 0
  // and 'alpha' to Slot 1 yields 0.90 + 0.94 + 0.88 = 2.72 vs greedy 0.95 + 0.20 + 0.88 = 2.03
  const result = assignTopThreeDistinct([
    [
      { id: 'alpha', score: 0.95 },
      { id: 'beta', score: 0.9 },
      { id: 'gamma', score: 0.1 },
    ],
    [
      { id: 'alpha', score: 0.94 },
      { id: 'beta', score: 0.2 },
      { id: 'gamma', score: 0.1 },
    ],
    [
      { id: 'gamma', score: 0.88 },
      { id: 'alpha', score: 0.15 },
      { id: 'beta', score: 0.12 },
    ],
  ]);

  assert.equal(result.length, 3);
  assert.deepEqual(
    result.map((m) => m.id),
    ['beta', 'alpha', 'gamma']
  );
  assert.deepEqual(
    result.map((m) => m.confidence),
    [90, 94, 88]
  );
  assert.equal(new Set(result.map((m) => m.id)).size, 3);
});
