#!/usr/bin/env node
/**
 * Детерминированный генератор слоя фактов src/data/generated/truth_7041.ts
 * из эталонов audit/truth_7041.json и audit/pass_verification.json.
 *
 * Запуск: node scripts/sync-from-truth.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const TRUTH_PATH = path.join(ROOT, 'audit', 'truth_7041.json');
const PASS_PATH = path.join(ROOT, 'audit', 'pass_verification.json');
const OUT_PATH = path.join(ROOT, 'src', 'data', 'generated', 'truth_7041.ts');

const truth = JSON.parse(fs.readFileSync(TRUTH_PATH, 'utf8'));
const pass = JSON.parse(fs.readFileSync(PASS_PATH, 'utf8'));

/** Канонические ID существующих 40 сувениров (для обратной совместимости со ссылками в гайдах) */
const LEGACY_SOUVENIR_IDS_BY_NAME = {
  "Commander's Warhorn": 'commanders-warhorn',
  'Stonehall Gauntlet': 'stonehall-gauntlet',
  'Bronze Legion Emblem': 'bronze-legion-emblem',
  Pyrebrand: 'pyrebrand',
  'Spread Shooter': 'spread-shooter',
  'Dragon Shells': 'dragon-shells',
  Autocannon: 'autocannon',
  Sugarsnaps: 'sugarsnaps',
  'Stomping Metronome': 'stomping-metronome',
  'Frogling Flippers': 'frogling-flippers',
  'Swan Song Score': 'swan-song-score',
  'Bottomless Gullet': 'bottomless-gullet',
  "Veilwalker's Shroud": 'veilwalkers-shroud',
  'Deadeye Flintlocks': 'deadeye-flintlocks',
  'Restless Round': 'restless-round',
  'Revenant Charm': 'revenant-charm',
  'Rage Band': 'rage-band',
  'Hypnotic Salts': 'hypnotic-salts',
  "Berserker's Kit": 'berserkers-kit',
  'Trick Hatchets': 'trick-hatchets',
  "Aggron's Lucky Tibia": 'aggrons-lucky-tibia',
  'Snowball from Cobalt': 'tag-team',
  "Yurnero's Katana": 'blade-dance',
  'Jaw of the Vile': 'jaw-of-the-vile',
  "Shopkeeper's Favor": 'shopkeepers-favor',
  "Razzil's Midas Tonic": 'goblins-greed',
  'Claszureme Cloak': 'clasureme-cloak',
  'Phoenix Ash': 'supernova',
  Unicycle: 'unicycle',
  'Nightsilver Glaive': 'moon-glaive',
  'Side Gunner': 'side-gunner',
  'Gatling Core': 'gatling-core',
  'Olympian Gauntlets': 'lightning-hands',
  'Voodoo Staff': 'death-ward',
  'Circlet of the Omniscience': 'purification',
  'Fundamental Threads': 'tether',
  'Gummy Vitamin': 'gummy-vitamin',
  'Aziyog Scythe': 'dark-rift-scythe',
  'Nothl Spear': 'berserkers-blood',
  'Flightless Tachi': 'kazurai-katana',
};

/** Канонические ID героев в src/data/heroes.ts (совпадают с именами файлов портретов) */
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

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function getSouvenirId(name) {
  return LEGACY_SOUVENIR_IDS_BY_NAME[name] || toSlug(name);
}

function normalizeAttr(attr) {
  return attr === 'Универсальный' ? 'Универсал' : attr;
}

function getHeroId(name) {
  const id = HERO_ID_BY_NAME[name];
  if (!id) throw new Error(`Unknown hero name in truth_7041.json: ${name}`);
  return id;
}

function computeMinGrade(values, stats) {
  const lines = Array.isArray(stats) && stats.length > 0 ? stats : values ? [{ values }] : [];
  if (lines.length === 0) return 1;
  let minIdx = 3;
  for (const line of lines) {
    const vals = line.values;
    if (!Array.isArray(vals) || vals.length !== 4) continue;
    for (let i = 0; i < 4; i += 1) {
      const cell = String(vals[i] ?? '').trim();
      if (cell && cell !== '—' && cell !== '-') {
        if (i < minIdx) minIdx = i;
        break;
      }
    }
  }
  return minIdx + 1;
}

function detectUltFlags(description) {
  const d = String(description || '');
  const grantsUltAtLv1 = /можно изучить на первом уровне/i.test(d);
  const grantsUltMaxLvPlus1 =
    grantsUltAtLv1 && /максимальный уровень повышается на 1/i.test(d);
  return { grantsUltAtLv1, grantsUltMaxLvPlus1 };
}

const passHeroByName = new Map(pass.heroes.map((h) => [h.name, h]));

