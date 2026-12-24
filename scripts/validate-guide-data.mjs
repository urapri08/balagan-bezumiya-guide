#!/usr/bin/env node
/**
 * CI-валидатор целостности данных «Балаган безумия» (проверки V01–V12).
 * Сверяет src/ со слоем фактов audit/truth_7041.json и audit/pass_verification.json.
 *
 * Запуск: npm run validate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const truthJsonPath = path.join(ROOT, 'audit/truth_7041.json');
const passJsonPath = path.join(ROOT, 'audit/pass_verification.json');
if (!fs.existsSync(truthJsonPath) || !fs.existsSync(passJsonPath)) {
  console.log('[SKIP] Local reference data (audit/) not present — skipping validation.');
  process.exit(0);
}

const truth = JSON.parse(fs.readFileSync(truthJsonPath, 'utf8'));
const pass = JSON.parse(fs.readFileSync(passJsonPath, 'utf8'));

const heroesSrc = fs.readFileSync(path.join(ROOT, 'src/data/heroes.ts'), 'utf8');
const itemsSrc = fs.readFileSync(path.join(ROOT, 'src/data/items.ts'), 'utf8');
const souvsSrc = fs.readFileSync(path.join(ROOT, 'src/data/souvenirs.ts'), 'utf8');
const w1Src = fs.readFileSync(path.join(ROOT, 'src/data/wave1Guides.ts'), 'utf8');
const guidesDir = path.join(ROOT, 'src/data/guides');
const guideFiles = [
  { label: 'wave1Guides.ts', src: w1Src },
  ...(fs.existsSync(guidesDir)
    ? fs
        .readdirSync(guidesDir)
        .filter((f) => f.endsWith('.ts') && f !== 'index.ts' && f !== 'wave2TruthBase.ts')
        .sort()
        .map((f) => ({ label: `guides/${f}`, src: fs.readFileSync(path.join(guidesDir, f), 'utf8') }))
    : []),
];
const allGuidesSrc = guideFiles.map((g) => g.src).join('\n');
const advisorSrc = fs.readFileSync(path.join(ROOT, 'src/engine/advisor.ts'), 'utf8');
const truthTsPath = path.join(ROOT, 'src/data/generated/truth_7041.ts');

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

function parseHeroesTs(src) {
  const arrMatch = src.match(/export const HEROES: HeroEntry\[\] = (\[[\s\S]*\]);/);
  if (!arrMatch) throw new Error('Could not parse HEROES in src/data/heroes.ts');
  return Function(`"use strict"; return (${arrMatch[1]});`)();
}

function normalizeAttr(attr) {
  return attr === 'Универсальный' ? 'Универсал' : attr;
}

function parseRecordExport(src, exportName, fileLabel) {
  const re = new RegExp(`export const ${exportName}:[^=]+=\\s*(\\{[\\s\\S]*\\});`);
  const m = src.match(re);
  if (!m) throw new Error(`Could not parse ${exportName} in ${fileLabel}`);
  return Function(`"use strict"; return (${m[1]});`)();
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

const heroes = parseHeroesTs(heroesSrc);
const items = parseRecordExport(itemsSrc, 'ITEMS', 'src/data/items.ts');
const souvenirs = parseRecordExport(souvsSrc, 'SOUVENIRS', 'src/data/souvenirs.ts');

const truthHeroById = new Map(truth.heroes.map((h) => [HERO_ID_BY_NAME[h.name], h]));
const passHeroById = new Map(pass.heroes.map((h) => [HERO_ID_BY_NAME[h.name], h]));

// Pool lookup: itemName -> Set(heroId)
const poolByItemName = new Map();
for (const h of truth.heroes) {
  const hid = HERO_ID_BY_NAME[h.name];
  const all = new Set([
    ...(h.shopPool.craftableUpgrades || []),
    ...(h.shopPool.baseItems || []),
    ...(h.shopPool.poolRelics || []),
  ]);
  for (const name of all) {
    if (!poolByItemName.has(name)) poolByItemName.set(name, new Set());
    poolByItemName.get(name).add(hid);
  }
}
const relicByName = new Map(truth.relics.map((r) => [r.name, r]));
for (const r of truth.relics) {
  poolByItemName.set(r.name, new Set(r.heroesInPool.map((n) => HERO_ID_BY_NAME[n])));
}

// Item ID -> canonical name helper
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
  for (const h of heroes) {
    const th = truthHeroById.get(h.id);
    if (!th) {
      errs.push(`Unknown hero id: ${h.id}`);
      continue;
    }
    if (h.attr !== normalizeAttr(th.attr)) errs.push(`${h.name}: attr "${h.attr}" !== "${normalizeAttr(th.attr)}"`);
    if (h.slug !== th.slug) errs.push(`${h.name}: slug "${h.slug}" !== "${th.slug}"`);
    if (h.cost !== th.unlockCost) errs.push(`${h.name}: cost ${h.cost} !== ${th.unlockCost}`);
    if (h.patchBuild !== truth.meta.build) errs.push(`${h.name}: patchBuild ${h.patchBuild} !== ${truth.meta.build}`);
    if (!Array.isArray(h.personalSouvenirIds) || h.personalSouvenirIds.length !== 16) {
      errs.push(`${h.name}: personalSouvenirIds length ${h.personalSouvenirIds?.length ?? 0} !== 16`);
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
    const ph = passHeroById.get(h.id);
    counts[h.tier] = (counts[h.tier] || 0) + 1;
    if (!ph) {
      errs.push(`Missing pass_verification hero: ${h.id}`);
      continue;
    }
    if (h.tier !== ph.meta.tier) {
      errs.push(`${h.name}: tier "${h.tier}" !== calibrated "${ph.meta.tier}"`);
    }
  }
  if (counts.S !== 6 || counts.A !== 8 || counts.B !== 9 || counts.C !== 8) {
    errs.push(`Tier distribution mismatch: got ${JSON.stringify(counts)}, expected {S:6,A:8,B:9,C:8}`);
  }
  record('V02', 'HERO_TIER_CALIBRATION', errs);
}

// =====================================================================
// V03: SHOP_POOL_ISOLATION_GUIDES (wave1Guides.ts + advisor.ts)
// =====================================================================
{
  const errs = [];
  // Check Legion Commander section in wave1Guides.ts for illegal octarine-core / wind-waker
  const lcStart = w1Src.indexOf("heroId: 'legion_commander'");
  const sfStart = w1Src.indexOf("heroId: 'snapfire'");
  if (lcStart !== -1 && sfStart !== -1) {
    const lcBlock = w1Src.slice(lcStart, sfStart);
    if (lcBlock.includes("'octarine-core'")) errs.push("wave1Guides.ts (legion_commander): illegal 'octarine-core' (not in LC shopPool)");
    if (lcBlock.includes("'wind-waker'")) errs.push("wave1Guides.ts (legion_commander): illegal 'wind-waker' (not in LC shopPool)");
  }
  // Check advisor.ts for hardcoded octarine-core/wind-waker in LC branch
  if (/bronze-legion-emblem[\s\S]{0,400}octarine-core/.test(advisorSrc)) {
    errs.push("advisor.ts: 'bronze-legion-emblem' rule references 'octarine-core' (not in LC shopPool)");
  }
  if (/bronze-legion-emblem[\s\S]{0,1800}Wind Waker/.test(advisorSrc)) {
    errs.push("advisor.ts: LC 'bronze-legion-emblem' branch recommends 'Wind Waker' (not in LC shopPool)");
  }
  // Check itemIds and keyItems for EVERY hero block across all 31 hero guides
  const coveredHeroes = new Set();
  for (const gf of guideFiles) {
    const guideHeroStarts = [...gf.src.matchAll(/heroId:\s*'([^']+)'/g)];
    for (let i = 0; i < guideHeroStarts.length; i += 1) {
      const hid = guideHeroStarts[i][1];
      coveredHeroes.add(hid);
      const start = guideHeroStarts[i].index;
      const end = i + 1 < guideHeroStarts.length ? guideHeroStarts[i + 1].index : gf.src.length;
      const block = gf.src.slice(start, end);
      const itemIdsMatch = block.match(/itemIds:\s*\[([\s\S]*?)\]/);
      if (itemIdsMatch) {
        const ids = [...itemIdsMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
        for (const iid of ids) {
          if (!itemInHeroPool(iid, hid)) {
            errs.push(`${gf.label} (${hid}): itemIds contains out-of-pool item '${iid}'`);
          }
        }
      }
      for (const km of block.matchAll(/keyItems:\s*\{([\s\S]*?)\n\s*\},/g)) {
        for (const idm of km[1].matchAll(/^\s*'([^']+)'\s*:/gm)) {
          if (!itemInHeroPool(idm[1], hid)) {
            errs.push(`${gf.label} (${hid}): keyItems contains out-of-pool item '${idm[1]}'`);
          }
        }
      }
    }
  }
  for (const h of heroes) {
    if (!coveredHeroes.has(h.id)) {
      errs.push(`Missing interactive guide for hero '${h.id}' (${h.name})`);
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
      errs.push(`items.ts (${id}): item name "${item.name}" not found in truth_7041.json pools`);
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
  for (const tr of truth.relics) {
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
  const fixedCheck = new Map(pass.itemPriceAndRecipeFixes.map((f) => [f.id, f]));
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
  for (const [id, item] of Object.entries(items)) {
    if (!item.recipeParts || item.recipeParts.length === 0) continue;
    if (item.recipeParts.every((p) => typeof p.cost === 'number')) {
      const sum = item.recipeParts.reduce((a, p) => a + p.cost, 0);
      if (sum !== item.cost) {
        errs.push(`Item ${id}: sum(recipeParts)=${sum} !== cost=${item.cost}`);
      }
    }
  }
  // Verify referenced asset files exist on disk (including all 31 hero guides and wave2TruthBase.ts)
  const assetCheckFiles = [
    ['heroes.ts', heroesSrc],
    ['items.ts', itemsSrc],
    ['souvenirs.ts', souvsSrc],
    ...guideFiles.map((g) => [g.label, g.src]),
    ...(fs.existsSync(path.join(guidesDir, 'wave2TruthBase.ts'))
      ? [['guides/wave2TruthBase.ts', fs.readFileSync(path.join(guidesDir, 'wave2TruthBase.ts'), 'utf8')]]
      : []),
  ];
  for (const [fileLabel, src] of assetCheckFiles) {
    for (const m of src.matchAll(/\.\/assets\/[^'"]+/g)) {
      const full = path.join(ROOT, 'public', m[0].slice(2));
      if (!fs.existsSync(full)) errs.push(`${fileLabel}: broken asset path ${m[0]}`);
    }
  }
  record('V06', 'ITEM_PRICES_AND_RECIPE_SUMS', errs);
}

// =====================================================================
// V07: SOUVENIRS_184_AND_BANS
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

  // Disabled globally must NOT exist
  for (const d of truth.disabledSouvenirs) {
    if (list.some((s) => s.name === d.name)) {
      errs.push(`Disabled souvenir present in souvenirs.ts: ${d.name}`);
    }
  }
  // Voodoo Staff must be disabledForHeroes: ['largo'] and cost 4000
  const voodoo = souvenirs['death-ward'];
  if (!voodoo || voodoo.name !== 'Voodoo Staff' || voodoo.cost !== 4000) {
    errs.push("souvenirs.ts ('death-ward'): must be named 'Voodoo Staff' with cost 4000");
  }
  if (!voodoo?.disabledForHeroes?.includes('largo')) {
    errs.push("souvenirs.ts ('death-ward'): missing disabledForHeroes: ['largo']");
  }
  // Dragon Shells != Autocannon
  if (souvenirs['dragon-shells']?.grantsUltAtLv1 !== true || souvenirs['dragon-shells']?.grantsUltMaxLvPlus1 !== false) {
    errs.push('dragon-shells must have grantsUltAtLv1: true, grantsUltMaxLvPlus1: false');
  }
  if (souvenirs['autocannon']?.grantsUltAtLv1 !== true || souvenirs['autocannon']?.grantsUltMaxLvPlus1 !== true) {
    errs.push('autocannon must have grantsUltAtLv1: true, grantsUltMaxLvPlus1: true');
  }
  // Check wave1Guides.ts Largo block doesn't recommend death-ward
  const laStart = w1Src.indexOf("heroId: 'largo'");
  const muStart = w1Src.indexOf("heroId: 'muerta'");
  if (laStart !== -1 && muStart !== -1) {
    const laBlock = w1Src.slice(laStart, muStart);
    if (laBlock.includes("'death-ward'")) {
      errs.push("wave1Guides.ts (largo): still references banned 'death-ward' (Voodoo Staff)");
    }
  }
  record('V07', 'SOUVENIRS_184_AND_BANS', errs);
}

// =====================================================================
// V08: REFERENTIAL_INTEGRITY_ZERO_DANGLING
// =====================================================================
{
  const errs = [];
  for (const h of heroes) {
    for (const sid of h.personalSouvenirIds || []) {
      if (!souvenirs[sid]) errs.push(`heroes.ts (${h.id}): dangling personalSouvenirId '${sid}'`);
    }
  }
  // Check all 31 hero guides references to souvenir IDs exist in SOUVENIRS
  for (const gf of guideFiles) {
    const guideHeroStarts = [...gf.src.matchAll(/heroId:\s*'([^']+)'/g)];
    for (let i = 0; i < guideHeroStarts.length; i += 1) {
      const hid = guideHeroStarts[i][1];
      const start = guideHeroStarts[i].index;
      const end = i + 1 < guideHeroStarts.length ? guideHeroStarts[i + 1].index : gf.src.length;
      const block = gf.src.slice(start, end);
      const sharedM = block.match(/sharedSouvenirIds:\s*\[([\s\S]*?)\]/);
      const personalM = block.match(/personalSouvenirIds:\s*\[([\s\S]*?)\]/);
      for (const m of [sharedM, personalM]) {
        if (!m) continue;
        for (const sm of m[1].matchAll(/'([^']+)'/g)) {
          if (!souvenirs[sm[1]]) errs.push(`${gf.label} (${hid}): dangling souvenirId '${sm[1]}'`);
        }
      }
      for (const km of block.matchAll(/keySouvenirs:\s*\{([\s\S]*?)\n\s*\},/g)) {
        for (const idm of km[1].matchAll(/^\s*'([^']+)'\s*:/gm)) {
          if (!souvenirs[idm[1]]) errs.push(`${gf.label} (${hid}): dangling keySouvenirs '${idm[1]}'`);
        }
      }
    }
  }
  if (!allGuidesSrc) errs.push('Empty guides source');
  record('V08', 'REFERENTIAL_INTEGRITY_ZERO_DANGLING', errs);
}

// =====================================================================
// V09: AFFIXES_VALUES_AND_DUAL_STATS
// =====================================================================
{
  const errs = [];
  const totalSouvAffixes = Object.values(souvenirs).reduce((a, s) => a + (s.affixes?.length || 0), 0);
  const expectedNested = truth.souvenirs.reduce((a, s) => a + (s.affixes?.length || 0), 0);
  if (totalSouvAffixes !== expectedNested) {
    errs.push(`souvenirs.ts affix count ${totalSouvAffixes} !== truth nested ${expectedNested}`);
  }
  // Verify every souvenir affix has stats[] matching truth_7041.json
  const truthSouvByName = new Map(truth.souvenirs.map((s) => [s.name, s]));
  for (const s of Object.values(souvenirs)) {
    const ts = truthSouvByName.get(s.name);
    if (!ts) continue;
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
  // Pyrebrand +0,5/+1 without %
  const pyreAff = souvenirs['pyrebrand']?.affixes?.[0]?.stats?.find((st) => st.name.includes('восстановление'));
  if (!pyreAff || pyreAff.values[2] !== '+0,5' || pyreAff.values[3] !== '+1') {
    errs.push(`pyrebrand regen affix mismatch: ${JSON.stringify(pyreAff?.values)}`);
  }
  // Generated truth_7041.ts has all 848 affixes
  if (fs.existsSync(truthTsPath)) {
    const truthTs = fs.readFileSync(truthTsPath, 'utf8');
    const idCount = (truthTs.match(/"id":\s*"[ASINC]\d{3}"/g) || []).length;
    if (idCount < 848) errs.push(`truth_7041.ts expected >=848 affix IDs, got ${idCount}`);
  }
  record('V09', 'AFFIXES_VALUES_AND_DUAL_STATS', errs);
}

// =====================================================================
// V10: AFFIX_MIN_MAX_GRADE_RULES
// =====================================================================
{
  const errs = [];
  const truthAffixCountCap4 = truth.affixes.filter((a) => a.tags?.level4Cap).length;
  if (truthAffixCountCap4 !== 92) errs.push(`truth_7041.json level4Cap count ${truthAffixCountCap4} !== 92`);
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
  record('V10', 'AFFIX_MIN_MAX_GRADE_RULES', errs);
}

// =====================================================================
// V11: AFFIX_TAGS_COVERAGE
// =====================================================================
{
  const errs = [];
  const shard = truth.affixes.filter((a) => a.tags?.shard).length;
  const scepter = truth.affixes.filter((a) => a.tags?.scepter).length;
  const innate = truth.affixes.filter((a) => a.tags?.innate).length;
  if (shard !== 20) errs.push(`Expected 20 shard affixes in truth, got ${shard}`);
  if (scepter !== 21) errs.push(`Expected 21 scepter affixes in truth, got ${scepter}`);
  if (innate !== 29) errs.push(`Expected 29 innate affixes in truth, got ${innate}`);
  if (fs.existsSync(truthTsPath)) {
    const truthTs = fs.readFileSync(truthTsPath, 'utf8');
    const shardTrue = (truthTs.match(/"requiresShard":\s*true/g) || []).length;
    const scepterTrue = (truthTs.match(/"requiresScepter":\s*true/g) || []).length;
    const innateTrue = (truthTs.match(/"isInnate":\s*true/g) || []).length;
    if (shardTrue !== 20) errs.push(`truth_7041.ts requiresShard:true count ${shardTrue} !== 20`);
    if (scepterTrue !== 21) errs.push(`truth_7041.ts requiresScepter:true count ${scepterTrue} !== 21`);
    if (innateTrue !== 29) errs.push(`truth_7041.ts isInnate:true count ${innateTrue} !== 29`);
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
  record('V12', 'STALE_MECHANICS_LINTER', errs);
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
