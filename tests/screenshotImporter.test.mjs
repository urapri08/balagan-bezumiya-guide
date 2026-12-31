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

function loadTsModule(relPath) {
  const absEntry = path.join(ROOT, relPath);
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
  applyImportedScreenshotToLoadout,
  buildImportedLoadoutPatch,
  classifyAffixBannerGrade,
  computeMaskedIconSignature,
  computePanoramaHudScale,
  detectHudShardOwned,
  detectScreenshotKind,
  detectSouvenirCircles,
  getAffixModalRegions,
  getHudRegions,
  matchCandidates,
  parseScreenshotFromRgba,
  reconcileItemDetections,
  resolveComponentAsset,
  scanAffixColumnSlots,
} = loadTsModule('src/engine/screenshotImporter.ts');

const {
  detectItemAffixCard,
  extractCardTextLines,
  parseCursedSummaryPanel,
  recognizeCursedCard,
  recognizeNpcGuestCard,
} = loadTsModule('src/engine/affixCardRecognizer.ts');

function createCanvasRgba(width, height, r = 10, g = 12, b = 16) {
  const buf = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < buf.length; i += 4) {
    buf[i] = r;
    buf[i + 1] = g;
    buf[i + 2] = b;
    buf[i + 3] = 255;
  }
  return buf;
}

function fillRect(buf, width, height, rect, fn) {
  const x0 = Math.max(0, Math.round(rect.x));
  const y0 = Math.max(0, Math.round(rect.y));
  const x1 = Math.min(width, Math.round(rect.x + rect.w));
  const y1 = Math.min(height, Math.round(rect.y + rect.h));
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const [r, g, b, a = 255] = fn(x - x0, y - y0, x1 - x0, y1 - y0);
      const idx = (y * width + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }
}

function fillCircle(buf, width, height, cx, cy, radius, fn) {
  const x0 = Math.max(0, Math.floor(cx - radius));
  const y0 = Math.max(0, Math.floor(cy - radius));
  const x1 = Math.min(width, Math.ceil(cx + radius));
  const y1 = Math.min(height, Math.ceil(cy + radius));
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= radius * radius) {
        const [r, g, b, a = 255] = fn(dx, dy, radius);
        const idx = (y * width + x) * 4;
        buf[idx] = r;
        buf[idx + 1] = g;
        buf[idx + 2] = b;
        buf[idx + 3] = a;
      }
    }
  }
}

function drawPatternIcon(buf, width, height, rect, patternFn) {
  fillRect(buf, width, height, rect, (lx, ly, w, h) => patternFn(lx / w, ly / h));
}

function makePatternBuffer(size, patternFn) {
  const buf = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const [r, g, b, a = 255] = patternFn((x + 0.5) / size, (y + 0.5) / size);
      const idx = (y * size + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = a;
    }
  }
  return buf;
}

test('Panorama hudScale, HUD regions, and All-Affixes modal regions scale cleanly across 16:9, 16:10, and 21:9', () => {
  const res169 = getHudRegions(2000, 1125);
  const res1610 = getHudRegions(1920, 1200);
  const res219 = getHudRegions(2560, 1080);

  assert.ok(Math.abs(computePanoramaHudScale(2000, 1125) - 2000 / 1920) < 1e-6);
  assert.ok(Math.abs(computePanoramaHudScale(1920, 1200) - 1.0) < 1e-6);
  assert.ok(Math.abs(computePanoramaHudScale(2560, 1080) - 1.0) < 1e-6);

  for (const [label, hud, w, h] of [
    ['16:9', res169, 2000, 1125],
    ['16:10', res1610, 1920, 1200],
    ['21:9', res219, 2560, 1080],
  ]) {
    assert.equal(hud.inventorySlots.length, 6, `${label}: 6 inventory slots`);
    for (const r of [...hud.inventorySlots, hud.shardOrb, hud.souvenirStrip]) {
      assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= w && r.y + r.h <= h, `${label}: in bounds`);
    }
  }

  // On 21:9 ultrawide (2560x1080), bottom-center inventory stays centered around w/2 (1280),
  // whereas right-edge-pinned souvenirStrip stays pinned near right edge w (2560)
  assert.ok(res219.inventorySlots[0].x > 1280 && res219.inventorySlots[2].x < 1700);
  assert.ok(res219.souvenirStrip.x + res219.souvenirStrip.w > 2250);

  const modal219 = getAffixModalRegions(2560, 1080);
  assert.ok(modal219.columns.length >= 5);
  for (const col of modal219.columns) {
    assert.ok(col.headerRect.x >= 0 && col.cardsRect.x + col.cardsRect.w <= 2560);
    assert.ok(col.cardsRect.y > col.headerRect.y);
  }
});

test('classifyAffixBannerGrade distinguishes all 7 grades, cursed, and empty slots by HSV', () => {
  const cases = [
    { name: 'Grade 1 Green', rgb: [22, 165, 48], expected: { kind: 'graded', level: 1 } },
    { name: 'Grade 2 Blue', rgb: [52, 105, 185], expected: { kind: 'graded', level: 2 } },
    { name: 'Grade 3 Magenta', rgb: [215, 70, 175], expected: { kind: 'graded', level: 3 } },
    { name: 'Grade 4 Gold', rgb: [250, 225, 85], expected: { kind: 'graded', level: 4 } },
    { name: 'Grade 5 Orange', rgb: [242, 155, 65], expected: { kind: 'graded', level: 5 } },
    { name: 'Grade 6 Cyan', rgb: [35, 205, 210], expected: { kind: 'graded', level: 6 } },
    { name: 'Grade 7 Purple', rgb: [165, 82, 235], expected: { kind: 'graded', level: 7 } },
    { name: 'Cursed Red', rgb: [195, 55, 58], expected: { kind: 'cursed' } },
    { name: 'Empty Slate', rgb: [36, 38, 62], expected: { kind: 'empty' } },
  ];

  for (const c of cases) {
    const buf = createCanvasRgba(120, 24, c.rgb[0], c.rgb[1], c.rgb[2]);
    const got = classifyAffixBannerGrade(buf, 120, 24, { x: 0, y: 0, w: 120, h: 24 });
    assert.deepEqual(got, c.expected, c.name);
  }
});

test('scanAffixColumnSlots handles graded + attached crimson strip, standalone cursed, and empty slots without icon bleed', () => {
  const W = 230;
  const H = 452;
  const col = createCanvasRgba(W, H, 36, 38, 62); // slate background

  // Slot 1: Graded Ур.1 (y=0..68) + green banner (y=70..90) + attached crimson strip (y=92..120)
  fillRect(col, W, H, { x: 0, y: 0, w: W, h: 68 }, () => [42, 70, 55]);
  fillRect(col, W, H, { x: 0, y: 70, w: W, h: 20 }, () => [28, 150, 48]);
  fillRect(col, W, H, { x: 0, y: 92, w: W, h: 28 }, () => [72, 30, 38]);

  // Slot 2: Standalone ЖУТКАЯ card (y=124..190) + bright red ЖУТКАЯ banner (y=192..212)
  fillRect(col, W, H, { x: 0, y: 124, w: W, h: 66 }, () => [85, 52, 56]);
  fillRect(col, W, H, { x: 0, y: 192, w: W, h: 20 }, () => [198, 60, 62]);

  // Slot 3: Graded Ур.4 Gold (y=216..284) + gold banner (y=286..306) + attached crimson strip (y=308..336)
  fillRect(col, W, H, { x: 0, y: 216, w: W, h: 68 }, () => [72, 64, 44]);
  fillRect(col, W, H, { x: 0, y: 286, w: W, h: 20 }, () => [248, 224, 92]);
  fillRect(col, W, H, { x: 0, y: 308, w: W, h: 28 }, () => [72, 30, 38]);

  // Slot 4: ПУСТО (y=340..448) remains slate [36, 38, 62]

  const result = scanAffixColumnSlots(col, W, H, { x: 0, y: 0, w: W, h: H });
  assert.equal(result.slots.length, 3);
  assert.equal(result.cursedCount, 3, '2 attached crimson strips + 1 standalone cursed = 3');

  assert.equal(result.slots[0].kind, 'graded');
  assert.equal(result.slots[0].level, 1);
  assert.equal(result.slots[0].hasAttachedCursedStrip, true);
  assert.ok(
    result.slots[0].iconRect.y + result.slots[0].iconRect.h <= result.slots[0].bannerRect.y,
    'iconRect must never overlap banner or attached strip'
  );

  assert.equal(result.slots[1].kind, 'cursed');
  assert.equal(result.slots[1].hasAttachedCursedStrip, false);

  assert.equal(result.slots[2].kind, 'graded');
  assert.equal(result.slots[2].level, 4);
  assert.equal(result.slots[2].hasAttachedCursedStrip, true);
  assert.ok(
    result.slots[2].iconRect.y + result.slots[2].iconRect.h <= result.slots[2].bannerRect.y
  );
});

test('detectSouvenirCircles dynamically locates 1, 3, or 4 circles along bottom-right strip', () => {
  const W = 1920;
  const H = 1080;
  const hud = getHudRegions(W, H);
  const cy = Math.round(hud.souvenirStrip.y + hud.souvenirStrip.h / 2);
  const R = hud.souvenirRadius;

  // Test 3 circles at arbitrary dynamic positions inside souvenirStrip
  const buf = createCanvasRgba(W, H, 14, 16, 22);
  const centers = [
    Math.round(hud.souvenirStrip.x + R * 1.6),
    Math.round(hud.souvenirStrip.x + R * 4.0),
    Math.round(hud.souvenirStrip.x + R * 6.4),
  ];

  for (const cx of centers) {
    fillCircle(buf, W, H, cx, cy, R, (dx, dy) =>
      dx < 0 && dy < 0 ? [240, 190, 60] : [45, 165, 220]
    );
  }

  const found = detectSouvenirCircles(buf, W, H);
  assert.equal(found.length, 3);
  for (let i = 0; i < 3; i++) {
    assert.ok(Math.abs(found[i].x - centers[i]) <= 4, `circle ${i} x within 4px`);
  }
});

