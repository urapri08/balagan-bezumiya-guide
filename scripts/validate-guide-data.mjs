#!/usr/bin/env node
/**
 * CI-валидатор целостности данных «Балаган безумия» (проверки V01–V13).
 * Компилирует реальные TypeScript-модули через esbuild и сверяет их со слоем фактов
 * audit/truth_7041.json + audit/pass_verification.json (при отсутствии audit/ — фолбэк на src/data/generated/truth_7041.ts).
 *
 * Запуск: npm run validate
 */
import fs from 'node:fs';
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
  souvenirs: 'src/data/souvenirs.ts',
  wave1Guides: 'src/data/wave1Guides.ts',
  batch1: 'src/data/guides/batch1_s_tier_carries.ts',
  batch2: 'src/data/guides/batch2_tanks.ts',
  batch3: 'src/data/guides/batch3_ranged_carries.ts',
  batch4: 'src/data/guides/batch4_supports.ts',
  batch5: 'src/data/guides/batch5_mages.ts',
  truth7041: 'src/data/generated/truth_7041.ts',
  advisor: 'src/engine/advisor.ts',
};

function loadBundledModules() {
  const virtualOutDir = path.join(ROOT, '.virtual-validator-out');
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
    outdir: virtualOutDir,
    logLevel: 'silent',
  });

  const modules = {};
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
    modules[key] = mod.exports;
  }
  return modules;
}

const mods = loadBundledModules();
const heroes = mods.heroes.HEROES;
const items = mods.items.ITEMS;
const souvenirs = mods.souvenirs.SOUVENIRS;
const {
  PATCH_META,
  TRUTH_HEROES,
  TRUTH_SOUVENIRS,
  DISABLED_SOUVENIRS,
  TRUTH_RELICS,
  TRUTH_AFFIXES,
} = mods.truth7041;
const { SOUVENIR_SYNERGIES, getAllowedSharedSouvenirIds } = mods.advisor;

const GUIDE_GROUPS = [
  { label: 'wave1Guides.ts', guides: mods.wave1Guides.WAVE1_GUIDES },
  { label: 'guides/batch1_s_tier_carries.ts', guides: mods.batch1.BATCH1_GUIDES },
  { label: 'guides/batch2_tanks.ts', guides: mods.batch2.BATCH2_GUIDES },
  { label: 'guides/batch3_ranged_carries.ts', guides: mods.batch3.BATCH3_GUIDES },
  { label: 'guides/batch4_supports.ts', guides: mods.batch4.BATCH4_GUIDES },
  { label: 'guides/batch5_mages.ts', guides: mods.batch5.BATCH5_GUIDES },
];

const truthJsonPath = path.join(ROOT, 'audit/truth_7041.json');
const passJsonPath = path.join(ROOT, 'audit/pass_verification.json');
const hasTruthJson = fs.existsSync(truthJsonPath);
const hasPassJson = fs.existsSync(passJsonPath);
const truthJson = hasTruthJson ? JSON.parse(fs.readFileSync(truthJsonPath, 'utf8')) : null;
const passJson = hasPassJson ? JSON.parse(fs.readFileSync(passJsonPath, 'utf8')) : null;

if (!hasTruthJson || !hasPassJson) {
  console.log(
    '[INFO] Local audit/*.json not fully present — validating against src/data/generated/truth_7041.ts + HEROES fallback (VAL-06).'
  );
}

const HERO_ID_BY_NAME = {
  'Legion Commander': 'legion_commander',
  Snapfire: 'snapfire',
  Sniper: 'sniper',
  Windranger: 'windranger',
  Kunkka: 'kunkka',
  Mars: 'mars',
  'Troll Warlord': 'troll_warlord',
  Kez: 'kez',
  Lina: 'lina',
  Marci: 'marci',
  Muerta: 'muerta',
  Timbersaw: 'timbersaw',
  Axe: 'axe',
  Gyrocopter: 'gyrocopter',
  Hoodwink: 'hoodwink',
  'Void Spirit': 'void_spirit',
  Dawnbreaker: 'dawnbreaker',
  Dazzle: 'dazzle',
  Venomancer: 'venomancer',
  Ursa: 'ursa',
  'Spirit Breaker': 'spirit_breaker',
  Mirana: 'mirana',
  'Crystal Maiden': 'crystal_maiden',
  Oracle: 'oracle',
  Invoker: 'invoker',
  'Dark Seer': 'dark_seer',
  'Keeper of the Light': 'keeper_of_the_light',
  'Bex & Bogg': 'bex_bogg',
  'Arc Warden': 'arc_warden',
  Techies: 'techies',
  Largo: 'largo',
};

const results = [];
function record(code, name, errors) {
  results.push({ code, name, ok: errors.length === 0, errors });
}

function normalizeAttr(attr) {
  return attr === 'Универсальный' ? 'Универсал' : attr;
}

function walkFiles(dir, exts = ['.ts', '.tsx']) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

const truthTsPath = path.join(ROOT, 'src/data/generated/truth_7041.ts');
const truthHeroById = new Map(TRUTH_HEROES.map((h) => [h.id, h]));
const truthJsonHeroById = truthJson
  ? new Map(truthJson.heroes.map((h) => [HERO_ID_BY_NAME[h.name], h]))
  : null;
const passHeroById = passJson
  ? new Map(passJson.heroes.map((h) => [HERO_ID_BY_NAME[h.name], h]))
  : null;

// Unified guides map (all 31 guides from real TS exports)
const guideEntries = [];
const guideByHeroId = new Map();
const duplicateGuideHeroIds = [];
for (const group of GUIDE_GROUPS) {
  for (const [key, guide] of Object.entries(group.guides || {})) {
    const hid = guide?.heroId || key;
    if (guideByHeroId.has(hid)) {
      duplicateGuideHeroIds.push(`${group.label}: duplicate heroId '${hid}'`);
    }
    const entry = { label: group.label, key, heroId: hid, guide };
    guideEntries.push(entry);
    guideByHeroId.set(hid, entry);
  }
}

