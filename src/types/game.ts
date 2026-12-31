export type ThemeMode = 'carnival' | 'esports';
export type FontPreset = 'hybrid' | 'dota' | 'classic';
export type AppTab = 'heroes' | 'items' | 'bosses';
export type HeroTier = 'S' | 'A' | 'B' | 'C';
export type HeroAttr = 'Сила' | 'Ловкость' | 'Интеллект' | 'Универсал';
export type HeroRole = 'Танк' | 'Керри / Урон' | 'Поддержка / Лечение' | 'Маг / Урон по области';

export interface AffixStatLine {
  name: string;
  values: [string, string, string, string];
  tags?: string[];
  pickRate?: number | null;
}

export interface HeroEntry {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  tier: HeroTier;
  attr: HeroAttr;
  role: HeroRole;
  cost: number;
  img: string;
  figureImg?: string; // 480px вырезанная фигурка для режима «Тёмный карнавал»
  wave1Ready: boolean;
  shortNote: string;
  patchBuild?: number;
  personalSouvenirIds?: string[];
  rank?: number;
  pickRate?: number;
  passRateDelta?: number;
  evaluation?: string;
}

export interface SouvenirAffixTags {
  shard: boolean;
  scepter: boolean;
  innate: boolean;
  level4Cap: boolean;
}

export interface SouvenirAffix {
  id: string;
  stat: string;
  values: [string, string, string, string];
  why: string;
  stats?: AffixStatLine[];
  minGrade?: 1 | 2 | 3 | 4;
  maxGrade?: 4 | 7;
  tags?: SouvenirAffixTags;
}

export interface SouvenirEntry {
  id: string;
  name: string;
  cost: number;
  /** Обратная совместимость: уникальный heroId или 'shared' */
  heroId?: string | 'shared';
  /** Все герои, у которых сувенир входит в личную 16-ку */
  heroIds: string[];
  inSharedPool: boolean;
  isHeroOnly: boolean;
  isSharedOnly: boolean;
  disabledGlobally?: boolean;
  disabledForHeroes?: string[];
  grantsUltAtLv1?: boolean;
  grantsUltMaxLvPlus1?: boolean;
  img: string;
  pickRate?: string;
  description: string;
  affixes?: SouvenirAffix[];
}

export type ItemCategory = 'Обувь' | 'Урон' | 'Магия и КД' | 'Защита и лечение' | 'Реликвия' | 'Аура и поддержка';

export interface ItemComponent {
  name: string;
  img: string;
  cost?: number;
}

export interface ItemRecipeVariant {
  components: string[];
  needsRecipe: boolean;
  text: string;
}

export interface ItemEntry {
  id: string;
  name: string;
  cost: number;
  category: ItemCategory;
  img: string;
  stats: string[];
  components?: string;
  recipeParts?: ItemComponent[];
  recipeVariants?: ItemRecipeVariant[];
  poolHeroIds?: string[];
  isRelic?: boolean;
  invisWarning?: string;
  effect: string;
  recommendedFor: string[];
}

export interface HeroAbility {
  key: 'Q' | 'W' | 'E' | 'R' | 'D';
  name: string;
  img: string;
  priority: number;
  note: string;
}

export interface HeroAffix {
  id: string;
  truthId?: string;
  abilityName: string;
  abilityImg: string;
  stat: string;
  values: [string, string, string, string];
  why: string;
  tags: string[];
  sourceKind?: 'ability' | 'souvenir';
  souvenirName?: string;
  stats?: AffixStatLine[];
  minGrade?: 1 | 2 | 3 | 4;
  maxGrade?: 4 | 7;
  level4Cap?: boolean;
  requiresShard?: boolean;
  requiresScepter?: boolean;
  isInnate?: boolean;
}

export interface AdvisorPreset {
  id: string;
  label: string;
  souvenirs: string[];
  items: string[];
  affixStacks: Record<string, number[]>;
  isPlanB?: boolean;
}

export interface ArchetypeRule {
  id: string;
  souvenirId: string;
  title: string;
  badge: string;
  summary: string;
  skillNote: string;
  keyItems: Record<string, { score: number; reason: string }>;
  keySouvenirs: Record<string, { score: number; reason: string }>;
  keyAffixes: Record<string, { score: number; reason: string }>;
}

export type UpgradeBranchId =
  | 'lavka'
  | 'vezenie'
  | 'moshch'
  | 'skidki'
  | 'resursy'
  | 'ataka'
  | 'vyzhivanie'
  | 'zaklinaniya';

export interface BranchLadderStat {
  id: UpgradeBranchId;
  name: string;
  color: string;
  icon: string;
  investPct: number;
  to4Pct: number;
  segments: [number, number, number, number, number, number, number, number];
}

export interface CogUpgradeStep {
  points: number;
  cogs: number;
  build: string;
}

export interface HeroCogPlan {
  metaBranches: string;
  why: string;
  ladder: BranchLadderStat[];
  budgetNodes: {
    b9: Partial<Record<UpgradeBranchId, number>>;
    b15: Partial<Record<UpgradeBranchId, number>>;
    b20: Partial<Record<UpgradeBranchId, number>>;
    b30: Partial<Record<UpgradeBranchId, number>>;
  };
  steps: CogUpgradeStep[];
}

