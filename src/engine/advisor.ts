import type {
  ArchetypeRule,
  AttachedCursedAffix,
  CursedAffixId,
  CursedAffixLevel,
  HeroAffix,
  ItemBuildStatus,
  ItemEntry,
  RecipePartStatus,
  RunLoadout,
  SouvenirEntry,
  Wave1HeroGuide,
} from '../types/game';
import {
  CURSED_AFFIXES,
  CURSED_AFFIX_BY_ID,
  NPC_AFFIX_BY_ID,
  PURIFIER_MECHANICS,
  formatCursedAffixAttached,
  getCursedAffixAttachedValue,
} from '../data/guests';
import { HEROES } from '../data/heroes';
import { ITEMS } from '../data/items';
import { SOUVENIRS } from '../data/souvenirs';
import { TRUTH_HEROES } from '../data/generated/truth_7041';

export interface ScoredRecommendation<T> {
  entry: T;
  score: number;
  reason: string;
  currentStacks?: number[]; // уровни всех вставленных копий этой примочки (1..7)
  recommendedMinLevel?: number; // рекомендуемый уровень для покупки (2, 3 или 4)
  minLevelLabel?: string; // короткая подсказка (напр. «Лучше от Ур.3+»)
  buildStatus?: ItemBuildStatus;
  isPinnedBoot?: boolean;
  ownedComponentNote?: string;
  componentBonus?: number;
}

export interface UpgraderAdvice {
  verdict: 'BUY_NOW' | 'SAVE_OR_WAIT' | 'SKIP_EARLY';
  badge: string;
  headline: string;
  targetAffixId?: string;
  targetName?: string;
  targetImg?: string;
  upgradePath?: string;
  explanation: string;
}

export interface PurifierTargetAdvice {
  id: string;
  label: string;
  count: number;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  priorityLabel: 'Высокий' | 'Средний' | 'Низкий';
  sourceKind: 'attached' | 'standalone';
  cursedId?: CursedAffixId | 'cursed';
  level?: CursedAffixLevel;
  valueText?: string;
  parentAffixId?: string;
  parentAffixLabel?: string;
  reason: string;
}

export interface PurifierAdvice {
  show: boolean;
  cursedCount: number;
  needsCleanse: boolean;
  decisionLabel: 'Нужно очищать' | 'Не нужно очищать';
  verdict: 'BUY_NOW' | 'PRIORITY_CLEANSE' | 'OPTIONAL_OR_SKIP';
  badge: string;
  headline: string;
  explanation: string;
  shopCost: 625;
  discountCost: 500;
  pogoCount: 2;
  targets: PurifierTargetAdvice[];
}

export interface AdvisorResult {
  title: string;
  badge: string;
  accentKind: 'gold' | 'emerald' | 'amber' | 'sky';
  summary: string;
  skillNote: string;
  ultAtLv1SouvenirName: string | null;
  ultMaxLvPlus1: boolean;
  isPlanB: boolean;
  isHybrid: boolean;
  metrics: Array<{ label: string; value: string }>;
  allSelectableAffixes: HeroAffix[];
  souvenirScores: Record<string, { score: number; reason: string }>;
  recommendedItems: Array<ScoredRecommendation<ItemEntry>>;
  recommendedSouvenirs: Array<ScoredRecommendation<SouvenirEntry>>;
  recommendedAffixes: Array<ScoredRecommendation<HeroAffix>>;
  upgraderAdvice: UpgraderAdvice;
  purifierAdvice: PurifierAdvice;
  ownedComponentCount: number;
}

export const UPGRADED_BOOT_IDS = [
  'treads-of-ermacor',
  'berserkers-sabatons',
  'guardian-greaves',
  'boots-of-bearing',
  'force-boots',
  'slippers-of-the-abyss',
] as const;

const UPGRADED_BOOT_SET = new Set<string>(UPGRADED_BOOT_IDS);

export const ITEM_ID_BY_NAME = new Map<string, string>(
  Object.values(ITEMS).map((item) => [item.name, item.id])
);

const HEROES_BY_ID = new Map(HEROES.map((h) => [h.id, h]));
const TRUTH_HERO_BY_ID = new Map(TRUTH_HEROES.map((h) => [h.id, h]));

/**
 * Полный список сборных предметов и реликвий, доступных герою в его пуле лавки
 * (без базовых компонентов вроде Ogre Axe / Boots of Speed).
 * Порядок: сначала предметы гайда, затем остальные реликвии пула, затем остальные сборные улучшения (по цене убыв.).
 */
export function getHeroCraftableItemIds(
  heroId: string,
  guide: Pick<Wave1HeroGuide, 'itemIds'>
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  const pushIfValid = (id: string | undefined) => {
    if (!id || seen.has(id) || !ITEMS[id]) return;
    seen.add(id);
    result.push(id);
  };

  for (const id of guide.itemIds) {
    pushIfValid(id);
  }

  const th = TRUTH_HERO_BY_ID.get(heroId);
  if (!th) return result;

  const extraRelicIds: string[] = [];
  for (const name of th.shopPool.poolRelics ?? []) {
    const id = ITEM_ID_BY_NAME.get(name);
    if (id && !seen.has(id) && ITEMS[id]) extraRelicIds.push(id);
  }
  extraRelicIds.sort((a, b) => ITEMS[b].cost - ITEMS[a].cost || ITEMS[a].name.localeCompare(ITEMS[b].name));
  for (const id of extraRelicIds) pushIfValid(id);

  const extraCraftableIds: string[] = [];
  for (const name of [...(th.shopPool.craftableUpgrades ?? []), ...(th.shopPool.stageRelics ?? [])]) {
    const id = ITEM_ID_BY_NAME.get(name);
    if (id && !seen.has(id) && ITEMS[id]) extraCraftableIds.push(id);
  }
  extraCraftableIds.sort((a, b) => ITEMS[b].cost - ITEMS[a].cost || ITEMS[a].name.localeCompare(ITEMS[b].name));
  for (const id of extraCraftableIds) pushIfValid(id);

  return result;
}

const KNOWN_COMPONENT_COSTS: Record<string, number> = {
  Kaya: 2000,
  'Mask of Madness': 1800,
};

const ATTACK_ITEMS = new Set<string>([
  'greater-crit',
  'mjollnir',
  'bfury',
  'butterfly',
  'desolator',
  'ballista',
  'hurricane-pike',
  'monkey-king-bar',
  'hydras-breath',
  'bloodthorn',
  'devastator',
  'khanda',
  'satanic',
  'moon-shard',
  'sange-and-yasha',
  'manta',
  'falcon-blade',
  'lesser-crit',
  'maelstrom',
]);

const SPELL_ITEMS = new Set<string>([
  'octarine-core',
  'timeless-relic',
  'kaya-and-sange',
  'yasha-and-kaya',
  'bloodstone',
  'wind-waker',
  'arcane-blink',
  'gungir',
  'telescope',
  'aether-lens',
  'force-staff',
  'vermillion-robe',
  'kaya',
  'ethereal-blade',
  'crellas-crozier',
  'dagon-5',
  'refresher',
]);

const SUPPORT_ITEMS = new Set<string>([
  'caduceus',
  'paladin-sword',
  'pipe',
  'arcanists-armor',
  'ristuls-devotion',
  'mekansm',
  'wand-of-the-brine',
  'vladmir',
  'book-of-the-dead',
]);

const TANK_ITEMS = new Set<string>([
  'assault',
  'shivas-guard',
  'crimson-guard',
  'radiance',
  'overwhelming-blink',
  'giants-ring',
  'skadi',
  'minotaur-horn',
  'black-king-bar',
  'consecrated-wraps',
]);

const MELEE_HEROES = new Set<string>([
  'legion_commander',
  'kez',
  'marci',
  'kunkka',
  'mars',
  'timbersaw',
  'axe',
  'void_spirit',
  'dawnbreaker',
  'ursa',
  'largo',
  'spirit_breaker',
  'dark_seer',
]);

const ATTR_SCALE_HEROES = new Set<string>(['void_spirit', 'dark_seer', 'ursa']);
const MANA_SCALE_HEROES = new Set<string>(['crystal_maiden', 'techies', 'timbersaw']);
const MS_SCALE_HEROES = new Set<string>(['spirit_breaker']);
const BUILTIN_SUSTAIN_BRAWLERS = new Set<string>([
  'legion_commander',
  'dawnbreaker',
  'troll_warlord',
  'kunkka',
]);
const NO_ATTACK_TANKS = new Set<string>(['axe', 'timbersaw', 'largo']);
const AS_CAPPED_HEROES = new Set<string>(['troll_warlord']);

const BOOT_TIE_BREAK_ORDER: readonly string[] = [
  'treads-of-ermacor',
  'force-boots',
  'guardian-greaves',
  'slippers-of-the-abyss',
  'berserkers-sabatons',
  'boots-of-bearing',
];

const UPGRADED_BASE_BOOT_IDS = new Set<string>([
  'power-treads',
  'phase-boots',
  'arcane-boots',
  'tranquil-boots',
]);

const UPGRADED_BASE_BOOT_NAMES = new Set<string>([
  'Power Treads',
  'Phase Boots',
  'Arcane Boots',
  'Tranquil Boots',
]);

const MAJOR_BOOT_COMPONENT_NAMES = new Set<string>([
  'Vambrace',
  'Armlet of Mordiggian',
  'Mekansm',
  'Force Staff',
  'Aether Lens',
  'Mask of Madness',
  'Drum of Endurance',
  'Talisman of Evasion',
  'Buckler',
]);

export type BootRuleMode = 'active' | 'default' | 'planB';

export interface BootBuildProfile {
  attackRatio: number;
  spellRatio: number;
  supportRatio: number;
  tankRatio: number;
  effectiveMelee: boolean;
  isSupportRole: boolean;
  hasSummonOrAuraTempo: boolean;
  hasSatanicRule: boolean;
  hasSkadiOrShard: boolean;
  hasSugarsnaps: boolean;
}

export interface BootSelectionResult {
  bootId: string | null;
  profile: BootBuildProfile;
  wonByComponents: boolean;
  wonByExplicitRule: boolean;
  explicitReason: string | null;
}

export function getOwnedComponents(loadout: RunLoadout): Record<string, number> {
  const result: Record<string, number> = {};
  if (!loadout.components) return result;
  for (const [key, val] of Object.entries(loadout.components)) {
    if (typeof val === 'number' && Number.isFinite(val) && val > 0) {
      result[key] = Math.floor(val);
    }
  }
  return result;
}

export function getComponentKey(itemId: string, partName: string): string {
  return partName === 'Рецепт' ? `recipe:${itemId}` : partName;
}

function resolveEffectivePartCost(
  item: ItemEntry,
  partName: string,
  explicitCost: number | undefined,
  sumKnownOtherParts: number
): number {
  if (typeof explicitCost === 'number') return explicitCost;
  if (partName in KNOWN_COMPONENT_COSTS) return KNOWN_COMPONENT_COSTS[partName];
  const nestedId = ITEM_ID_BY_NAME.get(partName);
  if (nestedId && ITEMS[nestedId]) return ITEMS[nestedId].cost;
  if (partName === 'Рецепт') {
    return Math.max(0, item.cost - sumKnownOtherParts);
  }
  return 0;
}

export function getItemBuildStatus(
  item: ItemEntry,
  ownedComponents: Record<string, number>,
  ownedItems: Set<string>
): ItemBuildStatus {
  const recipeParts = item.recipeParts ?? [];
  if (recipeParts.length === 0) {
    return {
      totalCost: item.cost,
      ownedCost: 0,
      remainingCost: item.cost,
      ownedCount: 0,
      totalCount: 0,
      parts: [],
      ownedPartNames: [],
    };
  }

  let sumKnownOtherParts = 0;
  for (const p of recipeParts) {
    if (typeof p.cost === 'number') {
      sumKnownOtherParts += p.cost;
    } else if (p.name in KNOWN_COMPONENT_COSTS) {
      sumKnownOtherParts += KNOWN_COMPONENT_COSTS[p.name];
    } else {
      const nestedId = ITEM_ID_BY_NAME.get(p.name);
      if (nestedId && ITEMS[nestedId]) {
        sumKnownOtherParts += ITEMS[nestedId].cost;
      }
    }
  }

  const usedCountByKey: Record<string, number> = {};
  const parts: RecipePartStatus[] = [];
  const ownedPartNames: string[] = [];
  let ownedCount = 0;
  let rawOwnedCost = 0;

  for (const p of recipeParts) {
    const key = getComponentKey(item.id, p.name);
    const nestedItemId = ITEM_ID_BY_NAME.get(p.name);
    const bagCount = ownedComponents[key] ?? 0;
    const hasFullItem = Boolean(nestedItemId && ownedItems.has(nestedItemId));
    const available = bagCount + (hasFullItem ? 1 : 0);
    const usedSoFar = usedCountByKey[key] ?? 0;
    const owned = usedSoFar < available;
    const source: RecipePartStatus['source'] = owned
      ? usedSoFar < bagCount
        ? 'component'
        : 'item'
      : null;

    usedCountByKey[key] = usedSoFar + 1;

    if (owned) {
      ownedCount += 1;
      ownedPartNames.push(p.name);
      rawOwnedCost += resolveEffectivePartCost(item, p.name, p.cost, sumKnownOtherParts);
    }

    parts.push({
      name: p.name,
      key,
      img: p.img,
      cost: p.cost,
      owned,
      source,
      nestedItemId,
    });
  }

  const totalCount = recipeParts.length;
  const ownedCost = ownedCount === totalCount ? item.cost : Math.min(item.cost, rawOwnedCost);
  const remainingCost = ownedCount === totalCount ? 0 : Math.max(0, item.cost - ownedCost);

  return {
    totalCost: item.cost,
    ownedCost,
    remainingCost,
    ownedCount,
    totalCount,
    parts,
    ownedPartNames,
  };
}

export function toggleOwnedComponent(
  loadout: RunLoadout,
  componentKey: string,
  delta?: 1 | -1
): RunLoadout {
  const nextComponents = getOwnedComponents(loadout);
  const current = nextComponents[componentKey] ?? 0;
  const nextCount =
    delta !== undefined ? Math.max(0, current + delta) : current > 0 ? 0 : 1;

  if (nextCount <= 0) {
    delete nextComponents[componentKey];
  } else {
    nextComponents[componentKey] = nextCount;
  }

  return {
    ...loadout,
    souvenirs: [...loadout.souvenirs],
    items: [...loadout.items],
    components: nextComponents,
  };
}

export function toggleRecipePart(
  loadout: RunLoadout,
  _itemId: string,
  part: Pick<RecipePartStatus, 'key' | 'owned' | 'source' | 'nestedItemId'>
): RunLoadout {
  if (!part.owned) {
    return toggleOwnedComponent(loadout, part.key, 1);
  }
  if (part.source === 'component') {
    return toggleOwnedComponent(loadout, part.key, -1);
  }
  if (part.source === 'item' && part.nestedItemId) {
    return removeCompletedItem(loadout, part.nestedItemId);
  }
  return loadout;
}

export function acquireCompletedItem(loadout: RunLoadout, itemId: string): RunLoadout {
  const nextComponents = getOwnedComponents(loadout);
  let nextItems = [...loadout.items];
  const alreadyOwned = nextItems.includes(itemId);

  if (alreadyOwned) {
    return {
      ...loadout,
      souvenirs: [...loadout.souvenirs],
      items: nextItems,
      components: nextComponents,
    };
  }

  const item = ITEMS[itemId];
  nextItems.push(itemId);

  if (item) {
    const selfKey = item.name;
    if ((nextComponents[selfKey] ?? 0) > 0) {
      const remainingSelf = nextComponents[selfKey] - 1;
      if (remainingSelf <= 0) delete nextComponents[selfKey];
      else nextComponents[selfKey] = remainingSelf;
    }

    for (const part of item.recipeParts ?? []) {
      const key = getComponentKey(itemId, part.name);
      if ((nextComponents[key] ?? 0) > 0) {
        const remaining = nextComponents[key] - 1;
        if (remaining <= 0) delete nextComponents[key];
        else nextComponents[key] = remaining;
      } else {
        const nestedId = ITEM_ID_BY_NAME.get(part.name);
        if (nestedId && nextItems.includes(nestedId)) {
          nextItems = nextItems.filter((id) => id !== nestedId);
        }
      }
    }
  }

  return {
    ...loadout,
    souvenirs: [...loadout.souvenirs],
    items: nextItems,
    components: nextComponents,
  };
}

export function removeCompletedItem(loadout: RunLoadout, itemId: string): RunLoadout {
  return {
    ...loadout,
    souvenirs: [...loadout.souvenirs],
    items: loadout.items.filter((id) => id !== itemId),
    components: getOwnedComponents(loadout),
  };
}

function formatOwnedPartNames(names: string[]): string {
  const counts = new Map<string, number>();
  for (const name of names) {
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => (count > 1 ? `${name} ×${count}` : name))
    .join(', ');
}

function computeBootBuildProfile(
  guide: Pick<Wave1HeroGuide, 'heroId'>,
  activeRuleSets: Array<Pick<ArchetypeRule, 'keyItems'>>,
  pickedSouvenirs: Set<string>,
  ownedItems: Set<string>
): BootBuildProfile {
  const hero = HEROES_BY_ID.get(guide.heroId);
  let atk = 0;
  let spl = 0;
  let sup = 0;
  let tnk = 0;
  let hasBfury = false;
  let hasHydras = false;
  let hasSummonOrAuraTempo = false;
  let hasSatanicRule = false;
  let hasSkadiOrShard = ownedItems.has('skadi') || ownedItems.has('aghanims-shard');

  for (const rs of activeRuleSets) {
    for (const [itemId, rule] of Object.entries(rs.keyItems)) {
      if (!rule) continue;
      if (ATTACK_ITEMS.has(itemId)) atk += rule.score;
      else if (SPELL_ITEMS.has(itemId)) spl += rule.score;
      else if (SUPPORT_ITEMS.has(itemId)) sup += rule.score;
      else if (TANK_ITEMS.has(itemId)) tnk += rule.score;

      if (itemId === 'bfury') hasBfury = true;
      if (itemId === 'hydras-breath') hasHydras = true;
      if (itemId === 'book-of-the-dead' || itemId === 'ristuls-devotion') {
        hasSummonOrAuraTempo = true;
      }
      if (itemId === 'satanic') hasSatanicRule = true;
      if (itemId === 'skadi' || itemId === 'aghanims-shard') hasSkadiOrShard = true;
    }
  }

  const OWNED_ITEM_PROFILE_WEIGHT = 85;
  for (const itemId of ownedItems) {
    if (
      UPGRADED_BOOT_SET.has(itemId) ||
      UPGRADED_BASE_BOOT_IDS.has(itemId) ||
      ITEMS[itemId]?.category === 'Обувь'
    ) {
      continue;
    }
    if (ATTACK_ITEMS.has(itemId)) atk += OWNED_ITEM_PROFILE_WEIGHT;
    else if (SPELL_ITEMS.has(itemId)) spl += OWNED_ITEM_PROFILE_WEIGHT;
    else if (SUPPORT_ITEMS.has(itemId)) sup += OWNED_ITEM_PROFILE_WEIGHT;
    else if (TANK_ITEMS.has(itemId)) tnk += OWNED_ITEM_PROFILE_WEIGHT;

    if (itemId === 'bfury') hasBfury = true;
    if (itemId === 'hydras-breath') hasHydras = true;
    if (itemId === 'book-of-the-dead' || itemId === 'ristuls-devotion') {
      hasSummonOrAuraTempo = true;
    }
    if (itemId === 'satanic') hasSatanicRule = true;
  }

  const total = Math.max(1, atk + spl + sup + tnk);
  const effectiveMelee =
    MELEE_HEROES.has(guide.heroId) ||
    (guide.heroId === 'troll_warlord' && hasBfury && !hasHydras);

  return {
    attackRatio: atk / total,
    spellRatio: spl / total,
    supportRatio: sup / total,
    tankRatio: tnk / total,
    effectiveMelee,
    isSupportRole: hero?.role === 'Поддержка / Лечение',
    hasSummonOrAuraTempo,
    hasSatanicRule,
    hasSkadiOrShard,
    hasSugarsnaps: pickedSouvenirs.has('sugarsnaps'),
  };
}