const PATCH_META = {
  dotaPatch: '7.42a',
  patchBuild: truth.meta.build,
  patchDateIso: pass.patchDate,
  patchLabel: `7.42a • сборка ${truth.meta.build} (17 дек.)`,
  snapshot: truth.meta.snapshot,
  bossTrueSightRadius: 3500,
  largoDisabledSouvenirs: ['Voodoo Staff'],
  counts: {
    heroes: truth.meta.counts.heroes,
    builds: truth.meta.counts.builds,
    souvenirsActive: truth.meta.counts.souvenirsActive,
    souvenirsDisabled: truth.meta.counts.souvenirsDisabled,
    sharedPool: truth.meta.counts.sharedPool,
    souvHeroOnly: truth.meta.counts.souvHeroOnly,
    souvHeroAndShared: truth.meta.counts.souvHeroAndShared,
    souvSharedOnly: truth.meta.counts.souvSharedOnly,
    relics: truth.meta.counts.relics,
    affixesTotal: truth.meta.counts.affixesTotal,
    affixesByKind: truth.meta.counts.affixesByKind,
    affixShard: truth.meta.counts.affixShard,
    affixScepter: truth.meta.counts.affixScepter,
    affixInnate: truth.meta.counts.affixInnate,
    affixLevel4Cap: truth.meta.counts.affixLevel4Cap,
  },
};

const DIFFICULTY_LEVELS = truth.mechanics.difficulty;
const SHOP_CAPS_BY_ROUND = truth.mechanics.shop.priceCapByRound;
const CONSUMABLE_PRICES = truth.mechanics.prices;

const TRUTH_HEROES = truth.heroes.map((h) => {
  const ph = passHeroByName.get(h.name);
  if (!ph) throw new Error(`Hero missing in pass_verification.json: ${h.name}`);
  const id = getHeroId(h.name);
  const personalSouvenirIds = h.personalSouvenirs.map(getSouvenirId);
  if (personalSouvenirIds.length !== 16) {
    throw new Error(`Hero ${h.name} expected 16 personal souvenirs, got ${personalSouvenirIds.length}`);
  }
  return {
    id,
    name: h.name,
    slug: h.slug,
    rank: h.rank,
    attr: normalizeAttr(h.attr),
    tier: ph.meta.tier,
    unlockCost: h.unlockCost,
    pickRate: h.pickRate,
    passRateDelta: h.passRateDelta,
    evaluation: h.evaluation,
    runs: h.runs,
    bestBuild: h.bestBuild,
    bestBuildShare: h.bestBuildShare,
    personalSouvenirIds,
    personalSouvenirNames: h.personalSouvenirs,
    shopPool: {
      poolRelics: h.shopPool.poolRelics || [],
      stageRelics: h.shopPool.stageRelics || [],
      allSlotRelics: h.shopPool.allSlotRelics || [],
      craftableUpgrades: h.shopPool.craftableUpgrades || [],
      baseItems: h.shopPool.baseItems || [],
    },
  };
});

// Проверка уникальности ID сувениров
const usedSouvenirIds = new Map();
const TRUTH_SOUVENIRS = truth.souvenirs.map((s) => {
  const id = getSouvenirId(s.name);
  if (usedSouvenirIds.has(id)) {
    throw new Error(`Duplicate souvenir id "${id}" for "${s.name}" and "${usedSouvenirIds.get(id)}"`);
  }
  usedSouvenirIds.set(id, s.name);

  const heroIds = (s.heroes || []).map(getHeroId);
  const { grantsUltAtLv1, grantsUltMaxLvPlus1 } = detectUltFlags(s.description);
  const disabledForHeroes = s.name === 'Voodoo Staff' ? ['largo'] : [];

  const affixes = (s.affixes || []).map((a) => {
    const stats = (a.stats || []).map((st) => ({
      name: st.name,
      values: st.values,
      ...(st.tags && st.tags.length > 0 ? { tags: st.tags } : {}),
      ...(st.pickRate !== null && st.pickRate !== undefined ? { pickRate: st.pickRate } : {}),
    }));
    const minGrade = typeof a.minGrade === 'number' ? a.minGrade : computeMinGrade(a.values, stats);
    const maxGrade = a.tags && a.tags.level4Cap ? 4 : 7;
    return {
      id: a.id,
      stat: a.stat,
      values: a.values,
      stats,
      minGrade,
      maxGrade,
      tags: {
        shard: Boolean(a.tags?.shard),
        scepter: Boolean(a.tags?.scepter),
        innate: Boolean(a.tags?.innate),
        level4Cap: Boolean(a.tags?.level4Cap),
      },
    };
  });

  return {
    id,
    name: s.name,
    cost: s.cost,
    description: s.description,
    pickRate: s.pickRate ?? null,
    heroIds,
    heroNames: s.heroes || [],
    inSharedPool: Boolean(s.inSharedPool),
    isHeroOnly: Boolean(s.isHeroOnly),
    isSharedOnly: Boolean(s.isSharedOnly),
    disabledGlobally: false,
    disabledForHeroes,
    grantsUltAtLv1,
    grantsUltMaxLvPlus1,
    affixes,
  };
});