// Pool lookup: itemName -> Set(heroId) built from TRUTH_HEROES + TRUTH_RELICS (and cross-checked with truthJson if present)
const poolByItemName = new Map();
for (const th of TRUTH_HEROES) {
  const all = new Set([
    ...(th.shopPool?.craftableUpgrades || []),
    ...(th.shopPool?.baseItems || []),
    ...(th.shopPool?.poolRelics || []),
    ...(th.shopPool?.stageRelics || []),
  ]);
  for (const name of all) {
    if (!poolByItemName.has(name)) poolByItemName.set(name, new Set());
    poolByItemName.get(name).add(th.id);
  }
}
for (const r of TRUTH_RELICS) {
  poolByItemName.set(r.name, new Set(r.poolHeroIds || []));
}

const itemById = new Map(Object.entries(items));
function itemInHeroPool(itemId, heroId) {
  const entry = itemById.get(itemId);
  if (!entry) return false;
  const pool = poolByItemName.get(entry.name);
  if (!pool) return false;
  return pool.has(heroId);
}

// =====================================================================
// V01: HERO_METADATA_SYNC
// =====================================================================
{
  const errs = [];
  if (heroes.length !== 31) errs.push(`Expected 31 heroes, got ${heroes.length}`);
  if (!fs.existsSync(truthTsPath)) errs.push('Missing generated file src/data/generated/truth_7041.ts');

  const expectedBuild = truthJson?.meta?.build ?? PATCH_META.patchBuild;
  for (const h of heroes) {
    const th = truthHeroById.get(h.id);
    if (!th) {
      errs.push(`Unknown hero id in TRUTH_HEROES: ${h.id}`);
      continue;
    }
    if (h.attr !== normalizeAttr(th.attr)) errs.push(`${h.name}: attr "${h.attr}" !== "${normalizeAttr(th.attr)}"`);
    if (h.slug !== th.slug) errs.push(`${h.name}: slug "${h.slug}" !== "${th.slug}"`);
    if (h.cost !== th.unlockCost) errs.push(`${h.name}: cost ${h.cost} !== ${th.unlockCost}`);
    if (h.patchBuild !== expectedBuild) errs.push(`${h.name}: patchBuild ${h.patchBuild} !== ${expectedBuild}`);
    if (!Array.isArray(h.personalSouvenirIds) || h.personalSouvenirIds.length !== 16) {
      errs.push(`${h.name}: personalSouvenirIds length ${h.personalSouvenirIds?.length ?? 0} !== 16`);
    }
    if (truthJsonHeroById) {
      const tjh = truthJsonHeroById.get(h.id);
      if (!tjh) {
        errs.push(`Unknown hero id in audit/truth_7041.json: ${h.id}`);
      } else {
        if (h.attr !== normalizeAttr(tjh.attr)) errs.push(`${h.name}: attr "${h.attr}" !== truth.json "${normalizeAttr(tjh.attr)}"`);
        if (h.slug !== tjh.slug) errs.push(`${h.name}: slug "${h.slug}" !== truth.json "${tjh.slug}"`);
        if (h.cost !== tjh.unlockCost) errs.push(`${h.name}: cost ${h.cost} !== truth.json ${tjh.unlockCost}`);
      }
    }
  }
  record('V01', 'HERO_METADATA_SYNC', errs);
}

// =====================================================================
// V02: HERO_TIER_CALIBRATION
// =====================================================================
{
  const errs = [];
  const counts = { S: 0, A: 0, B: 0, C: 0 };
  for (const h of heroes) {
    counts[h.tier] = (counts[h.tier] || 0) + 1;
    const th = truthHeroById.get(h.id);
    if (!th) {
      errs.push(`Missing TRUTH_HEROES entry: ${h.id}`);
    } else if (h.tier !== th.tier) {
      errs.push(`${h.name}: tier "${h.tier}" !== TRUTH_HEROES tier "${th.tier}"`);
    }
    if (passHeroById) {
      const ph = passHeroById.get(h.id);
      if (!ph) {
        errs.push(`Missing pass_verification hero: ${h.id}`);
      } else if (h.tier !== ph.meta.tier) {
        errs.push(`${h.name}: tier "${h.tier}" !== pass_verification "${ph.meta.tier}"`);
      }
    }
  }
  if (counts.S !== 6 || counts.A !== 8 || counts.B !== 9 || counts.C !== 8) {
    errs.push(`Tier distribution mismatch: got ${JSON.stringify(counts)}, expected {S:6,A:8,B:9,C:8}`);
  }
  record('V02', 'HERO_TIER_CALIBRATION', errs);
}

