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
  heroes: 'src/data/heroes.ts',
  items: 'src/data/items.ts',
  truth7041: 'src/data/generated/truth_7041.ts',
  wave1Guides: 'src/data/wave1Guides.ts',
  batch1: 'src/data/guides/batch1_s_tier_carries.ts',
  batch2: 'src/data/guides/batch2_tanks.ts',
  batch3: 'src/data/guides/batch3_ranged_carries.ts',
  batch4: 'src/data/guides/batch4_supports.ts',
  batch5: 'src/data/guides/batch5_mages.ts',
  guests: 'src/data/guests.ts',
  advisor: 'src/engine/advisor.ts',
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
    outdir: path.join(ROOT, '.virtual-test-out'),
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
const { HEROES } = mods.heroes;
const { ITEMS } = mods.items;
const { TRUTH_HEROES } = mods.truth7041;
const ALL_GUIDES = {
  ...mods.wave1Guides.WAVE1_GUIDES,
  ...mods.batch1.BATCH1_GUIDES,
  ...mods.batch2.BATCH2_GUIDES,
  ...mods.batch3.BATCH3_GUIDES,
  ...mods.batch4.BATCH4_GUIDES,
  ...mods.batch5.BATCH5_GUIDES,
};

const {
  CURSED_AFFIXES,
  getCursedAffixAttachedValue,
  formatCursedAffixAttached,
} = mods.guests;

const {
  ITEM_ID_BY_NAME,
  UPGRADED_BOOT_IDS,
  getHeroCraftableItemIds,
  getOwnedComponents,
  getComponentKey,
  getItemBuildStatus,
  toggleOwnedComponent,
  toggleRecipePart,
  acquireCompletedItem,
  removeCompletedItem,
  computeHeroAdvisor,
  computeBossCheckpoint,
  computePurifierAdvice,
  getAttachedCursedAffixes,
  setAttachedCursedAffix,
  addAffixCopyToLoadout,
  removeAffixCopyWithAttached,
  upgradeAffixCopyInLoadout,
  extractRunModifiers,
  evaluateBestUpgradedBoot,
  compareSouvenirChoices,
  compareAffixChoices,
  getOffPoolDiscountItems,
  evaluateDiscountItem,
} = mods.advisor;

const emptyLoadout = () => ({
  souvenirs: [],
  items: [],
  components: {},
  affixStacks: {},
});

test('ITEM_ID_BY_NAME maps nested catalog items dynamically', () => {
  assert.equal(ITEM_ID_BY_NAME.get('Power Treads'), 'power-treads');
  assert.equal(ITEM_ID_BY_NAME.get('Phase Boots'), 'phase-boots');
  assert.equal(ITEM_ID_BY_NAME.get("Eul's Scepter of Divinity"), 'cyclone');
  assert.equal(ITEM_ID_BY_NAME.get('Desolator'), 'desolator');
  assert.equal(ITEM_ID_BY_NAME.get('Echo Sabre'), 'echo-sabre');
});

test('getComponentKey isolates Рецепт per item while sharing normal components', () => {
  assert.equal(getComponentKey('greater-crit', 'Рецепт'), 'recipe:greater-crit');
  assert.equal(getComponentKey('mjollnir', 'Рецепт'), 'recipe:mjollnir');
  assert.notEqual(
    getComponentKey('greater-crit', 'Рецепт'),
    getComponentKey('mjollnir', 'Рецепт')
  );
  assert.equal(getComponentKey('mjollnir', 'Hyperstone'), 'Hyperstone');
  assert.equal(getComponentKey('moon-shard', 'Hyperstone'), 'Hyperstone');
});

test('toggleOwnedComponent adds, increments, decrements and normalizes counts', () => {
  let lo = emptyLoadout();
  lo = toggleOwnedComponent(lo, 'Hyperstone');
  assert.deepEqual(getOwnedComponents(lo), { Hyperstone: 1 });

  lo = toggleOwnedComponent(lo, 'Hyperstone', 1);
  assert.deepEqual(getOwnedComponents(lo), { Hyperstone: 2 });

  lo = toggleOwnedComponent(lo, 'Hyperstone', -1);
  assert.deepEqual(getOwnedComponents(lo), { Hyperstone: 1 });

  lo = toggleOwnedComponent(lo, 'Hyperstone');
  assert.deepEqual(getOwnedComponents(lo), {});

  assert.deepEqual(getOwnedComponents({ souvenirs: [], items: [], components: { Foo: 0, Bar: -2, Baz: 2.9 } }), {
    Baz: 2,
  });
});

test('getItemBuildStatus handles multi-quantity parts and Рецепт isolation', () => {
  const moonShard = ITEMS['moon-shard'];
  const desolator = ITEMS['desolator'];
  const daedalus = ITEMS['greater-crit'];
  const mjollnir = ITEMS['mjollnir'];

  const s1 = getItemBuildStatus(moonShard, { Hyperstone: 1 }, new Set());
  assert.equal(s1.ownedCount, 1);
  assert.equal(s1.totalCount, 2);
  assert.equal(s1.ownedCost, 2000);
  assert.equal(s1.remainingCost, 2000);
  assert.equal(s1.parts[0].owned, true);
  assert.equal(s1.parts[1].owned, false);

  const s2 = getItemBuildStatus(moonShard, { Hyperstone: 2 }, new Set());
  assert.equal(s2.ownedCount, 2);
  assert.equal(s2.remainingCost, 0);
  assert.equal(s2.parts[0].owned, true);
  assert.equal(s2.parts[1].owned, true);

  const d1 = getItemBuildStatus(desolator, { 'Mithril Hammer': 1 }, new Set());
  assert.equal(d1.ownedCount, 1);
  assert.equal(d1.remainingCost, 1900);

  const recipeOwned = { 'recipe:greater-crit': 1 };
  assert.equal(getItemBuildStatus(daedalus, recipeOwned, new Set()).ownedCount, 1);
  assert.equal(getItemBuildStatus(mjollnir, recipeOwned, new Set()).ownedCount, 0);
});

test('getItemBuildStatus handles missing part.cost edge cases and nested parent part.cost', () => {
  // hydras-breath (5900): Dragon Lance (2000) + Рецепт (undefined -> 3900)
  const hydra = ITEMS['hydras-breath'];
  const hPartOnly = getItemBuildStatus(hydra, { 'recipe:hydras-breath': 1 }, new Set());
  assert.equal(hPartOnly.parts[1].cost, undefined);
  assert.equal(hPartOnly.ownedCost, 3900);
  assert.equal(hPartOnly.remainingCost, 2000);
  const hFull = getItemBuildStatus(
    hydra,
    { 'Dragon Lance': 1, 'recipe:hydras-breath': 1 },
    new Set()
  );
  assert.equal(hFull.remainingCost, 0);
  assert.equal(hFull.ownedCost, 5900);

  // ristuls-devotion (3800): Vladmir's Offering (2200) + Рецепт (undefined -> 1600)
  const ristul = ITEMS['ristuls-devotion'];
  const rPartOnly = getItemBuildStatus(ristul, { 'recipe:ristuls-devotion': 1 }, new Set());
  assert.equal(rPartOnly.parts[1].cost, undefined);
  assert.equal(rPartOnly.ownedCost, 1600);
  assert.equal(rPartOnly.remainingCost, 2200);

  // slippers-of-the-abyss (5800): Mask of Madness (undefined -> known 1800)
  const slippers = ITEMS['slippers-of-the-abyss'];
  const slPartial = getItemBuildStatus(slippers, { 'Mask of Madness': 1 }, new Set());
  assert.equal(slPartial.parts[1].cost, undefined);
  assert.equal(slPartial.ownedCost, 1800);
  assert.equal(slPartial.remainingCost, 4000);
  const slFull = getItemBuildStatus(
    slippers,
    {
      'Phase Boots': 1,
      'Mask of Madness': 1,
      'Talisman of Evasion': 1,
      'recipe:slippers-of-the-abyss': 1,
    },
    new Set()
  );
  assert.equal(slFull.ownedCost, 5800);
  assert.equal(slFull.remainingCost, 0);

  // wand-of-the-brine (5500): Kaya (undefined -> known 2000)
  const wand = ITEMS['wand-of-the-brine'];
  const wPartial = getItemBuildStatus(wand, { Kaya: 1 }, new Set());
  assert.equal(wPartial.parts[1].cost, undefined);
  assert.equal(wPartial.ownedCost, 2000);
  assert.equal(wPartial.remainingCost, 3500);
  const wFull = getItemBuildStatus(
    wand,
    { 'Mystic Staff': 1, Kaya: 1, 'recipe:wand-of-the-brine': 1 },
    new Set()
  );
  assert.equal(wFull.ownedCost, 5500);
  assert.equal(wFull.remainingCost, 0);

  // wind-waker (6800) with cyclone (2600 in catalog, 2625 in wind-waker recipeParts)
  const windWaker = ITEMS['wind-waker'];
  const ww = getItemBuildStatus(windWaker, {}, new Set(['cyclone']));
  assert.equal(ww.parts[0].owned, true);
  assert.equal(ww.parts[0].source, 'item');
  assert.equal(ww.parts[0].nestedItemId, 'cyclone');
  assert.equal(ww.ownedCost, 2625);
  assert.equal(ww.remainingCost, 4175);
});

test('toggleRecipePart supports multi-copy parts and nested item removal', () => {
  let lo = emptyLoadout();
  let status = getItemBuildStatus(ITEMS['moon-shard'], getOwnedComponents(lo), new Set(lo.items));
  lo = toggleRecipePart(lo, 'moon-shard', status.parts[0]);
  assert.equal(getOwnedComponents(lo).Hyperstone, 1);

  status = getItemBuildStatus(ITEMS['moon-shard'], getOwnedComponents(lo), new Set(lo.items));
  lo = toggleRecipePart(lo, 'moon-shard', status.parts[1]);
  assert.equal(getOwnedComponents(lo).Hyperstone, 2);

  status = getItemBuildStatus(ITEMS['moon-shard'], getOwnedComponents(lo), new Set(lo.items));
  lo = toggleRecipePart(lo, 'moon-shard', status.parts[0]);
  assert.equal(getOwnedComponents(lo).Hyperstone, 1);

  let loItem = { ...emptyLoadout(), items: ['power-treads'] };
  const treadsStatus = getItemBuildStatus(
    ITEMS['treads-of-ermacor'],
    getOwnedComponents(loItem),
    new Set(loItem.items)
  );
  assert.equal(treadsStatus.parts[0].source, 'item');
  loItem = toggleRecipePart(loItem, 'treads-of-ermacor', treadsStatus.parts[0]);
  assert.deepEqual(loItem.items, []);
});

test('acquireCompletedItem collapses components, self-name, and nested items deterministically', () => {
  // 1. Extra shared component copy preserved
  let lo = {
    ...emptyLoadout(),
    components: { Hyperstone: 2, Maelstrom: 1, 'recipe:mjollnir': 1 },
  };
  lo = acquireCompletedItem(lo, 'mjollnir');
  assert.ok(lo.items.includes('mjollnir'));
  assert.deepEqual(lo.components, { Hyperstone: 1 });

  // 2. Buying base item removes self-name from components
  let loSelf = {
    ...emptyLoadout(),
    components: { 'Power Treads': 1 },
  };
  loSelf = acquireCompletedItem(loSelf, 'power-treads');
  assert.ok(loSelf.items.includes('power-treads'));
  assert.deepEqual(loSelf.components, {});

  // 3. Deterministic precedence: components['Power Treads'] consumed before items['power-treads']
  let loBoth = {
    ...emptyLoadout(),
    items: ['power-treads'],
    components: { 'Power Treads': 1, Vambrace: 1 },
  };
  loBoth = acquireCompletedItem(loBoth, 'treads-of-ermacor');
  assert.ok(loBoth.items.includes('treads-of-ermacor'));
  assert.ok(loBoth.items.includes('power-treads'));
  assert.deepEqual(loBoth.components, {});

  // 4. Nested item removed when no component copy exists
  let loNested = {
    ...emptyLoadout(),
    items: ['power-treads'],
    components: { Vambrace: 1 },
  };
  loNested = acquireCompletedItem(loNested, 'treads-of-ermacor');
  assert.deepEqual(loNested.items, ['treads-of-ermacor']);
  assert.deepEqual(loNested.components, {});

  // 5. removeCompletedItem keeps components intact
  const loRemoved = removeCompletedItem(
    { ...emptyLoadout(), items: ['mjollnir'], components: { Hyperstone: 1 } },
    'mjollnir'
  );
  assert.deepEqual(loRemoved.items, []);
  assert.deepEqual(loRemoved.components, { Hyperstone: 1 });
});

