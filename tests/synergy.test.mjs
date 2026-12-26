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

const ENTRY_FILES = {
  souvenirs: 'src/data/souvenirs.ts',
  wave1Guides: 'src/data/wave1Guides.ts',
  advisor: 'src/engine/advisor.ts',
  synergy: 'src/utils/synergy.ts',
};

function loadModules() {
  const entryPoints = Object.fromEntries(
    Object.entries(ENTRY_FILES).map(([key, rel]) => [key, path.join(ROOT, rel)])
  );
  const built = esbuild.buildSync({
    entryPoints,
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node',
    target: 'node20',
    outdir: path.join(ROOT, '.virtual-synergy-test-out'),
    logLevel: 'silent',
  });

  const mods = {};
  for (const out of built.outputFiles) {
    const key = path.basename(out.path, '.js');
    const rel = ENTRY_FILES[key];
    if (!rel) continue;
    const absEntry = path.join(ROOT, rel);
    const mod = { exports: {} };
    const req = createRequire(absEntry);
    const wrapper = vm.runInThisContext(
      `(function(exports, require, module, __filename, __dirname) {\n${out.text}\n})`,
      { filename: absEntry }
    );
    wrapper(mod.exports, req, mod, absEntry, path.dirname(absEntry));
    mods[key] = mod.exports;
  }
  return mods;
}

const mods = loadModules();
const { SOUVENIRS } = mods.souvenirs;
const { WAVE1_GUIDES } = mods.wave1Guides;
const { computeHeroAdvisor } = mods.advisor;
const { computeSynergyHighlights } = mods.synergy;

const snapfireGuide = WAVE1_GUIDES.snapfire;
assert.ok(snapfireGuide, 'snapfire guide must exist');

const souvenirNamesById = Object.fromEntries(
  Object.entries(SOUVENIRS).map(([id, s]) => [id, s.name])
);

const emptyLoadout = {
  souvenirs: [],
  items: [],
  components: {},
  affixStacks: {},
};

const baseAdvisor = computeHeroAdvisor(snapfireGuide, emptyLoadout);

test('computeSynergyHighlights returns empty sets when nothing is hovered', () => {
  const res = computeSynergyHighlights({
    guide: snapfireGuide,
    hoveredSouvenirId: null,
    hoveredItemId: null,
    recommendedItems: baseAdvisor.recommendedItems,
    recommendedAffixes: baseAdvisor.recommendedAffixes,
    souvenirNamesById,
  });

  assert.equal(res.itemIds.size, 0);
  assert.equal(res.affixIds.size, 0);
  assert.equal(res.souvenirIds.size, 0);
});

test('hovering spread-shooter highlights its archetype keyItems, keyAffixes, and souvenir affixes', () => {
  const spreadAdvisor = computeHeroAdvisor(snapfireGuide, {
    souvenirs: ['spread-shooter'],
    items: [],
    components: {},
    affixStacks: {},
  });

  const syntheticSouvenirAffix = {
    entry: {
      id: 'souvenir:spread-shooter:extra-spread',
      abilityName: 'Spread Shooter',
      abilityImg: '',
      stat: 'Доп. цели',
      values: ['+1', '+2', '+3', '+4'],
      why: 'Усиливает Spread Shooter',
      tags: ['souvenir'],
      sourceKind: 'souvenir',
      souvenirName: SOUVENIRS['spread-shooter'].name,
    },
    reason: 'Примочка сувенира Spread Shooter.',
  };

  const res = computeSynergyHighlights({
    guide: snapfireGuide,
    hoveredSouvenirId: 'spread-shooter',
    hoveredItemId: null,
    recommendedItems: spreadAdvisor.recommendedItems,
    recommendedAffixes: [...spreadAdvisor.recommendedAffixes, syntheticSouvenirAffix],
    souvenirNamesById,
  });

  assert.ok(res.souvenirIds.has('spread-shooter'));

  const spreadArch = snapfireGuide.archetypes.find((a) => a.souvenirId === 'spread-shooter');
  assert.ok(spreadArch, 'spread-shooter archetype must exist');

  for (const itemId of Object.keys(spreadArch.keyItems)) {
    assert.ok(res.itemIds.has(itemId), `expected keyItem ${itemId} to be highlighted`);
  }
  for (const affixId of Object.keys(spreadArch.keyAffixes)) {
    assert.ok(res.affixIds.has(affixId), `expected keyAffix ${affixId} to be highlighted`);
  }
  assert.ok(
    res.affixIds.has('souvenir:spread-shooter:extra-spread'),
    'expected souvenir affix matching spread-shooter to be highlighted'
  );
});

test('hovering optional archetype souvenir (moon-glaive) highlights its archetype items and affixes', () => {
  const res = computeSynergyHighlights({
    guide: snapfireGuide,
    hoveredSouvenirId: 'moon-glaive',
    hoveredItemId: null,
    recommendedItems: baseAdvisor.recommendedItems,
    recommendedAffixes: baseAdvisor.recommendedAffixes,
    souvenirNamesById,
  });

  assert.ok(res.souvenirIds.has('moon-glaive'));
  assert.ok(res.itemIds.has('mjollnir'));
  assert.ok(res.itemIds.has('ballista'));
  assert.ok(res.affixIds.has('sf_e_attacks'));
});

test('hovering a key item (mjollnir) highlights triggering personal souvenirs and matching affixes', () => {
  const res = computeSynergyHighlights({
    guide: snapfireGuide,
    hoveredSouvenirId: null,
    hoveredItemId: 'mjollnir',
    recommendedItems: baseAdvisor.recommendedItems,
    recommendedAffixes: baseAdvisor.recommendedAffixes,
    souvenirNamesById,
  });

  assert.ok(res.itemIds.has('mjollnir'));
  assert.ok(res.souvenirIds.has('spread-shooter'));
  assert.ok(res.souvenirIds.has('sugarsnaps'));
  assert.ok(res.affixIds.has('sf_e_attacks'));
  assert.ok(res.affixIds.has('sf_e_dmg'));
  assert.ok(res.affixIds.has('sf_q_dmg'));
});

test('hovering greater-crit (Daedalus) highlights spread-shooter and matching affixes', () => {
  const res = computeSynergyHighlights({
    guide: snapfireGuide,
    hoveredSouvenirId: null,
    hoveredItemId: 'greater-crit',
    recommendedItems: baseAdvisor.recommendedItems,
    recommendedAffixes: baseAdvisor.recommendedAffixes,
    souvenirNamesById,
  });

  assert.ok(res.itemIds.has('greater-crit'));
  assert.ok(res.souvenirIds.has('spread-shooter'));
  assert.ok(res.affixIds.has('sf_e_dmg'));
  assert.ok(res.affixIds.has('sf_e_attacks'));
});