// =====================================================================
// V03: SHOP_POOL_ISOLATION_GUIDES (VAL-01, VAL-05, VAL-07)
// =====================================================================
{
  const errs = [...duplicateGuideHeroIds];
  const advisorSrc = fs.readFileSync(path.join(ROOT, 'src/engine/advisor.ts'), 'utf8');
  if (/bronze-legion-emblem[\s\S]{0,400}octarine-core/.test(advisorSrc)) {
    errs.push("advisor.ts: 'bronze-legion-emblem' rule references 'octarine-core' (not in LC shopPool)");
  }
  if (/bronze-legion-emblem[\s\S]{0,1800}Wind Waker/.test(advisorSrc)) {
    errs.push("advisor.ts: LC 'bronze-legion-emblem' branch recommends 'Wind Waker' (not in LC shopPool)");
  }

  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) {
      errs.push(`Missing interactive guide for hero '${h.id}' (${h.name})`);
      continue;
    }
    const { label, key, guide } = entry;
    if (guide.heroId !== key) {
      errs.push(`${label}: guide key '${key}' !== guide.heroId '${guide.heroId}'`);
    }

    for (const iid of guide.itemIds || []) {
      if (!itemInHeroPool(iid, h.id)) {
        errs.push(`${label} (${h.id}): itemIds contains out-of-pool item '${iid}'`);
      }
    }

    for (const arch of guide.archetypes || []) {
      for (const iid of Object.keys(arch.keyItems || {})) {
        if (!itemInHeroPool(iid, h.id)) {
          errs.push(`${label} (${h.id}): archetypes['${arch.id}'].keyItems contains out-of-pool item '${iid}'`);
        }
      }
    }

    for (const iid of Object.keys(guide.planB?.keyItems || {})) {
      if (!itemInHeroPool(iid, h.id)) {
        errs.push(`${label} (${h.id}): planB.keyItems contains out-of-pool item '${iid}'`);
      }
    }

    for (const preset of guide.presets || []) {
      for (const iid of preset.items || []) {
        if (!itemInHeroPool(iid, h.id)) {
          errs.push(`${label} (${h.id}): presets['${preset.id}'].items contains out-of-pool item '${iid}'`);
        }
      }
    }
  }

  // Check SOUVENIR_SYNERGIES requiredItemIds against target heroIds shopPools
  for (let i = 0; i < SOUVENIR_SYNERGIES.length; i += 1) {
    const syn = SOUVENIR_SYNERGIES[i];
    const synLabel = syn.id || `#${i}`;
    if (Array.isArray(syn.heroIds) && syn.heroIds.length > 0) {
      for (const hid of syn.heroIds) {
        if (!truthHeroById.has(hid)) {
          errs.push(`SOUVENIR_SYNERGIES[${synLabel}]: unknown heroId '${hid}'`);
          continue;
        }
        for (const iid of syn.requiredItemIds || []) {
          if (!itemInHeroPool(iid, hid)) {
            errs.push(`SOUVENIR_SYNERGIES[${synLabel}]: requiredItemId '${iid}' not in '${hid}' shopPool`);
          }
        }
      }
    } else {
      // Unscoped Wave 1 rules: every requiredItemId must be in pool of at least one hero owning any souvenirId (or shared)
      const ownerHeroIds = new Set();
      for (const sid of syn.souvenirIds || []) {
        const s = souvenirs[sid];
        if (!s) continue;
        if (s.inSharedPool) {
          for (const h of heroes) ownerHeroIds.add(h.id);
        } else {
          for (const hid of s.heroIds || []) ownerHeroIds.add(hid);
        }
      }
      for (const iid of syn.requiredItemIds || []) {
        const hasValidTarget = [...ownerHeroIds].some((hid) => itemInHeroPool(iid, hid));
        if (!hasValidTarget) {
          errs.push(`SOUVENIR_SYNERGIES[${synLabel}]: requiredItemId '${iid}' not in shopPool of any candidate hero`);
        }
      }
    }
  }

  record('V03', 'SHOP_POOL_ISOLATION_GUIDES', errs);
}

// =====================================================================
// V04: SHOP_POOL_ISOLATION_ITEMS_CATALOG
// =====================================================================
{
  const errs = [];
  for (const [id, item] of Object.entries(items)) {
    const pool = poolByItemName.get(item.name);
    if (!pool) {
      errs.push(`items.ts (${id}): item name "${item.name}" not found in truth pools`);
      continue;
    }
    if (item.recommendedFor.includes('all')) {
      if (pool.size !== 31) {
        errs.push(`items.ts (${id}): 'all' illegal because ${item.name} is only in ${pool.size}/31 pools`);
      }
    } else {
      for (const hid of item.recommendedFor) {
        if (!pool.has(hid)) {
          errs.push(`items.ts (${id}): recommendedFor leak '${hid}' not in ${item.name} shopPool`);
        }
      }
    }
  }
  record('V04', 'SHOP_POOL_ISOLATION_ITEMS_CATALOG', errs);
}

// =====================================================================
// V05: RELICS_COMPLETE_AND_CATEGORIZED
// =====================================================================
{
  const errs = [];
  const relicEntries = Object.values(items).filter((i) => i.category === 'Реликвия');
  const relicNamesInCatalog = new Set(relicEntries.map((i) => i.name));
  if (relicEntries.length !== 25) {
    errs.push(`Expected 25 relics in category 'Реликвия', got ${relicEntries.length}`);
  }
  const refRelics = truthJson ? truthJson.relics : TRUTH_RELICS;
  for (const tr of refRelics) {
    if (!relicNamesInCatalog.has(tr.name)) {
      errs.push(`Missing relic in items.ts: ${tr.name}`);
      continue;
    }
    const entry = relicEntries.find((i) => i.name === tr.name);
    if (entry.cost !== tr.cost) errs.push(`Relic ${tr.name}: cost ${entry.cost} !== ${tr.cost}`);
    if ((entry.poolHeroIds?.length ?? 0) !== tr.heroCount) {
      errs.push(`Relic ${tr.name}: poolHeroIds count ${entry.poolHeroIds?.length ?? 0} !== ${tr.heroCount}`);
    }
  }
  if (items['treads-of-ermacor']?.category !== 'Реликвия') {
    errs.push("treads-of-ermacor must have category === 'Реликвия'");
  }
  if (!items['apex']?.recipeVariants || items['apex'].recipeVariants.length !== 3) {
    errs.push(`apex must have 3 recipeVariants, got ${items['apex']?.recipeVariants?.length ?? 0}`);
  }
  if (!items['trickster-cloak']?.invisWarning) {
    errs.push('trickster-cloak must include invisWarning about True Sight 3500');
  }
  record('V05', 'RELICS_COMPLETE_AND_CATEGORIZED', errs);
}