test('computeHeroAdvisor applies moderate component bonus, note, buildStatus, and metric', () => {
  const guide = ALL_GUIDES.sniper;
  const base = computeHeroAdvisor(guide, emptyLoadout());
  const baseMjollnir = base.recommendedItems.find((r) => r.entry.id === 'mjollnir');
  assert.ok(baseMjollnir);

  const withComps = computeHeroAdvisor(guide, {
    ...emptyLoadout(),
    components: { Hyperstone: 1, Maelstrom: 1 },
  });
  const boostedMjollnir = withComps.recommendedItems.find((r) => r.entry.id === 'mjollnir');
  assert.ok(boostedMjollnir);
  assert.ok(boostedMjollnir.componentBonus >= 6 && boostedMjollnir.componentBonus <= 14);
  assert.equal(
    boostedMjollnir.score,
    Math.min(99, baseMjollnir.score + boostedMjollnir.componentBonus)
  );
  assert.equal(boostedMjollnir.buildStatus.ownedCount, 2);
  assert.equal(boostedMjollnir.buildStatus.remainingCost, 550);
  assert.ok(boostedMjollnir.ownedComponentNote.includes('Maelstrom'));
  assert.ok(boostedMjollnir.ownedComponentNote.includes('Hyperstone'));
  assert.equal(withComps.ownedComponentCount, 2);
  assert.ok(withComps.metrics.some((m) => m.label === 'Компоненты' && m.value === '2 шт.'));
});

test('computeHeroAdvisor pins best upgraded boot at #1 across all 31/31 heroes and archetypes until owned', () => {
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    assert.ok(guide, `Missing guide for ${hero.id}`);

    // Default loadout
    const startRes = computeHeroAdvisor(guide, emptyLoadout());
    assert.ok(startRes.recommendedItems.length > 0);
    const first = startRes.recommendedItems[0];
    assert.equal(first.isPinnedBoot, true, `${hero.id} default should pin a boot at #1`);
    assert.ok(UPGRADED_BOOT_IDS.includes(first.entry.id));
    assert.ok(first.score >= 95, `${hero.id} pinned boot score >= 95`);
    assert.ok(first.reason.length > 0);

    // Every archetype
    for (const arch of guide.archetypes) {
      const archRes = computeHeroAdvisor(guide, {
        ...emptyLoadout(),
        souvenirs: [arch.souvenirId],
      });
      const archFirst = archRes.recommendedItems[0];
      assert.equal(
        archFirst.isPinnedBoot,
        true,
        `${hero.id}:${arch.id} should pin a boot at #1`
      );
      assert.ok(archFirst.score >= 95);

      // Owning the pinned boot removes pinning from all remaining items
      const afterBuy = computeHeroAdvisor(guide, {
        ...emptyLoadout(),
        souvenirs: [arch.souvenirId],
        items: [archFirst.entry.id],
      });
      assert.equal(
        afterBuy.recommendedItems.some((r) => r.isPinnedBoot),
        false,
        `${hero.id}:${arch.id} should unpin after buying upgraded boot`
      );
    }
  }
});

test('computeHeroAdvisor switches pinned boot cleanly for mixed/hybrid archetypes and base boot hints', () => {
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.invoker, {
      ...emptyLoadout(),
      souvenirs: ['gasters-focusing-lens'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.invoker, {
      ...emptyLoadout(),
      souvenirs: ['taraks-triune-orb'],
    }).recommendedItems[0].entry.id,
    'force-boots'
  );

  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.lina, {
      ...emptyLoadout(),
      souvenirs: ['smoldering-soul'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.lina, {
      ...emptyLoadout(),
      souvenirs: ['dragon-wings'],
    }).recommendedItems[0].entry.id,
    'force-boots'
  );

  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.hoodwink, {
      ...emptyLoadout(),
      souvenirs: ['seed-repeater'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.hoodwink, {
      ...emptyLoadout(),
      souvenirs: ['bandits-net'],
    }).recommendedItems[0].entry.id,
    'force-boots'
  );

  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.arc_warden, {
      ...emptyLoadout(),
      souvenirs: ['blastfire-wraith'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.arc_warden, {
      ...emptyLoadout(),
      souvenirs: ['flux-capacitor'],
    }).recommendedItems[0].entry.id,
    'force-boots'
  );

  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.mirana, {
      ...emptyLoadout(),
      souvenirs: ['sunburst-quiver'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.mirana, {
      ...emptyLoadout(),
      souvenirs: ['starcallers-sight'],
    }).recommendedItems[0].entry.id,
    'force-boots'
  );

  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.void_spirit, {
      ...emptyLoadout(),
      souvenirs: ['reverberating-gloves'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.void_spirit, {
      ...emptyLoadout(),
      souvenirs: ['dimensional-blade'],
    }).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );

  // Sniper prefers treads-of-ermacor by default, but switches to berserkers-sabatons if phase-boots is already owned
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.sniper, emptyLoadout()).recommendedItems[0].entry.id,
    'treads-of-ermacor'
  );
  assert.equal(
    computeHeroAdvisor(ALL_GUIDES.sniper, {
      ...emptyLoadout(),
      items: ['phase-boots'],
    }).recommendedItems[0].entry.id,
    'berserkers-sabatons'
  );
});

test('getHeroCraftableItemIds covers 100% of craftable upgrades and relics for all 31 heroes without base items', () => {
  const truthById = new Map(TRUTH_HEROES.map((h) => [h.id, h]));
  const pureBaseNames = new Set([
    'Ogre Axe',
    'Mithril Hammer',
    'Boots of Speed',
    'Gloves of Haste',
    'Circlet',
    'Hyperstone',
    'Sacred Relic',
    'Ultimate Orb',
    'Ghost Scepter',
    'Shadow Amulet',
  ]);

  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const th = truthById.get(hero.id);
    assert.ok(guide && th, `Missing guide/truth for ${hero.id}`);

    const craftableIds = getHeroCraftableItemIds(hero.id, guide);
    const craftableNames = new Set(craftableIds.map((id) => ITEMS[id]?.name));

    const expectedNames = [
      ...(th.shopPool.craftableUpgrades ?? []),
      ...(th.shopPool.poolRelics ?? []),
      ...(th.shopPool.stageRelics ?? []),
    ];
    for (const name of expectedNames) {
      assert.ok(
        craftableNames.has(name),
        `${hero.id}: missing craftable item "${name}" in getHeroCraftableItemIds`
      );
    }

    for (const baseName of pureBaseNames) {
      assert.ok(
        !craftableNames.has(baseName),
        `${hero.id}: base item "${baseName}" must NOT appear in manual craftable list`
      );
    }
  }
});

test('newly added intermediate craftable items integrate with buildStatus and auto-collapse', () => {
  // Crystalys -> Daedalus
  let lo = acquireCompletedItem(emptyLoadout(), 'lesser-crit');
  assert.ok(lo.items.includes('lesser-crit'));
  const daedalusStatus = getItemBuildStatus(ITEMS['greater-crit'], getOwnedComponents(lo), new Set(lo.items));
  assert.equal(daedalusStatus.parts[0].name, 'Crystalys');
  assert.equal(daedalusStatus.parts[0].owned, true);
  assert.equal(daedalusStatus.parts[0].source, 'item');
  assert.equal(daedalusStatus.remainingCost, 3200);

  lo = acquireCompletedItem(lo, 'greater-crit');
  assert.ok(lo.items.includes('greater-crit'));
  assert.ok(!lo.items.includes('lesser-crit'));

  // Armlet of Mordiggian -> Sabatons of Mordiggian
  let lo2 = acquireCompletedItem(emptyLoadout(), 'armlet');
  const sabatonsStatus = getItemBuildStatus(ITEMS['berserkers-sabatons'], getOwnedComponents(lo2), new Set(lo2.items));
  assert.equal(sabatonsStatus.parts[1].name, 'Armlet of Mordiggian');
  assert.equal(sabatonsStatus.parts[1].owned, true);
  assert.equal(sabatonsStatus.parts[1].source, 'item');
  assert.equal(sabatonsStatus.remainingCost, 3450);

  lo2 = acquireCompletedItem(lo2, 'berserkers-sabatons');
  assert.ok(lo2.items.includes('berserkers-sabatons'));
  assert.ok(!lo2.items.includes('armlet'));

  // Vambrace (2000) -> Treads of Ermacor (5400 => remaining 3400)
  let lo3 = acquireCompletedItem(emptyLoadout(), 'vambrace');
  const treadsStatus = getItemBuildStatus(ITEMS['treads-of-ermacor'], getOwnedComponents(lo3), new Set(lo3.items));
  assert.equal(treadsStatus.parts[1].name, 'Vambrace');
  assert.equal(treadsStatus.parts[1].owned, true);
  assert.equal(treadsStatus.parts[1].source, 'item');
  assert.equal(treadsStatus.remainingCost, 3400);

  lo3 = acquireCompletedItem(lo3, 'treads-of-ermacor');
  assert.ok(lo3.items.includes('treads-of-ermacor'));
  assert.ok(!lo3.items.includes('vambrace'));
});

test('AUD-CRIT-01: all 5 Wave 2 manual-pool item synergies trigger in scoreSouvenir and compareSouvenirChoices', () => {
  const cases = [
    {
      heroId: 'marci',
      itemId: 'slippers-of-the-abyss',
      souvenirId: 'tempest-wraps',
      expectedText: 'Slippers of the Abyss',
    },
    {
      heroId: 'dazzle',
      itemId: 'caduceus',
      souvenirId: 'gravediggers-cloak',
      expectedText: 'Caduceus',
    },
    {
      heroId: 'dazzle',
      itemId: 'timeless-relic',
      souvenirId: 'death-ward',
      expectedText: 'Voodoo Staff',
    },
    {
      heroId: 'dawnbreaker',
      itemId: 'shivas-guard',
      souvenirId: 'gleaming-hammer',
      expectedText: "Shiva's Guard",
    },
    {
      heroId: 'spirit_breaker',
      itemId: 'overwhelming-blink',
      souvenirId: 'planeshifting-gauntlets',
      expectedText: 'Overwhelming Blink',
    },
  ];

  for (const c of cases) {
    const guide = ALL_GUIDES[c.heroId];
    assert.ok(guide, `Missing guide for ${c.heroId}`);
    assert.ok(
      getHeroCraftableItemIds(c.heroId, guide).includes(c.itemId),
      `${c.heroId} craftable pool must include ${c.itemId}`
    );

    // Use a non-empty baseline without the synergy item (so both base and withItem share the same Plan B / active state)
    const otherItem = guide.itemIds.find((id) => id !== c.itemId && id !== 'octarine-core' && id !== 'spell-prism' && id !== 'greater-crit' && id !== 'mjollnir' && id !== 'satanic' && id !== 'assault' && id !== 'arcanists-armor' && id !== 'guardian-greaves');
    const baseLoadout = { ...emptyLoadout(), items: otherItem ? [otherItem] : [] };
    const withItemLoadout = { ...emptyLoadout(), items: [...baseLoadout.items, c.itemId] };

    const baseAdv = computeHeroAdvisor(guide, baseLoadout);
    const synAdv = computeHeroAdvisor(guide, withItemLoadout);

    const baseScore = baseAdv.souvenirScores[c.souvenirId];
    const synScore = synAdv.souvenirScores[c.souvenirId];
    assert.ok(baseScore && synScore, `${c.heroId}: missing score for ${c.souvenirId}`);
    assert.ok(
      synScore.reason.includes(c.expectedText),
      `${c.heroId} + ${c.itemId} should trigger synergy reason containing "${c.expectedText}", got: ${synScore.reason}`
    );
    assert.ok(
      synScore.score >= baseScore.score,
      `${c.heroId} + ${c.itemId} should boost or cap score (${synScore.score} vs ${baseScore.score})`
    );

    const cmp = compareSouvenirChoices(guide, withItemLoadout, [c.souvenirId]);
    assert.equal(cmp.length, 1);
    assert.equal(cmp[0].score, synScore.score);
    assert.ok(cmp[0].reason.includes(c.expectedText));
  }
});