const DISABLED_SOUVENIRS = truth.disabledSouvenirs.map((d) => ({
  id: toSlug(d.name),
  name: d.name,
  reason: d.reason || d.note || 'Отключено в сборке 7041',
  disabledGlobally: true,
}));

const SHARED_SOUVENIR_NAMES = [...truth.sharedSouvenirNames];

const TRUTH_RELICS = truth.relics.map((r) => ({
  id: toSlug(r.name),
  name: r.name,
  cost: r.cost,
  recipeCost: r.recipeCost ?? 0,
  hasRecipePart: Boolean(r.hasRecipePart),
  components: r.components || [],
  recipeText: r.recipeText || '',
  recipeVariants: (r.recipeVariants || []).map((rv) => ({
    components: rv.components || [],
    needsRecipe: Boolean(rv.needsRecipe),
    text: rv.text || '',
  })),
  stats: r.stats || [],
  effect: r.effect || '',
  pickRate: r.pickRate ?? null,
  poolHeroIds: (r.heroesInPool || []).map(getHeroId),
  poolHeroNames: r.heroesInPool || [],
  heroCount: r.heroCount ?? (r.heroesInPool ? r.heroesInPool.length : 0),
}));

const TRUTH_AFFIXES = truth.affixes.map((a) => {
  const stats = Array.isArray(a.stats)
    ? a.stats.map((st) => ({
        name: st.name,
        values: st.values,
        ...(st.tags && st.tags.length > 0 ? { tags: st.tags } : {}),
        ...(st.pickRate !== null && st.pickRate !== undefined ? { pickRate: st.pickRate } : {}),
      }))
    : undefined;
  const level4Cap = Boolean(a.tags?.level4Cap);
  const requiresShard = Boolean(a.tags?.shard);
  const requiresScepter = Boolean(a.tags?.scepter);
  const isInnate = Boolean(a.tags?.innate);
  const hasValues = Array.isArray(a.values) && a.values.length === 4;
  const minGrade =
    typeof a.minGrade === 'number'
      ? a.minGrade
      : hasValues || (stats && stats.length > 0)
        ? computeMinGrade(a.values, stats)
        : 1;
  const maxGrade = level4Cap ? 4 : 7;

  return {
    id: a.id,
    kind: a.kind,
    source: a.source,
    ...(a.hero ? { heroId: getHeroId(a.hero), heroName: a.hero } : {}),
    ...(a.ability ? { ability: a.ability } : {}),
    ...(a.souvenir ? { souvenirId: getSouvenirId(a.souvenir), souvenirName: a.souvenir } : {}),
    ...(a.name ? { name: a.name } : {}),
    ...(a.description ? { description: a.description } : {}),
    stat: a.stat,
    values: hasValues ? a.values : null,
    ...(stats ? { stats } : {}),
    minGrade,
    maxGrade,
    requiresShard,
    requiresScepter,
    isInnate,
    level4Cap,
    ...(a.pickRate !== null && a.pickRate !== undefined ? { pickRate: a.pickRate } : {}),
  };
});

// Sanity asserts before emit
if (TRUTH_HEROES.length !== 31) throw new Error(`Expected 31 heroes, got ${TRUTH_HEROES.length}`);
if (TRUTH_SOUVENIRS.length !== 184) throw new Error(`Expected 184 active souvenirs, got ${TRUTH_SOUVENIRS.length}`);
if (SHARED_SOUVENIR_NAMES.length !== 59) throw new Error(`Expected 59 shared souvenirs, got ${SHARED_SOUVENIR_NAMES.length}`);
if (TRUTH_RELICS.length !== 25) throw new Error(`Expected 25 relics, got ${TRUTH_RELICS.length}`);
if (TRUTH_AFFIXES.length !== 848) throw new Error(`Expected 848 affixes, got ${TRUTH_AFFIXES.length}`);

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