// =====================================================================
// V06: ITEM_PRICES_AND_RECIPE_SUMS
// =====================================================================
{
  const errs = [];
  if (passJson) {
    const fixedCheck = new Map(passJson.itemPriceAndRecipeFixes.map((f) => [f.id, f]));
    for (const [id, fix] of fixedCheck.entries()) {
      const entry = items[id];
      if (!entry) {
        errs.push(`Missing fixed item in items.ts: ${id}`);
        continue;
      }
      const expectedCost = fix.newCost ?? fix.cost;
      if (typeof expectedCost === 'number' && entry.cost !== expectedCost) {
        errs.push(`Item ${id}: cost ${entry.cost} !== ${expectedCost}`);
      }
    }
  } else {
    for (const tr of TRUTH_RELICS) {
      const entry = items[tr.id];
      if (!entry) {
        errs.push(`Missing relic in items.ts: ${tr.id}`);
      } else if (entry.cost !== tr.cost) {
        errs.push(`Relic ${tr.id}: cost ${entry.cost} !== ${tr.cost}`);
      }
    }
  }

  for (const [id, item] of Object.entries(items)) {
    if (!item.recipeParts || item.recipeParts.length === 0) continue;
    if (item.recipeParts.every((p) => typeof p.cost === 'number')) {
      const sum = item.recipeParts.reduce((a, p) => a + p.cost, 0);
      if (sum !== item.cost) {
        errs.push(`Item ${id}: sum(recipeParts)=${sum} !== cost=${item.cost}`);
      }
    }
  }

  const assetCheckFiles = [
    path.join(ROOT, 'src/data/heroes.ts'),
    path.join(ROOT, 'src/data/items.ts'),
    path.join(ROOT, 'src/data/souvenirs.ts'),
    path.join(ROOT, 'src/data/wave1Guides.ts'),
    ...walkFiles(path.join(ROOT, 'src/data/guides'), ['.ts']),
  ];
  for (const fp of assetCheckFiles) {
    if (!fs.existsSync(fp)) continue;
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    const src = fs.readFileSync(fp, 'utf8');
    for (const m of src.matchAll(/\.\/assets\/[^'"]+/g)) {
      const full = path.join(ROOT, 'public', m[0].slice(2));
      if (!fs.existsSync(full)) errs.push(`${rel}: broken asset path ${m[0]}`);
    }
  }
  record('V06', 'ITEM_PRICES_AND_RECIPE_SUMS', errs);
}

// =====================================================================
// V07: SOUVENIRS_184_AND_BANS (VAL-02)
// =====================================================================
{
  const errs = [];
  const list = Object.values(souvenirs);
  if (list.length !== 184) errs.push(`Expected 184 active souvenirs, got ${list.length}`);
  const sharedCount = list.filter((s) => s.inSharedPool).length;
  if (sharedCount !== 59) errs.push(`Expected 59 shared souvenirs, got ${sharedCount}`);
  const heroOnlyCount = list.filter((s) => s.isHeroOnly).length;
  if (heroOnlyCount !== 125) errs.push(`Expected 125 hero-only souvenirs, got ${heroOnlyCount}`);
  const sharedOnlyCount = list.filter((s) => s.isSharedOnly).length;
  if (sharedOnlyCount !== 7) errs.push(`Expected 7 shared-only souvenirs, got ${sharedOnlyCount}`);

  const disabledList = truthJson?.disabledSouvenirs ?? DISABLED_SOUVENIRS;
  for (const d of disabledList) {
    if (list.some((s) => s.name === d.name || s.id === d.id)) {
      errs.push(`Disabled souvenir present in souvenirs.ts: ${d.name}`);
    }
  }
  for (const s of list) {
    if (s.disabledGlobally) {
      errs.push(`souvenirs.ts ('${s.id}'): has disabledGlobally=true`);
    }
  }

  const voodoo = souvenirs['death-ward'];
  if (!voodoo || voodoo.name !== 'Voodoo Staff' || voodoo.cost !== 4000) {
    errs.push("souvenirs.ts ('death-ward'): must be named 'Voodoo Staff' with cost 4000");
  }
  if (!voodoo?.disabledForHeroes?.includes('largo')) {
    errs.push("souvenirs.ts ('death-ward'): missing disabledForHeroes: ['largo']");
  }
  if (souvenirs['dragon-shells']?.grantsUltAtLv1 !== true || souvenirs['dragon-shells']?.grantsUltMaxLvPlus1 !== false) {
    errs.push('dragon-shells must have grantsUltAtLv1: true, grantsUltMaxLvPlus1: false');
  }
  if (souvenirs['autocannon']?.grantsUltAtLv1 !== true || souvenirs['autocannon']?.grantsUltMaxLvPlus1 !== true) {
    errs.push('autocannon must have grantsUltAtLv1: true, grantsUltMaxLvPlus1: true');
  }

  const isBannedForHero = (sid, heroId) => {
    const s = souvenirs[sid];
    if (!s) return false;
    return Boolean(s.disabledGlobally || s.disabledForHeroes?.includes(heroId));
  };

  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) continue;
    const { label, guide } = entry;

    for (const sid of guide.personalSouvenirIds || []) {
      if (isBannedForHero(sid, h.id)) errs.push(`${label} (${h.id}): banned personalSouvenirId '${sid}'`);
    }
    for (const sid of guide.sharedSouvenirIds || []) {
      if (isBannedForHero(sid, h.id)) errs.push(`${label} (${h.id}): banned sharedSouvenirId '${sid}'`);
    }
    for (const sid of guide.ultLv1SouvenirIds || []) {
      if (isBannedForHero(sid, h.id)) errs.push(`${label} (${h.id}): banned ultLv1SouvenirId '${sid}'`);
    }
    for (const sid of guide.ultMaxLvPlus1SouvenirIds || []) {
      if (isBannedForHero(sid, h.id)) errs.push(`${label} (${h.id}): banned ultMaxLvPlus1SouvenirId '${sid}'`);
    }
    for (const arch of guide.archetypes || []) {
      if (isBannedForHero(arch.souvenirId, h.id)) {
        errs.push(`${label} (${h.id}): banned archetypes['${arch.id}'].souvenirId '${arch.souvenirId}'`);
      }
      for (const sid of Object.keys(arch.keySouvenirs || {})) {
        if (isBannedForHero(sid, h.id)) {
          errs.push(`${label} (${h.id}): banned archetypes['${arch.id}'].keySouvenirs '${sid}'`);
        }
      }
    }
    for (const sid of Object.keys(guide.planB?.keySouvenirs || {})) {
      if (isBannedForHero(sid, h.id)) {
        errs.push(`${label} (${h.id}): banned planB.keySouvenirs '${sid}'`);
      }
    }
    for (const preset of guide.presets || []) {
      for (const sid of preset.souvenirs || []) {
        if (isBannedForHero(sid, h.id)) {
          errs.push(`${label} (${h.id}): banned presets['${preset.id}'].souvenirs '${sid}'`);
        }
      }
    }

    const allowedShared = getAllowedSharedSouvenirIds(h.id, guide);
    const personalSet = new Set(guide.personalSouvenirIds || []);
    for (const sid of allowedShared) {
      if (isBannedForHero(sid, h.id)) {
        errs.push(`getAllowedSharedSouvenirIds(${h.id}) returned banned souvenir '${sid}'`);
      }
      if (personalSet.has(sid)) {
        errs.push(`getAllowedSharedSouvenirIds(${h.id}) duplicated personal souvenir '${sid}'`);
      }
    }
    if (h.id === 'largo' && allowedShared.includes('death-ward')) {
      errs.push("getAllowedSharedSouvenirIds('largo') must exclude 'death-ward' (Voodoo Staff)");
    }
  }

  record('V07', 'SOUVENIRS_184_AND_BANS', errs);
}

