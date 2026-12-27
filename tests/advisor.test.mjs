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
  assert.ok(boostedMjollnir.componentBonus >= 3 && boostedMjollnir.componentBonus <= 7);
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