test('AUD-HIGH-01: heroes with 100% level-4-capped ability affixes get Потолок Ур. 4 upgrader verdict', () => {
  const cappedHeroes = ['windranger', 'mars', 'dawnbreaker', 'keeper_of_the_light', 'bex_bogg'];

  for (const heroId of cappedHeroes) {
    const guide = ALL_GUIDES[heroId];
    assert.ok(guide, `Missing guide for ${heroId}`);
    const firstAffix = guide.affixes[0];
    assert.ok(firstAffix, `${heroId} must have affixes`);

    const res = computeHeroAdvisor(guide, {
      ...emptyLoadout(),
      affixStacks: { [firstAffix.id]: [4] },
    });

    assert.equal(res.upgraderAdvice.verdict, 'SKIP_EARLY', `${heroId}: verdict should be SKIP_EARLY`);
    assert.equal(res.upgraderAdvice.badge, 'Потолок Ур. 4', `${heroId}: badge should be Потолок Ур. 4`);
    assert.equal(
      res.upgraderAdvice.headline,
      'Улучшалка не нужна — потолок Ур. 4',
      `${heroId}: headline should explain level 4 cap`
    );
    assert.ok(
      !res.upgraderAdvice.explanation.includes('Ур.5'),
      `${heroId}: explanation must not suggest upgrading to Ур.5`
    );
  }

  // Windranger with an uncapped personal souvenir affix at Ур.4 SHOULD still recommend BUY_NOW
  const wrGuide = ALL_GUIDES.windranger;
  const wrPersonalId = wrGuide.archetypes[0].souvenirId;
  const wrBase = computeHeroAdvisor(wrGuide, {
    ...emptyLoadout(),
    souvenirs: [wrPersonalId],
  });
  const uncappedSouvAffix = wrBase.allSelectableAffixes.find(
    (a) => a.sourceKind === 'souvenir' && (a.maxGrade ?? (a.level4Cap ? 4 : 7)) > 4
  );
  if (uncappedSouvAffix) {
    const wrWithSouvAffix = computeHeroAdvisor(wrGuide, {
      ...emptyLoadout(),
      souvenirs: [wrPersonalId],
      affixStacks: { [uncappedSouvAffix.id]: [4] },
    });
    assert.equal(wrWithSouvAffix.upgraderAdvice.verdict, 'BUY_NOW');
  }
});

test('AUD-MED-01: upgrader badge matches actual affix level for Ур.3 low-score vs Ур.1–2 affixes', () => {
  const guide = ALL_GUIDES.sniper;
  const archLoadout = { ...emptyLoadout(), souvenirs: [guide.archetypes[0].souvenirId] };
  const baseAdv = computeHeroAdvisor(guide, archLoadout);
  const lowScoreAffix = baseAdv.recommendedAffixes.find(
    (a) => a.entry.sourceKind !== 'souvenir' && a.score < 90
  );
  assert.ok(lowScoreAffix, 'Expected a low-score (<90) ability affix on sniper');

  // Ур. 3 with baseScore < 90 -> must NOT say "Не тратьте на Ур.1–2"
  const lv3Res = computeHeroAdvisor(guide, {
    ...archLoadout,
    affixStacks: { [lowScoreAffix.entry.id]: [3] },
  });
  assert.equal(lv3Res.upgraderAdvice.verdict, 'SKIP_EARLY');
  assert.equal(lv3Res.upgraderAdvice.badge, 'Приберегите на ключевую');
  assert.ok(!lv3Res.upgraderAdvice.badge.includes('Ур.1–2'));
  assert.ok(lv3Res.upgraderAdvice.explanation.includes('Ур.3'));

  // Ур. 2 -> should say "Не тратьте на Ур.1–2"
  const lv2Res = computeHeroAdvisor(guide, {
    ...archLoadout,
    affixStacks: { [lowScoreAffix.entry.id]: [2] },
  });
  assert.equal(lv2Res.upgraderAdvice.verdict, 'SKIP_EARLY');
  assert.equal(lv2Res.upgraderAdvice.badge, 'Не тратьте на Ур.1–2');
});

test('AUD-MED-04: pinned #1 upgraded boot score is >= #2 item score across all 31 heroes', () => {
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    assert.ok(guide, `Missing guide for ${hero.id}`);

    const loadouts = [
      emptyLoadout(),
      ...guide.archetypes.map((arch) => ({ ...emptyLoadout(), souvenirs: [arch.souvenirId] })),
    ];

    for (const lo of loadouts) {
      const res = computeHeroAdvisor(guide, lo);
      assert.ok(res.recommendedItems.length >= 2, `${hero.id} should have >=2 recommended items`);
      const first = res.recommendedItems[0];
      const second = res.recommendedItems[1];
      assert.equal(first.isPinnedBoot, true, `${hero.id}: #1 should be pinned boot`);
      assert.ok(
        first.score >= second.score,
        `${hero.id}: pinned boot #1 (${first.entry.id} = ${first.score}%) must be >= #2 (${second.entry.id} = ${second.score}%)`
      );
      assert.ok(first.score <= 100, `${hero.id}: pinned boot score must not exceed 100`);
    }
  }
});

test('Boots Redesign: V03/V04 pool invariant and zero contradictory reason copy across all 31 heroes & archetypes', () => {
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const allowedCraftable = new Set(getHeroCraftableItemIds(hero.id, guide));
    const scenarios = [
      { label: 'default', loadout: emptyLoadout() },
      { label: 'planB', loadout: { ...emptyLoadout(), souvenirs: ['shopkeepers-favor'] } },
      ...guide.archetypes.map((a) => ({
        label: a.id,
        loadout: { ...emptyLoadout(), souvenirs: [a.souvenirId] },
      })),
    ];

    for (const sc of scenarios) {
      const res = computeHeroAdvisor(guide, sc.loadout);
      const first = res.recommendedItems[0];
      assert.equal(first.isPinnedBoot, true, `${hero.id}:${sc.label} missing pinned boot`);
      assert.ok(
        allowedCraftable.has(first.entry.id),
        `${hero.id}:${sc.label} pinned boot ${first.entry.id} outside truth_7041 shopPool`
      );
      // Reason coherence checks
      assert.ok(
        !first.reason.includes('для стрелков и керри'),
        `${hero.id}:${sc.label} stale treads effect copy in reason: ${first.reason}`
      );
      if (first.entry.id === 'berserkers-sabatons') {
        assert.ok(
          !first.reason.includes('магической/поддерживающей'),
          `${hero.id}:${sc.label} contradictory caster copy on sabatons`
        );
      }
    }
  }
});

test('Boots Redesign: Dark Seer, Void Spirit, Dazzle, Invoker, Lina & hybrid non-pollution', () => {
  const bootOf = (heroId, souvenirs = [], items = [], components = {}) =>
    computeHeroAdvisor(ALL_GUIDES[heroId], {
      ...emptyLoadout(),
      souvenirs,
      items,
      components,
    }).recommendedItems[0].entry.id;

  // Dark Seer
  assert.equal(bootOf('dark_seer', ['pocket-mirror']), 'treads-of-ermacor');
  assert.equal(bootOf('dark_seer', ['quantum-knuckles']), 'treads-of-ermacor');
  assert.equal(bootOf('dark_seer', ['pocket-mirror', 'damathryx-belt']), 'treads-of-ermacor');
  assert.equal(bootOf('dark_seer', ['damathryx-belt']), 'boots-of-bearing');
  assert.equal(bootOf('dark_seer', ['ishkafels-kaleidoscope']), 'force-boots');

  // Void Spirit (all 4 archetypes + hybrid)
  for (const s of ['dimensional-blade', 'aether-echoes', 'reverberating-gloves', 'rift-aid-kit']) {
    assert.equal(bootOf('void_spirit', [s]), 'treads-of-ermacor', `void_spirit:${s}`);
  }
  assert.equal(bootOf('void_spirit', ['reverberating-gloves', 'rift-aid-kit']), 'treads-of-ermacor');

  // Dazzle
  assert.equal(bootOf('dazzle', ['hexbloom-orchid']), 'treads-of-ermacor');
  assert.equal(bootOf('dazzle', ['dezun-charm']), 'guardian-greaves');
  assert.equal(bootOf('dazzle', ['gravediggers-cloak']), 'guardian-greaves');

  // Hybrids non-pollution
  assert.equal(bootOf('invoker', ['gasters-focusing-lens', 'taraks-triune-orb']), 'treads-of-ermacor');
  assert.equal(bootOf('lina', ['brightest-core', 'dragon-wings']), 'treads-of-ermacor');
});

test('Boots Redesign: Melee/Ranged, Tank differentiation & component continuity', () => {
  const bootOf = (heroId, souvenirs = [], items = [], components = {}) =>
    computeHeroAdvisor(ALL_GUIDES[heroId], {
      ...emptyLoadout(),
      souvenirs,
      items,
      components,
    }).recommendedItems[0].entry.id;

  // Melee Slippers vs Treads vs Greaves vs Force Boots
  assert.equal(bootOf('kez'), 'slippers-of-the-abyss');
  assert.equal(bootOf('spirit_breaker', ['frenzied-whistle']), 'slippers-of-the-abyss');
  assert.equal(bootOf('marci', ['tempest-wraps']), 'slippers-of-the-abyss');
  assert.equal(bootOf('axe'), 'treads-of-ermacor');
  assert.equal(bootOf('mars', ['colosseum']), 'treads-of-ermacor');
  assert.equal(bootOf('ursa', ['rampage-paws']), 'treads-of-ermacor');
  assert.equal(bootOf('troll_warlord', ['hypnotic-salts']), 'treads-of-ermacor');
  assert.equal(bootOf('dawnbreaker', ['pulsar-explosion']), 'guardian-greaves');
  assert.equal(bootOf('timbersaw', ['warped-saw']), 'force-boots');
  assert.equal(bootOf('crystal_maiden', ['arctic-coat']), 'force-boots');
  assert.equal(bootOf('techies', ['cluster-charge']), 'force-boots');

  // Component continuity & Boots of Speed non-trap
  assert.equal(bootOf('dark_seer', ['pocket-mirror'], [], { 'Boots of Speed': 1 }), 'treads-of-ermacor');
  assert.equal(bootOf('invoker', ['taraks-triune-orb'], ['power-treads']), 'treads-of-ermacor');
  assert.equal(
    bootOf('dazzle', ['dezun-charm'], ['power-treads'], { Mekansm: 1 }),
    'guardian-greaves'
  );
});

test('Wave 2 #5 compareAffixChoices: higher grade beats lower grade, top gets BEST, dedupes identical pairs', () => {
  const guide = ALL_GUIDES.sniper;
  const affix = guide.affixes[0];
  assert.ok(affix, 'Sniper should have at least one affix');

  const res = compareAffixChoices(guide, emptyLoadout(), [
    { affixId: affix.id, level: 1 },
    { affixId: affix.id, level: 4 },
    { affixId: affix.id, level: 2 },
    { affixId: affix.id, level: 4 }, // duplicate pair should be ignored
    { affixId: 'non-existent-affix', level: 3 }, // invalid should be ignored
  ]);

  assert.equal(res.length, 3);
  assert.equal(res[0].level, 4);
  assert.equal(res[0].verdict, 'BEST');
  assert.equal(res[1].level, 2);
  assert.equal(res[2].level, 1);
  assert.ok(res[0].effectiveScore >= res[1].effectiveScore);
  assert.ok(res[1].effectiveScore > res[2].effectiveScore);
  assert.ok(res.every((r) => r.reason.length > 0));
});