// =====================================================================
// V08: REFERENTIAL_INTEGRITY_ZERO_DANGLING (VAL-03)
// =====================================================================
{
  const errs = [];
  for (const h of heroes) {
    for (const sid of h.personalSouvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`heroes.ts (${h.id}): dangling personalSouvenirId '${sid}'`);
    }
  }

  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) continue;
    const { label, guide } = entry;

    const guideAffixIds = new Set((guide.affixes || []).map((a) => a.id));
    const heroPersonalSet = new Set(h.personalSouvenirIds || []);
    const guidePersonalSet = new Set(guide.personalSouvenirIds || []);
    if (
      heroPersonalSet.size !== guidePersonalSet.size ||
      [...heroPersonalSet].some((id) => !guidePersonalSet.has(id))
    ) {
      errs.push(`${label} (${h.id}): guide.personalSouvenirIds set does not match HEROES.personalSouvenirIds`);
    }

    for (const sid of guide.personalSouvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`${label} (${h.id}): dangling personalSouvenirId '${sid}'`);
    }
    for (const sid of guide.sharedSouvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`${label} (${h.id}): dangling sharedSouvenirId '${sid}'`);
    }
    for (const sid of guide.ultLv1SouvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`${label} (${h.id}): dangling ultLv1SouvenirId '${sid}'`);
    }
    for (const sid of guide.ultMaxLvPlus1SouvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`${label} (${h.id}): dangling ultMaxLvPlus1SouvenirId '${sid}'`);
    }

    const heroSouvenirAffixIds = new Set();
    for (const sid of [...(guide.personalSouvenirIds || []), ...(guide.sharedSouvenirIds || [])]) {
      for (const sa of souvenirs[sid]?.affixes || []) heroSouvenirAffixIds.add(sa.id);
    }

    for (const arch of guide.archetypes || []) {
      if (!souvenirs[arch.souvenirId]) {
        errs.push(`${label} (${h.id}): dangling archetypes['${arch.id}'].souvenirId '${arch.souvenirId}'`);
      }
      const archSouvAffixIds = new Set([
        ...heroSouvenirAffixIds,
        ...((souvenirs[arch.souvenirId]?.affixes || []).map((sa) => sa.id)),
      ]);
      for (const sid of Object.keys(arch.keySouvenirs || {})) {
        if (!souvenirs[sid]) errs.push(`${label} (${h.id}): dangling archetypes['${arch.id}'].keySouvenirs '${sid}'`);
        for (const sa of souvenirs[sid]?.affixes || []) archSouvAffixIds.add(sa.id);
      }
      for (const iid of Object.keys(arch.keyItems || {})) {
        if (!items[iid]) errs.push(`${label} (${h.id}): dangling archetypes['${arch.id}'].keyItems '${iid}'`);
      }
      for (const aid of Object.keys(arch.keyAffixes || {})) {
        if (!guideAffixIds.has(aid) && !archSouvAffixIds.has(aid)) {
          errs.push(`${label} (${h.id}): dangling archetypes['${arch.id}'].keyAffixes '${aid}'`);
        }
      }
    }

    for (const sid of Object.keys(guide.planB?.keySouvenirs || {})) {
      if (!souvenirs[sid]) errs.push(`${label} (${h.id}): dangling planB.keySouvenirs '${sid}'`);
    }
    for (const iid of Object.keys(guide.planB?.keyItems || {})) {
      if (!items[iid]) errs.push(`${label} (${h.id}): dangling planB.keyItems '${iid}'`);
    }
    for (const aid of Object.keys(guide.planB?.keyAffixes || {})) {
      if (!guideAffixIds.has(aid) && !heroSouvenirAffixIds.has(aid)) {
        errs.push(`${label} (${h.id}): dangling planB.keyAffixes '${aid}'`);
      }
    }

    for (const preset of guide.presets || []) {
      const presetSouvAffixIds = new Set();
      for (const sid of preset.souvenirs || []) {
        if (!souvenirs[sid]) {
          errs.push(`${label} (${h.id}): dangling presets['${preset.id}'].souvenirs '${sid}'`);
          continue;
        }
        for (const sa of souvenirs[sid].affixes || []) presetSouvAffixIds.add(sa.id);
      }
      for (const iid of preset.items || []) {
        if (!items[iid]) errs.push(`${label} (${h.id}): dangling presets['${preset.id}'].items '${iid}'`);
      }
      for (const [aid, stacks] of Object.entries(preset.affixStacks || {})) {
        if (!guideAffixIds.has(aid) && !presetSouvAffixIds.has(aid)) {
          errs.push(`${label} (${h.id}): dangling presets['${preset.id}'].affixStacks '${aid}'`);
        }
        if (!Array.isArray(stacks) || stacks.some((lv) => !Number.isInteger(lv) || lv < 1 || lv > 7)) {
          errs.push(`${label} (${h.id}): invalid stack levels in presets['${preset.id}'].affixStacks['${aid}']`);
        }
      }
    }

    // AUD-HIGH-05: No duplicate NPC entries in guide.guestPicks
    const seenNpcNames = new Set();
    const CANONICAL_NPCS = ['Асмодель', 'Смышлик', 'Крепыш', 'Брызгун', 'Электрик', 'Пого', 'Помятыш'];
    const npcCounts = new Map();
    for (const gp of guide.guestPicks || []) {
      const normName = String(gp?.npcName || '').trim().toLowerCase();
      if (!normName) continue;
      if (seenNpcNames.has(normName)) {
        errs.push(`${label} (${h.id}): duplicate guestPicks npcName '${gp.npcName}'`);
      }
      seenNpcNames.add(normName);
      for (const canonical of CANONICAL_NPCS) {
        if (normName.includes(canonical.toLowerCase())) {
          npcCounts.set(canonical, (npcCounts.get(canonical) || 0) + 1);
        }
      }
    }
    for (const [canonical, count] of npcCounts.entries()) {
      if (count > 1) {
        errs.push(`${label} (${h.id}): duplicate guestPicks entries for NPC '${canonical}' (${count} entries)`);
      }
    }
  }

  for (let i = 0; i < SOUVENIR_SYNERGIES.length; i += 1) {
    const syn = SOUVENIR_SYNERGIES[i];
    const synLabel = syn.id || `#${i}`;
    for (const sid of syn.souvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`SOUVENIR_SYNERGIES[${synLabel}]: dangling souvenirId '${sid}'`);
    }
    for (const iid of syn.requiredItemIds || []) {
      if (!items[iid]) errs.push(`SOUVENIR_SYNERGIES[${synLabel}]: dangling requiredItemId '${iid}'`);
    }
    for (const hid of syn.heroIds || []) {
      if (!truthHeroById.has(hid)) errs.push(`SOUVENIR_SYNERGIES[${synLabel}]: dangling heroId '${hid}'`);
    }
  }

  record('V08', 'REFERENTIAL_INTEGRITY_ZERO_DANGLING', errs);
}