test('computeMaskedIconSignature masks circular border and central white digits (29/38)', () => {
  const pattern = (nx, ny) => (nx < 0.5 ? [40, 190, 220] : [220, 90, 40]);
  const cleanBuf = makePatternBuffer(32, pattern);
  const digitBuf = makePatternBuffer(32, (nx, ny) => {
    const dx = nx - 0.5;
    const dy = ny - 0.5;
    const r = Math.hypot(dx, dy);
    if (r > 0.45) return [20, 20, 20]; // outer ring border
    if (r < 0.20) return [245, 245, 245]; // bright white digit glare
    return pattern(nx, ny);
  });

  const cleanSig = computeMaskedIconSignature(cleanBuf, 32, 32, { maskCircle: true });
  const maskedSig = computeMaskedIconSignature(digitBuf, 32, 32, {
    maskCircle: true,
    maskCenterWhiteDigits: true,
  });

  const match = matchCandidates([maskedSig], [
    { id: 'target', label: 'Target', img: 't.webp', sig: cleanSig },
    {
      id: 'decoy',
      label: 'Decoy',
      img: 'd.webp',
      sig: computeMaskedIconSignature(
        makePatternBuffer(32, () => [20, 220, 40]),
        32,
        32,
        { maskCircle: true }
      ),
    },
  ]);

  assert.equal(match?.id, 'target');
  assert.ok((match?.score ?? 0) >= 0.85, `expected high score after glare masking, got ${match?.score}`);

  // Invalid buffer handled safely
  const emptySig = computeMaskedIconSignature(new Uint8ClampedArray(0), 0, 0);
  assert.equal(emptySig.length, 324);
});

test('detectScreenshotKind, parseScreenshotFromRgba, and reconcileItemDetections handle HUD & All-Affixes modal', () => {
  const W = 1920;
  const H = 1080;

  // Define distinct visual icon patterns
  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patWindLace = (nx, ny) => (Math.abs(nx - 0.5) < 0.25 ? [60, 230, 200] : [18, 45, 55]);
  const patBash = (nx, ny) => (nx > 0.45 ? [215, 50, 45] : [195, 205, 215]);
  const patPincer = (nx, ny) => (ny < 0.5 ? [140, 220, 45] : [45, 95, 30]);
  const patDice = (nx, ny) => (nx < 0.5 ? [230, 180, 60] : [70, 35, 110]);

  const itemTemplates = [
    {
      id: 'kaya',
      label: 'Kaya',
      img: './assets/items/kaya.webp',
      kind: 'item',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }),
    },
    {
      id: 'Wind Lace',
      label: 'Wind Lace',
      img: './assets/items/wind-lace.webp',
      kind: 'component',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patWindLace), 32, 32, { insetFrac: 0.02 }),
    },
  ];
  const souvenirTemplates = [
    {
      id: 'heavy-dice',
      label: 'Heavy Dice',
      img: './assets/souvenirs/heavy-dice.webp',
      kind: 'souvenir',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patDice), 32, 32, { maskCircle: true }),
    },
  ];

  const guide = {
    heroId: 'spirit_breaker',
    archetypes: [
      {
        id: 'whistle',
        souvenirId: 'frenzied-whistle',
        keyAffixes: { sb_a376: { score: 99, reason: 'main' } },
      },
    ],
    planB: { keyAffixes: { sb_a376: { score: 96, reason: 'planb' } } },
    affixes: [
      {
        id: 'sb_a375',
        abilityName: 'Greater Bash',
        abilityImg: './assets/spells/spirit_breaker_greater_bash.webp',
        stat: 'Шанс оглушающего удара',
        values: ['+2%', '+3%', '+4%', '+5%'],
        why: 'chance',
        tags: [],
        minGrade: 1,
        maxGrade: 7,
      },
      {
        id: 'sb_a376',
        abilityName: 'Greater Bash',
        abilityImg: './assets/spells/spirit_breaker_greater_bash.webp',
        stat: 'Урон от скорости передвижения',
        values: ['+6%', '+9%', '+12%', '+15%'],
        why: 'damage',
        tags: [],
        minGrade: 1,
        maxGrade: 7,
      },
    ],
  };

  const affixesByImg = new Map([
    ['./assets/spells/spirit_breaker_greater_bash.webp', guide.affixes],
    [
      './assets/souvenirs/caustic-finale.webp',
      [
        {
          id: 'S105',
          abilityName: "King's Pincer",
          abilityImg: './assets/souvenirs/caustic-finale.webp',
          stat: 'урон от атрибутов',
          values: ['—', '—', '+5%', '+10%'],
          why: 'pincer',
          tags: ['optional_souvenir'],
          sourceKind: 'souvenir',
          minGrade: 3,
          maxGrade: 7,
        },
      ],
    ],
  ]);

  const affixTemplates = [
    {
      id: 'sb_a376',
      label: 'Greater Bash',
      img: './assets/spells/spirit_breaker_greater_bash.webp',
      kind: 'ability',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patBash), 32, 32, {
        insetFrac: 0.02,
        centered: true,
      }),
    },
    {
      id: 'S105',
      label: "King's Pincer",
      img: './assets/souvenirs/caustic-finale.webp',
      kind: 'souvenir',
      parentSouvenirId: 'kings-pincer',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patPincer), 32, 32, {
        insetFrac: 0.02,
        centered: true,
      }),
    },
  ];

  const souvenirIdByAffixImg = new Map([
    ['./assets/souvenirs/caustic-finale.webp', 'kings-pincer'],
  ]);

  // 1. Blank frame -> 'unknown'
  const blank = createCanvasRgba(W, H, 0, 0, 0);
  assert.equal(detectScreenshotKind(blank, W, H), 'unknown');

  // 2. Gameplay HUD screenshot
  const hudBuf = createCanvasRgba(W, H, 15, 22, 28);
  const hud = getHudRegions(W, H);
  drawPatternIcon(hudBuf, W, H, hud.inventorySlots[0], patKaya);
  drawPatternIcon(hudBuf, W, H, hud.inventorySlots[1], patWindLace);
  fillRect(hudBuf, W, H, hud.shardOrb, () => [45, 195, 250]); // lit Shard orb
  const cy = Math.round(hud.souvenirStrip.y + hud.souvenirStrip.h / 2);
  fillCircle(hudBuf, W, H, Math.round(hud.souvenirStrip.x + hud.souvenirRadius * 2), cy, hud.souvenirRadius, (dx, dy, r) =>
    patDice((dx + r) / (2 * r), (dy + r) / (2 * r))
  );

  assert.equal(detectScreenshotKind(hudBuf, W, H), 'hud');
  assert.equal(detectHudShardOwned(hudBuf, W, H), true);

  const hudParsed = parseScreenshotFromRgba(hudBuf, W, H, {
    guide,
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates,
    souvenirTemplates,
    affixTemplates,
    affixesByImg,
    souvenirIdByAffixImg,
  });
  assert.equal(hudParsed.kind, 'hud');
  assert.equal(hudParsed.hasShard, true);
  assert.ok(hudParsed.items.some((x) => x.kind === 'item' && x.id === 'kaya'));
  assert.ok(hudParsed.items.some((x) => x.kind === 'component' && x.id === 'Wind Lace'));
  assert.ok(hudParsed.souvenirs.some((s) => s.id === 'heavy-dice'));

  // 3. All-Affixes modal screenshot (Kaya + Wind Lace, Greater Bash Ур.1 + attached cursed,
  //    King's Pincer Ур.4 + attached cursed, standalone ЖУТКАЯ, NPC Ур.5 orange deal)
  const modBuf = createCanvasRgba(W, H, 12, 14, 22);
  const modal = getAffixModalRegions(W, H);
  // Golden top border
  fillRect(modBuf, W, H, { x: modal.modalRect.x, y: modal.modalRect.y, w: modal.modalRect.w, h: 4 }, () => [180, 125, 35]);

  // Col 0: Kaya + Greater Bash Ур.1 + attached crimson + standalone ЖУТКАЯ
  const c0 = modal.columns[0];
  drawPatternIcon(modBuf, W, H, c0.headerRect, patKaya);
  fillRect(modBuf, W, H, c0.cardsRect, () => [36, 38, 62]);
  // Card 1 body (0..64) + Green banner (66..86) + attached crimson (88..116)
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 64 }, () => [42, 70, 55]);
  const iconSz0 = Math.round(c0.cardsRect.w * 0.17);
  drawPatternIcon(
    modBuf,
    W,
    H,
    {
      x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz0,
      y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
      w: iconSz0,
      h: iconSz0,
    },
    patBash
  );
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 66, w: c0.cardsRect.w, h: 20 }, () => [26, 155, 48]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 88, w: c0.cardsRect.w, h: 28 }, () => [72, 30, 38]);
  // Card 2 standalone ЖУТКАЯ (120..180) + bright red banner (182..202)
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 120, w: c0.cardsRect.w, h: 60 }, () => [85, 52, 56]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 182, w: c0.cardsRect.w, h: 20 }, () => [205, 62, 65]);

  // Col 1: Wind Lace + King's Pincer Ур.4 (links kings-pincer) + attached crimson + NPC Ур.5 orange
  const c1 = modal.columns[1];
  drawPatternIcon(modBuf, W, H, c1.headerRect, patWindLace);
  fillRect(modBuf, W, H, c1.cardsRect, () => [36, 38, 62]);
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y, w: c1.cardsRect.w, h: 64 }, () => [72, 64, 44]);
  drawPatternIcon(
    modBuf,
    W,
    H,
    {
      x: c1.cardsRect.x + c1.cardsRect.w - Math.round(c1.cardsRect.w * 0.052) - iconSz0,
      y: c1.cardsRect.y + Math.round(c1.cardsRect.w * 0.048),
      w: iconSz0,
      h: iconSz0,
    },
    patPincer
  );
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y + 66, w: c1.cardsRect.w, h: 20 }, () => [250, 226, 92]);
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y + 88, w: c1.cardsRect.w, h: 28 }, () => [72, 30, 38]);
  // Card 2 NPC deal Ур.5 (120..180) + orange banner (182..202)
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y + 120, w: c1.cardsRect.w, h: 60 }, () => [85, 58, 42]);
  fillRect(
    modBuf,
    W,
    H,
    {
      x: c1.cardsRect.x + c1.cardsRect.w - Math.round(c1.cardsRect.w * 0.052) - iconSz0,
      y: c1.cardsRect.y + 120 + Math.round(c1.cardsRect.w * 0.048),
      w: iconSz0,
      h: iconSz0,
    },
    () => [235, 110, 30]
  );
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y + 182, w: c1.cardsRect.w, h: 20 }, () => [245, 160, 72]);

  assert.equal(detectScreenshotKind(modBuf, W, H), 'affixes');

  const modParsed = parseScreenshotFromRgba(modBuf, W, H, {
    guide,
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates,
    souvenirTemplates,
    affixTemplates,
    affixesByImg,
    souvenirIdByAffixImg,
  });

  assert.equal(modParsed.kind, 'affixes');
  assert.equal(modParsed.cursedCount, 3, '2 attached strips + 1 standalone cursed = 3');
  assert.equal(modParsed.npcAffixes.length, 1, 'NPC Ур.5 orange deal captured in npcAffixes');
  assert.ok(modParsed.items.some((x) => x.id === 'kaya'));
  assert.ok(modParsed.items.some((x) => x.kind === 'component' && x.id === 'Wind Lace'));
  assert.ok(modParsed.affixes.some((a) => a.id === 'sb_a376' && a.level === 1 && a.alternatives.length >= 2));
  assert.ok(modParsed.affixes.some((a) => a.id === 'S105' && a.level === 4));
  assert.ok(modParsed.souvenirs.some((s) => s.id === 'kings-pincer' && s.linkedFromAffix));

  // Reconcile helper sanity check
  const reconciled = reconcileItemDetections(
    [{ slotIndex: 0, kind: 'item', id: 'kaya', name: 'Kaya', img: 'k.webp', score: 0.9, source: 'modal' }],
    [
      { slotIndex: 0, kind: 'item', id: 'kaya', name: 'Kaya', img: 'k.webp', score: 0.85, source: 'hud' },
      { slotIndex: 1, kind: 'component', id: 'Wind Lace', name: 'Wind Lace', img: 'w.webp', score: 0.92, source: 'hud' },
    ]
  );
  assert.equal(reconciled.length, 2);
  assert.equal(reconciled[0].source, 'reconciled');
  assert.equal(reconciled[1].id, 'Wind Lace');
});