test('Wave 2 #5 compareAffixChoices: requiresShard warning triggers when unowned and clears when owned', () => {
  let shardHeroId = null;
  let shardAffix = null;
  for (const [heroId, guide] of Object.entries(ALL_GUIDES)) {
    const found = guide.affixes.find((a) => a.requiresShard);
    if (found) {
      shardHeroId = heroId;
      shardAffix = found;
      break;
    }
  }
  assert.ok(shardHeroId && shardAffix, 'Expected at least one affix with requiresShard across guides');

  const guide = ALL_GUIDES[shardHeroId];
  const withoutShard = compareAffixChoices(guide, emptyLoadout(), [
    { affixId: shardAffix.id, level: 3 },
  ]);
  assert.equal(withoutShard.length, 1);
  assert.ok(
    withoutShard[0].warnings.includes("Нужен Aghanim's Shard"),
    `Expected Shard warning, got: ${JSON.stringify(withoutShard[0].warnings)}`
  );

  const withShard = compareAffixChoices(
    guide,
    { ...emptyLoadout(), items: ['aghanims-shard'] },
    [{ affixId: shardAffix.id, level: 3 }]
  );
  assert.equal(withShard.length, 1);
  assert.ok(
    !withShard[0].warnings.includes("Нужен Aghanim's Shard"),
    'Shard warning should clear when aghanims-shard is owned'
  );
  assert.ok(
    withShard[0].effectiveScore > withoutShard[0].effectiveScore,
    `Owning Shard should increase effectiveScore (${withShard[0].effectiveScore} vs ${withoutShard[0].effectiveScore})`
  );
});

test('Wave 2 #5 compareAffixChoices: level4Cap warning on Ур.<4 and max-grade note on Ур.4', () => {
  const guide = ALL_GUIDES.windranger;
  const cappedAffix = guide.affixes.find((a) => a.maxGrade === 4 || a.level4Cap);
  assert.ok(cappedAffix, 'Windranger should have a level4Cap affix');

  const res = compareAffixChoices(guide, emptyLoadout(), [
    { affixId: cappedAffix.id, level: 2 },
    { affixId: cappedAffix.id, level: 4 },
  ]);

  assert.equal(res.length, 2);
  assert.equal(res[0].level, 4);
  assert.equal(res[0].verdict, 'BEST');
  assert.ok(
    res[0].reason.includes('Макс. грейд (Ур. 4) — Улучшалка не нужна'),
    `Expected max-grade note in reason, got: ${res[0].reason}`
  );
  assert.ok(!res[0].warnings.includes('Потолок грейда: Ур. 4'));

  assert.equal(res[1].level, 2);
  assert.ok(
    res[1].warnings.includes('Потолок грейда: Ур. 4'),
    `Expected level 4 cap warning on Ур.2, got: ${JSON.stringify(res[1].warnings)}`
  );
});

test('Wave 2 #5 compareAffixChoices: existing higher copy warning and key affix stacking note', () => {
  const guide = ALL_GUIDES.sniper;
  const archLoadout = { ...emptyLoadout(), souvenirs: [guide.archetypes[0].souvenirId] };
  const adv = computeHeroAdvisor(guide, archLoadout);
  const keyAffix = adv.recommendedAffixes.find((a) => a.score >= 80);
  assert.ok(keyAffix, 'Expected a key affix (score >= 80) on sniper');

  const res = compareAffixChoices(
    guide,
    { ...archLoadout, affixStacks: { [keyAffix.entry.id]: [4] } },
    [{ affixId: keyAffix.entry.id, level: 2 }]
  );
  assert.equal(res.length, 1);
  assert.ok(res[0].warnings.includes('Уже есть Ур.4'));
  assert.ok(res[0].reason.includes('Стакается с уже вставленной'));
});

test('Wave 2 #6 getOffPoolDiscountItems: zero overlap with craftable pool, zero relics/components, sorted A-Z across all 31 heroes', () => {
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const poolSet = new Set(getHeroCraftableItemIds(hero.id, guide));
    const offPool = getOffPoolDiscountItems(hero.id, guide);

    assert.ok(offPool.length > 0, `${hero.id}: expected non-empty off-pool discount items`);

    for (let i = 0; i < offPool.length; i++) {
      const item = offPool[i];
      assert.ok(!poolSet.has(item.id), `${hero.id}: off-pool item ${item.id} overlaps craftable pool`);
      assert.ok(!item.isRelic && item.category !== 'Реликвия', `${hero.id}: relic ${item.id} must not be in off-pool`);
      assert.notEqual(item.category, 'Компонент', `${hero.id}: base component ${item.id} must not be in off-pool`);
      if (i > 0) {
        assert.ok(
          offPool[i - 1].name.localeCompare(item.name) <= 0,
          `${hero.id}: off-pool list must be sorted alphabetically (${offPool[i - 1].name} vs ${item.name})`
        );
      }
    }
  }
});

test('Wave 2 #6 evaluateDiscountItem: exact -20% math, owned SKIP, and sensible TAKE/SITUATIONAL/SKIP verdicts', () => {
  const sniperGuide = ALL_GUIDES.sniper;
  const oracleGuide = ALL_GUIDES.oracle;

  assert.equal(evaluateDiscountItem(sniperGuide, emptyLoadout(), 'does-not-exist'), null);

  // Exact -20% discount math & TAKE on universal/carry off-pool item (e.g. black-king-bar or wind-waker)
  const bkbEval = evaluateDiscountItem(sniperGuide, emptyLoadout(), 'black-king-bar');
  assert.ok(bkbEval);
  assert.equal(bkbEval.discountCost, Math.round(ITEMS['black-king-bar'].cost * 0.8));
  assert.equal(bkbEval.savedGold, ITEMS['black-king-bar'].cost - bkbEval.discountCost);
  assert.equal(bkbEval.verdict, 'TAKE');
  assert.equal(bkbEval.verdictLabel, 'Брать выгодно');
  assert.ok(bkbEval.reason.length > 0);

  // Already owned -> SKIP (Уже в инвентаре)
  const ownedEval = evaluateDiscountItem(
    sniperGuide,
    { ...emptyLoadout(), items: ['black-king-bar'] },
    'black-king-bar'
  );
  assert.ok(ownedEval);
  assert.equal(ownedEval.verdict, 'SKIP');
  assert.equal(ownedEval.verdictLabel, 'Уже в инвентаре');

  // SITUATIONAL check (e.g. pipe on sniper)
  const pipeEval = evaluateDiscountItem(sniperGuide, emptyLoadout(), 'pipe');
  assert.ok(pipeEval);
  assert.equal(pipeEval.verdict, 'SITUATIONAL');
  assert.equal(pipeEval.verdictLabel, 'Ситуативно');
  assert.ok(pipeEval.reason.length > 0);

  // SKIP check: physical melee carry item (bfury) on pure support (oracle)
  const bfuryOnOracle = evaluateDiscountItem(oracleGuide, emptyLoadout(), 'bfury');
  assert.ok(bfuryOnOracle);
  assert.equal(bfuryOnOracle.verdict, 'SKIP');
  assert.equal(bfuryOnOracle.verdictLabel, 'Скипать');
  assert.ok(bfuryOnOracle.reason.length > 0);
});

test('Wave 4 #12 computeBossCheckpoint: auto-stage transitions (0->1, 2->2, 4->3) ignore aghanims-shard', () => {
  const guide = ALL_GUIDES.sniper;

  // 0 slots (even with Shard) -> Stage 1 warn
  const s1Warn = computeBossCheckpoint(guide, {
    ...emptyLoadout(),
    items: ['aghanims-shard'],
  });
  assert.equal(s1Warn.stage, 1);
  assert.equal(s1Warn.isAuto, true);
  assert.equal(s1Warn.bossLabel, 'Босс Р4');
  assert.equal(s1Warn.status, 'warn');

  // 1 slot -> Stage 1 ready
  const s1Ready = computeBossCheckpoint(guide, {
    ...emptyLoadout(),
    items: ['treads-of-ermacor'],
  });
  assert.equal(s1Ready.stage, 1);
  assert.equal(s1Ready.isAuto, true);
  assert.equal(s1Ready.status, 'ready');

  // 2 slots without save -> Stage 2 warn
  const s2Warn = computeBossCheckpoint(guide, {
    ...emptyLoadout(),
    items: ['treads-of-ermacor', 'mjollnir'],
  });
  assert.equal(s2Warn.stage, 2);
  assert.equal(s2Warn.isAuto, true);
  assert.equal(s2Warn.bossLabel, 'Босс Р9');
  assert.equal(s2Warn.status, 'warn');

  // 4 slots without save -> Stage 3 warn
  const s3Warn = computeBossCheckpoint(guide, {
    ...emptyLoadout(),
    items: ['treads-of-ermacor', 'mjollnir', 'greater-crit', 'ballista'],
  });
  assert.equal(s3Warn.stage, 3);
  assert.equal(s3Warn.isAuto, true);
  assert.equal(s3Warn.bossLabel, 'Финал Р14');
  assert.equal(s3Warn.status, 'warn');
});

test('Wave 4 #12 computeBossCheckpoint: manual stage override forces stage and sets isAuto=false', () => {
  const guide = ALL_GUIDES.sniper;
  const manualS3 = computeBossCheckpoint(guide, emptyLoadout(), 3);
  assert.equal(manualS3.stage, 3);
  assert.equal(manualS3.isAuto, false);
  assert.equal(manualS3.bossLabel, 'Финал Р14');
  assert.equal(manualS3.status, 'warn');
  assert.ok(manualS3.headline.includes('Кольяччи'));

  const manualS2Ready = computeBossCheckpoint(
    guide,
    { ...emptyLoadout(), items: ['satanic'] },
    2
  );
  assert.equal(manualS2Ready.stage, 2);
  assert.equal(manualS2Ready.isAuto, false);
  assert.equal(manualS2Ready.status, 'ready');
});

test('Wave 4 #12 computeBossCheckpoint: Stage 3 warns on invis without BKB (True Sight 3500)', () => {
  const guide = ALL_GUIDES.sniper;
  const invisWarn = computeBossCheckpoint(
    guide,
    {
      ...emptyLoadout(),
      items: ['treads-of-ermacor', 'mjollnir', 'greater-crit', 'glimmer-cape'],
    },
    'auto'
  );
  assert.equal(invisWarn.stage, 3);
  assert.equal(invisWarn.status, 'warn');
  assert.ok(invisWarn.headline.includes('True Sight 3500'));

  const silverEdgeWarn = computeBossCheckpoint(
    guide,
    { ...emptyLoadout(), items: ['silver-edge'] },
    3
  );
  assert.equal(silverEdgeWarn.stage, 3);
  assert.equal(silverEdgeWarn.status, 'warn');
  assert.ok(silverEdgeWarn.headline.includes('True Sight 3500'));
});

test('Wave 4 #12 computeBossCheckpoint: Stage 3 is ready when BKB or Satanic is owned', () => {
  const guide = ALL_GUIDES.sniper;
  const withBkbAndInvis = computeBossCheckpoint(
    guide,
    {
      ...emptyLoadout(),
      items: ['treads-of-ermacor', 'mjollnir', 'glimmer-cape', 'black-king-bar'],
    },
    'auto'
  );
  assert.equal(withBkbAndInvis.stage, 3);
  assert.equal(withBkbAndInvis.status, 'ready');
  assert.ok(withBkbAndInvis.headline.includes('Кольяччи'));

  const withSatanic = computeBossCheckpoint(
    guide,
    {
      ...emptyLoadout(),
      items: ['treads-of-ermacor', 'mjollnir', 'greater-crit', 'satanic'],
    },
    'auto'
  );
  assert.equal(withSatanic.stage, 3);
  assert.equal(withSatanic.status, 'ready');
});

test('R4: evaluateDiscountItem rejects Battle Fury (bfury) as SKIP on ranged carries', () => {
  const rangedCarries = [
    'sniper',
    'windranger',
    'snapfire',
    'muerta',
    'gyrocopter',
    'mirana',
    'arc_warden',
  ];
  for (const heroId of rangedCarries) {
    const ev = evaluateDiscountItem(ALL_GUIDES[heroId], emptyLoadout(), 'bfury');
    assert.ok(ev, `Expected evaluation for ${heroId} bfury`);
    assert.equal(ev.verdict, 'SKIP', `${heroId}: ranged carry must SKIP -20% bfury`);
    assert.equal(ev.verdictLabel, 'Скипать');
  }

  // Melee carry (e.g. marci) still evaluates bfury favorably
  const marciBfury = evaluateDiscountItem(ALL_GUIDES.marci, emptyLoadout(), 'bfury');
  assert.ok(marciBfury);
  assert.equal(marciBfury.verdict, 'TAKE');
});