// =====================================================================
// V09: AFFIXES_VALUES_AND_DUAL_STATS (VAL-04)
// =====================================================================
{
  const errs = [];
  const totalSouvAffixes = Object.values(souvenirs).reduce((a, s) => a + (s.affixes?.length || 0), 0);
  const truthSouvList = truthJson ? truthJson.souvenirs : TRUTH_SOUVENIRS;
  const expectedNested = truthSouvList.reduce((a, s) => a + (s.affixes?.length || 0), 0);
  if (totalSouvAffixes !== expectedNested) {
    errs.push(`souvenirs.ts affix count ${totalSouvAffixes} !== truth nested ${expectedNested}`);
  }

  const truthSouvByName = new Map(truthSouvList.map((s) => [s.name, s]));
  for (const s of Object.values(souvenirs)) {
    const ts = truthSouvByName.get(s.name);
    if (!ts) {
      errs.push(`souvenirs.ts (${s.name}): missing in truth souvenirs`);
      continue;
    }
    if ((s.affixes?.length || 0) !== (ts.affixes?.length || 0)) {
      errs.push(`souvenirs.ts (${s.name}): affix count mismatch`);
      continue;
    }
    for (let i = 0; i < (s.affixes?.length || 0); i += 1) {
      const a = s.affixes[i];
      const ta = ts.affixes[i];
      if ((a.stats?.length || 0) !== (ta.stats?.length || 0)) {
        errs.push(`souvenirs.ts (${s.name}/${a.id}): stats[] length ${a.stats?.length || 0} !== ${ta.stats?.length || 0}`);
      }
    }
  }

  const pyreAff = souvenirs['pyrebrand']?.affixes?.[0]?.stats?.find((st) => st.name.includes('восстановление'));
  if (!pyreAff || pyreAff.values[2] !== '+0,5' || pyreAff.values[3] !== '+1') {
    errs.push(`pyrebrand regen affix mismatch: ${JSON.stringify(pyreAff?.values)}`);
  }

  if (TRUTH_AFFIXES.length < 848) {
    errs.push(`truth_7041.ts expected >=848 affixes, got ${TRUTH_AFFIXES.length}`);
  }

  // VAL-04: Validate ALL 31/31 heroes' guide.affixes against real ability affixes in TRUTH_AFFIXES
  const truthAbilityByHero = new Map();
  for (const ta of TRUTH_AFFIXES) {
    if (ta.kind === 'ability' && /^A\d{3}$/.test(ta.id) && Array.isArray(ta.values)) {
      if (!ta.heroId) continue;
      if (!truthAbilityByHero.has(ta.heroId)) truthAbilityByHero.set(ta.heroId, new Map());
      truthAbilityByHero.get(ta.heroId).set(ta.id, ta);
    }
  }

  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) continue;
    const { label, guide } = entry;
    const expectedMap = truthAbilityByHero.get(h.id) || new Map();
    const guideAffixes = guide.affixes || [];

    if (guideAffixes.length !== expectedMap.size) {
      errs.push(
        `${label} (${h.id}): guide.affixes count ${guideAffixes.length} !== truth ability affixes ${expectedMap.size}`
      );
    }

    const seenTruthIds = new Set();
    for (const af of guideAffixes) {
      const m = af.id.match(/_(a\d{3})$/i);
      const truthId = af.truthId ?? (m ? m[1].toUpperCase() : af.id);
      if (seenTruthIds.has(truthId)) {
        errs.push(`${label} (${h.id}): duplicate truthId '${truthId}' in guide.affixes (id='${af.id}')`);
        continue;
      }
      seenTruthIds.add(truthId);

      const ta = expectedMap.get(truthId);
      if (!ta) {
        errs.push(`${label} (${h.id}): affix '${af.id}' (resolved '${truthId}') not found in TRUTH_AFFIXES for ${h.id}`);
        continue;
      }

      if (!Array.isArray(af.values) || af.values.length !== 4 || af.values.some((v, idx) => v !== ta.values[idx])) {
        errs.push(
          `${label} (${h.id}/${af.id}->${truthId}): values ${JSON.stringify(af.values)} !== ${JSON.stringify(ta.values)}`
        );
      }

      const afStats = af.stats || [];
      const taStats = ta.stats || [];
      if (afStats.length !== taStats.length) {
        errs.push(
          `${label} (${h.id}/${af.id}->${truthId}): stats[] length ${afStats.length} !== ${taStats.length}`
        );
      } else {
        for (let i = 0; i < taStats.length; i += 1) {
          const s1 = afStats[i];
          const s2 = taStats[i];
          if (
            s1.name !== s2.name ||
            !Array.isArray(s1.values) ||
            s1.values.length !== 4 ||
            s1.values.some((v, idx) => v !== s2.values[idx])
          ) {
            errs.push(
              `${label} (${h.id}/${af.id}->${truthId}): stats[${i}] mismatch (${JSON.stringify({ name: s1.name, values: s1.values })} !== ${JSON.stringify({ name: s2.name, values: s2.values })})`
            );
          }
        }
      }

      if (af.minGrade !== ta.minGrade) {
        errs.push(`${label} (${h.id}/${af.id}->${truthId}): minGrade ${af.minGrade} !== ${ta.minGrade}`);
      }
      if (af.maxGrade !== ta.maxGrade) {
        errs.push(`${label} (${h.id}/${af.id}->${truthId}): maxGrade ${af.maxGrade} !== ${ta.maxGrade}`);
      }
      if (Boolean(af.level4Cap) !== Boolean(ta.level4Cap)) {
        errs.push(`${label} (${h.id}/${af.id}->${truthId}): level4Cap ${Boolean(af.level4Cap)} !== ${Boolean(ta.level4Cap)}`);
      }
      if (Boolean(af.requiresShard) !== Boolean(ta.requiresShard)) {
        errs.push(`${label} (${h.id}/${af.id}->${truthId}): requiresShard ${Boolean(af.requiresShard)} !== ${Boolean(ta.requiresShard)}`);
      }
      if (Boolean(af.requiresScepter) !== Boolean(ta.requiresScepter)) {
        errs.push(`${label} (${h.id}/${af.id}->${truthId}): requiresScepter ${Boolean(af.requiresScepter)} !== ${Boolean(ta.requiresScepter)}`);
      }
      if (Boolean(af.isInnate) !== Boolean(ta.isInnate)) {
        errs.push(`${label} (${h.id}/${af.id}->${truthId}): isInnate ${Boolean(af.isInnate)} !== ${Boolean(ta.isInnate)}`);
      }
    }
  }

  record('V09', 'AFFIXES_VALUES_AND_DUAL_STATS', errs);
}