test('applyImportedScreenshotToLoadout, Wind Lace fallback, and undo rollback restore exact state', () => {
  const preImport = {
    souvenirs: ['frenzied-whistle'],
    items: ['phase-boots', 'aghanims-shard'],
    components: { 'recipe:berserkers-sabatons': 1, 'Boots of Speed': 1 },
    affixStacks: { sb_a376: [3] },
    cursedAffixes: { cursed: 1 },
    npcAffixes: ['Старая сделка'],
  };
  const snapshot = structuredClone(preImport);

  // 1. HUD import preserves affixes, cursedAffixes, npcAffixes, and manual recipe:* keys,
  //    while replacing HUD base components and adding Wind Lace
  const hudImport = {
    kind: 'hud',
    width: 2000,
    height: 1125,
    items: [
      { kind: 'item', id: 'kaya', name: 'Kaya', img: './assets/items/kaya.webp', confidence: 95, source: 'hud' },
      { kind: 'component', id: 'Wind Lace', name: 'Wind Lace', img: './assets/items/wind-lace.webp', confidence: 97, source: 'hud' },
    ],
    hasShard: false,
    hudVisible: true,
    souvenirs: [{ id: 'heavy-dice', name: 'Heavy Dice', img: './assets/souvenirs/heavy-dice.webp', confidence: 91 }],
    affixes: [],
    cursedCount: 0,
    npcAffixes: [],
    elapsedMs: 12,
  };

  const afterHud = applyImportedScreenshotToLoadout(preImport, hudImport);
  assert.deepEqual(afterHud.items, ['kaya']);
  assert.deepEqual(afterHud.components, { 'recipe:berserkers-sabatons': 1, 'Wind Lace': 1 });
  assert.deepEqual(afterHud.souvenirs, ['heavy-dice']);
  assert.deepEqual(afterHud.affixStacks, { sb_a376: [3] });
  assert.deepEqual(afterHud.cursedAffixes, { cursed: 1 });
  assert.deepEqual(afterHud.npcAffixes, ['Старая сделка']);

  // 2. Cropped modal-only import (hudVisible=false, souvenirs=[]) preserves existing souvenirs & shard
  const modalOnlyImport = {
    kind: 'affixes',
    width: 1200,
    height: 600,
    items: [
      { kind: 'item', id: 'ultimate-scepter', name: "Aghanim's Scepter", img: './assets/items/ultimate-scepter.webp', confidence: 96, source: 'modal' },
    ],
    hasShard: false,
    hudVisible: false,
    souvenirs: [],
    affixes: [
      {
        id: 'sb_a376',
        abilityName: 'Greater Bash',
        stat: 'Урон от скорости передвижения',
        img: './assets/spells/spirit_breaker_greater_bash.webp',
        level: 4,
        confidence: 92,
        sourceKind: 'ability',
        hasAttachedCursed: true,
        alternatives: [],
      },
    ],
    cursedCount: 5,
    npcAffixes: ['Сделка гостя (Ур. 5)'],
    elapsedMs: 18,
  };

  const afterModal = buildImportedLoadoutPatch(preImport, { heroId: 'spirit_breaker' }, modalOnlyImport);
  assert.deepEqual(afterModal.souvenirs, ['frenzied-whistle'], 'preserves souvenirs when modal-only');
  assert.ok(afterModal.items.includes('aghanims-shard'), 'preserves Shard when HUD hidden');
  assert.deepEqual(afterModal.affixStacks, { sb_a376: [4] });
  assert.deepEqual(afterModal.cursedAffixes, { cursed: 5 });
  assert.deepEqual(afterModal.npcAffixes, ['Сделка гостя (Ур. 5)']);

  // Undo snapshot was not mutated
  assert.deepEqual(preImport, snapshot);

  // Fallback component resolver
  const orbMeta = resolveComponentAsset('Orb of Blight');
  assert.equal(orbMeta.name, 'Orb of Blight');
  assert.equal(orbMeta.img, './assets/items/blight-stone.webp');
  const unknownMeta = resolveComponentAsset('Custom Relic Part');
  assert.equal(unknownMeta.name, 'Custom Relic Part');
  assert.equal(unknownMeta.img, './assets/items/custom-relic-part.webp');
});

test('Gate 2 regression: cropped modal-only snip without HUD detects affixes', () => {
  const cw = 1588;
  const ch = 619;
  const croppedModal = createCanvasRgba(cw, ch, 14, 16, 24);
  fillRect(croppedModal, cw, ch, { x: 20, y: 18, w: cw - 40, h: 4 }, () => [185, 130, 38]);
  const patA = (nx, ny) => (nx < 0.5 ? [205, 70, 50] : [50, 175, 220]);
  const patB = (nx, ny) => (ny < 0.5 ? [230, 210, 80] : [40, 80, 185]);
  const colStarts = [42, 294, 546, 798];
  for (let i = 0; i < colStarts.length; i++) {
    const cx = colStarts[i];
    drawPatternIcon(croppedModal, cw, ch, { x: cx + 70, y: 55, w: 62, h: 46 }, i % 2 === 0 ? patA : patB);
    fillRect(croppedModal, cw, ch, { x: cx, y: 135, w: 224, h: 72 }, () => [42, 62, 84]);
    fillRect(croppedModal, cw, ch, { x: cx, y: 209, w: 224, h: 20 }, () => [52, 105, 185]);
  }
  assert.equal(
    detectScreenshotKind(croppedModal, cw, ch),
    'affixes',
    'Cropped modal-only snip without HUD must still be classified as affixes'
  );
});

test('Gate 2 regression: modal affix icon matching ignores colored outer gear frame', () => {
  const W = 1920;
  const H = 1080;
  const patA = (nx, ny) => (nx < 0.5 ? [205, 70, 50] : [50, 175, 220]);
  const patNether = (nx, ny) => (Math.hypot(nx - 0.5, ny - 0.5) < 0.28 ? [185, 225, 245] : [25, 85, 165]);
  const patBash = (nx, ny) => (nx + ny < 1 ? [210, 215, 220] : [55, 60, 65]);
  const affixTemplates = [
    {
      id: 'sb_nether',
      label: 'Nether Strike',
      img: './assets/spells/nether.webp',
      kind: 'ability',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patNether), 32, 32, {
        insetFrac: 0.02,
        centered: true,
      }),
    },
    {
      id: 'sb_bash',
      label: 'Greater Bash',
      img: './assets/spells/bash.webp',
      kind: 'ability',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patBash), 32, 32, {
        insetFrac: 0.02,
        centered: true,
      }),
    },
  ];
  const guide = {
    heroId: 'spirit_breaker',
    archetypes: [{ id: 'a', souvenirId: 'frenzied-whistle', keyAffixes: { sb_nether: { score: 90, reason: 'r' } } }],
    planB: { keyAffixes: { sb_nether: { score: 90, reason: 'r' } } },
    affixes: [
      { id: 'sb_nether', abilityName: 'Nether Strike', abilityImg: './assets/spells/nether.webp', stat: 'Cast Range', values: ['+150'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 },
      { id: 'sb_bash', abilityName: 'Greater Bash', abilityImg: './assets/spells/bash.webp', stat: 'Chance', values: ['+2%'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 },
    ],
  };
  const affixesByImg = new Map([
    ['./assets/spells/nether.webp', [guide.affixes[0]]],
    ['./assets/spells/bash.webp', [guide.affixes[1]]],
  ]);

  const modBuf = createCanvasRgba(W, H, 12, 14, 22);
  const modal = getAffixModalRegions(W, H);
  fillRect(modBuf, W, H, { x: modal.modalRect.x, y: modal.modalRect.y, w: modal.modalRect.w, h: 4 }, () => [180, 125, 35]);
  const c0 = modal.columns[0];
  drawPatternIcon(modBuf, W, H, c0.headerRect, patA);
  fillRect(modBuf, W, H, c0.cardsRect, () => [36, 38, 62]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 70 }, () => [45, 62, 85]);
  const iconSz = Math.round(c0.cardsRect.w * 0.17);
  const iconRect = {
    x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz,
    y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
    w: iconSz,
    h: iconSz,
  };
  // Draw thick blue gear outer frame (rn > 0.32) around circular spell icon (matches lvl 2 Необычная gear)
  fillRect(modBuf, W, H, iconRect, (lx, ly, w, h) => {
    const rn = Math.hypot(lx / w - 0.5, ly / h - 0.5);
    if (rn > 0.32) return [30, 110, 220]; // blue gear ring
    return patNether(lx / w, ly / h);
  });
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 72, w: c0.cardsRect.w, h: 20 }, () => [52, 105, 185]);

  const parsed = parseScreenshotFromRgba(modBuf, W, H, {
    guide,
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [],
    souvenirTemplates: [],
    affixTemplates,
    affixesByImg,
    souvenirIdByAffixImg: new Map(),
  });
  assert.equal(parsed.affixes[0]?.id, 'sb_nether', 'Must recognize Nether Strike despite colored outer gear ring');
});