export interface HeroCaptainCounter {
  nameRu: string;
  nameEn: string;
  img: string;
  fallbackImg?: string;
  rounds: string;
  danger: string;
  counter: string;
}

export interface HeroGuestAdvice {
  npcName: string;
  img: string;
  fallbackImg?: string;
  pick: string;
  why: string;
}

export interface Wave1HeroGuide {
  heroId: string;
  intro: string;
  firstShopTip: string;
  abilities: HeroAbility[];
  /** Порядок прокачки способностей по уровням 1..15 (Q/W/E/R) */
  skillBuildDefault: Array<'Q' | 'W' | 'E' | 'R'>;
  /** Сувениры, которые открывают ультимейт с 1-го уровня */
  ultLv1SouvenirIds: string[];
  /** Сувениры, которые также дают +1 к макс. уровню ультимейта (например Autocannon, но НЕ Dragon Shells) */
  ultMaxLvPlus1SouvenirIds?: string[];
  /** Прокачка 1..15, если взят сувенир на ульт с 1-го уровня */
  skillBuildUltLv1: Array<'Q' | 'W' | 'E' | 'R'>;
  personalSouvenirIds: string[];
  sharedSouvenirIds: string[];
  itemIds: string[];
  affixes: HeroAffix[];
  presets: AdvisorPreset[];
  archetypes: ArchetypeRule[];
  planB: {
    title: string;
    summary: string;
    skillNote: string;
    keyItems: Record<string, { score: number; reason: string }>;
    keySouvenirs: Record<string, { score: number; reason: string }>;
    keyAffixes: Record<string, { score: number; reason: string }>;
  };
  cogUpgrades: HeroCogPlan;
  guestPicks: HeroGuestAdvice[];
  dangerousCaptains: HeroCaptainCounter[];
  tips: Array<{ title: string; text: string }>;
}

export interface RecipePartStatus {
  name: string;
  key: string;
  img: string;
  cost?: number;
  owned: boolean;
  source: 'component' | 'item' | null;
  nestedItemId?: string;
}

export interface ItemBuildStatus {
  totalCost: number;
  ownedCost: number;
  remainingCost: number;
  ownedCount: number;
  totalCount: number;
  parts: RecipePartStatus[];
  ownedPartNames: string[];
}

export interface RunLoadout {
  souvenirs: string[];
  items: string[];
  /** Количество взятых составных частей по нормализованному ключу (например "Hyperstone": 2, "recipe:greater-crit": 1) */
  components?: Record<string, number>;
  /** Обратная совместимость + поддержка нескольких копий одной примочки (например [4, 4, 3]) */
  affixes?: string[];
  affixLevels?: Record<string, number>;
  affixStacks?: Record<string, number[]>;
  /** Жуткие примочки: конкретные ID ('C001'..'C011') и/или legacy-ключ 'cursed' */
  cursedAffixes?: Record<string, number>;
  /**
   * Жуткие примочки, вставленные внутрь конкретных копий обычных/сувенирных примочек:
   * ключ — affixId, массив выровнен по индексам копий в affixStacks[affixId] (`null` = без жуткой).
   */
  attachedCursedAffixes?: Record<string, Array<AttachedCursedAffix | null>>;
  /** Древние (гостевые) примочки за кулисами */
  npcAffixes?: string[];
}

export type CursedAffixLevel = 1 | 2 | 3 | 4;

export interface AttachedCursedAffix {
  id: CursedAffixId | 'cursed';
  level: CursedAffixLevel;
}

export type CursedAffixId =
  | 'C001'
  | 'C002'
  | 'C003'
  | 'C004'
  | 'C005'
  | 'C006'
  | 'C007'
  | 'C008'
  | 'C009'
  | 'C010'
  | 'C011';

export type CursedEffectDomain =
  | 'moveSpeed'
  | 'damage'
  | 'spellAmp'
  | 'attackSpeed'
  | 'hp'
  | 'mana'
  | 'shopPricePct'
  | 'str'
  | 'agi'
  | 'int'
  | 'allStats';

export interface CursedAffixEntry {
  id: CursedAffixId;
  stat: string;
  shortLabel: string;
  domain: CursedEffectDomain;
  severityGroup: 'combat' | 'attribute' | 'economy';
  unitName: string;
  attachedValues: [string, string, string, string];
}

export interface NpcAffixEntry {
  id: string;
  source: string;
  name: string;
  stat: string;
  guestId?: string;
  shortName?: string;
  tags?: string[];
}

export interface BossAbilityDetail {
  name: string;
  cooldown: string;
  img: string;
  effect: string;
  counter: string;
}

export interface BossEntry {
  id: string;
  nameRu: string;
  nameEn: string;
  baseHero: string;
  round: string;
  room: string;
  hpRange: string;
  armorRange: string;
  magicResRange: string;
  img: string;
  mainThreat: string;
  howToCounter: string[];
  abilities: BossAbilityDetail[];
}

export interface RoundStageInfo {
  stage: string;
  rounds: string;
  shopCap: string;
  summary: string;
  details: string[];
}

export interface BackstageGuest {
  id: string;
  nameRu: string;
  nameEn: string;
  img: string;
  fallbackImg?: string;
  rounds: string;
  category: 'Сделка с плюсом и минусом' | 'Особая услуга за кулисами';
  offers: Array<{
    name: string;
    effect: string;
    bestFor: string;
  }>;
}