const banner = `/* eslint-disable */
// AUTO-GENERATED FILE — DO NOT EDIT MANUALLY.
// Generated by scripts/sync-from-truth.mjs from audit/truth_7041.json + audit/pass_verification.json.
// Single Source of Truth for build 7041 (patch 2026-12-17).

import type { AffixStatLine, HeroAttr, HeroTier, ItemRecipeVariant } from '../../types/game';

export interface TruthDifficultyLevel {
  level: number | string;
  ru: string;
  en: string;
  lifePrice: number;
  carryOver: string;
}

export interface TruthHeroRecord {
  id: string;
  name: string;
  slug: string;
  rank: number;
  attr: HeroAttr;
  tier: HeroTier;
  unlockCost: number;
  pickRate: number;
  passRateDelta: number;
  evaluation: string;
  runs: number;
  bestBuild: string;
  bestBuildShare: number;
  personalSouvenirIds: string[];
  personalSouvenirNames: string[];
  shopPool: {
    poolRelics: string[];
    stageRelics: string[];
    allSlotRelics: string[];
    craftableUpgrades: string[];
    baseItems: string[];
  };
}

export interface TruthSouvenirAffixRecord {
  id: string;
  stat: string | null;
  values: [string, string, string, string];
  stats: AffixStatLine[];
  minGrade: 1 | 2 | 3 | 4;
  maxGrade: 4 | 7;
  tags: {
    shard: boolean;
    scepter: boolean;
    innate: boolean;
    level4Cap: boolean;
  };
}

export interface TruthSouvenirRecord {
  id: string;
  name: string;
  cost: number;
  description: string;
  pickRate: number | null;
  heroIds: string[];
  heroNames: string[];
  inSharedPool: boolean;
  isHeroOnly: boolean;
  isSharedOnly: boolean;
  disabledGlobally: boolean;
  disabledForHeroes: string[];
  grantsUltAtLv1: boolean;
  grantsUltMaxLvPlus1: boolean;
  affixes: TruthSouvenirAffixRecord[];
}

export interface TruthDisabledSouvenir {
  id: string;
  name: string;
  reason: string;
  disabledGlobally: true;
}

export interface TruthRelicRecord {
  id: string;
  name: string;
  cost: number;
  recipeCost: number;
  hasRecipePart: boolean;
  components: string[];
  recipeText: string;
  recipeVariants: ItemRecipeVariant[];
  stats: string[];
  effect: string;
  pickRate: number | null;
  poolHeroIds: string[];
  poolHeroNames: string[];
  heroCount: number;
}

export interface TruthAffixRecord {
  id: string;
  kind: 'ability' | 'souvenir' | 'npc' | 'cursed' | 'item';
  source: string;
  heroId?: string;
  heroName?: string;
  ability?: string;
  souvenirId?: string;
  souvenirName?: string;
  name?: string;
  description?: string;
  stat: string | null;
  values: [string, string, string, string] | null;
  stats?: AffixStatLine[];
  minGrade: 1 | 2 | 3 | 4;
  maxGrade: 4 | 7;
  requiresShard: boolean;
  requiresScepter: boolean;
  isInnate: boolean;
  level4Cap: boolean;
  pickRate?: number;
}

`;

const body = [
  `export const PATCH_META = ${JSON.stringify(PATCH_META, null, 2)} as const;`,
  `export const DIFFICULTY_LEVELS: TruthDifficultyLevel[] = ${JSON.stringify(DIFFICULTY_LEVELS, null, 2)};`,
  `export const SHOP_CAPS_BY_ROUND: Record<string, number | null> = ${JSON.stringify(SHOP_CAPS_BY_ROUND, null, 2)};`,
  `export const CONSUMABLE_PRICES = ${JSON.stringify(CONSUMABLE_PRICES, null, 2)} as const;`,
  `export const TRUTH_HEROES: TruthHeroRecord[] = ${JSON.stringify(TRUTH_HEROES, null, 2)};`,
  `export const TRUTH_SOUVENIRS: TruthSouvenirRecord[] = ${JSON.stringify(TRUTH_SOUVENIRS, null, 2)};`,
  `export const DISABLED_SOUVENIRS: TruthDisabledSouvenir[] = ${JSON.stringify(DISABLED_SOUVENIRS, null, 2)};`,
  `export const SHARED_SOUVENIR_NAMES: string[] = ${JSON.stringify(SHARED_SOUVENIR_NAMES, null, 2)};`,
  `export const TRUTH_RELICS: TruthRelicRecord[] = ${JSON.stringify(TRUTH_RELICS, null, 2)};`,
  `export const TRUTH_AFFIXES: TruthAffixRecord[] = ${JSON.stringify(TRUTH_AFFIXES, null, 2)};`,
].join('\n\n');

fs.writeFileSync(OUT_PATH, banner + body + '\n', 'utf8');

console.log(
  `[sync-from-truth] Emitted ${path.relative(ROOT, OUT_PATH)}: ` +
    `heroes=${TRUTH_HEROES.length}, souvenirs=${TRUTH_SOUVENIRS.length}, ` +
    `disabled=${DISABLED_SOUVENIRS.length}, shared=${SHARED_SOUVENIR_NAMES.length}, ` +
    `relics=${TRUTH_RELICS.length}, affixes=${TRUTH_AFFIXES.length}`
);