test('Gate 2 regression: cropped modal-only snip parses columns, items, affixes, and merges linked souvenirs without HUD', () => {
  const cw = 1588;
  const ch = 619;
  const cropped = createCanvasRgba(cw, ch, 12, 14, 22);
  // Top bronze/gold modal border near top edge (y=18)
  fillRect(cropped, cw, ch, { x: 20, y: 18, w: cw - 40, h: 4 }, () => [180, 125, 35]);

  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patNether = (nx, ny) => (Math.hypot(nx - 0.5, ny - 0.5) < 0.28 ? [185, 225, 245] : [25, 85, 165]);
  const patPincer = (nx, ny) => (ny < 0.5 ? [140, 220, 45] : [45, 95, 30]);

  const modal = getAffixModalRegions(cw, ch, { x: 20, y: 18 - 0.012 * 1125, w: cw - 40, h: 0.515 * 1125 });
  const c0 = modal.columns[0];
  drawPatternIcon(cropped, cw, ch, c0.headerRect, patKaya);
  fillRect(cropped, cw, ch, c0.cardsRect, () => [36, 38, 62]);
  fillRect(cropped, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 70 }, () => [45, 62, 85]);
  const iconSz = Math.round(c0.cardsRect.w * 0.17);
  const iconRect = {
    x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz,
    y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
    w: iconSz,
    h: iconSz,
  };
  fillRect(cropped, cw, ch, iconRect, (lx, ly, w, h) => {
    const rn = Math.hypot(lx / w - 0.5, ly / h - 0.5);
    if (rn > 0.32) return [30, 110, 220];
    return patNether(lx / w, ly / h);
  });
  fillRect(cropped, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y + 72, w: c0.cardsRect.w, h: 20 }, () => [52, 105, 185]);
  fillRect(cropped, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y + 94, w: c0.cardsRect.w, h: 26 }, () => [72, 30, 38]);

  const itemTemplates = [
    {
      id: 'kaya',
      label: 'Kaya',
      img: './assets/items/kaya.webp',
      kind: 'item',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }),
    },
  ];
  const affixTemplates = [
    {
      id: 'sb_nether',
      label: 'Nether Strike',
      img: './assets/spells/nether.webp',
      kind: 'ability',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patNether), 32, 32, {
        maskCircle: true,
        insetFrac: 0.04,
        centered: true,
      }),
    },
    {
      id: 'S105',
      label: "King's Pincer",
      img: './assets/souvenirs/caustic-finale.webp',
      kind: 'souvenir',
      parentSouvenirId: 'kings-pincer',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patPincer), 32, 32, {
        maskCircle: true,
        insetFrac: 0.04,
        centered: true,
      }),
    },
  ];
  const guide = {
    heroId: 'spirit_breaker',
    archetypes: [{ id: 'a', souvenirId: 'frenzied-whistle', keyAffixes: { sb_nether: { score: 90, reason: 'r' } } }],
    planB: { keyAffixes: { sb_nether: { score: 90, reason: 'r' } } },
    affixes: [
      { id: 'sb_nether', abilityName: 'Nether Strike', abilityImg: './assets/spells/nether.webp', stat: 'Cast Range', values: ['+150'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 },
    ],
  };
  const affixesByImg = new Map([['./assets/spells/nether.webp', [guide.affixes[0]]]]);

  const parsed = parseScreenshotFromRgba(cropped, cw, ch, {
    guide,
    loadout: { souvenirs: ['heavy-dice'], items: [], components: {}, affixStacks: {} },
    itemTemplates,
    souvenirTemplates: [],
    affixTemplates,
    affixesByImg,
    souvenirIdByAffixImg: new Map(),
  });

  assert.equal(parsed.kind, 'affixes');
  assert.equal(parsed.hudVisible, false);
  assert.equal(parsed.cursedCount, 1);
  assert.ok(parsed.items.some((x) => x.id === 'kaya'));
  assert.equal(parsed.affixes[0]?.id, 'sb_nether');
  assert.equal(parsed.affixes[0]?.level, 2);

  // When hudVisible is false and a souvenir is linked from an affix, existing HUD souvenirs must be preserved
  const merged = applyImportedScreenshotToLoadout(
    { souvenirs: ['heavy-dice', 'rune-cache'], items: [], components: {}, affixStacks: {} },
    {
      ...parsed,
      souvenirs: [{ id: 'kings-pincer', name: "King's Pincer", img: './assets/souvenirs/caustic-finale.webp', confidence: 80, linkedFromAffix: true }],
    }
  );
  assert.deepEqual(merged.souvenirs, ['heavy-dice', 'rune-cache', 'kings-pincer']);
});

test('Gate 2 regression: bottom-clipped modal crop extends past [X] notch to vertical right rim', () => {
  // Simulate 1580x590 bottom-clipped crop of a 2000x1125 modal where [X] cuts top border ~54px early
  const cw = 1580;
  const ch = 590;
  const buf = createCanvasRgba(cw, ch, 12, 14, 22);
  const modalLeft = 18;
  const topY = 28;
  const refW = 2000;
  const refH = 1125;

  // Top gold border stops at x = 1510 due to [X] button notch (while vertical right rim sits at x = 1530)
  fillRect(buf, cw, ch, { x: modalLeft, y: topY, w: 1493, h: 3 }, () => [180, 125, 35]);
  // Vertical right bezel stripe at modalLeft + 0.756 * refW = 1530 (contrasting dark summary panel interior)
  fillRect(buf, cw, ch, { x: 1530, y: topY + 25, w: 6, h: ch - topY - 40 }, () => [88, 104, 104]);

  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patWindLace = (nx, ny) => (Math.abs(nx - 0.5) < 0.25 ? [60, 230, 200] : [18, 45, 55]);
  const patBash = (nx, ny) => (nx > 0.45 ? [215, 50, 45] : [195, 205, 215]);

  const trueModal = getAffixModalRegions(cw, ch, {
    x: modalLeft,
    y: topY - 0.012 * refH,
    w: 0.774 * refW,
    h: 0.515 * refH,
  });

  // Draw col 0 (Kaya + Greater Bash Lv1) and col 4 (Wind Lace) at true 2000px-scaled coordinates
  const c0 = trueModal.columns[0];
  const c4 = trueModal.columns[4];
  drawPatternIcon(buf, cw, ch, c0.headerRect, patKaya);
  drawPatternIcon(buf, cw, ch, c4.headerRect, patWindLace);
  fillRect(buf, cw, ch, c0.cardsRect, () => [36, 38, 62]);
  fillRect(buf, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 70 }, () => [42, 70, 55]);
  const iconSz = Math.round(c0.cardsRect.w * 0.17);
  drawPatternIcon(
    buf,
    cw,
    ch,
    {
      x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz,
      y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
      w: iconSz,
      h: iconSz,
    },
    patBash
  );
  fillRect(buf, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y + 72, w: c0.cardsRect.w, h: 20 }, () => [26, 155, 48]);

  const parsed = parseScreenshotFromRgba(buf, cw, ch, {
    guide: {
      heroId: 'spirit_breaker',
      archetypes: [{ id: 'a', souvenirId: 'frenzied-whistle', keyAffixes: { sb_bash: { score: 90, reason: 'r' } } }],
      planB: { keyAffixes: { sb_bash: { score: 90, reason: 'r' } } },
      affixes: [
        { id: 'sb_bash', abilityName: 'Greater Bash', abilityImg: './assets/spells/bash.webp', stat: 'Chance', values: ['+2%'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 },
      ],
    },
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [
      { id: 'kaya', label: 'Kaya', img: './assets/items/kaya.webp', kind: 'item', sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }) },
      { id: 'Wind Lace', label: 'Wind Lace', img: './assets/items/wind-lace.webp', kind: 'component', sig: computeMaskedIconSignature(makePatternBuffer(32, patWindLace), 32, 32, { insetFrac: 0.02 }) },
    ],
    souvenirTemplates: [],
    affixTemplates: [
      { id: 'sb_bash', label: 'Greater Bash', img: './assets/spells/bash.webp', kind: 'ability', sig: computeMaskedIconSignature(makePatternBuffer(32, patBash), 32, 32, { maskCircle: true, insetFrac: 0.04, centered: true }) },
    ],
    affixesByImg: new Map([
      ['./assets/spells/bash.webp', [{ id: 'sb_bash', abilityName: 'Greater Bash', abilityImg: './assets/spells/bash.webp', stat: 'Chance', values: ['+2%'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 }]],
    ]),
    souvenirIdByAffixImg: new Map(),
  });

  assert.equal(parsed.kind, 'affixes');
  assert.equal(parsed.hudVisible, false);
  assert.ok(parsed.items.some((x) => x.id === 'kaya'), 'col 0 item matched');
  assert.ok(parsed.items.some((x) => x.id === 'Wind Lace'), 'col 4 item must not drift left due to [X] notch');
  assert.equal(parsed.affixes[0]?.id, 'sb_bash');
});

test('Gate 2 regression: cropped modal snip with >20% top margin detects and parses affixes without HUD', () => {
  // Simulate 1660x780 snip where top border is at y=193 (~24.7% of height) and bottom rim at y=758
  const cw = 1660;
  const ch = 780;
  const buf = createCanvasRgba(cw, ch, 12, 14, 22);
  const modalLeft = 58;
  const topY = 193;
  const botY = 758;
  const refW = 2000;
  const refH = 1125;

  fillRect(buf, cw, ch, { x: modalLeft, y: topY, w: 1520, h: 3 }, () => [148, 126, 102]);
  fillRect(buf, cw, ch, { x: modalLeft, y: botY, w: 1520, h: 3 }, () => [90, 84, 96]);

  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patNether = (nx, ny) => (Math.hypot(nx - 0.5, ny - 0.5) < 0.28 ? [185, 225, 245] : [25, 85, 165]);
  const trueModal = getAffixModalRegions(cw, ch, {
    x: modalLeft,
    y: topY - 0.012 * refH,
    w: 0.774 * refW,
    h: 0.515 * refH,
  });

  const c0 = trueModal.columns[0];
  drawPatternIcon(buf, cw, ch, c0.headerRect, patKaya);
  fillRect(buf, cw, ch, c0.cardsRect, () => [36, 38, 62]);
  fillRect(buf, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 70 }, () => [45, 62, 85]);
  const iconSz = Math.round(c0.cardsRect.w * 0.17);
  drawPatternIcon(
    buf,
    cw,
    ch,
    {
      x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz,
      y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
      w: iconSz,
      h: iconSz,
    },
    patNether
  );
  fillRect(buf, cw, ch, { x: c0.cardsRect.x, y: c0.cardsRect.y + 72, w: c0.cardsRect.w, h: 20 }, () => [52, 105, 185]);

  const parsed = parseScreenshotFromRgba(buf, cw, ch, {
    guide: {
      heroId: 'spirit_breaker',
      archetypes: [{ id: 'a', souvenirId: 'frenzied-whistle', keyAffixes: { sb_nether: { score: 90, reason: 'r' } } }],
      planB: { keyAffixes: { sb_nether: { score: 90, reason: 'r' } } },
      affixes: [
        { id: 'sb_nether', abilityName: 'Nether Strike', abilityImg: './assets/spells/nether.webp', stat: 'Cast Range', values: ['+150'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 },
      ],
    },
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [
      { id: 'kaya', label: 'Kaya', img: './assets/items/kaya.webp', kind: 'item', sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }) },
    ],
    souvenirTemplates: [],
    affixTemplates: [
      { id: 'sb_nether', label: 'Nether Strike', img: './assets/spells/nether.webp', kind: 'ability', sig: computeMaskedIconSignature(makePatternBuffer(32, patNether), 32, 32, { maskCircle: true, insetFrac: 0.04, centered: true }) },
    ],
    affixesByImg: new Map([
      ['./assets/spells/nether.webp', [{ id: 'sb_nether', abilityName: 'Nether Strike', abilityImg: './assets/spells/nether.webp', stat: 'Cast Range', values: ['+150'], why: 'w', tags: [], minGrade: 1, maxGrade: 7 }]],
    ]),
    souvenirIdByAffixImg: new Map(),
  });

  assert.equal(parsed.kind, 'affixes');
  assert.equal(parsed.hudVisible, false);
  assert.ok(parsed.items.some((x) => x.id === 'kaya'));
  assert.equal(parsed.affixes[0]?.id, 'sb_nether');
  assert.equal(parsed.affixes[0]?.level, 2);
});