function baseBootHintScore(
  bootId: string,
  rs: Pick<ArchetypeRule, 'keyItems'>
): number {
  if (bootId === 'treads-of-ermacor') return rs.keyItems['power-treads']?.score ?? 0;
  if (bootId === 'berserkers-sabatons' || bootId === 'slippers-of-the-abyss') {
    return rs.keyItems['phase-boots']?.score ?? 0;
  }
  if (bootId === 'guardian-greaves') return rs.keyItems['arcane-boots']?.score ?? 0;
  if (bootId === 'boots-of-bearing') return rs.keyItems['tranquil-boots']?.score ?? 0;
  return 0;
}

function computeComponentAxisScore(
  bootId: string,
  ownedComponents: Record<string, number>,
  ownedItems: Set<string>
): {
  axis4: number;
  ownedCost: number;
  hasOwnedBaseBoot: boolean;
  hasOwnedMajorComponent: boolean;
} {
  const item = ITEMS[bootId];
  if (!item) {
    return { axis4: 0, ownedCost: 0, hasOwnedBaseBoot: false, hasOwnedMajorComponent: false };
  }
  const status = getItemBuildStatus(item, ownedComponents, ownedItems);
  if (status.ownedCount === 0) {
    return { axis4: 0, ownedCost: 0, hasOwnedBaseBoot: false, hasOwnedMajorComponent: false };
  }

  let compPts = 0;
  let hasOwnedBaseBoot = false;
  let hasOwnedMajorComponent = false;
  for (const part of status.parts) {
    if (!part.owned) continue;
    if (UPGRADED_BASE_BOOT_NAMES.has(part.name)) {
      compPts += 72;
      hasOwnedBaseBoot = true;
    } else if (MAJOR_BOOT_COMPONENT_NAMES.has(part.name)) {
      compPts += 22;
      hasOwnedMajorComponent = true;
    } else if (part.name === 'Boots of Speed') {
      compPts += 4;
    } else {
      compPts += 8;
    }
  }

  const costRatio = status.totalCost > 0 ? status.ownedCost / status.totalCost : 0;
  return {
    axis4: Math.min(82, compPts) + costRatio * 10,
    ownedCost: status.ownedCost,
    hasOwnedBaseBoot,
    hasOwnedMajorComponent,
  };
}

export interface AttachedCursedRef {
  affixId: string;
  copyIndex: number;
  parentLevel: number;
  cursedId: CursedAffixId | 'cursed';
  level: CursedAffixLevel;
}

export interface RunModifierState {
  cursedCounts: Partial<Record<CursedAffixId | 'cursed', number>>;
  standaloneCursedCounts: Partial<Record<CursedAffixId | 'cursed', number>>;
  attachedCursedList: AttachedCursedRef[];
  totalCursedCount: number;
  npcIdSet: Set<string>;
  npcCounts: Record<string, number>;
  legacyNpcStrings: string[];
  shopPriceDeltaPct: number;
  msNeed: number;
  manaNeed: number;
  hpNeed: number;
}

export function extractRunModifiers(
  loadout: Pick<
    RunLoadout,
    'cursedAffixes' | 'npcAffixes' | 'attachedCursedAffixes' | 'affixStacks' | 'affixLevels' | 'affixes'
  >
): RunModifierState {
  const cursedCounts: Partial<Record<CursedAffixId | 'cursed', number>> = {};
  const standaloneCursedCounts: Partial<Record<CursedAffixId | 'cursed', number>> = {};
  const attachedCursedList: AttachedCursedRef[] = [];
  let totalCursedCount = 0;

  if (loadout.cursedAffixes) {
    for (const [rawKey, rawVal] of Object.entries(loadout.cursedAffixes)) {
      if (typeof rawVal !== 'number' || !Number.isFinite(rawVal) || rawVal <= 0) continue;
      const count = Math.floor(rawVal);
      if (count <= 0) continue;
      const key: CursedAffixId | 'cursed' =
        rawKey in CURSED_AFFIX_BY_ID ? (rawKey as CursedAffixId) : 'cursed';
      standaloneCursedCounts[key] = (standaloneCursedCounts[key] ?? 0) + count;
      cursedCounts[key] = (cursedCounts[key] ?? 0) + count;
      totalCursedCount += count;
    }
  }

  if (loadout.attachedCursedAffixes) {
    const hasParentInfo =
      loadout.affixStacks !== undefined ||
      loadout.affixLevels !== undefined ||
      loadout.affixes !== undefined;

    if (hasParentInfo) {
      const stacks = getAffixStacks({
        affixStacks: loadout.affixStacks,
        affixLevels: loadout.affixLevels,
        affixes: loadout.affixes,
      });
      const aligned = getAttachedCursedAffixes({
        affixStacks: stacks,
        attachedCursedAffixes: loadout.attachedCursedAffixes,
      });
      for (const [affixId, arr] of Object.entries(aligned)) {
        const parentArr = stacks[affixId] ?? [];
        for (let copyIndex = 0; copyIndex < arr.length; copyIndex++) {
          const item = arr[copyIndex];
          if (!item) continue;
          const key: CursedAffixId | 'cursed' =
            item.id in CURSED_AFFIX_BY_ID ? (item.id as CursedAffixId) : 'cursed';
          const level = clampCursedLevel(item.level);
          const parentLevel = parentArr[copyIndex] ?? 1;
          cursedCounts[key] = (cursedCounts[key] ?? 0) + level;
          totalCursedCount += 1;
          attachedCursedList.push({
            affixId,
            copyIndex,
            parentLevel,
            cursedId: key,
            level,
          });
        }
      }
    } else {
      for (const [affixId, arr] of Object.entries(loadout.attachedCursedAffixes)) {
        if (!Array.isArray(arr)) continue;
        for (let copyIndex = 0; copyIndex < arr.length; copyIndex++) {
          const item = arr[copyIndex];
          if (!item || typeof item !== 'object') continue;
          if (item.id !== 'cursed' && !(item.id in CURSED_AFFIX_BY_ID)) continue;
          const key: CursedAffixId | 'cursed' =
            item.id in CURSED_AFFIX_BY_ID ? (item.id as CursedAffixId) : 'cursed';
          const level = clampCursedLevel(item.level);
          cursedCounts[key] = (cursedCounts[key] ?? 0) + level;
          totalCursedCount += 1;
          attachedCursedList.push({
            affixId,
            copyIndex,
            parentLevel: 1,
            cursedId: key,
            level,
          });
        }
      }
    }
  }

  const npcIdSet = new Set<string>();
  const npcCounts: Record<string, number> = {};
  const legacyNpcStrings: string[] = [];

  for (const raw of loadout.npcAffixes ?? []) {
    if (typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (trimmed in NPC_AFFIX_BY_ID) {
      npcIdSet.add(trimmed);
      npcCounts[trimmed] = (npcCounts[trimmed] ?? 0) + 1;
    } else {
      legacyNpcStrings.push(trimmed);
    }
  }

  const c001 = cursedCounts.C001 ?? 0;
  const c005 = cursedCounts.C005 ?? 0;
  const c006 = cursedCounts.C006 ?? 0;
  const c007 = cursedCounts.C007 ?? 0;
  const n015 = npcCounts.N015 ?? 0;

  const shopPriceDeltaPct = c007 - n015 * 10;
  const msNeed = Math.min(6, c001 + (npcIdSet.has('N016') ? 3 : 0));
  const manaNeed = Math.min(6, c006 + (npcIdSet.has('N015') ? 3 : 0));
  const hpNeed = Math.min(6, c005 + (npcIdSet.has('N017') ? 3 : 0) + (npcIdSet.has('N020') ? 2 : 0));

  return {
    cursedCounts,
    standaloneCursedCounts,
    attachedCursedList,
    totalCursedCount,
    npcIdSet,
    npcCounts,
    legacyNpcStrings,
    shopPriceDeltaPct,
    msNeed,
    manaNeed,
    hpNeed,
  };
}

export interface BootSelectionOptions {
  ruleMode?: BootRuleMode;
  pickedSouvenirs?: Set<string>;
  cursedAffixes?: Record<string, number>;
  attachedCursedAffixes?: RunLoadout['attachedCursedAffixes'];
  affixStacks?: RunLoadout['affixStacks'];
  npcAffixes?: string[];
  modState?: RunModifierState;
}

export function evaluateBestUpgradedBoot(
  guide: Pick<Wave1HeroGuide, 'heroId' | 'itemIds'>,
  activeRuleSets: Array<Pick<ArchetypeRule, 'keyItems'>>,
  ownedComponents: Record<string, number>,
  ownedItems: Set<string>,
  options?: BootSelectionOptions
): BootSelectionResult {
  const ruleMode: BootRuleMode = options?.ruleMode ?? 'default';
  const pickedSouvenirs = options?.pickedSouvenirs ?? new Set<string>();
  const profile = computeBootBuildProfile(guide, activeRuleSets, pickedSouvenirs, ownedItems);
  const modState =
    options?.modState ??
    extractRunModifiers({
      cursedAffixes: options?.cursedAffixes,
      attachedCursedAffixes: options?.attachedCursedAffixes,
      affixStacks: options?.affixStacks,
      npcAffixes: options?.npcAffixes,
    });

  if (UPGRADED_BOOT_IDS.some((id) => ownedItems.has(id))) {
    return {
      bootId: null,
      profile,
      wonByComponents: false,
      wonByExplicitRule: false,
      explicitReason: null,
    };
  }

  const bootCandidates = getHeroCraftableItemIds(guide.heroId, guide).filter(
    (id) => UPGRADED_BOOT_SET.has(id) && Boolean(ITEMS[id])
  );
  if (bootCandidates.length === 0) {
    return {
      bootId: null,
      profile,
      wonByComponents: false,
      wonByExplicitRule: false,
      explicitReason: null,
    };
  }

  const hero = HEROES_BY_ID.get(guide.heroId);
  const attr = hero?.attr ?? 'Сила';
  const rsLen = Math.max(1, activeRuleSets.length);
  const explicitWeight = ruleMode === 'active' ? 24 : ruleMode === 'default' ? 16 : 8;
  const {
    attackRatio,
    spellRatio,
    supportRatio,
    tankRatio,
    effectiveMelee,
    isSupportRole,
    hasSummonOrAuraTempo,
    hasSatanicRule,
    hasSkadiOrShard,
    hasSugarsnaps,
  } = profile;

  const isSoleActive = ruleMode === 'active' && activeRuleSets.length === 1;
  const soleRule = isSoleActive ? activeRuleSets[0] : null;
  let soleTopId: string | null = null;
  if (soleRule) {
    let topScore = 0;
    let tied = false;
    for (const id of bootCandidates) {
      const s = soleRule.keyItems[id]?.score ?? 0;
      if (s > topScore) {
        topScore = s;
        soleTopId = id;
        tied = false;
      } else if (s === topScore && s > 0) {
        tied = true;
      }
    }
    if (tied || topScore === 0) soleTopId = null;
  }

  const scored = bootCandidates.map((id) => {
    // Axis 1: explicit rules + base-boot hints
    let sumExplicit = 0;
    let sumBaseHint = 0;
    let bestExplicitScore = 0;
    let bestExplicitReason: string | null = null;

    for (const rs of activeRuleSets) {
      const exp = rs.keyItems[id];
      if (exp) {
        sumExplicit += exp.score;
        if (exp.score > bestExplicitScore) {
          bestExplicitScore = exp.score;
          bestExplicitReason = exp.reason;
        }
      }
      sumBaseHint += baseBootHintScore(id, rs);
    }
    const avgExplicit = sumExplicit / rsLen;
    const avgBaseHint = sumBaseHint / rsLen;
    const isSoleActiveTop = soleTopId === id;
    const axis1 =
      (avgExplicit / 100) * explicitWeight +
      (isSoleActiveTop ? 10 : 0) +
      (avgBaseHint / 100) * 10;

    // Axis 2: build profile (4-way ratio without flat caster bias)
    let axis2 = 0;
    if (id === 'treads-of-ermacor') {
      axis2 = 4 + 28 * attackRatio + 22 * tankRatio + 10 * spellRatio + (hasSugarsnaps ? 10 : 0);
    } else if (id === 'force-boots') {
      axis2 = 30 * spellRatio + (supportRatio < 0.2 ? 5 : 0);
      if (attackRatio >= 0.4) axis2 -= 12;
      if (supportRatio >= 0.25) axis2 -= 10;
      if (
        effectiveMelee &&
        (tankRatio >= 0.35 || isSupportRole) &&
        guide.heroId !== 'timbersaw' &&
        guide.heroId !== 'dark_seer'
      ) {
        axis2 -= 10;
      }
    } else if (id === 'guardian-greaves') {
      axis2 =
        34 * supportRatio +
        8 * tankRatio +
        6 * spellRatio +
        (isSupportRole && attackRatio < 0.25 && supportRatio >= 0.15 ? 8 : 0);
      if (attackRatio >= 0.35) axis2 -= 14;
    } else if (id === 'boots-of-bearing') {
      axis2 = 24 * supportRatio + (hasSummonOrAuraTempo && attackRatio < 0.3 ? 14 : 0);
      if (attackRatio >= 0.4) axis2 -= 10;
    } else if (id === 'berserkers-sabatons') {
      axis2 = 24 * attackRatio + (attackRatio >= 0.25 ? 12 * tankRatio : 0);
      if (!effectiveMelee) axis2 -= 12;
      if (NO_ATTACK_TANKS.has(guide.heroId)) axis2 -= 16;
      if (attackRatio < 0.25) axis2 -= 10;
    } else if (id === 'slippers-of-the-abyss') {
      axis2 = 26 * attackRatio + (effectiveMelee ? 8 : -14);
      if (attackRatio < 0.2 && !MS_SCALE_HEROES.has(guide.heroId)) axis2 -= 12;
    }

    // Axis 3: attribute / innate synergy
    let axis3 = 0;
    if (id === 'treads-of-ermacor') {
      if (attr === 'Универсал') axis3 += 8;
      if (ATTR_SCALE_HEROES.has(guide.heroId)) {
        axis3 += guide.heroId === 'ursa' ? (hasSkadiOrShard ? 12 : 4) : 10;
      }
      if (NO_ATTACK_TANKS.has(guide.heroId)) axis3 += 8;
    } else if (id === 'force-boots') {
      if (MANA_SCALE_HEROES.has(guide.heroId)) axis3 += 8;
      if (!effectiveMelee && spellRatio >= 0.4 && attackRatio < 0.25 && supportRatio < 0.2) {
        axis3 += 6;
      }
    } else if (id === 'berserkers-sabatons') {
      if (
        attr === 'Сила' &&
        effectiveMelee &&
        !NO_ATTACK_TANKS.has(guide.heroId) &&
        attackRatio >= 0.25
      ) {
        axis3 += 10;
      }
      if (BUILTIN_SUSTAIN_BRAWLERS.has(guide.heroId) && (attackRatio >= 0.3 || hasSatanicRule)) {
        axis3 += 6;
      }
    } else if (id === 'slippers-of-the-abyss') {
      if (MS_SCALE_HEROES.has(guide.heroId)) axis3 += 18;
      if (effectiveMelee && (attr === 'Ловкость' || guide.heroId === 'marci')) axis3 += 8;
      if (AS_CAPPED_HEROES.has(guide.heroId)) axis3 -= 12;
      if (guide.heroId === 'void_spirit') axis3 -= 8;
    }

    // Axis 4: owned base boots & components continuity + cursed/guest needs (MS / Mana / HP)
    const { axis4, ownedCost, hasOwnedBaseBoot, hasOwnedMajorComponent } =
      computeComponentAxisScore(id, ownedComponents, ownedItems);
    let modBootAxis = 0;
    if (modState.msNeed > 0) {
      if (id === 'force-boots') modBootAxis += Math.min(9, modState.msNeed * 2.5);
      else if (id === 'boots-of-bearing') modBootAxis += Math.min(8, modState.msNeed * 2);
      else if (id === 'slippers-of-the-abyss') {
        modBootAxis +=
          effectiveMelee || MS_SCALE_HEROES.has(guide.heroId)
            ? Math.min(7, modState.msNeed * 2)
            : Math.min(4, modState.msNeed);
      } else if (id === 'treads-of-ermacor') {
        modBootAxis += Math.min(5, modState.msNeed * 1.5);
      }
    }
    if (modState.manaNeed > 0) {
      if (id === 'guardian-greaves') modBootAxis += Math.min(9, modState.manaNeed * 2.5);
      else if (id === 'force-boots') modBootAxis += Math.min(8, modState.manaNeed * 2.2);
      else if (id === 'treads-of-ermacor') modBootAxis += Math.min(6, modState.manaNeed * 1.8);
      else if (id === 'berserkers-sabatons') modBootAxis -= Math.min(4, modState.manaNeed);
    }
    if (modState.hpNeed > 0) {
      if (id === 'treads-of-ermacor') modBootAxis += Math.min(6, modState.hpNeed * 1.5);
      else if (id === 'guardian-greaves') modBootAxis += Math.min(5, modState.hpNeed * 1.2);
      else if (
        id === 'berserkers-sabatons' &&
        (modState.npcIdSet.has('N017') || modState.npcIdSet.has('N020')) &&
        !BUILTIN_SUSTAIN_BRAWLERS.has(guide.heroId)
      ) {
        modBootAxis -= 4;
      }
    }

    const effectiveAxis2 = axis4 >= 50 ? Math.max(0, axis2) : axis2;
    const totalScore = axis1 + effectiveAxis2 + axis3 + axis4 + modBootAxis;
    const baseWithoutComponents = axis1 + axis2 + axis3 + modBootAxis;

    return {
      id,
      totalScore,
      baseWithoutComponents,
      axis1,
      axis4,
      ownedCost,
      hasOwnedBaseBoot,
      hasOwnedMajorComponent,
      bestExplicitReason,
      hasExplicit: bestExplicitScore > 0,
    };
  });

  const anyHasOwnedBaseBoot = scored.some((c) => c.hasOwnedBaseBoot);

  scored.sort((a, b) => {
    if (anyHasOwnedBaseBoot) {
      const aEligible = a.hasOwnedBaseBoot || a.hasOwnedMajorComponent;
      const bEligible = b.hasOwnedBaseBoot || b.hasOwnedMajorComponent;
      if (aEligible !== bEligible) return aEligible ? -1 : 1;
    }
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    if (b.ownedCost !== a.ownedCost) return b.ownedCost - a.ownedCost;
    return BOOT_TIE_BREAK_ORDER.indexOf(a.id) - BOOT_TIE_BREAK_ORDER.indexOf(b.id);
  });

  const winner = scored[0];
  const baseWinner = scored
    .slice()
    .sort((a, b) => {
      if (b.baseWithoutComponents !== a.baseWithoutComponents) {
        return b.baseWithoutComponents - a.baseWithoutComponents;
      }
      return BOOT_TIE_BREAK_ORDER.indexOf(a.id) - BOOT_TIE_BREAK_ORDER.indexOf(b.id);
    })[0];

  const wonByComponents = winner.axis4 > 0 && baseWinner.id !== winner.id;
  const wonByExplicitRule =
    ruleMode === 'active' && winner.hasExplicit && Boolean(winner.bestExplicitReason) && !wonByComponents;

  return {
    bootId: winner.id,
    profile,
    wonByComponents,
    wonByExplicitRule,
    explicitReason: winner.bestExplicitReason,
  };
}

export function selectBestUpgradedBootId(
  guide: Pick<Wave1HeroGuide, 'heroId' | 'itemIds'>,
  activeRuleSets: Array<Pick<ArchetypeRule, 'keyItems'>>,
  ownedComponents: Record<string, number>,
  ownedItems: Set<string>,
  options?: BootSelectionOptions
): string | null {
  return evaluateBestUpgradedBoot(guide, activeRuleSets, ownedComponents, ownedItems, options).bootId;
}

function buildBootReason(
  bootId: string,
  guide: Pick<Wave1HeroGuide, 'heroId'>,
  selection: BootSelectionResult,
  buildStatus: ItemBuildStatus,
  modState?: RunModifierState
): string {
  const entry = ITEMS[bootId];
  const hero = HEROES_BY_ID.get(guide.heroId);
  const attr = hero?.attr ?? 'Сила';
  const compPrefix =
    buildStatus.ownedCount > 0 && buildStatus.ownedPartNames.length > 0
      ? `У вас уже собраны ${formatOwnedPartNames(buildStatus.ownedPartNames)} — выгоднее доделать ${entry?.name ?? bootId}. `
      : '';

  const modNotes: string[] = [];
  if (modState) {
    if (
      modState.msNeed > 0 &&
      (bootId === 'force-boots' ||
        bootId === 'boots-of-bearing' ||
        bootId === 'slippers-of-the-abyss' ||
        bootId === 'treads-of-ermacor')
    ) {
      modNotes.push('компенсирует потерю скорости передвижения');
    }
    if (
      modState.manaNeed > 0 &&
      (bootId === 'guardian-greaves' || bootId === 'force-boots' || bootId === 'treads-of-ermacor')
    ) {
      modNotes.push('закрывает нехватку маны');
    }
    if (
      modState.hpNeed > 0 &&
      (bootId === 'treads-of-ermacor' || bootId === 'guardian-greaves')
    ) {
      modNotes.push('добавляет запас HP/сустейна');
    }
  }
  const modSuffix = modNotes.length > 0 ? ` (${modNotes.join(' и ')}.)` : '';

  if (selection.wonByExplicitRule && selection.explicitReason) {
    return `${compPrefix}${selection.explicitReason}${modSuffix}`;
  }

  let body = '';
  if (bootId === 'treads-of-ermacor') {
    if (guide.heroId === 'dark_seer') {
      body =
        'Переключение в Интеллект (+42 INT, +504 маны) разгоняет скорость атаки через Quick Wit и усиливает иллюзии/удары без потерь по мане (или +924 HP на Силе).';
    } else if (attr === 'Универсал' || guide.heroId === 'void_spirit') {
      body =
        '+66 суммарных атрибутов и переключение в Интеллект (+504 маны) или Силу (+924 HP) — максимум урона, маны и выживаемости без потери HP.';
    } else if (NO_ATTACK_TANKS.has(guide.heroId) || selection.profile.tankRatio >= 0.45) {
      body =
        '+924 HP на Силе или +504 маны на Интеллекте с +70 MS — плотность и сустейн без потери здоровья от Armlet.';
    } else {
      body =
        '+42 к основному атрибуту, +30 к скорости атаки и +70 к скорости передвижения — максимальный ДПС и гибкость.';
    }
  } else if (bootId === 'force-boots') {
    body =
      '+115 MS, +200 к дальности заклинаний, +420 маны (+3.0/с), +30 регена HP и активный толчок с развеиванием — лучший сапог для спам-каста и кайта.';
  } else if (bootId === 'guardian-greaves') {
    body =
      'Командный хил (+325 HP / +200 маны), +7 брони и снятие дебаффов без смещения позиции — опора для командной выживаемости.';
  } else if (bootId === 'boots-of-bearing') {
    body =
      'Аура +20 MS и активные +50 AS / +15% MS с иммунитетом к замедлениям ускоряют всю команду и усиливают темп/призывы.';
  } else if (bootId === 'berserkers-sabatons') {
    body =
      "Под ваш встроенный отхил активка Mordiggian's Oath даёт до +110 урона, +15 брони и +660 HP с прохождением сквозь врагов.";
  } else if (bootId === 'slippers-of-the-abyss') {
    if (MS_SCALE_HEROES.has(guide.heroId)) {
      body =
        '+65 MS и активные +30% MS напрямую усиливают Greater Bash вместе с +50 урона, 25% вампиризма и 20% уклонения без потери HP.';
    } else {
      body =
        '+50 урона, 25% вампиризма, 20% уклонения и +110 AS в активке — максимальный ближний ДПС и выживаемость без дрейна −45 HP/с.';
    }
  } else {
    body = entry?.effect ?? '';
  }

  return `${compPrefix}${body}${modSuffix}`;
}

/**
 * Нормализация стеков примочек: поддерживает и старый формат (affixes / affixLevels),
 * и многократный формат affixStacks: Record<id, number[]> (уровни 1..7).
 */
export function getAffixStacks(loadout: Pick<RunLoadout, 'affixStacks' | 'affixLevels' | 'affixes'>): Record<string, number[]> {
  const stacks: Record<string, number[]> = {};
  if (loadout.affixStacks) {
    for (const [id, arr] of Object.entries(loadout.affixStacks)) {
      if (Array.isArray(arr) && arr.length > 0) stacks[id] = [...arr];
    }
  } else if (loadout.affixLevels) {
    for (const [id, lv] of Object.entries(loadout.affixLevels)) {
      if (lv > 0) stacks[id] = [lv];
    }
  } else if (loadout.affixes) {
    for (const id of loadout.affixes) {
      stacks[id] = [3];
    }
  }
  return stacks;
}

function clampCursedLevel(level: unknown): CursedAffixLevel {
  if (typeof level !== 'number' || !Number.isFinite(level)) return 1;
  const rounded = Math.round(level);
  if (rounded <= 1) return 1;
  if (rounded === 2) return 2;
  if (rounded === 3) return 3;
  return 4;
}

function normalizeAttachedEntry(raw: unknown): AttachedCursedAffix | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as { id?: unknown; level?: unknown };
  if (typeof obj.id !== 'string') return null;
  if (obj.id !== 'cursed' && !(obj.id in CURSED_AFFIX_BY_ID)) return null;
  return {
    id: obj.id as CursedAffixId | 'cursed',
    level: clampCursedLevel(obj.level),
  };
}