test('R4: no duplicate or 2nd boot recommended once an upgraded boot or upgraded base boot is owned (31/31 heroes)', () => {
  const BASE_BOOT_IDS = ['power-treads', 'phase-boots', 'arcane-boots', 'tranquil-boots'];

  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const pool = new Set(getHeroCraftableItemIds(hero.id, guide));

    for (const ub of UPGRADED_BOOT_IDS) {
      if (!pool.has(ub)) continue;
      const res = computeHeroAdvisor(guide, {
        ...emptyLoadout(),
        items: [ub],
      });
      const extraBoots = res.recommendedItems.filter(
        (r) => ITEMS[r.entry.id]?.category === 'Обувь' || UPGRADED_BOOT_IDS.includes(r.entry.id)
      );
      assert.deepEqual(
        extraBoots.map((r) => r.entry.id),
        [],
        `${hero.id}: owning ${ub} must not recommend 2nd boot`
      );
    }

    for (const bb of BASE_BOOT_IDS) {
      if (!pool.has(bb)) continue;
      const res = computeHeroAdvisor(guide, {
        ...emptyLoadout(),
        items: [bb],
      });
      const extraBaseBoots = res.recommendedItems.filter((r) =>
        BASE_BOOT_IDS.includes(r.entry.id)
      );
      assert.deepEqual(
        extraBaseBoots.map((r) => r.entry.id),
        [],
        `${hero.id}: owning ${bb} must exclude unrelated base boots`
      );
    }
  }
});

test('R4: base-boot continuity across Mars/Axe/Venomancer/CM/Techies/Void Spirit/KOTL and all 31 heroes', () => {
  const bootOf = (heroId, items = []) =>
    computeHeroAdvisor(ALL_GUIDES[heroId], {
      ...emptyLoadout(),
      items,
    }).recommendedItems[0].entry.id;

  // Phase Boots -> Sabatons / Slippers
  assert.equal(bootOf('mars', ['phase-boots']), 'berserkers-sabatons');
  assert.equal(bootOf('axe', ['phase-boots']), 'berserkers-sabatons');
  assert.equal(bootOf('venomancer', ['phase-boots']), 'slippers-of-the-abyss');
  assert.equal(bootOf('lina', ['phase-boots']), 'slippers-of-the-abyss');

  // Arcane Boots -> Guardian Greaves
  assert.equal(bootOf('crystal_maiden', ['arcane-boots']), 'guardian-greaves');
  assert.equal(bootOf('techies', ['arcane-boots']), 'guardian-greaves');
  assert.equal(bootOf('void_spirit', ['arcane-boots']), 'guardian-greaves');

  // Tranquil Boots -> Boots of Bearing
  assert.equal(bootOf('crystal_maiden', ['tranquil-boots']), 'boots-of-bearing');
  assert.equal(bootOf('keeper_of_the_light', ['tranquil-boots']), 'boots-of-bearing');
  assert.equal(bootOf('venomancer', ['tranquil-boots']), 'boots-of-bearing');

  // Full 31-hero sweep for all 4 base boots in craftable pool
  const BASE_EXPECTATIONS = {
    'power-treads': ['treads-of-ermacor'],
    'phase-boots': ['berserkers-sabatons', 'slippers-of-the-abyss'],
    'arcane-boots': ['guardian-greaves'],
    'tranquil-boots': ['boots-of-bearing'],
  };
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const pool = new Set(getHeroCraftableItemIds(hero.id, guide));
    for (const [bb, expected] of Object.entries(BASE_EXPECTATIONS)) {
      if (!pool.has(bb)) continue;
      if (!expected.some((up) => pool.has(up))) continue;
      const got = bootOf(hero.id, [bb]);
      assert.ok(
        expected.includes(got),
        `${hero.id} with ${bb}: expected ${expected.join('/')}, got ${got}`
      );
    }
  }
});

test('R4: dynamic boot build profile reacts to ownedItems & expensive partial components scale up to +14', () => {
  // Lina / Invoker Plan B dynamically shifts between spell and attack ownedItems
  const linaSpell = computeHeroAdvisor(ALL_GUIDES.lina, {
    ...emptyLoadout(),
    souvenirs: ['shopkeepers-favor'],
    items: ['kaya', 'ethereal-blade', 'octarine-core'],
  });
  assert.equal(linaSpell.recommendedItems[0].entry.id, 'force-boots');

  const linaAttack = computeHeroAdvisor(ALL_GUIDES.lina, {
    ...emptyLoadout(),
    souvenirs: ['shopkeepers-favor'],
    items: ['greater-crit', 'mjollnir', 'butterfly'],
  });
  assert.equal(linaAttack.recommendedItems[0].entry.id, 'treads-of-ermacor');

  const invokerSpell = computeHeroAdvisor(ALL_GUIDES.invoker, {
    ...emptyLoadout(),
    souvenirs: ['shopkeepers-favor'],
    items: ['kaya', 'ethereal-blade', 'octarine-core', 'crellas-crozier'],
  });
  assert.equal(invokerSpell.recommendedItems[0].entry.id, 'force-boots');

  const invokerAttack = computeHeroAdvisor(ALL_GUIDES.invoker, {
    ...emptyLoadout(),
    souvenirs: ['shopkeepers-favor'],
    items: ['greater-crit', 'mjollnir', 'butterfly', 'falcon-blade'],
  });
  assert.equal(invokerAttack.recommendedItems[0].entry.id, 'treads-of-ermacor');

  // Expensive partial component (Kaya 2000g) boosts Yasha and Kaya / Kaya and Sange beyond old +7 cap
  const sbBase = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['shopkeepers-favor'],
  });
  const sbBaseYnK = sbBase.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya');
  const sbWithKaya = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['shopkeepers-favor'],
    items: ['kaya', 'sange-and-yasha', 'ultimate-scepter'],
    components: { 'Wind Lace': 1 },
  });
  const sbBoostedYnK = sbWithKaya.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya');
  const sbBoostedKnS = sbWithKaya.recommendedItems.find((r) => r.entry.id === 'kaya-and-sange');
  assert.ok(sbBaseYnK && sbBoostedYnK && sbBoostedKnS);
  assert.ok(sbBoostedYnK.componentBonus >= 8 && sbBoostedYnK.componentBonus <= 14);
  assert.ok(sbBoostedKnS.componentBonus >= 8 && sbBoostedKnS.componentBonus <= 14);
  assert.ok(sbBoostedYnK.score > sbBaseYnK.score + 7);
});

test('R4: computeBossCheckpoint warns on trickster-cloak without BKB and accepts minotaur-horn / wand-of-the-brine', () => {
  const guide = ALL_GUIDES.sniper;
  const cloakWarn = computeBossCheckpoint(
    guide,
    {
      ...emptyLoadout(),
      items: ['treads-of-ermacor', 'mjollnir', 'greater-crit', 'trickster-cloak'],
    },
    3
  );
  assert.equal(cloakWarn.status, 'warn');
  assert.ok(cloakWarn.headline.includes('True Sight 3500'));

  const cloakWithBkb = computeBossCheckpoint(
    guide,
    {
      ...emptyLoadout(),
      items: ['treads-of-ermacor', 'mjollnir', 'trickster-cloak', 'black-king-bar'],
    },
    3
  );
  assert.equal(cloakWithBkb.status, 'ready');

  for (const saveId of ['minotaur-horn', 'wand-of-the-brine']) {
    const s2 = computeBossCheckpoint(guide, { ...emptyLoadout(), items: [saveId] }, 2);
    assert.equal(s2.status, 'ready', `${saveId} should satisfy Stage 2 save`);
    const s3 = computeBossCheckpoint(guide, { ...emptyLoadout(), items: [saveId] }, 3);
    assert.equal(s3.status, 'ready', `${saveId} should satisfy Stage 3 heavy save`);
  }

  // Spirit Breaker guide text uses Sabatons of Mordiggian instead of Berserker's Sabatons
  assert.ok(ALL_GUIDES.spirit_breaker.firstShopTip.includes('Sabatons of Mordiggian'));
  assert.ok(!ALL_GUIDES.spirit_breaker.firstShopTip.includes("Berserker's Sabatons"));
});

test('Gate 2 regression: base-boot continuity holds under active archetypes (Snapfire spread-shooter, Dawnbreaker solar-battery)', () => {
  const isBootRec = (r) =>
    UPGRADED_BOOT_IDS.includes(r.entry.id) || ITEMS[r.entry.id]?.category === 'Обувь';

  const snapBoot = computeHeroAdvisor(ALL_GUIDES.snapfire, {
    ...emptyLoadout(),
    souvenirs: ['spread-shooter'],
    items: ['phase-boots'],
  }).recommendedItems.find(isBootRec)?.entry.id;
  assert.equal(snapBoot, 'slippers-of-the-abyss');

  for (const dawnSouvenir of ['solar-battery', 'sunward-armor']) {
    const dawnBoot = computeHeroAdvisor(ALL_GUIDES.dawnbreaker, {
      ...emptyLoadout(),
      souvenirs: [dawnSouvenir],
      items: ['arcane-boots'],
    }).recommendedItems.find(isBootRec)?.entry.id;
    assert.equal(dawnBoot, 'guardian-greaves', `dawnbreaker:${dawnSouvenir} + arcane-boots`);
  }

  // Full 31 heroes x archetypes x base boots continuity sweep
  const BASE_EXPECTATIONS = {
    'power-treads': ['treads-of-ermacor'],
    'phase-boots': ['berserkers-sabatons', 'slippers-of-the-abyss'],
    'arcane-boots': ['guardian-greaves'],
    'tranquil-boots': ['boots-of-bearing'],
  };
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const pool = new Set(getHeroCraftableItemIds(hero.id, guide));
    for (const arch of guide.archetypes) {
      for (const [bb, expected] of Object.entries(BASE_EXPECTATIONS)) {
        if (!pool.has(bb) || !expected.some((up) => pool.has(up))) continue;
        const res = computeHeroAdvisor(guide, {
          ...emptyLoadout(),
          souvenirs: [arch.souvenirId],
          items: [bb],
        });
        const got = res.recommendedItems.find(isBootRec)?.entry.id;
        assert.ok(
          expected.includes(got),
          `${hero.id}:${arch.souvenirId} + ${bb}: expected ${expected.join('/')}, got ${got}`
        );
        assert.ok(res.recommendedItems[0].score <= 100);
        if (res.recommendedItems.length > 1) {
          assert.ok(res.recommendedItems[0].score >= res.recommendedItems[1].score);
        }
      }
    }
  }
});

test('Gate 2 regression: ranged-only discount items (hurricane-pike) are SKIP for melee carries', () => {
  for (const meleeHero of ['kez', 'marci', 'ursa', 'legion_commander', 'mars', 'axe']) {
    for (const rangedItem of ['hurricane-pike', 'specialists-array', 'enchanted-quiver']) {
      const ev = evaluateDiscountItem(ALL_GUIDES[meleeHero], emptyLoadout(), rangedItem);
      assert.ok(ev, `Expected evaluation for ${meleeHero} ${rangedItem}`);
      assert.equal(ev.verdict, 'SKIP', `${meleeHero}: melee hero must SKIP -20% ${rangedItem}`);
      assert.equal(ev.verdictLabel, 'Скипать');
    }
  }

  // Hybrid hero (troll_warlord) is not blocked by melee-only guard
  const trollPike = evaluateDiscountItem(ALL_GUIDES.troll_warlord, emptyLoadout(), 'hurricane-pike');
  assert.ok(trollPike);
  assert.notEqual(trollPike.verdict, 'SKIP');
});