test('Regression: top-heavy bright souvenir icon stays centered on medallion row and matches correctly', () => {
  const W = 2000;
  const H = 1125;
  const buf = createCanvasRgba(W, H, 10, 12, 16);
  // Non-blank arena region so frame liveness check passes as on a real HUD screenshot
  fillRect(buf, W, H, { x: 100, y: 100, w: 600, h: 400 }, () => [42, 48, 56]);
  const hud = getHudRegions(W, H);
  const R = hud.souvenirRadius;
  const cy = Math.round(hud.souvenirStrip.y + hud.souvenirStrip.h / 2);
  const cx = Math.round(hud.souvenirStrip.x + R * 4.5);

  // Top-heavy Frenzied Whistle-like icon: bright red top band, bright cyan upper-mid, dark bottom
  const patWhistle = (nx, ny) => {
    if (ny < 0.22) return [210, 20, 15];
    if (ny < 0.50) return [120, 240, 248];
    return [24, 30, 34];
  };
  // Centered cyan orb Veil of Avernus-like decoy
  const patVeil = (nx, ny) => {
    const r = Math.hypot(nx - 0.5, ny - 0.5);
    if (r > 0.25 && r < 0.42) return [110, 210, 240];
    return [22, 55, 78];
  };

  fillCircle(buf, W, H, cx, cy, R, (dx, dy, rad) =>
    patWhistle((dx + rad) / (2 * rad), (dy + rad) / (2 * rad))
  );

  const circles = detectSouvenirCircles(buf, W, H);
  assert.equal(circles.length, 1);
  assert.ok(Math.abs(circles[0].y - cy) <= 1, `expected circle Y near ${cy}, got ${circles[0].y}`);

  const wBuf = makePatternBuffer(32, patWhistle);
  const vBuf = makePatternBuffer(32, patVeil);
  const parsed = parseScreenshotFromRgba(buf, W, H, {
    guide: {
      heroId: 'spirit_breaker',
      archetypes: [],
      planB: { keyAffixes: {} },
      affixes: [],
    },
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [],
    souvenirTemplates: [
      {
        id: 'frenzied-whistle',
        label: 'Frenzied Whistle',
        img: './assets/souvenirs/frenzied-whistle.webp',
        kind: 'souvenir',
        sig: computeMaskedIconSignature(wBuf, 32, 32, { maskCircle: true, insetFrac: 0.02 }),
        sigCentered: computeMaskedIconSignature(wBuf, 32, 32, { maskCircle: true, insetFrac: 0.04, centered: true }),
      },
      {
        id: 'veil-of-avernus',
        label: 'Veil of Avernus',
        img: './assets/souvenirs/veil-of-avernus.webp',
        kind: 'souvenir',
        sig: computeMaskedIconSignature(vBuf, 32, 32, { maskCircle: true, insetFrac: 0.02 }),
        sigCentered: computeMaskedIconSignature(vBuf, 32, 32, { maskCircle: true, insetFrac: 0.04, centered: true }),
      },
    ],
    affixTemplates: [],
    affixesByImg: new Map(),
    souvenirIdByAffixImg: new Map(),
  });

  assert.equal(parsed.souvenirs.length, 1);
  assert.equal(parsed.souvenirs[0].id, 'frenzied-whistle');
});

// ============================================================================
// M2 Tests: Frenzied Whistle Pale-Cyan Core & Row Consensus, Non-HUD Tray & 21:9,
// Trailing Clipped Cards/Strips, C001-C011, N001-N020, and I001-I006 Exclusion
// ============================================================================

const TEST_FONT_5X7 = {
  'А': ['00100','01010','10001','10001','11111','10001','10001'],
  'Б': ['11111','10000','10000','11110','10001','10001','11110'],
  'В': ['11110','10001','10001','11110','10001','10001','11110'],
  'Г': ['11111','10000','10000','10000','10000','10000','10000'],
  'Д': ['01110','01010','01010','01010','01010','11111','10001'],
  'Е': ['11111','10000','10000','11110','10000','10000','11111'],
  'Ж': ['10101','10101','01110','00100','01110','10101','10101'],
  'З': ['11110','00001','00001','01110','00001','00001','11110'],
  'И': ['10001','10011','10101','10101','11001','10001','10001'],
  'Й': ['01110','10001','10011','10101','11001','10001','10001'],
  'К': ['10001','10010','10100','11000','10100','10010','10001'],
  'Л': ['00111','01001','01001','01001','01001','10001','10001'],
  'М': ['10001','11011','10101','10101','10001','10001','10001'],
  'Н': ['10001','10001','10001','11111','10001','10001','10001'],
  'О': ['01110','10001','10001','10001','10001','10001','01110'],
  'П': ['11111','10001','10001','10001','10001','10001','10001'],
  'Р': ['11110','10001','10001','11110','10000','10000','10000'],
  'С': ['01110','10001','10000','10000','10000','10001','01110'],
  'Т': ['11111','00100','00100','00100','00100','00100','00100'],
  'У': ['10001','10001','10001','01111','00001','00010','01100'],
  'Ф': ['00100','01110','10101','10101','01110','00100','00100'],
  'Х': ['10001','10001','01010','00100','01010','10001','10001'],
  'Ц': ['10010','10010','10010','10010','10010','11111','00001'],
  'Ч': ['10001','10001','10001','01111','00001','00001','00001'],
  'Ш': ['10101','10101','10101','10101','10101','10101','11111'],
  'Щ': ['10101','10101','10101','10101','10101','11111','00001'],
  'Ы': ['10001','10001','10001','11101','10011','10011','11101'],
  'Ь': ['10000','10000','10000','11110','10001','10001','11110'],
  'Э': ['01110','10001','00001','01111','00001','10001','01110'],
  'Ю': ['10010','10101','10101','11101','10101','10101','10010'],
  'Я': ['01111','10001','10001','01111','00101','01001','10001'],
  'A': ['01110','10001','10001','11111','10001','10001','10001'],
  'C': ['01110','10001','10000','10000','10000','10001','01110'],
  'H': ['10001','10001','10001','11111','10001','10001','10001'],
  'N': ['10001','11001','10101','10011','10001','10001','10001'],
  'O': ['01110','10001','10001','10001','10001','10001','01110'],
  'R': ['11110','10001','10001','11110','10100','10010','10001'],
  'S': ['01111','10000','10000','01110','00001','00001','11110'],
  'T': ['11111','00100','00100','00100','00100','00100','00100'],
  '0': ['01110','10011','10101','10101','11001','10001','01110'],
  '1': ['00100','01100','00100','00100','00100','00100','01110'],
  '2': ['01110','10001','00001','00110','01000','10000','11111'],
  '3': ['11110','00001','00001','01110','00001','00001','11110'],
  '4': ['00010','00110','01010','10010','11111','00010','00010'],
  '5': ['11111','10000','11110','00001','00001','10001','01110'],
  '6': ['01110','10000','10000','11110','10001','10001','01110'],
  '7': ['11111','00001','00010','00100','01000','01000','01000'],
  '8': ['01110','10001','10001','01110','10001','10001','01110'],
  '9': ['01110','10001','10001','01111','00001','00001','01110'],
  ':': ['00000','00100','00100','00000','00100','00100','00000'],
  '.': ['00000','00000','00000','00000','00000','01100','01100'],
  '-': ['00000','00000','00000','11111','00000','00000','00000'],
  '+': ['00000','00100','00100','11111','00100','00100','00000'],
  '%': ['11001','11010','00100','00100','01011','10011','00000'],
};

function drawBitmapText(buf, width, height, xStart, yStart, text, scale = 1, rgb = [240, 240, 240]) {
  let cx = Math.round(xStart);
  const cy = Math.round(yStart);
  for (const rawCh of text) {
    const ch = rawCh.toUpperCase();
    if (ch === ' ') {
      cx += 4 * scale;
      continue;
    }
    const glyph = TEST_FONT_5X7[ch];
    if (!glyph) continue;
    for (let gy = 0; gy < 7; gy++) {
      for (let gx = 0; gx < 5; gx++) {
        if (glyph[gy][gx] !== '1') continue;
        for (let sy = 0; sy < scale; sy++) {
          for (let sx = 0; sx < scale; sx++) {
            const px = cx + gx * scale + sx;
            const py = cy + gy * scale + sy;
            if (px >= 0 && px < width && py >= 0 && py < height) {
              const idx = (py * width + px) * 4;
              buf[idx] = rgb[0];
              buf[idx + 1] = rgb[1];
              buf[idx + 2] = rgb[2];
              buf[idx + 3] = 255;
            }
          }
        }
      }
    }
    cx += 6 * scale;
  }
}