/**
 * Возвращает нормализованную карту привязанных жутких примочек,
 * строго выровненную по длине и ключам `getAffixStacks(loadout)`.
 */
export function getAttachedCursedAffixes(
  loadout: Pick<RunLoadout, 'affixStacks' | 'affixLevels' | 'affixes' | 'attachedCursedAffixes'>
): Record<string, Array<AttachedCursedAffix | null>> {
  const result: Record<string, Array<AttachedCursedAffix | null>> = {};
  if (!loadout.attachedCursedAffixes) return result;
  const stacks = getAffixStacks(loadout);

  for (const [affixId, rawArr] of Object.entries(loadout.attachedCursedAffixes)) {
    const parentArr = stacks[affixId];
    if (!parentArr || parentArr.length === 0 || !Array.isArray(rawArr)) continue;

    const aligned: Array<AttachedCursedAffix | null> = [];
    let hasAny = false;
    for (let i = 0; i < parentArr.length; i++) {
      const normalized = normalizeAttachedEntry(rawArr[i]);
      aligned.push(normalized);
      if (normalized !== null) hasAny = true;
    }
    if (hasAny) {
      result[affixId] = aligned;
    }
  }

  return result;
}

/**
 * Устанавливает или снимает (`null`) привязанную жуткую примочку на конкретной копии примочки.
 */
export function setAttachedCursedAffix(
  loadout: RunLoadout,
  affixId: string,
  copyIndex: number,
  attached: AttachedCursedAffix | null
): RunLoadout {
  const stacks = getAffixStacks(loadout);
  const parentArr = stacks[affixId];
  if (!parentArr || copyIndex < 0 || copyIndex >= parentArr.length) {
    return loadout;
  }

  const nextAttached = getAttachedCursedAffixes(loadout);
  const arr = nextAttached[affixId]
    ? nextAttached[affixId].map((item) => (item ? { ...item } : null))
    : Array<AttachedCursedAffix | null>(parentArr.length).fill(null);

  if (attached === null) {
    arr[copyIndex] = null;
  } else {
    const validId: CursedAffixId | 'cursed' =
      attached.id in CURSED_AFFIX_BY_ID ? attached.id : 'cursed';
    arr[copyIndex] = { id: validId, level: clampCursedLevel(attached.level) };
  }

  if (arr.every((item) => item === null)) {
    delete nextAttached[affixId];
  } else {
    nextAttached[affixId] = arr;
  }

  return {
    ...loadout,
    affixStacks: stacks,
    attachedCursedAffixes: Object.keys(nextAttached).length > 0 ? nextAttached : undefined,
  };
}

/**
 * Удаляет конкретную копию примочки и синхронно сдвигает/очищает привязанную жуткую примочку.
 */
export function removeAffixCopyWithAttached(
  loadout: RunLoadout,
  affixId: string,
  copyIndex: number
): RunLoadout {
  const stacks = getAffixStacks(loadout);
  const arr = stacks[affixId];
  if (!arr || copyIndex < 0 || copyIndex >= arr.length) {
    return loadout;
  }

  const nextAttached = getAttachedCursedAffixes(loadout);
  const nextArr = arr.filter((_, idx) => idx !== copyIndex);
  if (nextArr.length === 0) {
    delete stacks[affixId];
  } else {
    stacks[affixId] = nextArr;
  }

  if (nextAttached[affixId]) {
    const nextAttArr = nextAttached[affixId]
      .filter((_, idx) => idx !== copyIndex)
      .map((item) => (item ? { ...item } : null));
    if (nextAttArr.length === 0 || nextAttArr.every((item) => item === null)) {
      delete nextAttached[affixId];
    } else {
      nextAttached[affixId] = nextAttArr;
    }
  }

  return {
    ...loadout,
    affixStacks: stacks,
    attachedCursedAffixes: Object.keys(nextAttached).length > 0 ? nextAttached : undefined,
  };
}

/**
 * Добавляет копию примочки (с опциональной привязанной жуткой примочкой) в loadout.
 */
export function addAffixCopyToLoadout(
  loadout: RunLoadout,
  affixId: string,
  level: number,
  attachedCursed?: AttachedCursedAffix | null
): RunLoadout {
  const stacks = getAffixStacks(loadout);
  const nextAttached = getAttachedCursedAffixes(loadout);
  const existingArr = stacks[affixId] ?? [];
  const existingLen = existingArr.length;
  const clampedLevel = Math.max(1, Math.min(7, Math.round(level)));

  stacks[affixId] = [...existingArr, clampedLevel];

  if (attachedCursed) {
    const validId: CursedAffixId | 'cursed' =
      attachedCursed.id in CURSED_AFFIX_BY_ID ? attachedCursed.id : 'cursed';
    const attArr = nextAttached[affixId]
      ? nextAttached[affixId].map((item) => (item ? { ...item } : null))
      : Array<AttachedCursedAffix | null>(existingLen).fill(null);
    attArr.push({ id: validId, level: clampCursedLevel(attachedCursed.level) });
    nextAttached[affixId] = attArr;
  } else if (nextAttached[affixId]) {
    nextAttached[affixId] = [
      ...nextAttached[affixId].map((item) => (item ? { ...item } : null)),
      null,
    ];
  }

  return {
    ...loadout,
    affixStacks: stacks,
    attachedCursedAffixes: Object.keys(nextAttached).length > 0 ? nextAttached : undefined,
  };
}

/**
 * Повышает грейд конкретной копии примочки (до maxLv) и сохраняет её привязанную жуткую примочку без изменений.
 */
export function upgradeAffixCopyInLoadout(
  loadout: RunLoadout,
  affixId: string,
  copyIndex: number,
  maxLv = 7
): RunLoadout {
  const stacks = getAffixStacks(loadout);
  const arr = stacks[affixId];
  if (!arr || copyIndex < 0 || copyIndex >= arr.length) {
    return loadout;
  }

  const nextAttached = getAttachedCursedAffixes(loadout);
  const nextArr = [...arr];
  nextArr[copyIndex] = Math.min(maxLv, nextArr[copyIndex] + 1);
  stacks[affixId] = nextArr;

  return {
    ...loadout,
    affixStacks: stacks,
    attachedCursedAffixes: Object.keys(nextAttached).length > 0 ? nextAttached : undefined,
  };
}

export function gradeLabel(lv: number): string {
  if (lv >= 7) return 'Ур.7 (Бессмертная)';
  if (lv === 6) return 'Ур.6 (Божественная)';
  if (lv === 5) return 'Ур.5 (Древняя)';
  if (lv === 4) return 'Ур.4 (Легендарная)';
  if (lv === 3) return 'Ур.3 (Редкая)';
  if (lv === 2) return 'Ур.2 (Необычная)';
  return 'Ур.1 (Обычная)';
}