test('M3: cursedAffixes (C001-C011) recalculate item, souvenir, and affix scores cleanly', () => {
  const sbGuide = ALL_GUIDES.spirit_breaker;
  const baseSb = computeHeroAdvisor(sbGuide, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
  });

  // C001 (-4 MS) boosts MS items (yasha-and-kaya / sange-and-yasha) and MS affixes (sb_a370)
  const withC001 = computeHeroAdvisor(sbGuide, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
    cursedAffixes: { C001: 2 },
  });
  const baseYnK = baseSb.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya');
  const c1YnK = withC001.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya');
  assert.ok(baseYnK && c1YnK && c1YnK.score > baseYnK.score);
  assert.ok(c1YnK.reason.includes('компенсирует штраф скорости'));

  const baseMsAffix = baseSb.recommendedAffixes.find((a) => a.entry.id === 'sb_a370');
  const c1MsAffix = withC001.recommendedAffixes.find((a) => a.entry.id === 'sb_a370');
  assert.ok(baseMsAffix && c1MsAffix && c1MsAffix.score > baseMsAffix.score);

  // Removing C001 restores exact baseline scores
  const afterRemove = computeHeroAdvisor(sbGuide, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
    cursedAffixes: {},
  });
  assert.equal(
    afterRemove.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya')?.score,
    baseYnK.score
  );

  // C002/C004 (-damage / -AS) boost attack items & attack affixes on carries
  const sniperBase = computeHeroAdvisor(ALL_GUIDES.sniper, emptyLoadout());
  const sniperAttackCursed = computeHeroAdvisor(ALL_GUIDES.sniper, {
    ...emptyLoadout(),
    cursedAffixes: { C002: 2, C004: 2 },
  });
  assert.ok(
    sniperAttackCursed.recommendedItems.find((r) => r.entry.id === 'mjollnir').score >
      sniperBase.recommendedItems.find((r) => r.entry.id === 'mjollnir').score
  );

  // C003 (-1% spell amp) boosts spell items & spell affixes
  const cmBase = computeHeroAdvisor(ALL_GUIDES.crystal_maiden, emptyLoadout());
  const cmC003 = computeHeroAdvisor(ALL_GUIDES.crystal_maiden, {
    ...emptyLoadout(),
    cursedAffixes: { C003: 3 },
  });
  assert.ok(
    cmC003.recommendedItems.find((r) => r.entry.id === 'timeless-relic').score >
      cmBase.recommendedItems.find((r) => r.entry.id === 'timeless-relic').score
  );

  // C005 (-30 HP) boosts HP/barrier items AND legal defensive souvenirs (veil-of-avernus)
  const lcBase = computeHeroAdvisor(ALL_GUIDES.legion_commander, emptyLoadout());
  const lcC005 = computeHeroAdvisor(ALL_GUIDES.legion_commander, {
    ...emptyLoadout(),
    cursedAffixes: { C005: 2 },
  });
  assert.ok(
    lcC005.recommendedItems.find((r) => r.entry.id === 'black-king-bar').score >
      lcBase.recommendedItems.find((r) => r.entry.id === 'black-king-bar').score
  );
  assert.ok(
    lcC005.souvenirScores['veil-of-avernus'].score >
      lcBase.souvenirScores['veil-of-avernus'].score
  );
  assert.ok(
    lcC005.recommendedAffixes.find((a) => a.entry.id === 'lc_q_barrier').score >
      lcBase.recommendedAffixes.find((a) => a.entry.id === 'lc_q_barrier').score
  );

  // C006 (-30 mana) boosts mana items & mana affixes
  const cmC006 = computeHeroAdvisor(ALL_GUIDES.crystal_maiden, {
    ...emptyLoadout(),
    cursedAffixes: { C006: 2 },
  });
  assert.ok(
    cmC006.recommendedItems.find((r) => r.entry.id === 'octarine-core').score >
      cmBase.recommendedItems.find((r) => r.entry.id === 'octarine-core').score
  );
  assert.ok(
    cmC006.recommendedAffixes.find((a) => a.entry.id === 'cm_a401').score >
      cmBase.recommendedAffixes.find((a) => a.entry.id === 'cm_a401').score
  );

  // C008-C011 attribute curses boost attribute items (skadi, apex, sange-and-yasha)
  const gyroBase = computeHeroAdvisor(ALL_GUIDES.gyrocopter, emptyLoadout());
  const gyroAttrCursed = computeHeroAdvisor(ALL_GUIDES.gyrocopter, {
    ...emptyLoadout(),
    cursedAffixes: { C008: 1, C009: 1, C010: 1, C011: 1 },
  });
  assert.ok(
    gyroAttrCursed.recommendedItems.find((r) => r.entry.id === 'skadi').score >
      gyroBase.recommendedItems.find((r) => r.entry.id === 'skadi').score
  );
  assert.ok(
    gyroAttrCursed.recommendedItems.find((r) => r.entry.id === 'apex').score >
      gyroBase.recommendedItems.find((r) => r.entry.id === 'apex').score
  );
});

test('M3: npcAffixes (N001-N020, incl. N020, N015, N002, N016, N017) shift item, souvenir, and affix priorities + metrics', () => {
  // N020 (Glass Cannon: +10% dmg dealt / +10% dmg taken) boosts survival items, barrier souvenirs, and defensive affixes
  const sbBase = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
  });
  const sbN020 = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
    npcAffixes: ['N020'],
  });
  assert.ok(
    sbN020.recommendedItems.find((r) => r.entry.id === 'black-king-bar').score >
      sbBase.recommendedItems.find((r) => r.entry.id === 'black-king-bar').score
  );
  assert.ok(
    sbN020.souvenirScores['veil-of-avernus'].score >
      sbBase.souvenirScores['veil-of-avernus'].score
  );
  assert.ok(
    sbN020.recommendedAffixes.find((a) => a.entry.id === 'sb_a374').score >
      sbBase.recommendedAffixes.find((a) => a.entry.id === 'sb_a374').score
  );

  // N015 (Hexed Bargain: -10% shop prices; -15% max mana) boosts mana items, late slots, and surfaces Лавка: −10%
  const sbN015 = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
    npcAffixes: ['N015'],
  });
  assert.ok(
    sbN015.recommendedItems.find((r) => r.entry.id === 'octarine-core').score >
      sbBase.recommendedItems.find((r) => r.entry.id === 'octarine-core').score
  );
  assert.ok(
    sbN015.recommendedAffixes.find((a) => a.entry.id === 'sb_a368').score >
      sbBase.recommendedAffixes.find((a) => a.entry.id === 'sb_a368').score
  );
  assert.ok(sbN015.metrics.some((m) => m.label === 'Лавка' && m.value === '−10%'));

  // C007 (+1% shop tax) alone and combined with N015
  const sbC007 = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    cursedAffixes: { C007: 3 },
  });
  assert.ok(sbC007.metrics.some((m) => m.label === 'Лавка' && m.value === '+3%'));

  const sbBothShop = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    cursedAffixes: { C007: 3 },
    npcAffixes: ['N015'],
  });
  const shopMetric = sbBothShop.metrics.find((m) => m.label === 'Лавка');
  assert.ok(shopMetric && shopMetric.value.includes('−7%') && shopMetric.value.includes('налог +3%'));

  // N002 (Keeno CDR +9% / -30 radius) boosts range items (hurricane-pike, gungir) & radius affixes + proc souvenirs
  const snapBase = computeHeroAdvisor(ALL_GUIDES.snapfire, emptyLoadout());
  const snapN002 = computeHeroAdvisor(ALL_GUIDES.snapfire, {
    ...emptyLoadout(),
    npcAffixes: ['N002'],
  });
  assert.ok(
    snapN002.recommendedItems.find((r) => r.entry.id === 'gungir').score >
      snapBase.recommendedItems.find((r) => r.entry.id === 'gungir').score
  );
  assert.ok(
    snapN002.recommendedAffixes.find((a) => a.entry.id === 'A021').score >
      snapBase.recommendedAffixes.find((a) => a.entry.id === 'A021').score
  );
  assert.ok(
    snapN002.souvenirScores.sugarsnaps.score > snapBase.souvenirScores.sugarsnaps.score
  );

  // N001 (Keeno +65 radius / +8% CD) boosts CDR items (octarine-core) & CD affixes
  const gyroBase = computeHeroAdvisor(ALL_GUIDES.gyrocopter, emptyLoadout());
  const gyroN001 = computeHeroAdvisor(ALL_GUIDES.gyrocopter, {
    ...emptyLoadout(),
    npcAffixes: ['N001'],
  });
  assert.ok(
    gyroN001.recommendedItems.find((r) => r.entry.id === 'octarine-core').score >
      gyroBase.recommendedItems.find((r) => r.entry.id === 'octarine-core').score
  );
  assert.ok(
    gyroN001.recommendedAffixes.find((a) => a.entry.id === 'gy_a251').score >
      gyroBase.recommendedAffixes.find((a) => a.entry.id === 'gy_a251').score
  );

  // N016 (Grow: +25% max HP; -25 MS) boosts MS items, HP-scaling items, and MS affixes
  const sbN016 = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
    npcAffixes: ['N016'],
  });
  assert.ok(
    sbN016.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya').score >
      sbBase.recommendedItems.find((r) => r.entry.id === 'yasha-and-kaya').score
  );
  assert.ok(
    sbN016.recommendedItems.find((r) => r.entry.id === 'giants-ring').score >
      sbBase.recommendedItems.find((r) => r.entry.id === 'giants-ring').score
  );
  assert.ok(
    sbN016.recommendedAffixes.find((a) => a.entry.id === 'sb_a370').score >
      sbBase.recommendedAffixes.find((a) => a.entry.id === 'sb_a370').score
  );

  // N017 (Shrink: +65 MS; -15% max HP) boosts HP/barrier items and Greater Bash synergies on Spirit Breaker
  const sbN017 = computeHeroAdvisor(ALL_GUIDES.spirit_breaker, {
    ...emptyLoadout(),
    souvenirs: ['frenzied-whistle'],
    npcAffixes: ['N017'],
  });
  assert.ok(
    sbN017.recommendedItems.find((r) => r.entry.id === 'black-king-bar').score >
      sbBase.recommendedItems.find((r) => r.entry.id === 'black-king-bar').score
  );
  assert.ok(
    sbN017.recommendedItems.find((r) => r.entry.id === 'octarine-core').score >
      sbBase.recommendedItems.find((r) => r.entry.id === 'octarine-core').score
  );
});

test('M3: evaluateBestUpgradedBoot accounts for N016/C001 (MS need) and N015/C006 (mana need)', () => {
  // Crystal Maiden with N016 (-25 MS) + C001 (-4 MS) prefers force-boots (+115 MS) over treads/greaves
  const cmGuide = ALL_GUIDES.crystal_maiden;
  const cmBootMs = evaluateBestUpgradedBoot(
    cmGuide,
    [cmGuide.archetypes[0]],
    {},
    new Set(),
    {
      ruleMode: 'active',
      cursedAffixes: { C001: 2 },
      npcAffixes: ['N016'],
    }
  );
  assert.equal(cmBootMs.bootId, 'force-boots');

  // Crystal Maiden with N015 (-15% max mana) + C006 (-30 mana) on default Plan B shifts toward guardian-greaves / force-boots
  const cmBootMana = evaluateBestUpgradedBoot(
    cmGuide,
    [cmGuide.planB],
    {},
    new Set(),
    {
      ruleMode: 'planB',
      cursedAffixes: { C006: 3 },
      npcAffixes: ['N015'],
    }
  );
  assert.ok(
    cmBootMana.bootId === 'guardian-greaves' || cmBootMana.bootId === 'force-boots',
    `Expected mana-sustaining boot under N015+C006, got ${cmBootMana.bootId}`
  );

  // Crystal Maiden with N015 + C006 picks mana-sustaining boot and includes mana note in reason
  const cmRes = computeHeroAdvisor(cmGuide, {
    ...emptyLoadout(),
    cursedAffixes: { C006: 2 },
    npcAffixes: ['N015'],
  });
  const cmPinned = cmRes.recommendedItems[0];
  assert.equal(cmPinned.isPinnedBoot, true);
  assert.ok(
    cmPinned.entry.id === 'force-boots' || cmPinned.entry.id === 'guardian-greaves',
    `Expected force-boots or guardian-greaves, got ${cmPinned.entry.id}`
  );
  assert.ok(
    cmPinned.reason.includes('нехватку маны') || cmPinned.reason.includes('маны'),
    `Expected mana compensation note in boot reason, got: ${cmPinned.reason}`
  );
});