test('M2: Frenzied Whistle (pale-cyan core + top crimson band) beats Veil of Avernus with row consensus & dy jitter', () => {
  const W = 2000;
  const H = 1125;
  const buf = createCanvasRgba(W, H, 10, 12, 16);
  fillRect(buf, W, H, { x: 120, y: 120, w: 500, h: 300 }, () => [42, 48, 56]);
  const hud = getHudRegions(W, H);
  const R = hud.souvenirRadius;
  const cy = Math.round(hud.souvenirStrip.y + hud.souvenirStrip.h / 2);

  // Pale-cyan center (v > 0.78, s < 0.28) + top crimson band (rn ~ 0.85..0.96) that previously collided with Veil
  const patWhistle = (nx, ny) => {
    const r = Math.hypot(nx - 0.5, ny - 0.5);
    if (ny < 0.24) return [195, 22, 18];
    if (r < 0.26) return [192, 250, 253]; // pale cyan v=0.99, s=0.24
    if (ny < 0.52) return [110, 225, 238];
    return [24, 34, 40];
  };
  const patVeil = (nx, ny) => {
    const r = Math.hypot(nx - 0.5, ny - 0.5);
    if (r < 0.25) return [32, 72, 92];
    if (r < 0.42) return [95, 195, 230];
    return [20, 48, 66];
  };
  const patDice = (nx, ny) => (nx < 0.5 ? [225, 175, 55] : [65, 35, 110]);
  const patCache = (nx, ny) => (ny > 0.5 ? [65, 200, 120] : [35, 85, 165]);
  const patPincer = (nx, ny) => (nx + ny < 1 ? [165, 215, 45] : [55, 95, 25]);

  const centers = [
    Math.round(hud.souvenirStrip.x + R * 1.4),
    Math.round(hud.souvenirStrip.x + R * 3.5),
    Math.round(hud.souvenirStrip.x + R * 5.6),
    Math.round(hud.souvenirStrip.x + R * 7.7),
  ];

  // Draw 3 medallions at cy and 4th medallion shifted 1px up (cy - 1) to test row consensus + dy jitter
  fillCircle(buf, W, H, centers[0], cy, R, (dx, dy, rad) =>
    patDice((dx + rad) / (2 * rad), (dy + rad) / (2 * rad))
  );
  fillCircle(buf, W, H, centers[1], cy, R, (dx, dy, rad) =>
    patCache((dx + rad) / (2 * rad), (dy + rad) / (2 * rad))
  );
  fillCircle(buf, W, H, centers[2], cy, R, (dx, dy, rad) =>
    patPincer((dx + rad) / (2 * rad), (dy + rad) / (2 * rad))
  );
  fillCircle(buf, W, H, centers[3], cy - 1, R, (dx, dy, rad) =>
    patWhistle((dx + rad) / (2 * rad), (dy + rad) / (2 * rad))
  );

  const circles = detectSouvenirCircles(buf, W, H);
  assert.equal(circles.length, 4);
  const ys = new Set(circles.map((c) => c.y));
  assert.equal(ys.size, 1, 'horizontal row consensus aligns all 4 medallions onto same Y row');

  const mkSouvTpl = (id, label, pat) => {
    const b = makePatternBuffer(32, pat);
    return {
      id,
      label,
      img: `./assets/souvenirs/${id}.webp`,
      kind: 'souvenir',
      priorityBonus: id === 'frenzied-whistle' || id === 'veil-of-avernus' ? 0.03 : 0,
      sig: computeMaskedIconSignature(b, 32, 32, { maskCircle: true, insetFrac: 0.02 }),
      sigCentered: computeMaskedIconSignature(b, 32, 32, { maskCircle: true, insetFrac: 0.03, centered: true }),
    };
  };

  const parsed = parseScreenshotFromRgba(buf, W, H, {
    guide: { heroId: 'spirit_breaker', archetypes: [], planB: { keyAffixes: {} }, affixes: [] },
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [],
    souvenirTemplates: [
      mkSouvTpl('heavy-dice', 'Heavy Dice', patDice),
      mkSouvTpl('rune-cache', 'Rune Cache', patCache),
      mkSouvTpl('kings-pincer', "King's Pincer", patPincer),
      mkSouvTpl('veil-of-avernus', 'Veil of Avernus', patVeil),
      mkSouvTpl('frenzied-whistle', 'Frenzied Whistle', patWhistle),
    ],
    affixTemplates: [],
    affixesByImg: new Map(),
    souvenirIdByAffixImg: new Map(),
  });

  assert.deepEqual(
    parsed.souvenirs.map((s) => s.id),
    ['heavy-dice', 'rune-cache', 'kings-pincer', 'frenzied-whistle']
  );
});

test('M2: Non-HUD modal with ПРИМОЧКИ И ИНСТРУМЕНТЫ tray & 21:9 ultrawide detects all 5 columns accurately', () => {
  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patTrident = (nx, ny) => (nx < 0.5 ? [40, 210, 225] : [30, 75, 165]);
  const itemTemplates = [
    {
      id: 'kaya',
      label: 'Kaya',
      img: './assets/items/kaya.webp',
      kind: 'item',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }),
    },
    {
      id: 'trident',
      label: 'Trident',
      img: './assets/items/trident.webp',
      kind: 'item',
      sig: computeMaskedIconSignature(makePatternBuffer(32, patTrident), 32, 32, { insetFrac: 0.02 }),
    },
  ];
  const guide = { heroId: 'spirit_breaker', archetypes: [], planB: { keyAffixes: {} }, affixes: [] };

  for (const [W, H, topY, trayBotY] of [
    [2000, 1125, 270, 908], // 16:9 shifted-up non-HUD modal (3d00018b geometry)
    [2560, 1080, 255, 875], // 21:9 ultrawide shifted-up non-HUD modal (spanW < 0.65 * W!)
  ]) {
    const buf = createCanvasRgba(W, H, 10, 12, 18);
    const scale = computePanoramaHudScale(W, H);
    const refW = 1920 * scale;
    const refH = 1080 * scale;
    const modalLeft = Math.round(W / 2 - (0.774 * refW) / 2 + 0.006 * refW);
    const spanW = Math.round(0.746 * refW);
    const rightRimX = modalLeft + Math.round(0.756 * refW);

    // Top bronze border shifted up (not at stdModal y) + right rim + deceptive tray bottom border below modal
    fillRect(buf, W, H, { x: modalLeft, y: topY, w: spanW, h: 3 }, () => [165, 130, 88]);
    fillRect(buf, W, H, { x: rightRimX, y: topY + 25, w: 4, h: Math.round(0.45 * refH) }, () => [120, 126, 134]);
    fillRect(buf, W, H, { x: modalLeft, y: trayBotY, w: spanW, h: 3 }, () => [140, 115, 82]);

    const trueModal = getAffixModalRegions(W, H, {
      x: modalLeft,
      y: topY - 0.012 * refH,
      w: 0.774 * refW,
      h: 0.515 * refH,
    });
    drawPatternIcon(buf, W, H, trueModal.columns[0].headerRect, patKaya);
    drawPatternIcon(buf, W, H, trueModal.columns[4].headerRect, patTrident);
    fillRect(buf, W, H, trueModal.columns[0].cardsRect, () => [36, 38, 62]);
    fillRect(buf, W, H, { x: trueModal.columns[0].cardsRect.x, y: trueModal.columns[0].cardsRect.y, w: trueModal.columns[0].cardsRect.w, h: 66 }, () => [42, 70, 55]);
    fillRect(buf, W, H, { x: trueModal.columns[0].cardsRect.x, y: trueModal.columns[0].cardsRect.y + 68, w: trueModal.columns[0].cardsRect.w, h: 20 }, () => [26, 155, 48]);

    assert.equal(detectScreenshotKind(buf, W, H), 'affixes', `${W}x${H}: detects affixes`);
    const parsed = parseScreenshotFromRgba(buf, W, H, {
      guide,
      loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
      itemTemplates,
      souvenirTemplates: [],
      affixTemplates: [],
      affixesByImg: new Map(),
      souvenirIdByAffixImg: new Map(),
    });
    assert.equal(parsed.hudVisible, false, `${W}x${H}: hudVisible=false`);
    assert.ok(parsed.items.some((x) => x.id === 'kaya'), `${W}x${H}: col 0 detected`);
    assert.ok(parsed.items.some((x) => x.id === 'trident'), `${W}x${H}: col 4 detected despite tray below`);
  }
});

test('M2: scanAffixColumnSlots captures trailing bottom-clipped NPC cards & bottom-clipped crimson strips', () => {
  const W = 230;
  const H = 452;
  const col = createCanvasRgba(W, H, 36, 38, 62);

  // Case A: Graded card ending at y=365 + trailing bottom-clipped Ancient NPC card (y=370..451, no banner!)
  fillRect(col, W, H, { x: 0, y: 0, w: W, h: 72 }, () => [42, 70, 55]);
  fillRect(col, W, H, { x: 0, y: 74, w: W, h: 20 }, () => [28, 150, 48]);
  fillRect(col, W, H, { x: 0, y: 372, w: W, h: 78 }, () => [96, 62, 34]); // warm orange/brown NPC card body
  fillRect(col, W, H, { x: 179, y: 382, w: 39, h: 39 }, () => [235, 120, 28]); // orange emblem

  const scanA = scanAffixColumnSlots(col, W, H, { x: 0, y: 0, w: W, h: H });
  assert.equal(scanA.slots.length, 2);
  assert.equal(scanA.slots[1].kind, 'graded');
  assert.equal(scanA.slots[1].level, 5);
  assert.equal(scanA.slots[1].bannerClipped, true);

  // Case B: Card near bottom (y=340..422) + banner (y=424..443) + 4-row trailing clipped crimson strip (y=447..451)
  const colB = createCanvasRgba(W, H, 36, 38, 62);
  fillRect(colB, W, H, { x: 0, y: 340, w: W, h: 82 }, () => [52, 64, 88]);
  fillRect(colB, W, H, { x: 0, y: 424, w: W, h: 19 }, () => [215, 70, 175]);
  fillRect(colB, W, H, { x: 0, y: 447, w: W, h: 5 }, () => [72, 30, 38]);

  const scanB = scanAffixColumnSlots(colB, W, H, { x: 0, y: 0, w: W, h: H });
  assert.equal(scanB.slots.length, 1);
  assert.equal(scanB.slots[0].hasAttachedCursedStrip, true);
  assert.ok(scanB.slots[0].attachedCursedRect, 'attachedCursedRect emitted for trailing clipped strip');
  assert.equal(scanB.cursedCount, 1);
});