// =====================================================================
// V10: AFFIX_MIN_MAX_GRADE_RULES
// =====================================================================
{
  const errs = [];
  const cap4Ts = TRUTH_AFFIXES.filter((a) => a.level4Cap).length;
  if (cap4Ts !== 92) errs.push(`TRUTH_AFFIXES level4Cap count ${cap4Ts} !== 92`);
  if (truthJson) {
    const cap4Json = truthJson.affixes.filter((a) => a.tags?.level4Cap).length;
    if (cap4Json !== 92) errs.push(`truth_7041.json level4Cap count ${cap4Json} !== 92`);
  }

  const lowMinSouv = [];
  for (const s of Object.values(souvenirs)) {
    for (const a of s.affixes || []) {
      if (typeof a.minGrade !== 'number' || a.minGrade < 1 || a.minGrade > 4) {
        errs.push(`souvenirs.ts (${s.name}/${a.id}): invalid minGrade ${a.minGrade}`);
      }
      if (a.minGrade <= 2) lowMinSouv.push(`${s.name}:${a.minGrade}`);
    }
  }
  if (lowMinSouv.length !== 8) {
    errs.push(`Expected 8 souvenir affixes with minGrade <= 2, got ${lowMinSouv.length} (${lowMinSouv.join(', ')})`);
  }

  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) continue;
    for (const af of entry.guide.affixes || []) {
      if (typeof af.minGrade !== 'number' || af.minGrade < 1 || af.minGrade > 4) {
        errs.push(`${entry.label} (${h.id}/${af.id}): invalid minGrade ${af.minGrade}`);
      }
      const expectedMax = af.level4Cap ? 4 : 7;
      if (af.maxGrade !== expectedMax) {
        errs.push(`${entry.label} (${h.id}/${af.id}): maxGrade ${af.maxGrade} !== ${expectedMax}`);
      }
    }
  }

  record('V10', 'AFFIX_MIN_MAX_GRADE_RULES', errs);
}

// =====================================================================
// V11: AFFIX_TAGS_COVERAGE
// =====================================================================
{
  const errs = [];
  const shardTs = TRUTH_AFFIXES.filter((a) => a.requiresShard).length;
  const scepterTs = TRUTH_AFFIXES.filter((a) => a.requiresScepter).length;
  const innateTs = TRUTH_AFFIXES.filter((a) => a.isInnate).length;
  if (shardTs !== 20) errs.push(`TRUTH_AFFIXES requiresShard:true count ${shardTs} !== 20`);
  if (scepterTs !== 21) errs.push(`TRUTH_AFFIXES requiresScepter:true count ${scepterTs} !== 21`);
  if (innateTs !== 29) errs.push(`TRUTH_AFFIXES isInnate:true count ${innateTs} !== 29`);

  if (truthJson) {
    const shard = truthJson.affixes.filter((a) => a.tags?.shard).length;
    const scepter = truthJson.affixes.filter((a) => a.tags?.scepter).length;
    const innate = truthJson.affixes.filter((a) => a.tags?.innate).length;
    if (shard !== 20) errs.push(`truth_7041.json shard count ${shard} !== 20`);
    if (scepter !== 21) errs.push(`truth_7041.json scepter count ${scepter} !== 21`);
    if (innate !== 29) errs.push(`truth_7041.json innate count ${innate} !== 29`);
  }
  record('V11', 'AFFIX_TAGS_COVERAGE', errs);
}

