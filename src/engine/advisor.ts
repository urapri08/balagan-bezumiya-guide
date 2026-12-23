import type {
  ArchetypeRule,
  HeroAffix,
  ItemEntry,
  RunLoadout,
  SouvenirEntry,
  Wave1HeroGuide,
} from '../types/game';
import { ITEMS } from '../data/items';
import { SOUVENIRS } from '../data/souvenirs';

export interface ScoredRecommendation<T> {
  entry: T;
  score: number;
  reason: string;
  currentStacks?: number[]; // уровни всех вставленных копий этой примочки (1..7)
  recommendedMinLevel?: number; // рекомендуемый уровень для покупки (2, 3 или 4)
  minLevelLabel?: string; // короткая подсказка (напр. «Лучше от Ур.3+»)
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
}

/**
 * Нормализация стеков примочек: поддерживает и старый формат (affixes / affixLevels),
 * и многократный формат affixStacks: Record<id, number[]> (уровни 1..7).
 */
export function getAffixStacks(loadout: RunLoadout): Record<string, number[]> {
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

interface SouvenirSynergyRule {
  souvenirIds: string[];
  requiredItemIds: string[];
  mode: 'min' | 'bonus';
  value: number;
  reason: string;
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
];

export interface ScoreSouvenirContext {
  anyOwned: boolean;
  hasPersonal: boolean;
  isHybrid: boolean;
  ownedS: Set<string>;
  ownedI: Set<string>;
  forComparison?: boolean;
}

/**
 * Единая оценка сувенира для советника и модалки «Сравнить 3»,
 * чтобы проценты совпадали 1-в-1 в обоих местах.
 */
export function scoreSouvenir(
  id: string,
  guide: Wave1HeroGuide,
  _loadout: RunLoadout,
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

  for (const syn of SOUVENIR_SYNERGIES) {
    if (!syn.souvenirIds.includes(id)) continue;
    if (!syn.requiredItemIds.some((itemId) => ctx.ownedI.has(itemId))) continue;
    if (syn.mode === 'min') {
      score = Math.min(99, Math.max(score, syn.value));
      reason = syn.reason;
    } else {
      score = Math.min(99, score + syn.value);
      reason = `${syn.reason} ${reason}`;
    }
  }

  return { score, reason };
}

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
  const affixStacks = getAffixStacks(loadout);
  const totalAffixCopies = Object.values(affixStacks).reduce((acc, a) => acc + a.length, 0);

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

  // 1. Ранжирование предметов (возвращаем ВСЕ некупленные, с отметкой превышения потолка лавки)
  const recommendedItems: Array<ScoredRecommendation<ItemEntry>> = guide.itemIds
    .filter((id) => !ownedI.has(id) && ITEMS[id])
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

      return { entry, score: bestScore, reason: bestReason };
    })
    .sort((a, b) => b.score - a.score);

  // 2. Ранжирование всех сувениров (единая функция scoreSouvenir — 1-в-1 с модалкой «Сравнить 3»)
  const candidateSouvenirs = Array.from(
    new Set([...guide.personalSouvenirIds, ...guide.sharedSouvenirIds])
  ).filter((id) => {
    const s = SOUVENIRS[id];
    return Boolean(s && !s.disabledGlobally && !s.disabledForHeroes?.includes(guide.heroId));
  });
  const souvenirScores: Record<string, { score: number; reason: string }> = {};
  const souvenirCtx: ScoreSouvenirContext = {
    anyOwned,
    hasPersonal: activeArchetypes.length > 0,
    isHybrid,
    ownedS,
    ownedI,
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

  return {
    verdict: 'SKIP_EARLY',
    badge: 'Не тратьте на Ур.1–2',
    headline: 'Поберегите золото и Улучшалку до Ур.4 или сувенирной примочки',
    targetName: topFuture ? `${topFuture.entry.abilityName} — ${topFuture.entry.stat}` : undefined,
    targetImg: topFuture?.entry.abilityImg,
    explanation: `Сейчас ваша лучшая вставленная примочка всего ${gradeLabel(topOwned.bestLevel)} — тратить Улучшалку на Ур.1–2 невыгодно, потому что Ур.3–4 легко ловятся в обычной лавке.`,
  };
}

/**
 * Сравнивает 2 или 3 доступных на выбор сувенира с учётом ТЕКУЩЕГО инвентаря игрока.
 */
export function compareSouvenirChoices(
  guide: Wave1HeroGuide,
  loadout: RunLoadout,
  candidateIds: string[]
): Array<ScoredRecommendation<SouvenirEntry> & { verdictTag: string }> {
  const ownedS = new Set(loadout.souvenirs);
  const ownedI = new Set(loadout.items);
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

  const souvenirCtx: ScoreSouvenirContext = {
    anyOwned,
    hasPersonal,
    isHybrid,
    ownedS,
    ownedI,
    forComparison: true,
  };

  const scored = candidateIds
    .filter((id) => {
      const s = SOUVENIRS[id];
      return Boolean(s && !s.disabledGlobally && !s.disabledForHeroes?.includes(guide.heroId));
    })
    .map((id) => {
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