test('M2: pure-TS affixCardRecognizer recognizes all 11 Cursed (C001-C011), 20 Guest (N001-N020), and excludes 6 Item (I001-I006) affixes', () => {
  // 1. All 11 Cursed Affixes (C001-C011)
  const cursedCases = [
    ['C001', 'СКОРОСТЬ ПЕРЕДВИЖЕНИЯ: -4'],
    ['C002', 'УРОН: -15'],
    ['C003', 'УРОН ОТ ЗАКЛИНАНИЙ: -1%'],
    ['C004', 'СКОРОСТЬ АТАКИ: -20'],
    ['C005', 'ЗДОРОВЬЕ: -30'],
    ['C006', 'МАНА: -30'],
    ['C007', 'ЦЕНЫ В ЛАВКЕ: +2%'],
    ['C008', 'СИЛА: -3'],
    ['C009', 'ЛОВКОСТЬ: -3'],
    ['C010', 'ИНТЕЛЛЕКТ: -3'],
    ['C011', 'ВСЕ АТРИБУТЫ: -4'],
  ];

  for (const [expectedId, text] of cursedCases) {
    const buf = createCanvasRgba(480, 44, 72, 30, 38);
    drawBitmapText(buf, 480, 44, 6, 12, text, 2);
    const res = recognizeCursedCard(buf, 480, 44, { x: 0, y: 0, w: 480, h: 44 }, true);
    assert.equal(res.id, expectedId, `Cursed text "${text}" -> ${expectedId}`);
    assert.equal(res.attached, true);
  }

  // Blank cursed block -> graceful 'cursed' fallback
  const blankCursed = createCanvasRgba(230, 40, 72, 30, 38);
  assert.equal(recognizeCursedCard(blankCursed, 230, 40, { x: 0, y: 0, w: 230, h: 40 }, false).id, 'cursed');

  // 2. All 20 Ancient Guest Affixes (N001-N020, incl. N003-N014 Splash vs Plunge stat lines)
  const guestCases = [
    ['N001', ['БОЛЬШИЕ РАДИУСЫ СМЫШЛИКА', '+65 к радиусам']],
    ['N002', ['БЫСТРЫЕ ПЕРЕЗАРЯДКИ СМЫШЛИКА', '+9% к перезарядкам']],
    ['N003', ['ВСПЛЕСК', '+10 СИЛ', '-5 ЛОВ']],
    ['N004', ['ВСПЛЕСК', '+10 СИЛ', '-5 ИНТ']],
    ['N005', ['ВСПЛЕСК', '+10 ЛОВ', '-5 СИЛ']],
    ['N006', ['ВСПЛЕСК', '+10 ЛОВ', '-5 ИНТ']],
    ['N007', ['ВСПЛЕСК', '+10 ИНТ', '-5 СИЛ']],
    ['N008', ['ВСПЛЕСК', '+10 ИНТ', '-5 ЛОВ']],
    ['N009', ['ПОГРУЖЕНИЕ', '+30 СИЛ', '-20 ЛОВ']],
    ['N010', ['ПОГРУЖЕНИЕ', '+30 СИЛ', '-20 ИНТ']],
    ['N011', ['ПОГРУЖЕНИЕ', '+30 ЛОВ', '-20 СИЛ']],
    ['N012', ['ПОГРУЖЕНИЕ', '+30 ЛОВ', '-20 ИНТ']],
    ['N013', ['ПОГРУЖЕНИЕ', '+30 ИНТ', '-20 СИЛ']],
    ['N014', ['ПОГРУЖЕНИЕ', '+30 ИНТ', '-20 ЛОВ']],
    ['N015', ['ЗАКЛЯТАЯ СДЕЛКА', '-15% маны']],
    ['N016', ['РОСТ', '+25% к здоровью']],
    ['N017', ['СУШКА', '+65 к скорости']],
    ['N018', ['СОПРОТИВЛЕНИЕ МАГИИ ОТ ЭЛЕКТРИКА', '+15%']],
    ['N019', ['УСИЛЕНИЕ ЗАКЛИНАНИЙ ОТ ЭЛЕКТРИКА', '+8%']],
    ['N020', ['СТЕКЛЯННАЯ ПУШКА', '+10% урон']],
  ];

  for (const [expectedId, lines] of guestCases) {
    const buf = createCanvasRgba(560, 110, 85, 58, 42);
    lines.forEach((line, idx) => {
      drawBitmapText(buf, 560, 110, 6, 8 + idx * 18, line, 2);
    });
    const res = recognizeNpcGuestCard(
      buf,
      560,
      110,
      { x: 0, y: 0, w: 560, h: 110 },
      { x: 480, y: 10, w: 42, h: 42 }
    );
    assert.equal(res.id, expectedId, `Guest "${lines.join(' / ')}" -> ${expectedId}`);
  }

  // Blank orange guest block -> graceful fallback
  const blankNpc = createCanvasRgba(230, 80, 85, 58, 42);
  const npcFallback = recognizeNpcGuestCard(
    blankNpc,
    230,
    80,
    { x: 0, y: 0, w: 230, h: 80 },
    { x: 180, y: 10, w: 36, h: 36 }
  );
  assert.equal(npcFallback.id, 'NPC_UNKNOWN');
  assert.equal(npcFallback.label, 'Сделка гостя (Ур. 5)');

  // 3. All 6 Item Affixes (I001-I006) detected & excluded from hero affixes
  const itemAffixCases = [
    ['I001', 'АКТИВНОЕ ЗАКЛИНАНИЕ'],
    ['I002', 'БАЗОВЫЕ БОНУСЫ ПРЕДМЕТА'],
    ['I003', 'ДОП. ЗАРЯД ПРЕДМЕТА'],
    ['I004', 'ОБЩИЙ УСИЛИТЕЛЬ'],
    ['I005', 'СОСЕДНИЙ УСИЛИТЕЛЬ'],
    ['I006', 'УСИЛИТЕЛЬ ACORN SHOT'],
  ];

  for (const [expectedId, title] of itemAffixCases) {
    const buf = createCanvasRgba(440, 72, 42, 68, 55);
    drawBitmapText(buf, 440, 72, 6, 12, title, 2);
    const detected = detectItemAffixCard(buf, 440, 72, { x: 0, y: 0, w: 440, h: 72 });
    assert.equal(detected?.id, expectedId, `Item affix "${title}" -> ${expectedId}`);
  }

  // End-to-end modal exclusion check: I001 card must NOT pollute parsed.affixes
  const W = 1920;
  const H = 1080;
  const modBuf = createCanvasRgba(W, H, 12, 14, 22);
  const modal = getAffixModalRegions(W, H);
  fillRect(modBuf, W, H, { x: modal.modalRect.x, y: modal.modalRect.y, w: modal.modalRect.w, h: 4 }, () => [180, 125, 35]);
  const c0 = modal.columns[0];
  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patDecoySpell = (nx, ny) => (nx > 0.5 ? [200, 80, 60] : [60, 150, 220]);
  drawPatternIcon(modBuf, W, H, c0.headerRect, patKaya);
  fillRect(modBuf, W, H, c0.cardsRect, () => [36, 38, 62]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 66 }, () => [42, 70, 55]);
  drawBitmapText(modBuf, W, H, c0.cardsRect.x + 6, c0.cardsRect.y + 12, 'АКТИВНОЕ ЗАКЛИНАНИЕ', 1);
  const iconSz = Math.round(c0.cardsRect.w * 0.17);
  drawPatternIcon(
    modBuf,
    W,
    H,
    {
      x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz,
      y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
      w: iconSz,
      h: iconSz,
    },
    patDecoySpell
  );
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 68, w: c0.cardsRect.w, h: 20 }, () => [26, 155, 48]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 90, w: c0.cardsRect.w, h: 28 }, () => [72, 30, 38]);
  drawBitmapText(modBuf, W, H, c0.cardsRect.x + 6, c0.cardsRect.y + 98, 'УРОН: -5', 1);

  const parsedModal = parseScreenshotFromRgba(modBuf, W, H, {
    guide: {
      heroId: 'spirit_breaker',
      archetypes: [],
      planB: { keyAffixes: {} },
      affixes: [
        {
          id: 'sb_decoy',
          abilityName: 'Decoy',
          abilityImg: './assets/spells/decoy.webp',
          stat: 'Decoy',
          values: ['+1'],
          why: 'w',
          tags: [],
          minGrade: 1,
          maxGrade: 7,
        },
      ],
    },
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [
      {
        id: 'kaya',
        label: 'Kaya',
        img: './assets/items/kaya.webp',
        kind: 'item',
        sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }),
      },
    ],
    souvenirTemplates: [],
    affixTemplates: [
      {
        id: 'sb_decoy',
        label: 'Decoy',
        img: './assets/spells/decoy.webp',
        kind: 'ability',
        sig: computeMaskedIconSignature(makePatternBuffer(32, patDecoySpell), 32, 32, {
          maskCircle: true,
          insetFrac: 0.14,
          centered: true,
        }),
      },
    ],
    affixesByImg: new Map([
      [
        './assets/spells/decoy.webp',
        [
          {
            id: 'sb_decoy',
            abilityName: 'Decoy',
            abilityImg: './assets/spells/decoy.webp',
            stat: 'Decoy',
            values: ['+1'],
            why: 'w',
            tags: [],
            minGrade: 1,
            maxGrade: 7,
          },
        ],
      ],
    ]),
    souvenirIdByAffixImg: new Map(),
  });

  assert.equal(parsedModal.affixes.length, 0, 'I001 item affix must be excluded from hero affixes');
  assert.equal(parsedModal.cursedCount, 1);
  assert.equal(parsedModal.cursedDetails?.[0]?.id, 'C002');

  // 4. applyImportedScreenshotToLoadout populates specific cursedAffixes & npcAffixes on 'affixes' and preserves on 'hud'
  const afterSpecific = applyImportedScreenshotToLoadout(
    { souvenirs: ['frenzied-whistle'], items: [], components: {}, affixStacks: {} },
    {
      ...parsedModal,
      cursedCount: 3,
      cursedDetails: [
        { id: 'C004', label: '−5 к скорости атаки', confidence: 90, attached: true },
        { id: 'C004', label: '−5 к скорости атаки', confidence: 88, attached: true },
        { id: 'C011', label: '−2 ко всем атрибутам', confidence: 95, attached: false },
      ],
      npcAffixes: ['N020', 'N015'],
      npcDetails: [
        { id: 'N020', label: 'Стеклянная пушка', source: 'Пого', confidence: 98, alternatives: [] },
        { id: 'N015', label: 'Заклятая сделка', source: 'Асмодель', confidence: 95, alternatives: [] },
      ],
    }
  );
  assert.deepEqual(afterSpecific.cursedAffixes, { C004: 2, C011: 1 });
  assert.deepEqual(afterSpecific.npcAffixes, ['N020', 'N015']);

  const afterHudKeep = applyImportedScreenshotToLoadout(afterSpecific, {
    kind: 'hud',
    width: 2000,
    height: 1125,
    items: [],
    hasShard: false,
    hudVisible: true,
    souvenirs: [{ id: 'heavy-dice', name: 'Heavy Dice', img: './assets/souvenirs/heavy-dice.webp', confidence: 92 }],
    affixes: [],
    cursedCount: 0,
    npcAffixes: [],
    elapsedMs: 10,
  });
  assert.deepEqual(afterHudKeep.cursedAffixes, { C004: 2, C011: 1 });
  assert.deepEqual(afterHudKeep.npcAffixes, ['N020', 'N015']);
});