// =====================================================================
// V12: STALE_MECHANICS_LINTER
// =====================================================================
{
  const errs = [];
  const srcFiles = walkFiles(path.join(ROOT, 'src')).filter(
    (fp) => !fp.includes(`${path.sep}generated${path.sep}`)
  );
  const forbidden = [
    { label: 'stale extra life price (1500)', re: /жизнь\s*\(1500/i },
    { label: 'wrong boss name Король-кукловод', re: /Король-кукловод/i },
    { label: 'wrong boss name Короле-кукловоде', re: /Короле-кукловоде/i },
    { label: 'old souvenir name Moon Glaive', re: /Moon Glaive/i },
    { label: 'old souvenir name Lightning Hands', re: /Lightning Hands/i },
    { label: 'old souvenir name Death Ward', re: /Death Ward/i },
    { label: "disabled souvenir Monkey's Paw", re: /Monkey's Paw/i },
    { label: 'disabled souvenir Riftshadow Crystal', re: /Riftshadow Crystal/i },
    { label: 'hardcoded isSouv || rule', re: /isSouv\s*\|\|/ },
  ];
  let hasTrueSight3500 = false;
  let hasBuild7041 = false;
  for (const fp of srcFiles) {
    const rel = path.relative(ROOT, fp).replace(/\\/g, '/');
    const content = fs.readFileSync(fp, 'utf8');
    if (/True Sight/.test(content) && /3500/.test(content)) hasTrueSight3500 = true;
    if (/7041/.test(content)) hasBuild7041 = true;
    for (const rule of forbidden) {
      if (rule.re.test(content)) {
        errs.push(`${rel}: ${rule.label}`);
      }
    }
  }
  if (!hasTrueSight3500) errs.push('Missing True Sight 3500 mention in src/');
  if (!hasBuild7041) errs.push('Missing build 7041 mention in src/');

  // Check compiled guide prose for leaked internal identifiers (level4Cap / maxGrade:)
  const leakedIdentRe = /\blevel4Cap\b|\bmaxGrade\s*:/;
  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) continue;
    const { label, guide } = entry;
    const texts = [
      ['intro', guide.intro],
      ['firstShopTip', guide.firstShopTip],
      ['planB.summary', guide.planB?.summary],
      ['cogUpgrades.why', guide.cogUpgrades?.why],
      ['cogUpgrades.metaBranches', guide.cogUpgrades?.metaBranches],
      ...(guide.archetypes || []).map((a, i) => [`archetypes[${i}].summary`, a.summary]),
      ...(guide.tips || []).map((t, i) => [`tips[${i}].text`, t.text]),
      ...(guide.guestPicks || []).map((g, i) => [`guestPicks[${i}].why`, g.why]),
    ];
    for (const [field, val] of texts) {
      if (typeof val === 'string' && leakedIdentRe.test(val)) {
        errs.push(`${label} (${h.id}): leaked code identifier in ${field}`);
      }
    }
  }
  record('V12', 'STALE_MECHANICS_LINTER', errs);
}

// =====================================================================
// V13: V13_COG_META_BRANCHES_SYNC
// =====================================================================
{
  const errs = [];
  const BRANCH_STEMS = {
    lavka: /(?:^|[^а-яёa-z])лавк/i,
    vezenie: /(?:^|[^а-яёa-z])везени/i,
    moshch: /(?:^|[^а-яёa-z])мощ/i,
    skidki: /(?:^|[^а-яёa-z])скидк/i,
    resursy: /(?:^|[^а-яёa-z])ресурс/i,
    ataka: /(?:^|[^а-яёa-z])атак/i,
    vyzhivanie: /(?:^|[^а-яёa-z])выживани/i,
    zaklinaniya: /(?:^|[^а-яёa-z])заклинани/i,
  };

  for (const h of heroes) {
    const entry = guideByHeroId.get(h.id);
    if (!entry) continue;
    const { label, guide } = entry;
    const ladder = guide.cogUpgrades?.ladder || [];
    const text = guide.cogUpgrades?.metaBranches || '';
    if (ladder.length < 3) {
      errs.push(`${label} (${h.id}): cogUpgrades.ladder has fewer than 3 branches`);
      continue;
    }

    const sorted = [...ladder].sort((a, b) => b.investPct - a.investPct);
    const cutoff = sorted[2].investPct;
    const eligible = sorted.filter((b) => b.investPct >= cutoff);
    const eligibleById = new Map(eligible.map((b) => [b.id, b]));
    const ladderById = new Map(ladder.map((b) => [b.id, b]));

    const mentionedWithPos = [];
    for (const [branchId, re] of Object.entries(BRANCH_STEMS)) {
      const m = re.exec(text);
      if (m) {
        mentionedWithPos.push({ branchId, index: m.index });
      }
    }
    mentionedWithPos.sort((a, b) => a.index - b.index);
    const orderedMentionedIds = mentionedWithPos.map((x) => x.branchId);

    const badBranches = orderedMentionedIds.filter((id) => !eligibleById.has(id));
    const goodBranches = orderedMentionedIds.filter((id) => eligibleById.has(id));

    if (badBranches.length > 0) {
      errs.push(
        `${label} (${h.id}): metaBranches cites lower-ranked branch(es) [${badBranches.join(', ')}] (top-3 cutoff=${cutoff}%, eligible=[${eligible.map((b) => `${b.id}:${b.investPct}%`).join(', ')}])`
      );
    }
    if (goodBranches.length !== 3) {
      errs.push(
        `${label} (${h.id}): metaBranches must mention 3 eligible top-3 branches, found [${goodBranches.join(', ')}] (eligible=[${eligible.map((b) => `${b.id}:${b.investPct}%`).join(', ')}])`
      );
    }

    const citedPcts = [...text.matchAll(/(\d+)\s*%/g)].map((m) => Number(m[1]));
    if (citedPcts.length > 0) {
      const allowedPcts = new Set(goodBranches.map((id) => ladderById.get(id)?.investPct));
      for (const pct of citedPcts) {
        if (!allowedPcts.has(pct)) {
          errs.push(
            `${label} (${h.id}): metaBranches cites ${pct}%, expected [${goodBranches.map((id) => `${id}:${ladderById.get(id)?.investPct}%`).join(', ')}]`
          );
        }
      }
      if (citedPcts.length === orderedMentionedIds.length) {
        for (let i = 0; i < citedPcts.length; i += 1) {
          const bid = orderedMentionedIds[i];
          const expectedPct = ladderById.get(bid)?.investPct;
          if (typeof expectedPct === 'number' && citedPcts[i] !== expectedPct) {
            errs.push(
              `${label} (${h.id}): metaBranches percentage #${i + 1} is ${citedPcts[i]}% for '${bid}', expected ${expectedPct}%`
            );
          }
        }
      }
    }
  }

  record('V13', 'V13_COG_META_BRANCHES_SYNC', errs);
}

// =====================================================================
// REPORT
// =====================================================================
let failedChecks = 0;
for (const r of results) {
  const badge = r.ok ? 'PASS' : 'FAIL';
  console.log(`[${badge}] ${r.code} ${r.name}${r.ok ? '' : ` (${r.errors.length} issue(s))`}`);
  if (!r.ok) {
    failedChecks += 1;
    for (const e of r.errors) console.log(`   - ${e}`);
  }
}

console.log(`\nSummary: ${results.length - failedChecks}/${results.length} checks passed.`);
process.exit(failedChecks > 0 ? 1 : 0);