test('M3: purifierAdvice visibility, build 7041 constants, and HIGH/MEDIUM/LOW target prioritization', () => {
  const sbGuide = ALL_GUIDES.spirit_breaker;
  const cmGuide = ALL_GUIDES.crystal_maiden;

  // 1. Zero curses -> show === false (even when N015/N020 guest affixes are present!)
  const noCurses = computeHeroAdvisor(sbGuide, {
    ...emptyLoadout(),
    npcAffixes: ['N015', 'N020'],
  });
  assert.equal(noCurses.purifierAdvice.show, false);
  assert.equal(noCurses.purifierAdvice.cursedCount, 0);
  assert.equal(noCurses.purifierAdvice.shopCost, 625);
  assert.equal(noCurses.purifierAdvice.discountCost, 500);
  assert.equal(noCurses.purifierAdvice.pogoCount, 2);
  assert.deepEqual(noCurses.purifierAdvice.targets, []);
  assert.ok(noCurses.purifierAdvice.explanation.includes('древние примочки гостей'));

  // 2. Active curses -> show === true, accurate costs, HIGH vs LOW ranking
  const mixedCurses = computeHeroAdvisor(sbGuide, {
    ...emptyLoadout(),
    items: ['slippers-of-the-abyss', 'octarine-core', 'black-king-bar', 'shivas-guard'], // 4 slots -> late game
    cursedAffixes: { C008: 1, C006: 1, C007: 1 },
    npcAffixes: ['N015'],
  });
  const pa = mixedCurses.purifierAdvice;
  assert.equal(pa.show, true);
  assert.equal(pa.cursedCount, 3);
  assert.equal(pa.shopCost, 625);
  assert.equal(pa.discountCost, 500);
  assert.equal(pa.pogoCount, 2);
  assert.equal(pa.verdict, 'BUY_NOW');

  const tC008 = pa.targets.find((t) => t.id === 'C008');
  const tC006 = pa.targets.find((t) => t.id === 'C006');
  const tC007 = pa.targets.find((t) => t.id === 'C007');
  assert.equal(tC008?.priority, 'HIGH');
  assert.equal(tC006?.priority, 'HIGH');
  assert.equal(tC007?.priority, 'LOW');
  assert.ok(pa.targets.indexOf(tC007) > pa.targets.indexOf(tC008));
  assert.ok(pa.targets.indexOf(tC007) > pa.targets.indexOf(tC006));

  // 3. Only late-game C007 -> OPTIONAL_OR_SKIP with LOW target
  const onlyLateC007 = computePurifierAdvice(cmGuide, {
    ...emptyLoadout(),
    items: ['force-boots', 'octarine-core', 'shivas-guard', 'black-king-bar'],
    cursedAffixes: { C007: 1 },
  });
  assert.equal(onlyLateC007.show, true);
  assert.equal(onlyLateC007.verdict, 'OPTIONAL_OR_SKIP');
  assert.equal(onlyLateC007.targets[0].id, 'C007');
  assert.equal(onlyLateC007.targets[0].priority, 'LOW');

  // 4. C005 + N017 (Shrink) -> HIGH; C001 + N016 (Grow) -> HIGH
  const c5Shrink = computePurifierAdvice(sbGuide, {
    ...emptyLoadout(),
    cursedAffixes: { C005: 1 },
    npcAffixes: ['N017'],
  });
  assert.equal(c5Shrink.targets[0].priority, 'HIGH');
  assert.equal(c5Shrink.verdict, 'BUY_NOW');

  const c1Grow = computePurifierAdvice(cmGuide, {
    ...emptyLoadout(),
    cursedAffixes: { C001: 1 },
    npcAffixes: ['N016'],
  });
  assert.equal(c1Grow.targets[0].priority, 'HIGH');
  assert.equal(c1Grow.verdict, 'BUY_NOW');
});

test('M3: preserves shop-pool isolation (V03/V04) and backward compatibility with legacy cursed/npc formats', () => {
  // Pool isolation across all 31 heroes even with heavy cursed + NPC affixes
  for (const hero of HEROES) {
    const guide = ALL_GUIDES[hero.id];
    const craftableSet = new Set(getHeroCraftableItemIds(hero.id, guide));
    const res = computeHeroAdvisor(guide, {
      ...emptyLoadout(),
      cursedAffixes: {
        C001: 1, C002: 1, C003: 1, C004: 1, C005: 1,
        C006: 1, C007: 1, C008: 1, C009: 1, C010: 1, C011: 1,
      },
      npcAffixes: ['N001', 'N002', 'N015', 'N016', 'N017', 'N019', 'N020'],
    });
    for (const rec of res.recommendedItems) {
      assert.ok(
        craftableSet.has(rec.entry.id),
        `${hero.id}: off-pool item ${rec.entry.id} leaked into recommendedItems`
      );
      assert.ok(rec.score >= 1 && rec.score <= 100);
    }
    assert.equal(res.purifierAdvice.show, true);
    assert.equal(res.purifierAdvice.cursedCount, 11);
  }

  // Backward compatibility: legacy { cursed: 3 } and legacy string npcAffixes
  const legacyRes = computeHeroAdvisor(ALL_GUIDES.sniper, {
    ...emptyLoadout(),
    cursedAffixes: { cursed: 3 },
    npcAffixes: ['Сделка гостя (Ур. 5)'],
  });
  assert.equal(legacyRes.purifierAdvice.show, true);
  assert.equal(legacyRes.purifierAdvice.cursedCount, 3);
  assert.equal(legacyRes.purifierAdvice.targets.length, 1);
  assert.equal(legacyRes.purifierAdvice.targets[0].id, 'cursed');
  assert.equal(legacyRes.purifierAdvice.targets[0].priority, 'HIGH');
  assert.ok(legacyRes.metrics.some((m) => m.label === 'Жуткие' && m.value === '3 шт.'));
  assert.ok(legacyRes.metrics.some((m) => m.label === 'Гости' && m.value === '1 шт.'));
});

const INTERNAL_CODE_RE = /\b(?:C0(?:0[1-9]|1[01])|N0(?:0[1-9]|1\d|20)|I00[1-6]|S\d{3,}|A\d{3,}|NPC_UNKNOWN)\b/;

test('M4: all 11 CURSED_AFFIXES attached values & formatting across levels 1..4 without internal codes', () => {
  assert.equal(CURSED_AFFIXES.length, 11);

  const expectedById = {
    C001: { unitName: 'Скорость передвижения', values: ['−4', '−8', '−12', '−16'] },
    C002: { unitName: 'Урон', values: ['−5', '−10', '−15', '−20'] },
    C003: { unitName: 'Усиление заклинаний', values: ['−1%', '−2%', '−3%', '−4%'] },
    C004: { unitName: 'Скорость атаки', values: ['−5', '−10', '−15', '−20'] },
    C005: { unitName: 'Здоровье', values: ['−30', '−60', '−90', '−120'] },
    C006: { unitName: 'Мана', values: ['−30', '−60', '−90', '−120'] },
    C007: { unitName: 'Цены в лавке', values: ['+1%', '+2%', '+3%', '+4%'] },
    C008: { unitName: 'Сила', values: ['−3', '−6', '−9', '−12'] },
    C009: { unitName: 'Ловкость', values: ['−3', '−6', '−9', '−12'] },
    C010: { unitName: 'Интеллект', values: ['−3', '−6', '−9', '−12'] },
    C011: { unitName: 'Все атрибуты', values: ['−2', '−4', '−6', '−8'] },
  };

  for (const entry of CURSED_AFFIXES) {
    const spec = expectedById[entry.id];
    assert.ok(spec, `Unexpected cursed affix id ${entry.id}`);
    assert.equal(entry.unitName, spec.unitName);
    assert.deepEqual(entry.attachedValues, spec.values);

    for (let lv = 1; lv <= 4; lv++) {
      const val = getCursedAffixAttachedValue(entry.id, lv);
      const formatted = formatCursedAffixAttached(entry.id, lv);
      assert.equal(val, spec.values[lv - 1], `${entry.id} lv${lv} value`);
      assert.equal(formatted, `${spec.unitName}: ${spec.values[lv - 1]}`, `${entry.id} lv${lv} formatted`);
      assert.equal(INTERNAL_CODE_RE.test(val), false, `${entry.id} lv${lv} value must not contain internal code`);
      assert.equal(INTERNAL_CODE_RE.test(formatted), false, `${entry.id} lv${lv} formatted must not contain internal code`);
    }
  }

  // Exact screenshot-verified spot checks
  assert.equal(formatCursedAffixAttached('C008', 1), 'Сила: −3');
  assert.equal(formatCursedAffixAttached('C008', 2), 'Сила: −6');
  assert.equal(formatCursedAffixAttached('C009', 1), 'Ловкость: −3');
  assert.equal(formatCursedAffixAttached('C009', 3), 'Ловкость: −9');
  assert.equal(formatCursedAffixAttached('C010', 1), 'Интеллект: −3');
  assert.equal(formatCursedAffixAttached('C010', 3), 'Интеллект: −9');
  assert.equal(formatCursedAffixAttached('C002', 1), 'Урон: −5');
  assert.equal(formatCursedAffixAttached('C002', 3), 'Урон: −15');
  assert.equal(formatCursedAffixAttached('C004', 2), 'Скорость атаки: −10');
  assert.equal(formatCursedAffixAttached('C004', 4), 'Скорость атаки: −20');
  assert.equal(formatCursedAffixAttached('C006', 1), 'Мана: −30');
  assert.equal(formatCursedAffixAttached('C006', 2), 'Мана: −60');
  assert.equal(formatCursedAffixAttached('C007', 2), 'Цены в лавке: +2%');
  assert.equal(formatCursedAffixAttached('C007', 3), 'Цены в лавке: +3%');
  assert.equal(formatCursedAffixAttached('C011', 2), 'Все атрибуты: −4');

  // Legacy 'cursed' fallback
  assert.equal(getCursedAffixAttachedValue('cursed', 2), '');
  assert.equal(formatCursedAffixAttached('cursed', 2), 'Жуткая примочка');
});

test('M4: pure loadout helpers keep attachedCursedAffixes aligned across add, set, remove, and upgrade', () => {
  let lo = emptyLoadout();

  // Add copy 0 without curse, copy 1 with C008@2, copy 2 with C002@3
  lo = addAffixCopyToLoadout(lo, 'sb_a376', 2);
  assert.deepEqual(lo.affixStacks, { sb_a376: [2] });
  assert.equal(lo.attachedCursedAffixes, undefined);

  lo = addAffixCopyToLoadout(lo, 'sb_a376', 3, { id: 'C008', level: 2 });
  assert.deepEqual(lo.affixStacks, { sb_a376: [2, 3] });
  assert.deepEqual(lo.attachedCursedAffixes, { sb_a376: [null, { id: 'C008', level: 2 }] });

  lo = addAffixCopyToLoadout(lo, 'sb_a376', 4, { id: 'C002', level: 3 });
  assert.deepEqual(lo.affixStacks, { sb_a376: [2, 3, 4] });
  assert.deepEqual(lo.attachedCursedAffixes, {
    sb_a376: [null, { id: 'C008', level: 2 }, { id: 'C002', level: 3 }],
  });

  // setAttachedCursedAffix sets copy 0, then clears copy 1 without shifting copy 2
  lo = setAttachedCursedAffix(lo, 'sb_a376', 0, { id: 'C001', level: 1 });
  assert.deepEqual(lo.attachedCursedAffixes, {
    sb_a376: [{ id: 'C001', level: 1 }, { id: 'C008', level: 2 }, { id: 'C002', level: 3 }],
  });

  // upgradeAffixCopyInLoadout upgrades copy 1 (3 -> 4) while preserving attached C008@2 unchanged
  const beforeUpgrade = structuredClone(lo);
  lo = upgradeAffixCopyInLoadout(lo, 'sb_a376', 1);
  assert.deepEqual(lo.affixStacks, { sb_a376: [2, 4, 4] });
  assert.deepEqual(lo.attachedCursedAffixes.sb_a376[1], { id: 'C008', level: 2 });
  assert.deepEqual(beforeUpgrade.affixStacks, { sb_a376: [2, 3, 4] }); // immutable

  // Respects maxLv cap (e.g. maxLv = 4) while keeping attached curse intact
  lo = upgradeAffixCopyInLoadout(lo, 'sb_a376', 1, 4);
  assert.deepEqual(lo.affixStacks, { sb_a376: [2, 4, 4] });
  assert.deepEqual(lo.attachedCursedAffixes.sb_a376[1], { id: 'C008', level: 2 });

  // removeAffixCopyWithAttached on middle copy (index 1) shifts copy 2 -> index 1
  lo = removeAffixCopyWithAttached(lo, 'sb_a376', 1);
  assert.deepEqual(lo.affixStacks, { sb_a376: [2, 4] });
  assert.deepEqual(lo.attachedCursedAffixes, {
    sb_a376: [{ id: 'C001', level: 1 }, { id: 'C002', level: 3 }],
  });

  // removeAffixCopyWithAttached on copy 0 shifts remaining copy to index 0
  lo = removeAffixCopyWithAttached(lo, 'sb_a376', 0);
  assert.deepEqual(lo.affixStacks, { sb_a376: [4] });
  assert.deepEqual(lo.attachedCursedAffixes, { sb_a376: [{ id: 'C002', level: 3 }] });

  // Clearing the only attached curse removes attachedCursedAffixes completely
  lo = setAttachedCursedAffix(lo, 'sb_a376', 0, null);
  assert.deepEqual(lo.affixStacks, { sb_a376: [4] });
  assert.equal(lo.attachedCursedAffixes, undefined);

  // Removing final copy deletes affixStacks entry cleanly
  lo = setAttachedCursedAffix(lo, 'sb_a376', 0, { id: 'C007', level: 4 });
  lo = removeAffixCopyWithAttached(lo, 'sb_a376', 0);
  assert.deepEqual(lo.affixStacks, {});
  assert.equal(lo.attachedCursedAffixes, undefined);

  // Out-of-bounds operations are safe no-ops
  assert.deepEqual(getAttachedCursedAffixes({ affixStacks: { sb_a376: [2] }, attachedCursedAffixes: { sb_a376: [null, { id: 'C001', level: 2 }] } }), {});
  assert.equal(setAttachedCursedAffix(lo, 'sb_a376', 0, { id: 'C001', level: 1 }), lo);
});