export function pluralRu(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

/**
 * Допустимые уровни примочки в лавке (1..4).
 * Строго по непустым (не '—') значениям и minGrade, без принудительного ограничения для сувениров.
 */
export function getAllowedShopGrades(
  affix: Pick<HeroAffix, 'values' | 'minGrade' | 'stats'>
): number[] {
  const minG = affix.minGrade ?? 1;
  const allowed: number[] = [];
  for (let lv = 1; lv <= 4; lv++) {
    if (lv < minG) continue;
    const hasValue =
      affix.stats && affix.stats.length > 0
        ? affix.stats.some((st) => st.values[lv - 1] !== '—')
        : affix.values[lv - 1] !== '—';
    if (hasValue) allowed.push(lv);
  }
  return allowed;
}

export interface SouvenirSynergyRule {
  id?: string;
  heroIds?: string[];
  souvenirIds: string[];
  requiredItemIds: string[];
  mode: 'min' | 'bonus';
  value: number;
  reason: string;
}

function parsePickRateNum(pickRate?: string): number {
  if (!pickRate) return 0;
  const n = parseFloat(pickRate.replace('%', '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

/**
 * Полный список разрешённых общих сувениров для героя:
 * сначала рекомендованные `guide.sharedSouvenirIds`, затем остальные активные
 * сувениры из общего пула (59 всего; без дублирования 16 личных и без банов вроде Voodoo Staff на Largo).
 */
export function getAllowedSharedSouvenirIds(
  heroId: string,
  guide: Pick<Wave1HeroGuide, 'personalSouvenirIds' | 'sharedSouvenirIds'>
): string[] {
  const personalSet = new Set(guide.personalSouvenirIds);
  const seen = new Set<string>();
  const result: string[] = [];

  for (const id of guide.sharedSouvenirIds) {
    if (seen.has(id) || personalSet.has(id)) continue;
    const s = SOUVENIRS[id];
    if (!s || !s.inSharedPool || s.disabledGlobally || s.disabledForHeroes?.includes(heroId)) {
      continue;
    }
    seen.add(id);
    result.push(id);
  }

  const remaining = Object.values(SOUVENIRS)
    .filter(
      (s) =>
        s.inSharedPool === true &&
        !s.disabledGlobally &&
        !s.disabledForHeroes?.includes(heroId) &&
        !personalSet.has(s.id) &&
        !seen.has(s.id)
    )
    .sort((a, b) => {
      const diff = parsePickRateNum(b.pickRate) - parsePickRateNum(a.pickRate);
      return diff !== 0 ? diff : a.name.localeCompare(b.name);
    });

  for (const s of remaining) {
    seen.add(s.id);
    result.push(s.id);
  }

  return result;
}

/**
 * Единая таблица синергий между сувенирами и уже купленными предметами.
 * Используется и в computeHeroAdvisor, и в compareSouvenirChoices.
 */
export const SOUVENIR_SYNERGIES: SouvenirSynergyRule[] = [
  {
    souvenirIds: ['bronze-legion-emblem'],
    requiredItemIds: ['aghanims-shard'],
    mode: 'min',
    value: 98,
    reason:
      "У вас уже куплен Aghanim's Shard — Bronze Legion Emblem сразу включит постоянный защитный барьер!",
  },
  {
    souvenirIds: ['stonehall-gauntlet', 'berserkers-kit'],
    requiredItemIds: ['bfury'],
    mode: 'bonus',
    value: 3,
    reason: 'Отлично сочетается с уже купленным Battle Fury!',
  },
  {
    souvenirIds: ['lightning-hands'],
    requiredItemIds: ['devastator'],
    mode: 'bonus',
    value: 4,
    reason:
      'У вас уже есть Parasma (−15% сопр. магии и +40 интеллекта) — молнии будут наносить огромный урон!',
  },
  {
    souvenirIds: ['sugarsnaps', 'stomping-metronome', 'swan-song-score'],
    requiredItemIds: ['octarine-core', 'spell-prism'],
    mode: 'bonus',
    value: 2,
    reason:
      'Снижение перезарядки от Octarine Core / Spell Prism усиливает частоту срабатываний этого сувенира.',
  },
  {
    souvenirIds: ['bronze-legion-emblem', 'pyrebrand'],
    requiredItemIds: ['spell-prism'],
    mode: 'bonus',
    value: 2,
    reason:
      'Снижение перезарядки от Spell Prism усиливает частоту срабатываний этого сувенира.',
  },
  // Волна 2: 12 пулобезопасных синергий (покрытие 26/26 героев Волны 2)
  {
    id: 'syn_w2_sniper_ranged_crit',
    heroIds: ['sniper', 'windranger', 'gyrocopter', 'hoodwink', 'mirana', 'arc_warden'],
    souvenirIds: [
      'sawed-off-barrel',
      'drum-magazine',
      'bladed-fletchettes',
      'rocket-rig',
      'seed-repeater',
      'sunburst-quiver',
      'double-bubble',
    ],
    requiredItemIds: ['mjollnir', 'greater-crit', 'ballista'],
    mode: 'bonus',
    value: 4,
    reason:
      'У вас уже собран ключевой слот стрелка (Mjollnir / Daedalus / Ballista) — этот сувенир многократно усиливает проки и урон автоатак.',
  },
  {
    id: 'syn_w2_melee_cleave_crit',
    heroIds: ['kunkka', 'kez', 'ursa'],
    souvenirIds: [
      'claddish-cutlass',
      'resonant-uchigatana',
      'adepts-talon',
      'sharp-shredders',
      'dirty-claws',
    ],
    requiredItemIds: ['bfury', 'greater-crit', 'satanic'],
    mode: 'bonus',
    value: 4,
    reason:
      'Связка с Battle Fury / Daedalus / Satanic превращает частые ближние атаки и криты в мгновенную зачистку волн и отхил на боссах.',
  },
  {
    id: 'syn_w2_marci_unleash_proc',
    heroIds: ['marci'],
    souvenirIds: ['tempest-wraps', 'porters-gauntlets', 'royal-escort-sash', 'springstep-boots'],
    requiredItemIds: ['greater-crit', 'mjollnir', 'satanic', 'slippers-of-the-abyss'],
    mode: 'bonus',
    value: 4,
    reason:
      'Сверхбыстрые удары Unleash с уже купленными Daedalus / Mjollnir / Satanic / Slippers of the Abyss раскрывают этот сувенир на максимум.',
  },
  {
    id: 'syn_w2_tank_armor_sustain',
    heroIds: ['mars', 'axe', 'dawnbreaker'],
    souvenirIds: [
      'colosseum',
      'boomstick',
      'raging-rotor',
      'executioners-whetstone',
      'gleaming-hammer',
      'solar-battery',
    ],
    requiredItemIds: ['assault', 'shivas-guard', 'arcanists-armor', 'spell-prism'],
    mode: 'bonus',
    value: 3,
    reason:
      "Броня и снижение КД от Assault Cuirass / Shiva's Guard / Arcanist's Armor / Spell Prism позволяют уверенно танковать волны и чаще прокать сувенир.",
  },
  {
    id: 'syn_w2_sb_charge_move',
    heroIds: ['spirit_breaker'],
    souvenirIds: [
      'planeshifting-gauntlets',
      'frenzied-whistle',
      'heavy-dice',
      'imperators-regalia',
    ],
    requiredItemIds: ['octarine-core', 'spell-prism', 'shivas-guard', 'overwhelming-blink'],
    mode: 'bonus',
    value: 4,
    reason:
      'Снижение перезарядки Charge of Darkness и Overwhelming Blink ускоряет срабатывания разгона и башей.',
  },
  {
    id: 'syn_w2_caster_octarine_bloodstone',
    heroIds: [
      'lina',
      'timbersaw',
      'void_spirit',
      'venomancer',
      'crystal_maiden',
      'invoker',
      'dark_seer',
      'keeper_of_the_light',
      'bex_bogg',
      'techies',
    ],
    souvenirIds: [
      'smoldering-soul',
      'brightest-core',
      'warped-saw',
      'whirlwind-rig',
      'dimensional-blade',
      'rift-aid-kit',
      'miasma-fang',
      'nesting-urn',
      'miniature-igloo',
      'arctic-coat',
      'sadrons-fourfold-splinter',
      'gasters-focusing-lens',
      'quantum-knuckles',
      'damathryx-belt',
      'wizards-staff',
      'celestial-saddle',
      'fertile-wraps',
      'bloated-bilesac',
      'bombastic-ordnance',
      'cluster-charge',
    ],
    requiredItemIds: ['octarine-core', 'bloodstone', 'spell-prism', 'timeless-relic'],
    mode: 'bonus',
    value: 3,
    reason:
      'Octarine Core / Bloodstone / Spell Prism / Timeless Relic ускоряют цикл заклинаний и усиливают вампиризм/урон от этого сувенира.',
  },
  {
    id: 'syn_w2_support_heal_circlet',
    heroIds: ['dazzle', 'oracle'],
    souvenirIds: [
      'gravediggers-cloak',
      'dezun-charm',
      'false-prophets-manuscripts',
      'flameweavers-spark',
      'purification',
    ],
    requiredItemIds: ['guardian-greaves', 'octarine-core', 'caduceus', 'spell-prism'],
    mode: 'bonus',
    value: 4,
    reason:
      'Guardian Greaves / Caduceus / Octarine Core / Spell Prism усиливают цикл лечения и превращают его в стабильный АоЕ-урон и спасение команды.',
  },
  {
    id: 'syn_w2_kunkka_ghostship_cdr',
    heroIds: ['kunkka'],
    souvenirIds: ['captains-wheel', 'sea-legs', 'tiny-boat'],
    requiredItemIds: ['octarine-core', 'spell-prism', 'ultimate-scepter'],
    mode: 'bonus',
    value: 4,
    reason:
      "Снижение перезарядки от Octarine Core / Spell Prism и Aghanim's Scepter резко повышает частоту залпов Ghostship и Torrent.",
  },
  {
    id: 'syn_w2_hoodwink_gleipnir_khanda',
    heroIds: ['hoodwink'],
    souvenirIds: ['seed-repeater', 'squirrel-scope', 'bandits-net', 'conifer-caltrops'],
    requiredItemIds: ['gungir', 'khanda', 'octarine-core', 'spell-prism'],
    mode: 'bonus',
    value: 4,
    reason:
      'Gleipnir (+60 к радиусу) и Khanda напрямую усиливают Acorn Shot, Bushwhack и Sharpshooter в связке с сувенирами Hoodwink.',
  },
  {
    id: 'syn_w2_arc_warden_field_wraith',
    heroIds: ['arc_warden'],
    souvenirIds: ['double-bubble', 'blastfire-wraith', 'flux-capacitor', 'attunement-core'],
    requiredItemIds: ['mjollnir', 'gungir', 'khanda', 'spell-prism'],
    mode: 'bonus',
    value: 4,
    reason:
      'Копия Tempest Double дублирует проки Mjollnir / Gleipnir / Khanda и ускоряет цикл через Spell Prism.',
  },
  {
    id: 'syn_w2_sniper_khanda_pike',
    heroIds: ['sniper'],
    souvenirIds: ['sawed-off-barrel', 'training-scope', 'flak-bombs'],
    requiredItemIds: ['hurricane-pike', 'khanda', 'ballista'],
    mode: 'bonus',
    value: 4,
    reason:
      'Hurricane Pike, Ballista и Khanda дают Sniper безопасную дистанцию и взрывной урон под Assassinate / Headshot.',
  },
  {
    id: 'syn_w2_shared_voodoo_ult_casters',
    heroIds: ['timbersaw', 'hoodwink', 'dazzle', 'crystal_maiden', 'bex_bogg', 'techies'],
    souvenirIds: ['death-ward'],
    requiredItemIds: ['octarine-core', 'spell-prism', 'timeless-relic'],
    mode: 'bonus',
    value: 3,
    reason:
      'Снижение КД ультимейта через Octarine Core / Spell Prism чаще призывает тотем Voodoo Staff (75 чистого урона, до 6 отскоков). Разрешён у этих героев (отключён только у Largo).',
  },
];

export interface ScoreSouvenirContext {
  anyOwned: boolean;
  hasPersonal: boolean;
  isHybrid: boolean;
  ownedS: Set<string>;
  ownedI: Set<string>;
  forComparison?: boolean;
  heroCraftableItemSet?: Set<string>;
}

/**
 * Единая оценка сувенира для советника и модалки «Сравнить 3»,
 * чтобы проценты совпадали 1-в-1 в обоих местах.
 */
export function scoreSouvenir(
  id: string,
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  activeRuleSets: Array<Pick<ArchetypeRule, 'keySouvenirs'>>,
  ctx: ScoreSouvenirContext
): { score: number; reason: string } {
  const entry = SOUVENIRS[id];
  if (!entry || entry.disabledGlobally || entry.disabledForHeroes?.includes(guide.heroId)) {
    return { score: 0, reason: '' };
  }

  if (ctx.forComparison && ctx.ownedS.has(id)) {
    return { score: 20, reason: 'Этот сувенир уже есть у вас в инвентаре.' };
  }

  const isUniquePersonal = Boolean(entry.isHeroOnly && entry.heroIds?.includes(guide.heroId));
  const isSharedPersonal = !isUniquePersonal && Boolean(entry.heroIds?.includes(guide.heroId));
  const uniquePersonalList = guide.personalSouvenirIds.filter((pid) => SOUVENIRS[pid]?.isHeroOnly);
  const uniqueIdx = isUniquePersonal ? uniquePersonalList.indexOf(id) : -1;

  let score = isUniquePersonal ? 84 - Math.max(0, uniqueIdx) : isSharedPersonal ? 68 : 60;
  let reason = entry.description;

  if (!ctx.hasPersonal) {
    if (isUniquePersonal && uniqueIdx >= 0) {
      score = 99 - uniqueIdx * 3;
      reason =
        uniqueIdx === 0
          ? `Лучший стартовый личный сувенир героя (${entry.pickRate ?? 'Топ-1'}). ${entry.description}`
          : uniqueIdx < 3
            ? `Сильный личный сувенир из Топ-3 (${entry.pickRate ?? ''}). ${entry.description}`
            : `Четвёртый личный сувенир (ситуативный). ${entry.description}`;
    } else if (ctx.anyOwned) {
      for (const rs of activeRuleSets) {
        const rule = rs.keySouvenirs[id];
        if (rule && rule.score > score) {
          score = rule.score;
          reason = rule.reason;
        }
      }
    } else {
      const pbRule = guide.planB.keySouvenirs[id];
      if (pbRule) {
        score = pbRule.score;
        reason = pbRule.reason;
      }
    }
  } else {
    let matches = 0;
    for (const rs of activeRuleSets) {
      const rule = rs.keySouvenirs[id];
      if (rule) {
        matches++;
        if (rule.score > score) {
          score = rule.score;
          reason = rule.reason;
        }
      }
    }
    if (ctx.isHybrid && matches >= 2) {
      score = Math.min(99, score + 3);
      reason = `Усиливает сразу несколько ваших текущих сувениров! ${reason}`;
    }
  }

  const craftableItemSet =
    ctx.heroCraftableItemSet ?? new Set(getHeroCraftableItemIds(guide.heroId, guide));

  for (const syn of SOUVENIR_SYNERGIES) {
    if (syn.heroIds && !syn.heroIds.includes(guide.heroId)) continue;
    if (!syn.souvenirIds.includes(id)) continue;
    if (!syn.requiredItemIds.some((itemId) => craftableItemSet.has(itemId) && ctx.ownedI.has(itemId))) {
      continue;
    }
    if (syn.mode === 'min') {
      score = Math.min(99, Math.max(score, syn.value));
      reason = syn.reason;
    } else {
      score = Math.min(99, score + syn.value);
      reason = `${syn.reason} ${reason}`;
    }
  }

  const modState = extractRunModifiers(loadout);
  if (modState.totalCursedCount > 0 || modState.npcIdSet.size > 0) {
    let modDelta = 0;
    const modNotes: string[] = [];
    const descLower = `${entry.description} ${(entry.affixes ?? []).map((a) => a.stat).join(' ')}`.toLowerCase();

    const needsHpOrMitigation =
      (modState.cursedCounts.C005 ?? 0) > 0 ||
      modState.npcIdSet.has('N017') ||
      modState.npcIdSet.has('N020') ||
      modState.npcIdSet.has('N011') ||
      modState.npcIdSet.has('N013');

    if (
      needsHpOrMitigation &&
      (id === 'veil-of-avernus' ||
        id === 'bronze-legion-emblem' ||
        id === 'slyraks-heart' ||
        id === 'rigwarls-backplate' ||
        descLower.includes('барьер') ||
        descLower.includes('уменьшает получаемый') ||
        descLower.includes('сопротивлен'))
    ) {
      const bonus = modState.npcIdSet.has('N017') || modState.npcIdSet.has('N020') ? 5 : 3;
      modDelta += bonus;
      modNotes.push('защищает от просадки HP / повышенного входящего урона');
    }

    if (modState.npcIdSet.has('N016') && (id === 'veil-of-avernus' || descLower.includes('максимума здоровья'))) {
      modDelta += 4;
      modNotes.push('усиливается от +25% макс. HP (Рост)');
    }

    if (
      modState.npcIdSet.has('N002') &&
      (id === 'sugarsnaps' ||
        id === 'stomping-metronome' ||
        id === 'swan-song-score' ||
        id === 'bronze-legion-emblem' ||
        id === 'pyrebrand' ||
        id === 'frenzied-whistle' ||
        id === 'planeshifting-gauntlets' ||
        descLower.includes('перезарядк') ||
        descLower.includes('раз в'))
    ) {
      modDelta += 3;
      modNotes.push('чаще срабатывает с +9% КДР Смышлика');
    }

    if (
      modState.npcIdSet.has('N001') &&
      (descLower.includes('радиус') || descLower.includes('област'))
    ) {
      modDelta += 3;
      modNotes.push('усиливается от +65 к радиусам Смышлика');
    }

    if (
      (modState.npcIdSet.has('N019') || (modState.cursedCounts.C003 ?? 0) > 0) &&
      (descLower.includes('магический урон') || descLower.includes('урон от заклинаний'))
    ) {
      modDelta += 3;
      modNotes.push('усиливает урон от заклинаний');
    }

    if (
      (modState.npcIdSet.has('N015') || (modState.cursedCounts.C006 ?? 0) > 0) &&
      (descLower.includes('маны') || descLower.includes('мана') || descLower.includes('без затрат'))
    ) {
      modDelta += 3;
      modNotes.push('помогает при штрафе маны');
    }

    if (
      (modState.npcIdSet.has('N017') ||
        modState.npcIdSet.has('N016') ||
        (modState.cursedCounts.C001 ?? 0) > 0) &&
      (id === 'frenzied-whistle' ||
        id === 'springstep-boots' ||
        id === 'planeshifting-gauntlets' ||
        id === 'moonstrider' ||
        descLower.includes('скорости передвижения'))
    ) {
      modDelta += modState.npcIdSet.has('N017') ? 4 : 3;
      modNotes.push('синергия со скоростью передвижения');
    }

    if (
      (modState.npcIdSet.has('N020') ||
        (modState.cursedCounts.C002 ?? 0) > 0 ||
        (modState.cursedCounts.C004 ?? 0) > 0) &&
      (descLower.includes('атак') || descLower.includes('крит'))
    ) {
      modDelta += 3;
      modNotes.push('добирает урон от атак');
    }

    if (modDelta !== 0) {
      const clamped = Math.max(-5, Math.min(7, modDelta));
      score = Math.max(1, Math.min(99, score + clamped));
      if (modNotes.length > 0) {
        reason = `${reason} (${modNotes.slice(0, 2).join('; ')}.)`;
      }
    }
  }

  return { score, reason };
}

const CURSED_MS_ITEMS = new Set<string>([
  'slippers-of-the-abyss',
  'boots-of-bearing',
  'force-boots',
  'sange-and-yasha',
  'yasha-and-kaya',
  'wind-waker',
  'manta',
]);

const CURSED_ATTACK_ITEMS = new Set<string>([
  'mjollnir',
  'greater-crit',
  'butterfly',
  'moon-shard',
  'monkey-king-bar',
  'bloodthorn',
  'desolator',
  'satanic',
]);

const CURSED_SPELL_ITEMS = new Set<string>([
  'timeless-relic',
  'kaya-and-sange',
  'yasha-and-kaya',
  'octarine-core',
  'bloodstone',
  'ethereal-blade',
  'shivas-guard',
]);

const CURSED_HP_SURVIVAL_ITEMS = new Set<string>([
  'satanic',
  'black-king-bar',
  'crimson-guard',
  'pipe',
  'shivas-guard',
  'assault',
  'skadi',
  'giants-ring',
  'arcanists-armor',
  'minotaur-horn',
  'overwhelming-blink',
  'bloodstone',
  'guardian-greaves',
  'consecrated-wraps',
]);

const CURSED_MANA_ITEMS = new Set<string>([
  'octarine-core',
  'bloodstone',
  'kaya-and-sange',
  'yasha-and-kaya',
  'force-boots',
  'guardian-greaves',
  'arcane-blink',
  'spell-prism',
  'crellas-crozier',
  'shivas-guard',
]);

const CURSED_ALL_ATTR_ITEMS = new Set<string>([
  'treads-of-ermacor',
  'skadi',
  'apex',
  'trident',
  'sange-and-yasha',
  'kaya-and-sange',
  'yasha-and-kaya',
  'ultimate-scepter',
  'manta',
]);

const CURSED_STR_ITEMS = new Set<string>([
  'satanic',
  'black-king-bar',
  'overwhelming-blink',
  'giants-ring',
  'crimson-guard',
  'berserkers-sabatons',
]);

const CURSED_AGI_ITEMS = new Set<string>([
  'butterfly',
  'swift-blink',
  'hydras-breath',
  'manta',
]);

const CURSED_INT_ITEMS = new Set<string>([
  'wind-waker',
  'devastator',
  'arcane-blink',
  'crellas-crozier',
  'caduceus',
  'octarine-core',
]);

const NPC_CDR_ITEMS = new Set<string>([
  'octarine-core',
  'spell-prism',
  'arcane-blink',
]);

const NPC_AOE_ITEMS = new Set<string>([
  'gungir',
  'shivas-guard',
  'radiance',
]);

const NPC_RANGE_ITEMS = new Set<string>([
  'gungir',
  'aether-lens',
  'force-boots',
  'hurricane-pike',
  'shivas-guard',
]);

const NPC_SHRINK_HP_ITEMS = new Set<string>([
  'satanic',
  'black-king-bar',
  'giants-ring',
  'crimson-guard',
  'pipe',
  'shivas-guard',
  'skadi',
  'minotaur-horn',
  'bloodstone',
  'guardian-greaves',
  'arcanists-armor',
  'consecrated-wraps',
]);

const NPC_ZAPPY_SPELL_ITEMS = new Set<string>([
  'octarine-core',
  'bloodstone',
  'kaya-and-sange',
  'yasha-and-kaya',
  'timeless-relic',
  'ethereal-blade',
  'shivas-guard',
  'radiance',
  'dagon-5',
  'devastator',
]);

const NPC_GLASS_CANNON_DEF_ITEMS = new Set<string>([
  'black-king-bar',
  'satanic',
  'bloodstone',
  'shivas-guard',
  'crimson-guard',
  'pipe',
  'wind-waker',
  'minotaur-horn',
  'guardian-greaves',
  'consecrated-wraps',
  'arcanists-armor',
]);

const NPC_GLASS_CANNON_OFF_ITEMS = new Set<string>([
  ...ATTACK_ITEMS,
  'dagon-5',
  'ethereal-blade',
  'timeless-relic',
  'devastator',
]);

/**
 * Полный адаптивный движок рекомендаций:
 * - Не перепрыгивает карточками примочек под курсором при добавлении копий (стабильная сортировка по базовому приоритету).
 * - Поддерживает грейды примочек от Ур.1 до Ур.7 (Бессмертная) и живой совет по Улучшалке.
 */
export function computeHeroAdvisor(
  guide: Wave1HeroGuide,
  loadout: RunLoadout
): AdvisorResult {
  const ownedS = new Set(loadout.souvenirs);
  const ownedI = new Set(loadout.items);
  const ownedComponents = getOwnedComponents(loadout);
  const ownedComponentCount = Object.values(ownedComponents).reduce((acc, n) => acc + n, 0);
  const affixStacks = getAffixStacks(loadout);
  const totalAffixCopies = Object.values(affixStacks).reduce((acc, a) => acc + a.length, 0);
  const modState = extractRunModifiers(loadout);
  const hero = HEROES_BY_ID.get(guide.heroId);

  const activeArchetypes = guide.archetypes.filter((a) => ownedS.has(a.souvenirId));
  const anyOwned = ownedS.size + ownedI.size + totalAffixCopies > 0;

  const ultLv1SouvId = guide.ultLv1SouvenirIds.find((id) => ownedS.has(id)) ?? null;
  const ultAtLv1SouvenirName = ultLv1SouvId ? (SOUVENIRS[ultLv1SouvId]?.name ?? null) : null;
  const ultMaxLvPlus1 = ultLv1SouvId
    ? Boolean(
        guide.ultMaxLvPlus1SouvenirIds
          ? guide.ultMaxLvPlus1SouvenirIds.includes(ultLv1SouvId)
          : SOUVENIRS[ultLv1SouvId]?.grantsUltMaxLvPlus1
      )
    : false;

  let title = 'Базовый план сборки';
  let badge = 'СТАРТ';
  let accentKind: AdvisorResult['accentKind'] = 'sky';
  let summary =
    'Выберите выпавшие сувениры (или нажмите «Сравнить 3 сувенира») — советник сразу перестроит приоритеты предметов, примочек и подскажет, на что тратить Улучшалку.';
  let skillNote = guide.abilities
    .slice()
    .sort((a, b) => a.priority - b.priority)
    .map((a) => `${a.name} (${a.key})`)
    .join(' → ');
  let isPlanB = false;
  let isHybrid = false;
  const metrics: Array<{ label: string; value: string }> = [];

  if (activeArchetypes.length >= 2) {
    isHybrid = true;
    const names = activeArchetypes
      .map((a) => SOUVENIRS[a.souvenirId]?.name ?? a.souvenirId)
      .join(' + ');
    title = `Гибридная сборка: ${names}`;
    badge = 'ГИБРИД S++';
    accentKind = 'gold';
    summary = `У вас сразу ${activeArchetypes.length} личных сувенира. Советник объединил их приоритеты и поднял наверх предметы и примочки, которые усиливают оба направления сразу.`;
    skillNote = activeArchetypes[0].skillNote;
    metrics.push({ label: 'Режим', value: `Гибрид (${activeArchetypes.length} личных)` });
  } else if (activeArchetypes.length === 1) {
    const a = activeArchetypes[0];
    title = a.title;
    badge = a.badge;
    accentKind = 'emerald';
    summary = a.summary;
    skillNote = a.skillNote;
    metrics.push({ label: 'Основа', value: SOUVENIRS[a.souvenirId]?.name ?? a.title });

    if (a.souvenirId === 'bronze-legion-emblem') {
      const hasShard = ownedI.has('aghanims-shard');
      const emblemCdStacks = affixStacks['sa_emblem_cd'] ?? [];
      const qCdStacks = affixStacks['lc_q_cd'] ?? [];
      const cdrPower =
        (ownedI.has('spell-prism') ? 1 : 0) +
        emblemCdStacks.reduce((acc, lv) => acc + (lv >= 4 ? 0.8 : 0.45), 0) +
        qCdStacks.reduce((acc, lv) => acc + (lv >= 3 ? 0.35 : 0.2), 0);
      const interval = Math.max(1.15, 3.0 - cdrPower * 0.5).toFixed(2);
      metrics.push({
        label: "Aghanim's Shard",
        value: hasShard ? 'Куплен ✓' : 'Взять первым!',
      });
      metrics.push({ label: 'Срабатывание', value: `~каждые ${interval} с` });
      if (!hasShard) {
        accentKind = 'amber';
        summary =
          "У вас есть Bronze Legion Emblem, но ещё нет Aghanim's Shard (1400 золота). Купите его первым делом — именно он превращает автоматические срабатывания в постоянный защитный барьер!";
      } else if (cdrPower >= 1.5) {
        summary = `Отлично! Aghanim's Shard и снижение перезарядки уже собраны (интервал ~${interval} с). Теперь добирайте защиту на финальный бой с Кольяччи (Arcanist's Armor, Minotaur Horn, Black King Bar).`;
      }
    }
  } else if (anyOwned) {
    isPlanB = true;
    title = 'Универсальная сборка (без личного сувенира)';
    badge = 'УНИВЕРСАЛЬНАЯ';
    accentKind = 'amber';
    summary =
      'Пока личный сувенир не выпал, собирайте сильное базовое ядро героя и ловите личный сувенир у Помятыша после 4-го и 9-го раундов. Подробный разбор Запасного плана — во вкладке «Прокачка и шестерёнки».';
    skillNote = guide.planB.skillNote;
    metrics.push({ label: 'Цель у Помятыша', value: SOUVENIRS[guide.personalSouvenirIds[0]]?.name ?? '' });
  } else {
    metrics.push({ label: 'Топ-выбор', value: SOUVENIRS[guide.personalSouvenirIds[0]]?.name ?? '' });
  }

  const slotItemsCount = loadout.items.filter((id) => id !== 'aghanims-shard').length;
  const hasShardItem = ownedI.has('aghanims-shard');
  if (slotItemsCount > 0) {
    metrics.push({
      label: 'Слоты',
      value:
        slotItemsCount > 6
          ? `${slotItemsCount}/6 (+${slotItemsCount - 6} лишних)`
          : `${slotItemsCount}/6`,
    });
  }
  if (hasShardItem && !metrics.some((m) => m.label.includes('Shard'))) {
    metrics.push({ label: 'Shard', value: '✓' });
  }
  if (totalAffixCopies > 0) {
    metrics.push({ label: 'Примочки', value: `${totalAffixCopies} шт.` });
  }
  if (ownedComponentCount > 0) {
    metrics.push({ label: 'Компоненты', value: `${ownedComponentCount} шт.` });
  }
  if (modState.totalCursedCount > 0) {
    metrics.push({ label: 'Жуткие', value: `${modState.totalCursedCount} шт.` });
  }
  const totalGuestCount = modState.npcIdSet.size + modState.legacyNpcStrings.length;
  if (totalGuestCount > 0) {
    metrics.push({ label: 'Гости', value: `${totalGuestCount} шт.` });
  }
  const c007Count = modState.cursedCounts.C007 ?? 0;
  const n015Count = modState.npcCounts.N015 ?? 0;
  if (c007Count > 0 || n015Count > 0) {
    if (n015Count > 0 && c007Count === 0) {
      metrics.push({ label: 'Лавка', value: `−${n015Count * 10}%` });
    } else if (c007Count > 0 && n015Count === 0) {
      metrics.push({ label: 'Лавка', value: `+${c007Count}%` });
    } else {
      const net = modState.shopPriceDeltaPct;
      const netStr = net > 0 ? `+${net}%` : net < 0 ? `−${Math.abs(net)}%` : '0%';
      metrics.push({
        label: 'Лавка',
        value: `${netStr} (Асмодель −${n015Count * 10}%, налог +${c007Count}%)`,
      });
    }
  }

  const activeRuleSets =
    activeArchetypes.length > 0
      ? activeArchetypes
      : isPlanB
        ? [guide.planB]
        : [guide.archetypes[0]];

  // Динамические примочки для ВСЕХ выбранных сувениров (и личных, и опциональных)
  const dynamicSouvenirAffixes: HeroAffix[] = [];
  for (const sId of loadout.souvenirs) {
    const s = SOUVENIRS[sId];
    if (!s?.affixes?.length) continue;
    const isHeroUnique = Boolean(s.isHeroOnly && s.heroIds?.includes(guide.heroId));
    for (const sa of s.affixes) {
      dynamicSouvenirAffixes.push({
        id: sa.id,
        abilityName: s.name,
        abilityImg: s.img,
        stat: sa.stat,
        values: sa.values,
        why: sa.why,
        tags: [isHeroUnique ? 'personal_souvenir' : 'optional_souvenir'],
        sourceKind: 'souvenir',
        souvenirName: s.name,
        stats: sa.stats,
        minGrade: sa.minGrade,
        maxGrade: sa.maxGrade,
        level4Cap: sa.tags?.level4Cap,
        requiresShard: sa.tags?.shard,
        requiresScepter: sa.tags?.scepter,
        isInnate: sa.tags?.innate,
      });
    }
  }

  const allSelectableAffixes: HeroAffix[] = [...guide.affixes, ...dynamicSouvenirAffixes];

  // 1. Ранжирование предметов (возвращаем ВСЕ некупленные, с отметкой превышения потолка лавки,
  //    учётом взятых компонентов и закреплением лучшего апнутого сапога на позиции #1)
  const bootRuleMode: BootRuleMode =
    activeArchetypes.length > 0 ? 'active' : isPlanB ? 'planB' : 'default';
  const bootSelection = evaluateBestUpgradedBoot(
    guide,
    activeRuleSets,
    ownedComponents,
    ownedI,
    {
      ruleMode: bootRuleMode,
      pickedSouvenirs: ownedS,
      cursedAffixes: loadout.cursedAffixes,
      attachedCursedAffixes: loadout.attachedCursedAffixes,
      affixStacks: loadout.affixStacks,
      npcAffixes: loadout.npcAffixes,
      modState,
    }
  );
  const pinnedBootId = bootSelection.bootId;

  const itemPoolIds = Array.from(
    new Set([...guide.itemIds, ...(pinnedBootId ? [pinnedBootId] : [])])
  );
  const hasUpgradedBoot = UPGRADED_BOOT_IDS.some((id) => ownedI.has(id));
  const hasUpgradedBaseBoot = loadout.items.some((id) => UPGRADED_BASE_BOOT_IDS.has(id));

  const recommendedItems: Array<ScoredRecommendation<ItemEntry>> = itemPoolIds
    .filter((id) => {
      if (ownedI.has(id) || !ITEMS[id]) return false;
      if (hasUpgradedBoot && (ITEMS[id].category === 'Обувь' || UPGRADED_BOOT_SET.has(id))) {
        return false;
      }
      if (!hasUpgradedBoot && hasUpgradedBaseBoot && UPGRADED_BASE_BOOT_IDS.has(id)) {
        return false;
      }
      return true;
    })
    .map((id) => {
      const entry = ITEMS[id];
      let bestScore = 52;
      let bestReason = entry.effect;
      let matchCount = 0;

      for (const rs of activeRuleSets) {
        const rule = rs.keyItems[id];
        if (rule) {
          matchCount++;
          if (rule.score > bestScore) {
            bestScore = rule.score;
            bestReason = rule.reason;
          }
        }
      }

      if (isHybrid && matchCount >= 2) {
        bestScore = Math.min(99, bestScore + 3);
        bestReason = `Усиливает оба ваших сувенира сразу! ${bestReason}`;
      }
      if (ownedS.has('goblins-greed') && entry.cost >= 5000) {
        bestScore = Math.min(99, bestScore + 2);
        bestReason += " (С Razzil's Midas Tonic золото накопится быстрее.)";
      }
      if (ownedI.has('spell-prism') && id === 'octarine-core') {
        bestScore = Math.min(99, bestScore + 2);
        bestReason = `Отлично складывается с уже купленной Spell Prism! ${bestReason}`;
      }
      if (ownedI.has('octarine-core') && id === 'spell-prism') {
        bestScore = Math.min(99, bestScore + 2);
        bestReason = `Отлично складывается с уже купленным Octarine Core! ${bestReason}`;
      }
      if (ownedI.has('bfury') && id === 'greater-crit') {
        bestScore = Math.min(99, bestScore + 2);
        bestReason = `После Battle Fury именно Daedalus даёт наибольший прирост урона по боссам. ${bestReason}`;
      }

      const buildStatus = getItemBuildStatus(entry, ownedComponents, ownedI);
      let componentBonus: number | undefined;
      let ownedComponentNote: string | undefined;

      if (buildStatus.ownedCount > 0) {
        const progress =
          entry.cost > 0
            ? buildStatus.ownedCost / entry.cost
            : buildStatus.ownedCount / Math.max(1, buildStatus.totalCount);
        componentBonus =
          buildStatus.ownedCost >= 1400 || progress >= 0.35
            ? Math.min(14, Math.max(6, Math.round(5 + progress * 9)))
            : Math.min(7, Math.max(3, Math.round(3 + progress * 4)));
        bestScore = Math.min(99, bestScore + componentBonus);
        ownedComponentNote = `Часть сборки взята: ${formatOwnedPartNames(buildStatus.ownedPartNames)}`;
      }

      const isPinnedBoot = Boolean(pinnedBootId && id === pinnedBootId && UPGRADED_BOOT_SET.has(id));
      if (isPinnedBoot) {
        bestScore = Math.min(99, Math.max(bestScore, 95));
        bestReason = buildBootReason(id, guide, bootSelection, buildStatus, modState);
      } else if (modState.totalCursedCount > 0 || modState.npcIdSet.size > 0) {
        let modDelta = 0;
        const modNotes: string[] = [];
        const cc = modState.cursedCounts;
        const npc = modState.npcIdSet;

        const c1 = cc.C001 ?? 0;
        const c2 = cc.C002 ?? 0;
        const c3 = cc.C003 ?? 0;
        const c4 = cc.C004 ?? 0;
        const c5 = cc.C005 ?? 0;
        const c6 = cc.C006 ?? 0;
        const c8 = cc.C008 ?? 0;
        const c9 = cc.C009 ?? 0;
        const c10 = cc.C010 ?? 0;
        const c11 = cc.C011 ?? 0;

        if (c1 > 0 && CURSED_MS_ITEMS.has(id)) {
          modDelta += Math.min(6, 2 + c1);
          modNotes.push('компенсирует штраф скорости');
        }
        if ((c2 > 0 || c4 > 0) && CURSED_ATTACK_ITEMS.has(id)) {
          modDelta += Math.min(6, 2 + c2 + c4);
          modNotes.push('компенсирует потерю урона/скорости атаки');
        }
        if (c3 > 0 && CURSED_SPELL_ITEMS.has(id)) {
          modDelta += Math.min(6, 2 + c3);
          modNotes.push('компенсирует снижение урона заклинаний');
        }
        if (c5 > 0 && CURSED_HP_SURVIVAL_ITEMS.has(id)) {
          modDelta += Math.min(6, 2 + c5);
          modNotes.push('компенсирует потерю здоровья');
        }
        if (c6 > 0 && CURSED_MANA_ITEMS.has(id)) {
          modDelta += Math.min(6, 2 + c6);
          modNotes.push('компенсирует просадку маны');
        }

        const totalAttrCurses = c8 + c9 + c10 + c11;
        if (totalAttrCurses > 0 && CURSED_ALL_ATTR_ITEMS.has(id)) {
          modDelta += Math.min(6, 2 + totalAttrCurses);
          modNotes.push('восполняет потерянные атрибуты');
        }
        if ((c8 > 0 || c11 > 0) && CURSED_STR_ITEMS.has(id)) {
          modDelta += Math.min(5, 2 + c8 + c11);
          modNotes.push('компенсирует потерю силы');
        }
        if ((c9 > 0 || c11 > 0) && CURSED_AGI_ITEMS.has(id)) {
          modDelta += Math.min(5, 2 + c9 + c11);
          modNotes.push('компенсирует потерю ловкости');
        }
        if ((c10 > 0 || c11 > 0) && CURSED_INT_ITEMS.has(id)) {
          modDelta += Math.min(5, 2 + c10 + c11);
          modNotes.push('компенсирует потерю интеллекта');
        }

        if (npc.has('N001')) {
          if (NPC_CDR_ITEMS.has(id)) {
            modDelta += 5;
            modNotes.push('гасит +8% к перезарядкам Смышлика');
          } else if (NPC_AOE_ITEMS.has(id)) {
            modDelta += 3;
            modNotes.push('раскрывает +65 к радиусам Смышлика');
          }
        }
        if (npc.has('N002') && NPC_RANGE_ITEMS.has(id)) {
          modDelta += 5;
          modNotes.push('компенсирует −30 к радиусу от Смышлика');
        }

        // Брызгун: Всплеск (N003–N008) и Погружение (N009–N014)
        const strLoss = npc.has('N011') || npc.has('N013') ? 2 : npc.has('N005') || npc.has('N007') ? 1 : 0;
        const intLoss = npc.has('N010') || npc.has('N012') ? 2 : npc.has('N004') || npc.has('N006') ? 1 : 0;
        const agiLoss = npc.has('N009') || npc.has('N014') ? 2 : npc.has('N003') || npc.has('N008') ? 1 : 0;
        if (strLoss > 0 && CURSED_HP_SURVIVAL_ITEMS.has(id)) {
          modDelta += strLoss === 2 ? 5 : 3;
          modNotes.push('компенсирует штраф силы от Брызгуна');
        }
        if (intLoss > 0 && CURSED_MANA_ITEMS.has(id)) {
          modDelta += intLoss === 2 ? 4 : 2;
          modNotes.push('компенсирует штраф интеллекта/маны от Брызгуна');
        }
        if (
          agiLoss > 0 &&
          (hero?.role === 'Керри / Урон' || ATTACK_ITEMS.has(id)) &&
          (id === 'mjollnir' || id === 'butterfly' || id === 'moon-shard' || id === 'assault' || id === 'shivas-guard')
        ) {
          modDelta += agiLoss === 2 ? 4 : 2;
          modNotes.push('добирает скорость атаки/броню после штрафа ловкости');
        }

        if (npc.has('N015')) {
          if (CURSED_MANA_ITEMS.has(id)) {
            modDelta += 6;
            modNotes.push('компенсирует −15% макс. маны от Заклятой сделки');
          }
          if (entry.cost >= 4500) {
            modDelta += 3;
            modNotes.push('дешевле на 10% благодаря Заклятой сделке');
          }
        }
        if (npc.has('N016')) {
          if (CURSED_MS_ITEMS.has(id)) {
            modDelta += 6;
            modNotes.push('компенсирует −25 скорости от Роста');
          } else if (id === 'giants-ring' || id === 'overwhelming-blink' || id === 'bloodstone' || id === 'crimson-guard') {
            modDelta += 4;
            modNotes.push('синергия с +25% макс. HP от Роста');
          }
        }
        if (npc.has('N017')) {
          if (NPC_SHRINK_HP_ITEMS.has(id)) {
            modDelta += 6;
            modNotes.push('компенсирует −15% макс. HP от Сушки');
          }
          if (
            guide.heroId === 'spirit_breaker' &&
            (id === 'octarine-core' || id === 'spell-prism' || id === 'mjollnir' || id === 'yasha-and-kaya' || id === 'sange-and-yasha')
          ) {
            modDelta += 4;
            modNotes.push('усиливает разгон Greater Bash под +65 MS от Сушки');
          }
        }
        if (npc.has('N018') && (id === 'assault' || id === 'crimson-guard' || id === 'butterfly' || id === 'shivas-guard')) {
          modDelta += 3;
          modNotes.push('закрывает физ. защиту в пару к +15% сопр. магии');
        }
        if (npc.has('N019') && NPC_ZAPPY_SPELL_ITEMS.has(id)) {
          modDelta += 5;
          modNotes.push('усиливает урон заклинаний под +8% от Электрика');
        }
        if (npc.has('N020')) {
          if (NPC_GLASS_CANNON_DEF_ITEMS.has(id)) {
            modDelta += 6;
            modNotes.push('гасит +10% входящего урона от Стеклянной пушки');
          } else if (NPC_GLASS_CANNON_OFF_ITEMS.has(id)) {
            modDelta += 3;
            modNotes.push('масштабируется от +10% урона Стеклянной пушки');
          }
        }

        if (modDelta !== 0) {
          const clamped = Math.max(-8, Math.min(9, modDelta));
          bestScore = Math.max(1, Math.min(99, bestScore + clamped));
          if (modNotes.length > 0) {
            bestReason = `${bestReason} (${modNotes.slice(0, 2).join('; ')}.)`;
          }
        }
      }

      return {
        entry,
        score: bestScore,
        reason: bestReason,
        buildStatus,
        isPinnedBoot,
        ownedComponentNote,
        componentBonus,
      };
    })
    .sort((a, b) => {
      if (Boolean(a.isPinnedBoot) !== Boolean(b.isPinnedBoot)) {
        return a.isPinnedBoot ? -1 : 1;
      }
      return b.score - a.score;
    });

  if (recommendedItems.length > 1 && recommendedItems[0].isPinnedBoot) {
    const maxNonBootScore = recommendedItems
      .slice(1)
      .reduce((max, item) => Math.max(max, item.score), 0);
    recommendedItems[0].score = Math.min(100, Math.max(recommendedItems[0].score, maxNonBootScore, 95));
  }

  // 2. Ранжирование всех сувениров (единая функция scoreSouvenir — 1-в-1 с модалкой «Сравнить 3»)
  const allowedSharedIds = getAllowedSharedSouvenirIds(guide.heroId, guide);
  const candidateSouvenirs = Array.from(
    new Set([...guide.personalSouvenirIds, ...allowedSharedIds])
  ).filter((id) => {
    const s = SOUVENIRS[id];
    return Boolean(s && !s.disabledGlobally && !s.disabledForHeroes?.includes(guide.heroId));
  });
  const souvenirScores: Record<string, { score: number; reason: string }> = {};
  const heroCraftableItemSet = new Set(getHeroCraftableItemIds(guide.heroId, guide));
  const souvenirCtx: ScoreSouvenirContext = {
    anyOwned,
    hasPersonal: activeArchetypes.length > 0,
    isHybrid,
    ownedS,
    ownedI,
    heroCraftableItemSet,
  };

  for (const id of candidateSouvenirs) {
    souvenirScores[id] = scoreSouvenir(id, guide, loadout, activeRuleSets, souvenirCtx);
  }

  const recommendedSouvenirs: Array<ScoredRecommendation<SouvenirEntry>> = candidateSouvenirs
    .filter((id) => !ownedS.has(id))
    .map((id) => ({
      entry: SOUVENIRS[id],
      score: souvenirScores[id].score,
      reason: souvenirScores[id].reason,
    }))
    .sort((a, b) => b.score - a.score);

  // 3. Ранжирование примочек — СТАБИЛЬНЫЙ ПОРЯДОК (по baseScore, чтобы карточки НЕ прыгали под курсором при кликах!)
  const scoredRawAffixes = allSelectableAffixes.map((entry, idx) => {
    const stacks = affixStacks[entry.id] ?? [];
    const count = stacks.length;
    const maxLv = count > 0 ? Math.max(...stacks) : 0;

    let baseScore = 65;
    let bestReason = entry.why;
    let matchCount = 0;

    if (entry.sourceKind === 'souvenir') {
      const isPersonal = entry.tags.includes('personal_souvenir');
      baseScore = isPersonal ? 98 : 91;
      bestReason = `${
        isPersonal ? 'Примочка на ваш главный сувенир' : 'Примочка на выпавший опциональный сувенир'
      }: ${entry.why}`;
    } else {
      for (const rs of activeRuleSets) {
        const rule = rs.keyAffixes[entry.id];
        if (rule) {
          matchCount++;
          if (rule.score > baseScore) {
            baseScore = rule.score;
            bestReason = rule.reason;
          }
        }
      }
      if (isHybrid && matchCount >= 2) {
        baseScore = Math.min(99, baseScore + 3);
      }
      if (entry.requiresShard && ownedI.has('aghanims-shard')) {
        baseScore = Math.min(99, Math.max(baseScore + 5, 94));
        bestReason = `У вас уже есть Aghanim's Shard — эта примочка напрямую усиливает его эффект! ${bestReason}`;
      }
      if (entry.requiresScepter && ownedI.has('ultimate-scepter')) {
        baseScore = Math.min(99, Math.max(baseScore + 5, 94));
        bestReason = `У вас уже есть Aghanim's Scepter — эта примочка напрямую усиливает его эффект! ${bestReason}`;
      }
      if (entry.id === 'lc_q_barrier' && ownedI.has('aghanims-shard')) {
        baseScore = Math.max(baseScore, 98);
        bestReason = `У вас уже есть Aghanim's Shard — эта примочка напрямую усиливает ваш защитный барьер!`;
      }
    }

    if (modState.totalCursedCount > 0 || modState.npcIdSet.size > 0) {
      let modDelta = 0;
      const modNotes: string[] = [];
      const cc = modState.cursedCounts;
      const npc = modState.npcIdSet;
      const affixText = [
        entry.stat,
        entry.why,
        ...(entry.stats?.map((s) => s.name) ?? []),
      ]
        .join(' ')
        .toLowerCase();

      const isMsAffix =
        affixText.includes('скорост') &&
        (affixText.includes('передвиж') || affixText.includes('перемещ'));
      const isCdrAffix =
        affixText.includes('перезарядк') || affixText.includes('восстановлен');
      const isRadiusOrRangeAffix =
        affixText.includes('радиус') || affixText.includes('дальност');
      const isManaAffix =
        affixText.includes('расход маны') ||
        affixText.includes('мана') ||
        affixText.includes('маны');
      const isSurvivalAffix =
        affixText.includes('барьер') ||
        affixText.includes('вампиризм') ||
        affixText.includes('лечен') ||
        affixText.includes('восстановление здоровья') ||
        affixText.includes('брон') ||
        affixText.includes('здоров');
      const isSpellDmgAffix =
        (affixText.includes('урон') || affixText.includes('заклинан')) &&
        !affixText.includes('от атаки');
      const isAttackDmgAffix =
        affixText.includes('скорость атаки') ||
        affixText.includes('крит') ||
        affixText.includes('от атаки') ||
        affixText.includes('число атак');

      if (((cc.C001 ?? 0) > 0 || npc.has('N016')) && isMsAffix) {
        modDelta += npc.has('N016') ? 5 : Math.min(5, 2 + (cc.C001 ?? 0));
        modNotes.push('компенсирует штраф скорости передвижения');
      }
      if (npc.has('N017') && guide.heroId === 'spirit_breaker' && (isMsAffix || affixText.includes('урон'))) {
        modDelta += 4;
        modNotes.push('усиливается от +65 MS (Сушка)');
      }
      if (((cc.C002 ?? 0) > 0 || (cc.C004 ?? 0) > 0 || npc.has('N020')) && isAttackDmgAffix) {
        modDelta += npc.has('N020') ? 4 : Math.min(5, 2 + (cc.C002 ?? 0) + (cc.C004 ?? 0));
        modNotes.push('добирает урон/скорость атак');
      }
      if (((cc.C003 ?? 0) > 0 || npc.has('N019')) && isSpellDmgAffix) {
        modDelta += npc.has('N019') ? 4 : Math.min(5, 2 + (cc.C003 ?? 0));
        modNotes.push('усиливает урон способностей');
      }
      if (((cc.C006 ?? 0) > 0 || npc.has('N015')) && isManaAffix) {
        modDelta += npc.has('N015') ? 5 : Math.min(5, 2 + (cc.C006 ?? 0));
        modNotes.push('снижает нагрузку на ману');
      }
      if (((cc.C005 ?? 0) > 0 || npc.has('N017') || npc.has('N020')) && isSurvivalAffix) {
        modDelta += npc.has('N017') || npc.has('N020') ? 5 : Math.min(5, 2 + (cc.C005 ?? 0));
        modNotes.push('повышает выживаемость');
      }
      if (npc.has('N001')) {
        if (isCdrAffix) {
          modDelta += 5;
          modNotes.push('компенсирует +8% к перезарядкам Смышлика');
        } else if (isRadiusOrRangeAffix) {
          modDelta += 3;
          modNotes.push('синергия с +65 к радиусам Смышлика');
        }
      }
      if (npc.has('N002') && isRadiusOrRangeAffix) {
        modDelta += 5;
        modNotes.push('компенсирует −30 к радиусу от Смышлика');
      }

      if (modDelta !== 0) {
        const clamped = Math.max(-5, Math.min(8, modDelta));
        baseScore = Math.max(1, Math.min(99, baseScore + clamped));
        if (modNotes.length > 0) {
          bestReason = `${bestReason} (${modNotes.slice(0, 2).join('; ')}.)`;
        }
      }
    }

    const allowedShopGrades = getAllowedShopGrades(entry);
    const minShopGrade = allowedShopGrades[0] ?? 4;
    const isLevel4Capped = entry.maxGrade === 4 || Boolean(entry.level4Cap);
    let recommendedMinLevel = 2;
    let minLevelLabel = 'Лучше от Ур.2+';

    if (entry.sourceKind === 'souvenir') {
      if (minShopGrade <= 2) {
        recommendedMinLevel = Math.max(minShopGrade, 3);
        minLevelLabel = `Доступна с Ур.${minShopGrade}+, цель — Ур.4 → 5+`;
      } else {
        recommendedMinLevel = 4;
        minLevelLabel = `Доступна с Ур.${minShopGrade}–4 (сувенир)`;
      }
    } else if (minShopGrade >= 3) {
      recommendedMinLevel = 3;
      minLevelLabel = 'Доступна с Ур.3–4 (Редк./Лег.)';
    } else if (baseScore >= 94) {
      recommendedMinLevel = 4;
      minLevelLabel = isLevel4Capped ? 'Стакать с Ур.3+, цель — Ур.4' : 'Стакать с Ур.3+, цель — Ур.4 → 5+';
    } else if (baseScore >= 88 || minShopGrade === 2) {
      recommendedMinLevel = 3;
      minLevelLabel = 'Лучше брать от Ур.3+ (Редк./Лег.)';
    } else {
      recommendedMinLevel = 2;
      minLevelLabel = 'Можно Ур.2–3 (ситуативно)';
    }
    if (isLevel4Capped && !minLevelLabel.includes('потолок')) {
      minLevelLabel += ' • потолок Ур.4';
    }

    if (count > 0) {
      const lvSummary = stacks.map((l) => `Ур.${l}`).join(' + ');
      if (maxLv < 4) {
        bestReason = `Вставлено ${count} шт. (${lvSummary}) — выгодно добрать ещё копию Ур.${recommendedMinLevel}+ или апнуть кнопкой ↑. ${bestReason}`;
      } else if (count < 3) {
        bestReason = `Вставлено ${count} шт. (${lvSummary}) — отличная база, ключевые примочки выгодно стакать до 2–3 копий! ${bestReason}`;
      } else {
        bestReason = `Собрано ${count} шт. (${lvSummary}) — сильный стек, проверьте также остальные приоритетные примочки. ${bestReason}`;
      }
    }

    return {
      entry,
      idx,
      baseScore,
      score: baseScore,
      reason: bestReason,
      currentStacks: stacks,
      recommendedMinLevel,
      minLevelLabel,
    };
  });

  const recommendedAffixes: Array<ScoredRecommendation<HeroAffix>> = scoredRawAffixes
    .slice()
    .sort((a, b) => b.baseScore - a.baseScore || a.idx - b.idx)
    .map(({ baseScore: _bs, idx: _i, ...rest }) => rest);

  // 4. Живой совет по УЛУЧШАЛКЕ ПРИМОЧЕК
  const upgraderAdvice = computeUpgraderAdvice(scoredRawAffixes, affixStacks);

  // 5. Совет по ОЧИСТИТЕЛЮ ПРИМОЧЕК (сборка 7041: 625 з. / 500 з. -20% / 2× у Пого)
  const purifierAdvice = computePurifierAdvice(guide, loadout, modState, slotItemsCount);

  return {
    title,
    badge,
    accentKind,
    summary,
    skillNote,
    ultAtLv1SouvenirName,
    ultMaxLvPlus1,
    isPlanB,
    isHybrid,
    metrics,
    allSelectableAffixes,
    souvenirScores,
    recommendedItems,
    recommendedSouvenirs,
    recommendedAffixes,
    upgraderAdvice,
    purifierAdvice,
    ownedComponentCount,
  };
}

const PRIORITY_RANK: Record<PurifierTargetAdvice['priority'], number> = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};

const PRIORITY_LABEL: Record<PurifierTargetAdvice['priority'], PurifierTargetAdvice['priorityLabel']> = {
  HIGH: 'Высокий',
  MEDIUM: 'Средний',
  LOW: 'Низкий',
};

export function computePurifierAdvice(
  guide: Pick<Wave1HeroGuide, 'heroId'> & Partial<Pick<Wave1HeroGuide, 'affixes'>>,
  loadout: RunLoadout,
  precomputedMods?: RunModifierState,
  precomputedSlotItemsCount?: number
): PurifierAdvice {
  const modState = precomputedMods ?? extractRunModifiers(loadout);
  const slotItemsCount =
    precomputedSlotItemsCount ?? loadout.items.filter((id) => id !== 'aghanims-shard').length;

  if (modState.totalCursedCount === 0) {
    return {
      show: false,
      cursedCount: 0,
      needsCleanse: false,
      decisionLabel: 'Не нужно очищать',
      verdict: 'OPTIONAL_OR_SKIP',
      badge: 'Проклятий нет',
      headline: 'Очиститель примочек не требуется',
      explanation:
        modState.npcIdSet.size > 0
          ? 'Очиститель снимает только жуткие примочки и не действует на древние примочки гостей.'
          : 'В текущей сборке нет жутких примочек — тратить золото на Очиститель не нужно.',
      shopCost: PURIFIER_MECHANICS.shopCost,
      discountCost: PURIFIER_MECHANICS.discountCost,
      pogoCount: PURIFIER_MECHANICS.pogoCount,
      targets: [],
    };
  }

  const hero = HEROES_BY_ID.get(guide.heroId);
  const attr = hero?.attr;
  const role = hero?.role;
  const isLateGame = slotItemsCount >= 4;
  const hasAsmodeal = modState.npcIdSet.has('N015');
  const hasGrow = modState.npcIdSet.has('N016');
  const hasShrink = modState.npcIdSet.has('N017');
  const hasGlassCannon = modState.npcIdSet.has('N020');

  const guideAffixMap = new Map<string, HeroAffix>();
  if (Array.isArray(guide.affixes)) {
    for (const af of guide.affixes) {
      guideAffixMap.set(af.id, af);
    }
  }
  const souvenirAffixNameMap = new Map<string, string>();
  for (const s of Object.values(SOUVENIRS)) {
    if (!s?.affixes?.length) continue;
    for (const sa of s.affixes) {
      souvenirAffixNameMap.set(sa.id, s.name);
    }
  }

  const targets: PurifierTargetAdvice[] = [];

  const evaluateTarget = (params: {
    cursedId: CursedAffixId | 'cursed';
    sourceKind: 'attached' | 'standalone';
    count: number;
    level?: CursedAffixLevel;
    affixId?: string;
    copyIndex?: number;
    parentAffixLabel?: string;
  }): PurifierTargetAdvice => {
    const { cursedId, sourceKind, count, level, affixId, copyIndex, parentAffixLabel } = params;
    const isAttached = sourceKind === 'attached';
    const attachedLevel: CursedAffixLevel = clampCursedLevel(level ?? 1);
    const severityWeight = isAttached ? attachedLevel : count;
    const chargeCount = isAttached ? 1 : count;
    const targetId = isAttached
      ? `attached:${affixId ?? 'affix'}:${copyIndex ?? 0}:${cursedId}`
      : cursedId;

    if (cursedId === 'cursed') {
      const priority: PurifierTargetAdvice['priority'] =
        severityWeight >= 3 ? 'HIGH' : 'MEDIUM';
      const label = isAttached ? 'Жуткая примочка' : 'Жуткие примочки';
      const reason = isAttached
        ? attachedLevel >= 3
          ? 'Тяжёлая жуткая примочка на активной примочке — одна очистка сразу снимает весь штраф.'
          : 'Жуткая примочка на активной примочке даёт прямой штраф статам — одна очистка снимает её целиком.'
        : count >= 3
          ? `Накоплено ${count} жутких проклятий — снимите самые тяжёлые штрафы через 2× Очистителя у Пого или лавку (625 з.).`
          : 'Жуткая примочка даёт прямой штраф статам — удобно снять при свободном золоте или через Пого.';
      return {
        id: targetId,
        label,
        count: chargeCount,
        priority,
        priorityLabel: PRIORITY_LABEL[priority],
        sourceKind,
        cursedId,
        level: isAttached ? attachedLevel : undefined,
        valueText: 'Жуткая примочка',
        parentAffixId: affixId,
        parentAffixLabel,
        reason,
      };
    }

    const entry = CURSED_AFFIX_BY_ID[cursedId];
    const scaledVal = isAttached ? getCursedAffixAttachedValue(cursedId, attachedLevel) : '';
    const valueText = isAttached
      ? formatCursedAffixAttached(cursedId, attachedLevel)
      : entry?.stat ?? 'Жуткая примочка';
    const label = valueText;

    let priority: PurifierTargetAdvice['priority'] = 'MEDIUM';
    let reason = '';

    switch (cursedId) {
      case 'C001': {
        if (hasGrow || MS_SCALE_HEROES.has(guide.heroId) || severityWeight >= 2) {
          priority = 'HIGH';
          if (hasGrow) {
            reason = isAttached
              ? `Критично в паре с Ростом (−25 скорости) — штраф ${scaledVal} к скорости убирается одной очисткой.`
              : 'Критично в паре с Ростом (−25 скорости) — снимайте, чтобы не терять мобильность.';
          } else if (MS_SCALE_HEROES.has(guide.heroId)) {
            reason = isAttached
              ? `Штраф ${scaledVal} к скорости напрямую режет урон Greater Bash и скорость зачистки — одна очистка снимает весь штраф.`
              : 'Напрямую режет урон Greater Bash и скорость зачистки.';
          } else {
            reason = isAttached
              ? `Сильный штраф скорости (${scaledVal}) заметно замедляет героя на боссах — одна очистка сразу снимает весь штраф.`
              : `${count}× штрафа скорости заметно замедляют героя на боссах.`;
          }
        } else {
          priority = 'MEDIUM';
          reason = isAttached
            ? `Умеренный штраф скорости (${scaledVal}) — удобно снять при лишнем золоте или у Пого.`
            : 'Умеренный штраф скорости — чистите при появлении лишнего золота или у Пого.';
        }
        break;
      }
      case 'C002': {
        if (role === 'Керри / Урон' || severityWeight >= 2) {
          priority = 'HIGH';
          reason = isAttached
            ? attachedLevel >= 2
              ? `Штраф урона (${scaledVal}) сильно режет ДПС — одна очистка сразу снимает весь штраф.`
              : `Срезает базовый урон автоатак (${scaledVal}) — высокий приоритет очистки для керри.`
            : 'Срезает базовый урон автоатак — высокий приоритет очистки для керри.';
        } else if (
          (role === 'Маг / Урон по области' || role === 'Поддержка / Лечение') &&
          severityWeight === 1
        ) {
          priority = 'LOW';
          reason = 'Потеря 5 физ. урона слабо влияет на кастера/саппорта — можно не тратить 625 з.';
        } else {
          priority = 'MEDIUM';
          reason = isAttached
            ? `Умеренно снижает урон с руки (${scaledVal}).`
            : 'Умеренно снижает урон с руки.';
        }
        break;
      }
      case 'C003': {
        if (
          role === 'Маг / Урон по области' ||
          role === 'Поддержка / Лечение' ||
          severityWeight >= 2
        ) {
          priority = 'HIGH';
          reason = isAttached
            ? `Режет усиление заклинаний (${scaledVal}) — одна очистка сразу снимает весь штраф перед боссами.`
            : 'Режет усиление заклинаний у кастера/лекаря — выгодно снять перед боссами.';
        } else if (
          role === 'Керри / Урон' &&
          !MANA_SCALE_HEROES.has(guide.heroId) &&
          severityWeight === 1
        ) {
          priority = 'LOW';
          reason = '−1% усиления заклинаний почти не мешает физ. керри.';
        } else {
          priority = 'MEDIUM';
          reason = isAttached
            ? `Снижает магический урон (${scaledVal}) — чистите после более опасных проклятий.`
            : 'Снижает магический урон — чистите после более опасных проклятий.';
        }
        break;
      }
      case 'C004': {
        if (role === 'Керри / Урон' || severityWeight >= 2) {
          priority = 'HIGH';
          reason = isAttached
            ? attachedLevel >= 2
              ? `Тяжёлый штраф скорости атаки (${scaledVal}) режет темп и проки — одна очистка сразу снимает весь штраф.`
              : `Падает темп автоатак и проков (${scaledVal}) — снимайте в первую очередь на керри.`
            : 'Падает темп автоатак и проков — снимайте в первую очередь на керри.';
        } else if (
          (role === 'Маг / Урон по области' ||
            role === 'Поддержка / Лечение' ||
            NO_ATTACK_TANKS.has(guide.heroId)) &&
          severityWeight === 1
        ) {
          priority = 'LOW';
          reason = 'Герой почти не зависит от скорости атаки — низкий приоритет для Очистителя.';
        } else {
          priority = 'MEDIUM';
          reason = isAttached
            ? `Немного замедляет атаки (${scaledVal}).`
            : 'Немного замедляет атаки.';
        }
        break;
      }
      case 'C005': {
        if (hasShrink || hasGlassCannon || role === 'Танк' || severityWeight >= 2) {
          priority = 'HIGH';
          if (hasShrink) {
            reason = isAttached
              ? `Штраф здоровья (${scaledVal}) усиливает просадку HP от Сушки — одна очистка сразу снимает весь штраф.`
              : 'Усиливает просадку HP от Сушки (−15% макс. здоровья) — приоритетная очистка!';
          } else if (hasGlassCannon) {
            reason = isAttached
              ? `Потеря здоровья (${scaledVal}) опасна на фоне +10% получаемого урона от Стеклянной пушки — одна очистка снимает весь штраф.`
              : 'Опасно на фоне +10% получаемого урона от Стеклянной пушки.';
          } else {
            reason = isAttached
              ? `Потеря ${scaledVal} здоровья снижает выживаемость на волнах и Кольяччи — одна очистка сразу снимает весь штраф.`
              : 'Потеря запаса здоровья снижает выживаемость на волнах и Кольяччи.';
          }
        } else {
          priority = 'MEDIUM';
          reason = 'Умеренная потеря 30 HP — полезно снять перед финальными раундами.';
        }
        break;
      }
      case 'C006': {
        if (
          hasAsmodeal ||
          MANA_SCALE_HEROES.has(guide.heroId) ||
          role === 'Маг / Урон по области' ||
          role === 'Поддержка / Лечение' ||
          severityWeight >= 2
        ) {
          priority = 'HIGH';
          reason = hasAsmodeal
            ? isAttached
              ? `Штраф маны (${scaledVal}) усугубляет −15% макс. маны от Заклятой сделки — одна очистка сразу снимает весь штраф.`
              : 'Усугубляет −15% макс. маны от Заклятой сделки — снимайте как можно быстрее!'
            : isAttached
              ? `Потеря ${scaledVal} маны ограничивает пул для спама способностей — одна очистка сразу снимает весь штраф.`
              : 'Ограничивает пул маны для спама способностей.';
        } else {
          priority = 'MEDIUM';
          reason = 'Потеря 30 маны терпима на физ. героях, чистите по остаточному принципу.';
        }
        break;
      }
      case 'C007': {
        if (isLateGame || hasAsmodeal) {
          priority = 'LOW';
          reason = hasAsmodeal
            ? 'Наценка в лавке перекрыта скидкой −10% от Заклятой сделки — тратить 625 з. на очистку невыгодно.'
            : isAttached
              ? `В поздней игре (4+ слота) наценка ${scaledVal} к ценам не успеет окупить покупку Очистителя за 625 з. (500 з. со скидкой).`
              : 'В поздней игре (4+ слота) +1% к ценам не успеет окупить покупку Очистителя за 625 з. (500 з. со скидкой).';
        } else if (severityWeight >= 3) {
          priority = 'MEDIUM';
          reason = isAttached
            ? `Наценка в лавке (${scaledVal}) заметно удорожает дорогие слоты — одна очистка сразу снимает весь штраф (выгодно через Пого).`
            : `${count}× наценки (+${count}% в лавке) заметно удорожают дорогие слоты — выгодно снять через Пого.`;
        } else {
          priority = 'LOW';
          reason = isAttached
            ? `Небольшая наценка в лавке (${scaledVal}) редко окупает цену Очистителя (625 з.).`
            : 'Небольшая наценка в лавке (+1% за стек) редко окупает цену Очистителя (625 з.).';
        }
        break;
      }
      case 'C008': {
        if (
          attr === 'Сила' ||
          attr === 'Универсал' ||
          hasShrink ||
          hasGlassCannon ||
          severityWeight >= 2
        ) {
          priority = 'HIGH';
          if (attr === 'Сила' || attr === 'Универсал') {
            reason = isAttached
              ? `Снимает основной атрибут (${scaledVal} к силе) и HP — одна очистка сразу снимает весь штраф.`
              : 'Снимает основной атрибут (+урон и +66 HP за копию) — топ-цель для Очистителя.';
          } else {
            reason = isAttached
              ? `Штраф силы (${scaledVal}) режет здоровье и выживаемость — одна очистка сразу снимает весь штраф.`
              : 'Режет сразу здоровье и выживаемость (особенно с Сушкой / Стеклянной пушкой).';
          }
        } else {
          priority = 'MEDIUM';
          reason = 'Уменьшает запас здоровья (66 HP за копию), чистите после ключевых проклятий.';
        }
        break;
      }
      case 'C009': {
        if (
          attr === 'Ловкость' ||
          attr === 'Универсал' ||
          role === 'Керри / Урон' ||
          severityWeight >= 2
        ) {
          priority = 'HIGH';
          reason = isAttached
            ? `Штраф ловкости (${scaledVal}) режет броню, скорость атаки и урон — одна очистка сразу снимает весь штраф.`
            : 'Теряются броня, скорость атаки и основной урон — высокий приоритет очистки.';
        } else {
          priority = 'MEDIUM';
          reason = 'Снижает броню и скорость атаки; не критично для магов при 1 копии.';
        }
        break;
      }
      case 'C010': {
        if (
          attr === 'Интеллект' ||
          attr === 'Универсал' ||
          hasAsmodeal ||
          role === 'Маг / Урон по области' ||
          role === 'Поддержка / Лечение' ||
          severityWeight >= 2
        ) {
          priority = 'HIGH';
          reason = hasAsmodeal
            ? isAttached
              ? `Потеря интеллекта (${scaledVal}) режет ману и реген на фоне −15% маны от Заклятой сделки — одна очистка сразу снимает весь штраф.`
              : 'Теряется мана и реген на фоне −15% маны от Заклятой сделки — снимайте в приоритете.'
            : isAttached
              ? `Штраф интеллекта (${scaledVal}) срезает ману, реген и урон основного атрибута — одна очистка сразу снимает весь штраф.`
              : 'Срезает ману, реген и урон основного атрибута.';
        } else {
          priority = 'MEDIUM';
          reason = 'Потеря интеллекта слабо бьёт по физ. героям, чистите после боевых проклятий.';
        }
        break;
      }
      case 'C011': {
        priority = 'HIGH';
        reason = isAttached
          ? `Срезает все три атрибута (${scaledVal} ко всем) — одна очистка сразу снимает весь штраф.`
          : 'Срезает сразу все три атрибута (HP, броню, ману и основной стат) — всегда приоритетная цель.';
        break;
      }
    }

    return {
      id: targetId,
      label,
      count: chargeCount,
      priority,
      priorityLabel: PRIORITY_LABEL[priority],
      sourceKind,
      cursedId,
      level: isAttached ? attachedLevel : undefined,
      valueText,
      parentAffixId: affixId,
      parentAffixLabel,
      reason,
    };
  };

  for (const ref of modState.attachedCursedList) {
    const gAf = guideAffixMap.get(ref.affixId);
    const parentName = gAf?.abilityName ?? souvenirAffixNameMap.get(ref.affixId) ?? 'Примочка';
    const parentAffixLabel = `${parentName} (Ур.${ref.parentLevel})`;
    targets.push(
      evaluateTarget({
        cursedId: ref.cursedId,
        sourceKind: 'attached',
        count: 1,
        level: ref.level,
        affixId: ref.affixId,
        copyIndex: ref.copyIndex,
        parentAffixLabel,
      })
    );
  }

  for (const entry of CURSED_AFFIXES) {
    const count = modState.standaloneCursedCounts[entry.id] ?? 0;
    if (count > 0) {
      targets.push(
        evaluateTarget({
          cursedId: entry.id,
          sourceKind: 'standalone',
          count,
        })
      );
    }
  }
  const legacyCount = modState.standaloneCursedCounts.cursed ?? 0;
  if (legacyCount > 0) {
    targets.push(
      evaluateTarget({
        cursedId: 'cursed',
        sourceKind: 'standalone',
        count: legacyCount,
      })
    );
  }

  targets.sort((a, b) => {
    const pDiff = PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority];
    if (pDiff !== 0) return pDiff;
    const sevA = a.sourceKind === 'attached' ? (a.level ?? 1) : a.count;
    const sevB = b.sourceKind === 'attached' ? (b.level ?? 1) : b.count;
    if (sevB !== sevA) return sevB - sevA;
    return a.id.localeCompare(b.id);
  });

  const highTargets = targets.filter((t) => t.priority === 'HIGH');
  const mediumTargets = targets.filter((t) => t.priority === 'MEDIUM');
  const needsCleanse = highTargets.length > 0 || mediumTargets.length > 0;
  const decisionLabel: PurifierAdvice['decisionLabel'] = needsCleanse
    ? 'Нужно очищать'
    : 'Не нужно очищать';

  let verdict: PurifierAdvice['verdict'] = 'OPTIONAL_OR_SKIP';
  let badge = 'Можно пропустить';
  let headline = 'Очиститель не в приоритете — терпимые проклятия';

  if (
    highTargets.length > 0 &&
    (modState.totalCursedCount >= 2 ||
      highTargets.some((t) => (t.sourceKind === 'attached' ? (t.level ?? 1) : t.count) >= 2) ||
      hasAsmodeal ||
      hasShrink ||
      hasGrow ||
      hasGlassCannon)
  ) {
    verdict = 'BUY_NOW';
    badge = 'Берите Очиститель!';
    headline = `Снимите в первую очередь: ${highTargets[0].label}`;
  } else if (needsCleanse) {
    verdict = 'PRIORITY_CLEANSE';
    badge = 'Выгодно очистить';
    headline = `Лучшая цель для Очистителя: ${targets[0].label}`;
  }

  const baseMechNote = `Очиститель примочек снимает 1 жуткую примочку (625 з. в лавке, 500 з. по скидке −20%, либо 2× у Пого за кулисами).`;
  const npcNote =
    modState.npcIdSet.size > 0
      ? ' Древние примочки гостей Очиститель не снимает.'
      : '';

  const explanation =
    verdict === 'BUY_NOW'
      ? `${targets[0].reason} ${baseMechNote}${npcNote}`
      : verdict === 'PRIORITY_CLEANSE'
        ? `Есть заметный штраф (${targets[0].label}): лучше всего забрать 2× Очистителя у Пого или взять по скидке за 500 з. ${baseMechNote}${npcNote}`
        : `Оставшиеся проклятия слабо влияют на вашу текущую сборку — не тратьте 625 з. в ущерб ключевым слотам. ${baseMechNote}${npcNote}`;

  return {
    show: true,
    cursedCount: modState.totalCursedCount,
    needsCleanse,
    decisionLabel,
    verdict,
    badge,
    headline,
    explanation,
    shopCost: PURIFIER_MECHANICS.shopCost,
    discountCost: PURIFIER_MECHANICS.discountCost,
    pogoCount: PURIFIER_MECHANICS.pogoCount,
    targets,
  };
}

function computeUpgraderAdvice(
  scoredAffixes: Array<{
    entry: HeroAffix;
    baseScore: number;
    currentStacks: number[];
  }>,
  affixStacks: Record<string, number[]>
): UpgraderAdvice {
  const ownedCandidates: Array<{
    entry: HeroAffix;
    baseScore: number;
    bestLevel: number;
    priorityWeight: number;
  }> = [];

  for (const item of scoredAffixes) {
    const stacks = affixStacks[item.entry.id];
    if (!stacks || stacks.length === 0) continue;
    // Учитываем потолок конкретной примочки (92 примочки с maxGrade = 4, остальные до Ур.7)
    const maxAllowedLv = item.entry.maxGrade ?? (item.entry.level4Cap ? 4 : 7);
    const upgradable = stacks.filter((lv) => lv < maxAllowedLv);
    if (upgradable.length === 0) continue;
    const bestLevel = Math.max(...upgradable);
    const isPersonalSouv = item.entry.tags.includes('personal_souvenir');
    const isOptionalSouv = item.entry.tags.includes('optional_souvenir');

    let weight = item.baseScore;
    if (isPersonalSouv) weight += bestLevel >= 4 ? 45 : 35;
    else if (bestLevel >= 4 && item.baseScore >= 90) weight += 30;
    else if (isOptionalSouv && bestLevel >= 4) weight += 22;
    else if (bestLevel === 3 && item.baseScore >= 92) weight += 10;
    else if (bestLevel <= 2) weight -= 40;

    ownedCandidates.push({
      entry: item.entry,
      baseScore: item.baseScore,
      bestLevel,
      priorityWeight: weight,
    });
  }

  ownedCandidates.sort((a, b) => b.priorityWeight - a.priorityWeight);
  const topOwned = ownedCandidates[0];
  const topFuture = scoredAffixes.slice().sort((a, b) => b.baseScore - a.baseScore)[0];

  const abilityAffixes = scoredAffixes.filter((item) => item.entry.sourceKind !== 'souvenir');
  const allAbilityAffixesCappedAt4 =
    abilityAffixes.length > 0 &&
    abilityAffixes.every((item) => item.entry.maxGrade === 4 || Boolean(item.entry.level4Cap));
  const hasUpgradeableUncappedSouvenir = ownedCandidates.some((c) => {
    if (c.entry.sourceKind !== 'souvenir') return false;
    const maxAllowedLv = c.entry.maxGrade ?? (c.entry.level4Cap ? 4 : 7);
    return maxAllowedLv > 4;
  });

  if (allAbilityAffixesCappedAt4 && !hasUpgradeableUncappedSouvenir) {
    return {
      verdict: 'SKIP_EARLY',
      badge: 'Потолок Ур. 4',
      headline: 'Улучшалка не нужна — потолок Ур. 4',
      explanation:
        'Все примочки способностей этого героя ограничены Ур. 4 (Легендарная) — их нельзя улучшить выше потолка лавки. Тратить золото на Улучшалку имеет смысл только ради сувенирной примочки без потолка Ур. 4.',
    };
  }

  if (!topOwned) {
    return {
      verdict: 'SKIP_EARLY',
      badge: 'Пока рано брать',
      headline: 'Сначала вставьте ключевую примочку Ур.3–4 или сувенирную',
      targetName: topFuture ? `${topFuture.entry.abilityName} — ${topFuture.entry.stat}` : undefined,
      targetImg: topFuture?.entry.abilityImg,
      explanation:
        'Улучшалку примочек выгодно покупать (в лавке, у Пого или Дузи) после того, как вы вставили Легендарную (Ур.4) или сувенирную примочку — чтобы пробить потолок магазина и поднять её в Ур.5 (Древняя) и выше.',
    };
  }

  const isPersonalSouv = topOwned.entry.tags.includes('personal_souvenir');

  if (topOwned.bestLevel >= 4 && (isPersonalSouv || topOwned.baseScore >= 88)) {
    const maxAllowedLv = topOwned.entry.maxGrade ?? (topOwned.entry.level4Cap ? 4 : 7);
    const nextLv = Math.min(maxAllowedLv, topOwned.bestLevel + 1);
    return {
      verdict: 'BUY_NOW',
      badge: 'Берите Улучшалку!',
      headline: `Тратьте на: ${topOwned.entry.abilityName} (${topOwned.entry.stat})`,
      targetAffixId: topOwned.entry.id,
      targetName: `${topOwned.entry.abilityName} — ${topOwned.entry.stat}`,
      targetImg: topOwned.entry.abilityImg,
      upgradePath: `${gradeLabel(topOwned.bestLevel)} → ${gradeLabel(nextLv)}`,
      explanation: isPersonalSouv
        ? 'Идеальная цель: примочка на ваш главный сувенир Ур.4+ даёт максимальный скачок силы в забеге, а в лавке грейд выше 4-го купить невозможно.'
        : 'Идеальный момент: Легендарная (Ур.4) — это потолок обычной лавки. Улучшалка переведёт вашу главную примочку в Древнюю (Ур.5) и выше!',
    };
  }

  if (isPersonalSouv && topOwned.bestLevel === 3) {
    return {
      verdict: 'BUY_NOW',
      badge: 'Стоит брать!',
      headline: `Улучшите сувенирную примочку: ${topOwned.entry.abilityName}`,
      targetAffixId: topOwned.entry.id,
      targetName: `${topOwned.entry.abilityName} — ${topOwned.entry.stat}`,
      targetImg: topOwned.entry.abilityImg,
      upgradePath: 'Ур.3 (Редкая) → Ур.4 (Легендарная)',
      explanation:
        'Сувенирные примочки выпадают редко (у Помятыша после боссов), поэтому тратить Улучшалку на апгрейд главного сувенира с Ур.3 до Ур.4 и выше — очень выгодно.',
    };
  }

  if (topOwned.bestLevel === 3 && topOwned.baseScore >= 90) {
    return {
      verdict: 'SAVE_OR_WAIT',
      badge: 'Держите для Ур.4 или финала',
      headline: `Цель на потом: ${topOwned.entry.abilityName} (${topOwned.entry.stat})`,
      targetAffixId: topOwned.entry.id,
      targetName: `${topOwned.entry.abilityName} — ${topOwned.entry.stat}`,
      targetImg: topOwned.entry.abilityImg,
      upgradePath: 'Ур.3 (Редкая) → Ур.4 (Легендарная)',
      explanation:
        'На ранних раундах копите под Ур.4 или сувенирную примочку, а за 2–3 раунда до Кольяччи можно апнуть.',
    };
  }

  if (topOwned.bestLevel >= 3) {
    return {
      verdict: 'SKIP_EARLY',
      badge: 'Приберегите на ключевую',
      headline: 'Поберегите золото и Улучшалку до ключевой примочки Ур.4 или сувенирной',
      targetName: topFuture ? `${topFuture.entry.abilityName} — ${topFuture.entry.stat}` : undefined,
      targetImg: topFuture?.entry.abilityImg,
      explanation: `Сейчас ваша лучшая вставленная примочка — второстепенная ${gradeLabel(topOwned.bestLevel)}. Лучше приберечь Улучшалку для приоритетной примочки Ур.4 или сувенирной, чтобы получить максимальный прирост силы.`,
    };
  }

  return {
    verdict: 'SKIP_EARLY',
    badge: 'Не тратьте на Ур.1–2',
    headline: 'Поберегите золото и Улучшалку до Ур.4 или сувенирной примочки',
    targetName: topFuture ? `${topFuture.entry.abilityName} — ${topFuture.entry.stat}` : undefined,
    targetImg: topFuture?.entry.abilityImg,
    explanation: `Сейчас ваша лучшая вставленная примочка всего ${gradeLabel(topOwned.bestLevel)} — тратить Улучшалку на Ур.1–2 невыгодно, потому что Ур.3–4 легко ловятся в обычной лавке.`,
  };
}

export const RANDOM_AFFIX_RARE_ID = '__random_affix_rare__';
export const RANDOM_AFFIX_LEGENDARY_ID = '__random_affix_legendary__';

export const RANDOM_AFFIX_CHOICES: Record<string, SouvenirEntry> = {
  [RANDOM_AFFIX_RARE_ID]: {
    id: RANDOM_AFFIX_RARE_ID,
    name: 'Случайная примочка (Редкая, Ур. 3)',
    img: './assets/grades/random-affix-rare.webp',
    description: 'Награда после босса Р4/Р9: случайная редкая примочка (Ур. 3) вместо сувенира.',
    cost: 0,
    heroIds: [],
    inSharedPool: false,
    isHeroOnly: false,
    isSharedOnly: false,
  },
  [RANDOM_AFFIX_LEGENDARY_ID]: {
    id: RANDOM_AFFIX_LEGENDARY_ID,
    name: 'Случайная примочка (Легендарная, Ур. 4)',
    img: './assets/grades/random-affix-legendary.webp',
    description: 'Награда после босса Р4/Р9: случайная легендарная примочка (Ур. 4) вместо сувенира.',
    cost: 0,
    heroIds: [],
    inSharedPool: false,
    isHeroOnly: false,
    isSharedOnly: false,
  },
};

export function isRandomAffixChoiceId(id: string): boolean {
  return id === RANDOM_AFFIX_RARE_ID || id === RANDOM_AFFIX_LEGENDARY_ID;
}

/**
 * Сравнивает 2 или 3 доступных на выбор сувенира (или случайную Редкую/Легендарную примочку после босса)
 * с учётом ТЕКУЩЕГО инвентаря игрока.
 */
export function compareSouvenirChoices(
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  candidateIds: string[]
): Array<ScoredRecommendation<SouvenirEntry> & { verdictTag: string }> {
  const ownedS = new Set(loadout.souvenirs);
  const ownedI = new Set(loadout.items);
  const ownedComponents = getOwnedComponents(loadout);
  const ownedComponentCount = Object.values(ownedComponents).reduce((acc, n) => acc + n, 0);
  const affixStacks = getAffixStacks(loadout);
  const totalAffixCopies = Object.values(affixStacks).reduce((acc, a) => acc + a.length, 0);
  const anyOwned = ownedS.size + ownedI.size + totalAffixCopies > 0;
  const activeArchetypes = guide.archetypes.filter((a) => ownedS.has(a.souvenirId));
  const hasPersonal = activeArchetypes.length > 0;
  const isHybrid = activeArchetypes.length >= 2;
  const isPlanB = !hasPersonal && anyOwned;
  const activeRuleSets = hasPersonal
    ? activeArchetypes
    : isPlanB
      ? [guide.planB]
      : [guide.archetypes[0]];

  const heroCraftableItemSet = new Set(getHeroCraftableItemIds(guide.heroId, guide));
  const souvenirCtx: ScoreSouvenirContext = {
    anyOwned,
    hasPersonal,
    isHybrid,
    ownedS,
    ownedI,
    forComparison: true,
    heroCraftableItemSet,
  };

  // Оценка полезности случайной примочки (Ур. 3 Редкая / Ур. 4 Легендарная) после босса Р4/Р9
  const scoreRandomAffix = (id: string): { score: number; reason: string } => {
    const keyAffixIds = new Set<string>();
    for (const rs of activeRuleSets) {
      for (const [afId, info] of Object.entries(rs.keyAffixes)) {
        if (info.score >= 82) keyAffixIds.add(afId);
      }
    }
    const poolSize = Math.max(1, guide.affixes.length);
    const hitRate = keyAffixIds.size / poolSize;
    const hasLevel4Caps = guide.affixes.some((af) => af.maxGrade === 4 || af.level4Cap);

    if (id === RANDOM_AFFIX_LEGENDARY_ID) {
      let score = 78;
      if (hasPersonal) score += 3;
      if (hitRate >= 0.4) score += 2;
      if (hasLevel4Caps) score += 2;
      score = Math.max(75, Math.min(85, score));
      return {
        score,
        reason: hasPersonal
          ? 'Сильный темп после босса: Легендарная (Ур. 4) экономит золото/Улучшалку и обыгрывает слабые сувениры, но уступает ключевым личным (86%+).'
          : 'Хороший запасной вариант, если оба сувенира слабые — но если среди вариантов есть сильный личный сувенир (86%+), лучше брать сувенир.',
      };
    }

    let score = 68;
    if (hitRate >= 0.4) score += 3;
    if (!hasPersonal) score -= 3;
    score = Math.max(63, Math.min(73, score));
    return {
      score,
      reason:
        'Редкую (Ур. 3) примочку выгодно брать только если оба предложенных сувенира совсем не подходят сборке (<68%).',
    };
  };

  const scored = candidateIds
    .filter((id) => {
      if (isRandomAffixChoiceId(id)) return true;
      const s = SOUVENIRS[id];
      return Boolean(s && !s.disabledGlobally && !s.disabledForHeroes?.includes(guide.heroId));
    })
    .map((id) => {
      if (isRandomAffixChoiceId(id)) {
        const entry = RANDOM_AFFIX_CHOICES[id];
        const { score, reason } = scoreRandomAffix(id);
        return { entry, score, reason };
      }
      const entry = SOUVENIRS[id];
      const { score, reason } = scoreSouvenir(id, guide, loadout, activeRuleSets, souvenirCtx);
      return { entry, score, reason };
    })
    .sort((a, b) => b.score - a.score);

  return scored.map((item, idx) => ({
    ...item,
    verdictTag:
      idx === 0
        ? '🏆 Лучший выбор сейчас'
        : idx === 1
          ? 'Запасной вариант'
          : 'Слабее остальных',
  }));
}

export interface AffixChoiceInput {
  affixId: string;
  level: number; // 1..4
}

export interface AffixChoiceEvaluation {
  affixId: string;
  level: number;
  entry: HeroAffix;
  effectiveScore: number;
  baseScore: number;
  verdict: 'BEST' | 'GOOD' | 'SKIP';
  reason: string;
  warnings: string[];
}

/**
 * Сравнивает несколько предложенных в лавке примочек (с учётом их грейда Ур. 1..4
 * и текущего инвентаря/стеков игрока).
 */
export function compareAffixChoices(
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  choices: AffixChoiceInput[]
): AffixChoiceEvaluation[] {
  const advisor = computeHeroAdvisor(guide, loadout);
  const ownedItems = new Set(loadout.items);
  const affixStacks = getAffixStacks(loadout);

  const selectableById = new Map<string, HeroAffix>(
    advisor.allSelectableAffixes.map((entry) => [entry.id, entry])
  );
  const recommendedById = new Map<string, ScoredRecommendation<HeroAffix>>(
    advisor.recommendedAffixes.map((rec) => [rec.entry.id, rec])
  );

  const seenKeys = new Set<string>();
  const evaluated: Array<Omit<AffixChoiceEvaluation, 'verdict'> & { notes: string[] }> = [];

  for (const choice of choices) {
    if (!choice || !choice.affixId) continue;
    const entry = selectableById.get(choice.affixId);
    if (!entry) continue;

    const level = Math.max(1, Math.min(4, Math.round(choice.level)));
    const dedupeKey = `${choice.affixId}:${level}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    const rec = recommendedById.get(choice.affixId);
    const baseScore = rec ? rec.score : 65;
    const recommendedMinLevel = rec?.recommendedMinLevel;
    const currentStacks = rec?.currentStacks ?? affixStacks[entry.id] ?? [];

    const warnings: string[] = [];
    const notes: string[] = [];
    let score = baseScore;

    // 1. Скалирование по грейду (Ур. 1: +0, Ур. 2: +5, Ур. 3: +10, Ур. 4: +15)
    score += (level - 1) * 5;

    // 2. Сравнение с целевым минимальным уровнем
    if (typeof recommendedMinLevel === 'number') {
      if (level < recommendedMinLevel) {
        const diff = recommendedMinLevel - level;
        score -= diff === 1 ? 8 : 14;
        warnings.push(`Ниже целевого Ур.${recommendedMinLevel}`);
      } else {
        score += 3;
      }
    }

    // 3. Проверка потолка грейда Ур. 4
    const isLevel4Capped = entry.maxGrade === 4 || Boolean(entry.level4Cap);
    if (isLevel4Capped) {
      if (level === 4) {
        score += 4;
        notes.push('Макс. грейд (Ур. 4) — Улучшалка не нужна');
      } else {
        warnings.push('Потолок грейда: Ур. 4');
      }
    }

    // 4. Проверка требований Shard / Scepter
    if (entry.requiresShard && !ownedItems.has('aghanims-shard')) {
      score -= 16;
      warnings.push("Нужен Aghanim's Shard");
    }
    if (
      entry.requiresScepter &&
      !ownedItems.has('ultimate-scepter') &&
      !ownedItems.has('aghanims-scepter')
    ) {
      score -= 18;
      warnings.push("Нужен Aghanim's Scepter");
    }

    // 5. Уже вставленные копии
    if (currentStacks.length > 0) {
      const maxOwned = Math.max(...currentStacks);
      if (maxOwned > level) {
        score -= 6;
        warnings.push(`Уже есть Ур.${maxOwned}`);
      }
      if (baseScore >= 80) {
        notes.push('Стакается с уже вставленной');
      }
    }

    const effectiveScore = Math.max(1, Math.min(99, Math.round(score)));

    evaluated.push({
      affixId: entry.id,
      level,
      entry,
      effectiveScore,
      baseScore,
      reason: '',
      warnings,
      notes,
    });
  }

  evaluated.sort(
    (a, b) =>
      b.effectiveScore - a.effectiveScore ||
      b.level - a.level ||
      b.baseScore - a.baseScore
  );

  const topScore = evaluated[0]?.effectiveScore ?? 0;

  return evaluated.map((item, idx) => {
    const verdict: AffixChoiceEvaluation['verdict'] =
      idx === 0
        ? 'BEST'
        : topScore - item.effectiveScore <= 8 && item.effectiveScore >= 60
          ? 'GOOD'
          : 'SKIP';

    const parts: string[] = [];
    if (verdict === 'BEST') {
      parts.push(
        `Лучший выбор среди предложенных (${gradeLabel(item.level)}, база ${item.baseScore}%).`
      );
    } else if (verdict === 'GOOD') {
      parts.push(
        `Достойная альтернатива (${gradeLabel(item.level)}, база ${item.baseScore}%).`
      );
    } else if (item.warnings.length > 0) {
      parts.push(
        `Слабее остальных (${gradeLabel(item.level)}): ${item.warnings.join(', ')}.`
      );
    } else {
      parts.push(
        `Уступает лучшему варианту по приоритету для текущей сборки (${gradeLabel(item.level)}, база ${item.baseScore}%).`
      );
    }

    if (item.notes.length > 0) {
      parts.push(`${item.notes.join('. ')}.`);
    } else if (verdict !== 'SKIP' && item.warnings.length > 0) {
      parts.push(`Учтите: ${item.warnings.join(', ')}.`);
    }

    return {
      affixId: item.affixId,
      level: item.level,
      entry: item.entry,
      effectiveScore: item.effectiveScore,
      baseScore: item.baseScore,
      verdict,
      reason: parts.join(' '),
      warnings: item.warnings,
    };
  });
}

export interface DiscountItemEvaluation {
  item: ItemEntry;
  discountCost: number;
  savedGold: number;
  verdict: 'TAKE' | 'SITUATIONAL' | 'SKIP';
  verdictLabel: string;
  reason: string;
}

const UNIVERSAL_SURVIVAL_HIGH_IDS = new Set([
  'black-king-bar',
  'wind-waker',
  'refresher',
  'satanic',
  'shivas-guard',
  'assault',
  'pipe',
  'crimson-guard',
  'octarine-core',
  'overwhelming-blink',
  'bloodstone',
]);

const UNIVERSAL_UTILITY_IDS = new Set([
  'glimmer-cape',
  'force-staff',
  'hurricane-pike',
  'cyclone',
  'solar-crest',
  'guardian-greaves',
  'boots-of-bearing',
  'vladmir',
  'ristuls-devotion',
  'lotus-orb',
  'linkens-sphere',
  'heart',
  'sheepstick',
]);

const CARRY_HIGH_IDS = new Set([
  'greater-crit',
  'mjollnir',
  'butterfly',
  'bloodthorn',
  'monkey-king-bar',
  'skadi',
  'desolator',
  'hydras-breath',
  'satanic',
  'bfury',
  'swift-blink',
  'harpoon',
  'manta',
  'sange-and-yasha',
  'moon-shard',
  'devastator',
  'radiance',
  'hurricane-pike',
  'assault',
  'black-king-bar',
]);

const CARRY_MID_IDS = new Set([
  'lesser-crit',
  'maelstrom',
  'dragon-lance',
  'echo-sabre',
  'armlet',
  'mask-of-madness',
  'yasha',
  'mage-slayer',
  'orchid',
  'specialists-array',
  'enchanted-quiver',
]);

const CASTER_HIGH_IDS = new Set([
  'octarine-core',
  'bloodstone',
  'kaya-and-sange',
  'yasha-and-kaya',
  'ethereal-blade',
  'shivas-guard',
  'gungir',
  'refresher',
  'arcane-blink',
  'dagon-4',
  'dagon-5',
  'crellas-crozier',
  'caduceus',
  'ultimate-scepter',
  'devastator',
  'wind-waker',
]);

const CASTER_MID_IDS = new Set([
  'aether-lens',
  'kaya',
  'veil-of-discord',
  'rod-of-atos',
  'phylactery',
  'witch-blade',
  'cyclone',
  'dagon',
  'dagon-2',
  'dagon-3',
  'quickening-charm',
]);

const TANK_HIGH_IDS = new Set([
  'shivas-guard',
  'assault',
  'crimson-guard',
  'pipe',
  'black-king-bar',
  'satanic',
  'overwhelming-blink',
  'bloodstone',
  'skadi',
  'radiance',
  'sange-and-yasha',
  'kaya-and-sange',
  'berserkers-sabatons',
  'guardian-greaves',
  'vladmir',
  'ristuls-devotion',
]);

const UNIVERSAL_STAT_IDS = new Set([
  'skadi',
  'sange-and-yasha',
  'kaya-and-sange',
  'yasha-and-kaya',
  'manta',
  'harpoon',
  'gungir',
  'ultimate-scepter',
]);

/**
 * Сборные предметы вне личного пула лавки героя (для события со скидкой −20%).
 * Изолировано от основного пула и рекомендаций: без реликвий и базовых компонентов.
 */
export function getOffPoolDiscountItems(
  heroId: string,
  guide: Wave1HeroGuide
): ItemEntry[] {
  const heroPool = new Set(getHeroCraftableItemIds(heroId, guide));
  return Object.values(ITEMS)
    .filter((item) => {
      if (heroPool.has(item.id)) return false;
      if (item.isRelic || item.category === 'Реликвия') return false;
      if ((item.category as string) === 'Компонент') return false;
      const hasRecipe = Boolean(item.recipeParts && item.recipeParts.length > 0);
      if (!hasRecipe && item.cost < 1400) return false;
      return true;
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Оценивает внепульный предмет со скидкой −20% с учётом героя и текущего инвентаря.
 */
export function evaluateDiscountItem(
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  itemId: string
): DiscountItemEvaluation | null {
  const item = ITEMS[itemId];
  if (!item) return null;

  const discountCost = Math.round(item.cost * 0.8);
  const savedGold = item.cost - discountCost;
  const ownedItems = new Set(loadout.items);

  if (ownedItems.has(itemId)) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Уже в инвентаре',
      reason: `${item.name} уже собран в вашем инвентаре — покупать дубликат со скидкой −20% невыгодно.`,
    };
  }

  if (item.category === 'Обувь' && UPGRADED_BOOT_IDS.some((id) => ownedItems.has(id))) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Скипать',
      reason: `У вас уже есть апнутые сапоги — тратить ${discountCost} з. на вторую обувь нет смысла.`,
    };
  }

  if (item.cost < 1400) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Скипать',
      reason: `Экономия всего ${savedGold} з. — скидку −20% выгоднее оставить на дорогой ключевой слот.`,
    };
  }

  const hero = HEROES_BY_ID.get(guide.heroId);
  const role = hero?.role;
  const attr = hero?.attr;
  const isCarry = role === 'Керри / Урон';
  const isTank = role === 'Танк';
  const isCaster = role === 'Маг / Урон по области';
  const isSupport = role === 'Поддержка / Лечение';
  const isUniversalAttr = attr === 'Универсал';

  const RANGED_ONLY_HERO_IDS = new Set([
    'snapfire',
    'windranger',
    'oracle',
    'sniper',
    'dazzle',
    'mirana',
    'arc_warden',
    'muerta',
    'hoodwink',
    'venomancer',
    'keeper_of_the_light',
    'lina',
    'gyrocopter',
    'crystal_maiden',
    'invoker',
    'bex_bogg',
    'techies',
  ]);
  const MELEE_ONLY_ITEM_IDS = new Set(['bfury', 'echo-sabre', 'harpoon']);
  const RANGED_ONLY_ITEM_IDS = new Set([
    'hurricane-pike',
    'specialists-array',
    'enchanted-quiver',
  ]);

  if (RANGED_ONLY_HERO_IDS.has(guide.heroId) && MELEE_ONLY_ITEM_IDS.has(item.id)) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Скипать',
      reason: `Предмет ближнего боя (${item.name}) не раскрывается на герое дальнего боя — скипать даже со скидкой −20%.`,
    };
  }

  if (
    !RANGED_ONLY_HERO_IDS.has(guide.heroId) &&
    guide.heroId !== 'troll_warlord' &&
    RANGED_ONLY_ITEM_IDS.has(item.id)
  ) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Скипать',
      reason: `Предмет дальнего боя (${item.name}) не раскрывается на герое ближнего боя — скипать даже со скидкой −20%.`,
    };
  }

  // 1. Универсальные топ-слоты на выживаемость / контроль / темп
  if (
    (item.id === 'black-king-bar' || item.id === 'wind-waker' || item.id === 'refresher') &&
    savedGold >= 700
  ) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'TAKE',
      verdictLabel: 'Брать выгодно',
      reason: `Топовый универсальный слот на выживаемость и темп: скидка −20% экономит ${savedGold} з. и усиливает финал.`,
    };
  }

  // 2. Профильные сильные слоты по роли и атрибуту героя
  if (isCarry && CARRY_HIGH_IDS.has(item.id)) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'TAKE',
      verdictLabel: 'Брать выгодно',
      reason: `Отлично ложится на керри (${hero?.name ?? guide.heroId}) для урона по боссам и экономит ${savedGold} з.`,
    };
  }

  if (isTank && TANK_HIGH_IDS.has(item.id)) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'TAKE',
      verdictLabel: 'Брать выгодно',
      reason: `Сильный защитный/передовой слот для танка: со скидкой −20% экономите ${savedGold} з.`,
    };
  }

  if ((isCaster || isSupport) && (CASTER_HIGH_IDS.has(item.id) || (isSupport && (item.id === 'guardian-greaves' || item.id === 'pipe' || item.id === 'boots-of-bearing')))) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'TAKE',
      verdictLabel: 'Брать выгодно',
      reason: `Сильно ускоряет цикл способностей и полезность в бою — экономия ${savedGold} з. окупает слот сразу.`,
    };
  }

  if (isUniversalAttr && UNIVERSAL_STAT_IDS.has(item.id)) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'TAKE',
      verdictLabel: 'Брать выгодно',
      reason: `Универсальному герою выгоден каждый атрибут предмета — со скидкой −20% вы экономите ${savedGold} з.`,
    };
  }

  // 3. Ситуативные варианты (средние профильные слоты, защитные/аурные слоты для любой роли)
  if (
    (isCarry && CARRY_MID_IDS.has(item.id)) ||
    ((isCaster || isSupport) && CASTER_MID_IDS.has(item.id)) ||
    UNIVERSAL_SURVIVAL_HIGH_IDS.has(item.id) ||
    UNIVERSAL_UTILITY_IDS.has(item.id) ||
    ((item.category === 'Защита и лечение' || item.category === 'Аура и поддержка') &&
      item.cost >= 2500)
  ) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SITUATIONAL',
      verdictLabel: 'Ситуативно',
      reason: `Не обязателен в основном ядре, но с экономией ${savedGold} з. полезен под сложные волны и боссов.`,
    };
  }

  if (isTank && (CARRY_HIGH_IDS.has(item.id) || CASTER_HIGH_IDS.has(item.id)) && item.cost >= 4000) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SITUATIONAL',
      verdictLabel: 'Ситуативно',
      reason: `Можно взять как дополнительный урон/утилиту ради экономии ${savedGold} з., если выживаемости уже хватает.`,
    };
  }

  // 4. Непрофильные предметы — скипать
  if ((isCaster || isSupport) && (item.category === 'Урон' || CARRY_HIGH_IDS.has(item.id) || CARRY_MID_IDS.has(item.id))) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Скипать',
      reason: `Предмет на физический урон слабо раскрывается на герое роли «${role}» — даже экономия ${savedGold} з. не окупает слот.`,
    };
  }

  if (isCarry && (CASTER_HIGH_IDS.has(item.id) || CASTER_MID_IDS.has(item.id))) {
    return {
      item,
      discountCost,
      savedGold,
      verdict: 'SKIP',
      verdictLabel: 'Скипать',
      reason: `Магический слот слабо усиливает автоатаки керри — лучше сохранить ${discountCost} з. на профильный предмет.`,
    };
  }

  return {
    item,
    discountCost,
    savedGold,
    verdict: 'SKIP',
    verdictLabel: 'Скипать',
    reason: `Слабая синергия с текущей ролью героя — даже со скидкой −20% (−${savedGold} з.) лучше приберечь золото.`,
  };
}

export type MatchStageMode = 'auto' | 1 | 2 | 3;

export interface BossCheckpoint {
  stage: 1 | 2 | 3;
  isAuto: boolean;
  bossLabel: string;
  status: 'ready' | 'warn';
  headline: string;
}

const STAGE2_SAVE_IDS = new Set<string>([
  'black-king-bar',
  'satanic',
  'manta-style',
  'manta',
  'lotus-orb',
  'linkens-sphere',
  'wind-waker',
  'euls-scepter',
  'cyclone',
  'guardian-greaves',
  'pipe',
  'crimson-guard',
  'shivas-guard',
  'heart',
  'bloodstone',
  'aeon-disk',
  'glimmer-cape',
  'force-staff',
  'hurricane-pike',
  'minotaur-horn',
  'wand-of-the-brine',
]);

const INVIS_ITEM_IDS = new Set<string>([
  'silver-edge',
  'shadow-blade',
  'glimmer-cape',
  'trickster-cloak',
]);

const STAGE3_HEAVY_SAVE_IDS = new Set<string>([
  'satanic',
  'wind-waker',
  'lotus-orb',
  'heart',
  'shivas-guard',
  'guardian-greaves',
  'bloodstone',
  'pipe',
  'crimson-guard',
  'minotaur-horn',
  'wand-of-the-brine',
]);

export function computeBossCheckpoint(
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  mode?: MatchStageMode
): BossCheckpoint {
  const slotItems = loadout.items.filter((id) => id !== 'aghanims-shard');
  const slotCount = slotItems.length;
  const isAuto = mode === undefined || mode === 'auto';

  const stage: 1 | 2 | 3 = isAuto
    ? slotCount <= 1
      ? 1
      : slotCount <= 3
        ? 2
        : 3
    : mode;

  const ownedItems = new Set(loadout.items);

  if (stage === 1) {
    const personalSet = new Set(guide.personalSouvenirIds);
    const hasUpgradedBoot = slotItems.some((id) => UPGRADED_BOOT_SET.has(id));
    const hasPersonalSouvenir = loadout.souvenirs.some((id) => personalSet.has(id));
    const ready = hasUpgradedBoot || slotCount >= 1 || hasPersonalSouvenir;
    return {
      stage: 1,
      isAuto,
      bossLabel: 'Босс Р4',
      status: ready ? 'ready' : 'warn',
      headline: ready
        ? 'темп в порядке'
        : 'соберите апнутый сапог и первый слот темпа',
    };
  }

  if (stage === 2) {
    const hasStage2Save = loadout.items.some((id) => STAGE2_SAVE_IDS.has(id));
    return {
      stage: 2,
      isAuto,
      bossLabel: 'Босс Р9',
      status: hasStage2Save ? 'ready' : 'warn',
      headline: hasStage2Save
        ? 'сейв-слот собран'
        : 'проверьте сейв/диспел (BKB, Satanic, Lotus, Manta)',
    };
  }

  const hasBkb = ownedItems.has('black-king-bar');
  const hasInvis = loadout.items.some((id) => INVIS_ITEM_IDS.has(id));
  if (hasInvis && !hasBkb) {
    return {
      stage: 3,
      isAuto,
      bossLabel: 'Финал Р14',
      status: 'warn',
      headline: 'True Sight 3500 — инвиз не спасёт, доберите BKB или сейв',
    };
  }

  const hasHeavySave = loadout.items.some((id) => STAGE3_HEAVY_SAVE_IDS.has(id));
  if (!hasBkb && !hasHeavySave) {
    return {
      stage: 3,
      isAuto,
      bossLabel: 'Финал Р14',
      status: 'warn',
      headline: 'нужен BKB или плотный сейв против Кольяччи',
    };
  }

  return {
    stage: 3,
    isAuto,
    bossLabel: 'Финал Р14',
    status: 'ready',
    headline: 'сборка готова к Кольяччи',
  };
}