test('M4: attached cursed import populates attachedCursedAffixes without double-counting, keeps I001-I006 & legacy strips in cursedAffixes, and preserves on HUD', () => {
  // 1. End-to-end parseScreenshotFromRgba -> applyImportedScreenshotToLoadout
  // Col 0: Regular ability affix (Ур. 3) + attached C008 ('СИЛА: -9')
  // Col 1: Excluded I001 ('АКТИВНОЕ ЗАКЛИНАНИЕ') + attached C006 ('МАНА: -30')
  const W = 1920;
  const H = 1080;
  const modBuf = createCanvasRgba(W, H, 12, 14, 22);
  const modal = getAffixModalRegions(W, H);
  fillRect(modBuf, W, H, { x: modal.modalRect.x, y: modal.modalRect.y, w: modal.modalRect.w, h: 4 }, () => [180, 125, 35]);

  const patKaya = (nx, ny) => (nx + ny < 1 ? [30, 140, 230] : [20, 40, 90]);
  const patBash = (nx, ny) => (nx > 0.45 ? [215, 50, 45] : [195, 205, 215]);
  const patDecoy = (nx, ny) => (ny < 0.5 ? [200, 180, 40] : [45, 75, 165]);

  const c0 = modal.columns[0];
  drawPatternIcon(modBuf, W, H, c0.headerRect, patKaya);
  fillRect(modBuf, W, H, c0.cardsRect, () => [36, 38, 62]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y, w: c0.cardsRect.w, h: 66 }, () => [58, 42, 72]);
  const iconSz = Math.round(c0.cardsRect.w * 0.17);
  drawPatternIcon(
    modBuf,
    W,
    H,
    {
      x: c0.cardsRect.x + c0.cardsRect.w - Math.round(c0.cardsRect.w * 0.052) - iconSz,
      y: c0.cardsRect.y + Math.round(c0.cardsRect.w * 0.048),
      w: iconSz,
      h: iconSz,
    },
    patBash
  );
  // Magenta banner = Grade 3 (Ур.3)
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 68, w: c0.cardsRect.w, h: 20 }, () => [215, 70, 175]);
  fillRect(modBuf, W, H, { x: c0.cardsRect.x, y: c0.cardsRect.y + 90, w: c0.cardsRect.w, h: 28 }, () => [72, 30, 38]);
  drawBitmapText(modBuf, W, H, c0.cardsRect.x + 6, c0.cardsRect.y + 98, 'СИЛА: -9', 1);

  const c1 = modal.columns[1];
  drawPatternIcon(modBuf, W, H, c1.headerRect, patKaya);
  fillRect(modBuf, W, H, c1.cardsRect, () => [36, 38, 62]);
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y, w: c1.cardsRect.w, h: 66 }, () => [42, 70, 55]);
  drawBitmapText(modBuf, W, H, c1.cardsRect.x + 6, c1.cardsRect.y + 12, 'АКТИВНОЕ ЗАКЛИНАНИЕ', 1);
  drawPatternIcon(
    modBuf,
    W,
    H,
    {
      x: c1.cardsRect.x + c1.cardsRect.w - Math.round(c1.cardsRect.w * 0.052) - iconSz,
      y: c1.cardsRect.y + Math.round(c1.cardsRect.w * 0.048),
      w: iconSz,
      h: iconSz,
    },
    patDecoy
  );
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y + 68, w: c1.cardsRect.w, h: 20 }, () => [26, 155, 48]);
  fillRect(modBuf, W, H, { x: c1.cardsRect.x, y: c1.cardsRect.y + 90, w: c1.cardsRect.w, h: 28 }, () => [72, 30, 38]);
  drawBitmapText(modBuf, W, H, c1.cardsRect.x + 6, c1.cardsRect.y + 98, 'МАНА: -30', 1);

  const parsed = parseScreenshotFromRgba(modBuf, W, H, {
    guide: {
      heroId: 'spirit_breaker',
      archetypes: [],
      planB: { keyAffixes: {} },
      affixes: [
        {
          id: 'sb_a376',
          abilityName: 'Greater Bash',
          abilityImg: './assets/spells/spirit_breaker_greater_bash.webp',
          stat: 'Урон от скорости передвижения',
          values: ['+6%', '+9%', '+12%', '+15%'],
          why: 'dmg',
          tags: [],
          minGrade: 1,
          maxGrade: 7,
        },
        {
          id: 'sb_decoy',
          abilityName: 'Decoy',
          abilityImg: './assets/spells/decoy.webp',
          stat: 'Decoy',
          values: ['+1'],
          why: 'w',
          tags: [],
          minGrade: 1,
          maxGrade: 7,
        },
      ],
    },
    loadout: { souvenirs: [], items: [], components: {}, affixStacks: {} },
    itemTemplates: [
      {
        id: 'kaya',
        label: 'Kaya',
        img: './assets/items/kaya.webp',
        kind: 'item',
        sig: computeMaskedIconSignature(makePatternBuffer(32, patKaya), 32, 32, { insetFrac: 0.02 }),
      },
    ],
    souvenirTemplates: [],
    affixTemplates: [
      {
        id: 'sb_a376',
        label: 'Greater Bash',
        img: './assets/spells/spirit_breaker_greater_bash.webp',
        kind: 'ability',
        sig: computeMaskedIconSignature(makePatternBuffer(32, patBash), 32, 32, {
          maskCircle: true,
          insetFrac: 0.14,
          centered: true,
        }),
      },
      {
        id: 'sb_decoy',
        label: 'Decoy',
        img: './assets/spells/decoy.webp',
        kind: 'ability',
        sig: computeMaskedIconSignature(makePatternBuffer(32, patDecoy), 32, 32, {
          maskCircle: true,
          insetFrac: 0.14,
          centered: true,
        }),
      },
    ],
    affixesByImg: new Map([
      [
        './assets/spells/spirit_breaker_greater_bash.webp',
        [
          {
            id: 'sb_a376',
            abilityName: 'Greater Bash',
            abilityImg: './assets/spells/spirit_breaker_greater_bash.webp',
            stat: 'Урон от скорости передвижения',
            values: ['+6%', '+9%', '+12%', '+15%'],
            why: 'dmg',
            tags: [],
            minGrade: 1,
            maxGrade: 7,
          },
        ],
      ],
      [
        './assets/spells/decoy.webp',
        [
          {
            id: 'sb_decoy',
            abilityName: 'Decoy',
            abilityImg: './assets/spells/decoy.webp',
            stat: 'Decoy',
            values: ['+1'],
            why: 'w',
            tags: [],
            minGrade: 1,
            maxGrade: 7,
          },
        ],
      ],
    ]),
    souvenirIdByAffixImg: new Map(),
  });

  assert.equal(parsed.affixes.length, 1, 'I001 excluded, only Greater Bash remains');
  assert.equal(parsed.affixes[0].id, 'sb_a376');
  assert.equal(parsed.affixes[0].level, 3);
  assert.deepEqual(parsed.affixes[0].attachedCursed, { id: 'C008', level: 3 });
  assert.equal(parsed.cursedCount, 2);

  const appliedE2E = applyImportedScreenshotToLoadout(
    { souvenirs: ['frenzied-whistle'], items: [], components: {}, affixStacks: {} },
    parsed
  );
  assert.deepEqual(appliedE2E.affixStacks, { sb_a376: [3] });
  assert.deepEqual(appliedE2E.attachedCursedAffixes, {
    sb_a376: [{ id: 'C008', level: 3 }],
  });
  // C008 moved to attachedCursedAffixes without double-counting; I001's C006 strip stays in cursedAffixes
  assert.deepEqual(appliedE2E.cursedAffixes, { C006: 1 });

  // 2. Multi-copy alignment + excluded I002-I006 + standalone cursed + HUD preservation
  const multiCopyResult = applyImportedScreenshotToLoadout(
    { souvenirs: ['frenzied-whistle'], items: [], components: {}, affixStacks: {} },
    {
      kind: 'affixes',
      width: 1920,
      height: 1080,
      items: [],
      hasShard: false,
      hudVisible: false,
      souvenirs: [],
      affixes: [
        {
          id: 'sb_a376',
          abilityName: 'Greater Bash',
          stat: 'dmg',
          img: './assets/spells/spirit_breaker_greater_bash.webp',
          level: 4,
          confidence: 95,
          sourceKind: 'ability',
          hasAttachedCursed: false,
          alternatives: [],
        },
        {
          id: 'sb_a376',
          abilityName: 'Greater Bash',
          stat: 'dmg',
          img: './assets/spells/spirit_breaker_greater_bash.webp',
          level: 2,
          confidence: 92,
          sourceKind: 'ability',
          hasAttachedCursed: true,
          attachedCursed: { id: 'C002', level: 2 },
          alternatives: [],
        },
      ],
      cursedCount: 3,
      cursedDetails: [
        { id: 'C002', label: '−5 к урону', confidence: 90, attached: true },
        { id: 'C007', label: '+1% к ценам в лавке', confidence: 88, attached: true }, // e.g. from excluded I002..I006 card
        { id: 'C011', label: '−2 ко всем атрибутам', confidence: 95, attached: false },
      ],
      npcAffixes: [],
      elapsedMs: 10,
    }
  );
  assert.deepEqual(multiCopyResult.affixStacks, { sb_a376: [4, 2] });
  assert.deepEqual(multiCopyResult.attachedCursedAffixes, {
    sb_a376: [null, { id: 'C002', level: 2 }],
  });
  assert.deepEqual(multiCopyResult.cursedAffixes, { C007: 1, C011: 1 });

  // 3. Legacy cursedDetails (attached: true with affixes: []) stays in cursedAffixes
  const legacyAttachedOnly = applyImportedScreenshotToLoadout(
    { souvenirs: [], items: [], components: {}, affixStacks: {} },
    {
      kind: 'affixes',
      width: 1920,
      height: 1080,
      items: [],
      hasShard: false,
      hudVisible: false,
      souvenirs: [],
      affixes: [],
      cursedCount: 2,
      cursedDetails: [
        { id: 'C004', label: '−5 к скорости атаки', confidence: 89, attached: true },
        { id: 'C005', label: '−30 к здоровью', confidence: 91, attached: true },
      ],
      npcAffixes: [],
      elapsedMs: 8,
    }
  );
  assert.equal(legacyAttachedOnly.attachedCursedAffixes, undefined);
  assert.deepEqual(legacyAttachedOnly.cursedAffixes, { C004: 1, C005: 1 });

  // 4. 'hud' import preserves existing attachedCursedAffixes (and deep-clones them)
  const beforeHud = structuredClone(multiCopyResult);
  const afterHud = applyImportedScreenshotToLoadout(multiCopyResult, {
    kind: 'hud',
    width: 2000,
    height: 1125,
    items: [],
    hasShard: true,
    hudVisible: true,
    souvenirs: [{ id: 'heavy-dice', name: 'Heavy Dice', img: './assets/souvenirs/heavy-dice.webp', confidence: 92 }],
    affixes: [],
    cursedCount: 0,
    npcAffixes: [],
    elapsedMs: 9,
  });
  assert.deepEqual(afterHud.attachedCursedAffixes, {
    sb_a376: [null, { id: 'C002', level: 2 }],
  });
  assert.deepEqual(afterHud.cursedAffixes, { C007: 1, C011: 1 });
  afterHud.attachedCursedAffixes.sb_a376[1].level = 4;
  assert.deepEqual(multiCopyResult.attachedCursedAffixes, beforeHud.attachedCursedAffixes);
});