test('M4: extractRunModifiers counts attached curses as 1 charge and scales penalties by level 1..4', () => {
  const modsState = extractRunModifiers({
    affixStacks: {
      sb_a376: [4, 2],
      sb_a370: [3],
      sb_a375: [1],
    },
    attachedCursedAffixes: {
      sb_a376: [{ id: 'C007', level: 3 }, null],
      sb_a370: [{ id: 'C001', level: 4 }],
      sb_a375: [{ id: 'C006', level: 2 }],
    },
    cursedAffixes: {
      C007: 1,
      C005: 2,
    },
    npcAffixes: ['N015'],
  });

  // 3 attached (1 charge each) + (1 + 2) standalone = 6 Purifier charges
  assert.equal(modsState.totalCursedCount, 6);
  assert.equal(modsState.attachedCursedList.length, 3);
  assert.deepEqual(modsState.standaloneCursedCounts, { C007: 1, C005: 2 });

  // Attached scaled by level, standalone by count:
  // C007 = 3 (attached) + 1 (standalone) = 4 -> +4% shop tax - 10% (N015) = -6%
  assert.equal(modsState.cursedCounts.C007, 4);
  assert.equal(modsState.shopPriceDeltaPct, -6);
  // C001 attached lv4 -> msNeed = 4; C006 attached lv2 + N015 (+3) -> manaNeed = 5; C005 standalone 2 -> hpNeed = 2
  assert.equal(modsState.cursedCounts.C001, 4);
  assert.equal(modsState.msNeed, 4);
  assert.equal(modsState.cursedCounts.C006, 2);
  assert.equal(modsState.manaNeed, 5);
  assert.equal(modsState.cursedCounts.C005, 2);
  assert.equal(modsState.hpNeed, 2);
});

test('M4: computePurifierAdvice verdicts, attached targets, severityWeight>=2 guard, and zero internal codes', () => {
  const sbGuide = ALL_GUIDES.spirit_breaker;
  const cmGuide = ALL_GUIDES.crystal_maiden;
  const sniperGuide = ALL_GUIDES.sniper;
  const oracleGuide = ALL_GUIDES.oracle;

  // 1. 0-curse state -> needsCleanse=false, decisionLabel='Не нужно очищать'
  const zeroState = computePurifierAdvice(sbGuide, emptyLoadout());
  assert.equal(zeroState.show, false);
  assert.equal(zeroState.cursedCount, 0);
  assert.equal(zeroState.needsCleanse, false);
  assert.equal(zeroState.decisionLabel, 'Не нужно очищать');

  // 2. Low-priority-only state -> show=true, needsCleanse=false, decisionLabel='Не нужно очищать'
  const lowOnlyAttached = computePurifierAdvice(sniperGuide, {
    ...emptyLoadout(),
    items: ['treads-of-ermacor', 'mjollnir', 'greater-crit', 'hurricane-pike'],
    affixStacks: { sn_a1: [1] },
    attachedCursedAffixes: {
      sn_a1: [{ id: 'C007', level: 1 }],
    },
  });
  assert.equal(lowOnlyAttached.show, true);
  assert.equal(lowOnlyAttached.needsCleanse, false);
  assert.equal(lowOnlyAttached.decisionLabel, 'Не нужно очищать');
  assert.equal(lowOnlyAttached.verdict, 'OPTIONAL_OR_SKIP');
  assert.equal(lowOnlyAttached.targets[0].priority, 'LOW');
  assert.equal(lowOnlyAttached.targets[0].priorityLabel, 'Низкий');

  const lowSpellOnCarry = computePurifierAdvice(sniperGuide, {
    ...emptyLoadout(),
    affixStacks: { sn_a1: [2] },
    attachedCursedAffixes: { sn_a1: [{ id: 'C003', level: 1 }] },
  });
  assert.equal(lowSpellOnCarry.needsCleanse, false);
  assert.equal(lowSpellOnCarry.decisionLabel, 'Не нужно очищать');
  assert.equal(lowSpellOnCarry.targets[0].priority, 'LOW');

  // 3. Medium-priority-only state -> needsCleanse=true, decisionLabel='Нужно очищать', verdict='PRIORITY_CLEANSE'
  const mediumOnly = computePurifierAdvice(cmGuide, {
    ...emptyLoadout(),
    affixStacks: { cm_a401: [2] },
    attachedCursedAffixes: { cm_a401: [{ id: 'C001', level: 1 }] },
  });
  assert.equal(mediumOnly.show, true);
  assert.equal(mediumOnly.needsCleanse, true);
  assert.equal(mediumOnly.decisionLabel, 'Нужно очищать');
  assert.equal(mediumOnly.verdict, 'PRIORITY_CLEANSE');
  assert.equal(mediumOnly.targets[0].priority, 'MEDIUM');
  assert.equal(mediumOnly.targets[0].priorityLabel, 'Средний');

  // 4. High-priority attached target fields & wording
  const highAttached = computePurifierAdvice(sbGuide, {
    ...emptyLoadout(),
    affixStacks: { sb_a376: [3] },
    attachedCursedAffixes: { sb_a376: [{ id: 'C008', level: 3 }] },
  });
  assert.equal(highAttached.show, true);
  assert.equal(highAttached.cursedCount, 1);
  assert.equal(highAttached.needsCleanse, true);
  assert.equal(highAttached.decisionLabel, 'Нужно очищать');
  assert.equal(highAttached.verdict, 'BUY_NOW');

  const t = highAttached.targets[0];
  assert.equal(t.sourceKind, 'attached');
  assert.equal(t.count, 1);
  assert.equal(t.cursedId, 'C008');
  assert.equal(t.level, 3);
  assert.equal(t.valueText, 'Сила: −9');
  assert.equal(t.label, 'Сила: −9');
  assert.equal(t.priority, 'HIGH');
  assert.equal(t.priorityLabel, 'Высокий');
  assert.equal(t.parentAffixId, 'sb_a376');
  assert.equal(t.parentAffixLabel, 'Greater Bash (Ур.3)');
  assert.ok(!/\d+×/.test(t.reason), `Attached reason must not contain standalone N× wording: ${t.reason}`);

  // 5. severityWeight >= 2 downgrade guard: C002/C003/C004 at level >= 2 must NEVER be LOW
  const c002Lv2OnCaster = computePurifierAdvice(cmGuide, {
    ...emptyLoadout(),
    affixStacks: { cm_a401: [2] },
    attachedCursedAffixes: { cm_a401: [{ id: 'C002', level: 2 }] },
  });
  assert.notEqual(c002Lv2OnCaster.targets[0].priority, 'LOW');
  assert.equal(c002Lv2OnCaster.targets[0].priority, 'HIGH');
  assert.equal(c002Lv2OnCaster.needsCleanse, true);
  assert.equal(c002Lv2OnCaster.decisionLabel, 'Нужно очищать');

  const c003Lv2OnCarry = computePurifierAdvice(sniperGuide, {
    ...emptyLoadout(),
    affixStacks: { sn_a1: [2] },
    attachedCursedAffixes: { sn_a1: [{ id: 'C003', level: 2 }] },
  });
  assert.notEqual(c003Lv2OnCarry.targets[0].priority, 'LOW');
  assert.equal(c003Lv2OnCarry.targets[0].priority, 'HIGH');

  const c004Lv2OnSupport = computePurifierAdvice(oracleGuide, {
    ...emptyLoadout(),
    affixStacks: { [oracleGuide.affixes[0].id]: [2] },
    attachedCursedAffixes: { [oracleGuide.affixes[0].id]: [{ id: 'C004', level: 2 }] },
  });
  assert.notEqual(c004Lv2OnSupport.targets[0].priority, 'LOW');
  assert.equal(c004Lv2OnSupport.targets[0].priority, 'HIGH');

  // 6. Zero internal codes anywhere in PurifierAdvice across all 11 attached + standalone + legacy + NPC
  const allAttachedStacks = {};
  const allAttachedMap = {};
  CURSED_AFFIXES.forEach((c, idx) => {
    const af = sbGuide.affixes[idx % sbGuide.affixes.length];
    if (!allAttachedStacks[af.id]) {
      allAttachedStacks[af.id] = [];
      allAttachedMap[af.id] = [];
    }
    allAttachedStacks[af.id].push((idx % 4) + 1);
    allAttachedMap[af.id].push({ id: c.id, level: ((idx % 4) + 1) });
  });

  const fullAudit = computePurifierAdvice(sbGuide, {
    ...emptyLoadout(),
    affixStacks: allAttachedStacks,
    attachedCursedAffixes: allAttachedMap,
    cursedAffixes: {
      C001: 2, C002: 1, C003: 1, C004: 2, C005: 1,
      C006: 1, C007: 3, C008: 1, C009: 1, C010: 1, C011: 1,
      cursed: 2,
    },
    npcAffixes: ['N015', 'N016', 'N017', 'N020'],
  });

  assert.equal(fullAudit.cursedCount, 28);
  assert.equal(fullAudit.needsCleanse, true);
  assert.equal(fullAudit.decisionLabel, 'Нужно очищать');

  const textsToCheck = [fullAudit.headline, fullAudit.explanation];
  for (const target of fullAudit.targets) {
    assert.ok(['Высокий', 'Средний', 'Низкий'].includes(target.priorityLabel));
    textsToCheck.push(
      target.label,
      target.reason,
      target.valueText ?? '',
      target.parentAffixLabel ?? ''
    );
  }
  for (const text of textsToCheck) {
    assert.equal(
      INTERNAL_CODE_RE.test(text),
      false,
      `Purifier text must not leak internal codes, got: "${text}"`
    );
  }
});

test('Gate 2 regression: computeHeroAdvisor boot selection accounts for attachedCursedAffixes equivalently to standalone cursedAffixes', () => {
  for (const [heroId, cursedId] of [
    ['legion_commander', 'C006'],
    ['dark_seer', 'C006'],
    ['marci', 'C001'],
    ['kunkka', 'C005'],
  ]) {
    const guide = ALL_GUIDES[heroId];
    const afId = guide.affixes[0].id;
    const advStandalone = computeHeroAdvisor(guide, {
      ...emptyLoadout(),
      affixStacks: { [afId]: [4] },
      cursedAffixes: { [cursedId]: 4 },
    });
    const advAttached = computeHeroAdvisor(guide, {
      ...emptyLoadout(),
      affixStacks: { [afId]: [4] },
      attachedCursedAffixes: { [afId]: [{ id: cursedId, level: 4 }] },
    });
    const bootStandalone = advStandalone.recommendedItems.find((r) => r.isPinnedBoot)?.entry.id;
    const bootAttached = advAttached.recommendedItems.find((r) => r.isPinnedBoot)?.entry.id;
    assert.equal(
      bootAttached,
      bootStandalone,
      `${heroId} with attached ${cursedId} lv4 picked ${bootAttached} instead of ${bootStandalone}`
    );
  }
});
