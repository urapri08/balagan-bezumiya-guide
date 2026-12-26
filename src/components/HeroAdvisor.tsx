import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpCircle,
  Check,
  ChevronDown,
  ChevronUp,
  Coins,
  Cog,
  ExternalLink,
  Eye,
  Gift,
  PackageCheck,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Skull,
  Target,
  Undo2,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { HEROES } from '../data/heroes';
import { ITEMS } from '../data/items';
import { SOUVENIRS } from '../data/souvenirs';
import {
  acquireCompletedItem,
  computeBossCheckpoint,
  computeHeroAdvisor,
  evaluateDiscountItem,
  getAffixStacks,
  getAllowedSharedSouvenirIds,
  getHeroCraftableItemIds,
  getOffPoolDiscountItems,
  getOwnedComponents,
  gradeLabel,
  pluralRu,
  removeCompletedItem,
  toggleOwnedComponent,
  toggleRecipePart,
  type MatchStageMode,
} from '../engine/advisor';
import { UpgradeLadder } from './UpgradeLadder';
import { SouvenirChooserModal } from './SouvenirChooserModal';
import { AffixChooserModal } from './AffixChooserModal';
import { SkillBuildGrid } from './SkillBuildGrid';
import { HeroSwitcher } from './HeroSwitcher';
import { EntityIcon, PersonalSouvenirCard, SouvenirChip, renderScoreBadge } from './SouvenirCard';
import { StickyLoadoutBar } from './advisor/StickyLoadoutBar';
import { useHotkeys } from '../hooks/useHotkeys';
import { matchDotaQuery } from '../utils/search';
import { computeSynergyHighlights } from '../utils/synergy';
import type {
  HeroEntry,
  RecipePartStatus,
  RunLoadout,
  SouvenirEntry,
  ThemeMode,
  Wave1HeroGuide,
} from '../types/game';

export type HeroSubTab = 'advisor' | 'progression' | 'encounters';

interface HeroAdvisorProps {
  hero: HeroEntry;
  guide: Wave1HeroGuide;
  theme: ThemeMode;
  showHints: boolean;
  loadout: RunLoadout;
  isCompleted: boolean;
  activeSubTab?: HeroSubTab;
  onChangeSubTab?: (tab: HeroSubTab) => void;
  onOpenGrades?: () => void;
  onToggleCompleted: () => void;
  onUpdateLoadout: (next: RunLoadout) => void;
  onBack: () => void;
  onSwitchHero: (heroId: string) => void;
  onOpenBosses: () => void;
}

interface StoredUndo {
  label: string;
  prev: RunLoadout;
}

const SHOP_LEVELS = [1, 2, 3, 4] as const;

const COMPONENT_META = (() => {
  const byName = new Map<string, { img: string; cost?: number }>();
  const byKey = new Map<string, { label: string; img: string; cost?: number }>();

  for (const item of Object.values(ITEMS)) {
    for (const part of item.recipeParts ?? []) {
      if (part.name === 'Рецепт') {
        byKey.set(`recipe:${item.id}`, {
          label: `Рецепт (${item.name})`,
          img: part.img,
          cost: part.cost,
        });
      } else {
        const existing = byName.get(part.name);
        if (!existing || (existing.cost === undefined && part.cost !== undefined)) {
          byName.set(part.name, { img: part.img, cost: part.cost });
        }
      }
    }
  }
  return { byName, byKey };
})();

function resolveComponentMeta(key: string): { label: string; img: string; cost?: number } {
  if (key.startsWith('recipe:')) {
    const known = COMPONENT_META.byKey.get(key);
    if (known) return known;
    const itemId = key.slice(7);
    return {
      label: `Рецепт (${ITEMS[itemId]?.name ?? itemId})`,
      img: './assets/items/enchantment-paper.webp',
      cost: undefined,
    };
  }
  const byName = COMPONENT_META.byName.get(key);
  return {
    label: key,
    img: byName?.img ?? '',
    cost: byName?.cost,
  };
}

function getAffixMaxLv(af: { maxGrade?: number; level4Cap?: boolean }): number {
  return af.maxGrade ?? (af.level4Cap ? 4 : 7);
}

function isSouvenirAllowedForHero(
  s: SouvenirEntry | undefined,
  heroId: string
): s is SouvenirEntry {
  return Boolean(s && !s.disabledGlobally && !s.disabledForHeroes?.includes(heroId));
}

function readStoredUndo(heroId: string): StoredUndo | null {
  try {
    const raw = window.localStorage.getItem(`bb_undo_${heroId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredUndo;
    if (parsed && typeof parsed.label === 'string' && parsed.prev) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function quickScoreStyle(score: number): { background: string; color: string } {
  if (score >= 85) return { background: 'var(--accent)', color: 'var(--accent-text)' };
  if (score >= 72) return { background: 'var(--ok)', color: '#031a10' };
  if (score >= 58) return { background: 'var(--warn)', color: '#161005' };
  return { background: 'var(--surface-elevated)', color: 'var(--text-muted)' };
}

function writeStoredUndo(heroId: string, val: StoredUndo | null) {
  try {
    if (val) {
      window.localStorage.setItem(`bb_undo_${heroId}`, JSON.stringify(val));
    } else {
      window.localStorage.removeItem(`bb_undo_${heroId}`);
    }
  } catch {
    // ignore storage errors
  }
}

export function HeroAdvisor({
  hero,
  guide,
  theme,
  showHints,
  loadout,
  isCompleted,
  activeSubTab,
  onChangeSubTab,
  onOpenGrades,
  onToggleCompleted,
  onUpdateLoadout,
  onBack,
  onSwitchHero,
  onOpenBosses,
}: HeroAdvisorProps) {
  const [openRecipes, setOpenRecipes] = useState<Record<string, boolean>>({});
  const [internalTab, setInternalTab] = useState<HeroSubTab>('advisor');
  const [chooserOpen, setChooserOpen] = useState(false);
  const [affixChooserOpen, setAffixChooserOpen] = useState(false);
  const [discountOpen, setDiscountOpen] = useState(false);
  const [discountSearch, setDiscountSearch] = useState('');
  const [inventoryOpen, setInventoryOpen] = useState(true);
  const [inspectedSouvenirId, setInspectedSouvenirId] = useState<string | null>(null);
  const [manualItemsOpen, setManualItemsOpen] = useState(false);
  const [manualItemSearch, setManualItemSearch] = useState('');
  const [showAllItems, setShowAllItems] = useState(false);
  const [showAllAffixes, setShowAllAffixes] = useState(false);
  const [showAllSharedSouvenirs, setShowAllSharedSouvenirs] = useState(false);
  const [sharedSouvenirSearch, setSharedSouvenirSearch] = useState('');
  const [highlightedAffixId, setHighlightedAffixId] = useState<string | null>(null);
  const [pendingScrollAffixId, setPendingScrollAffixId] = useState<string | null>(null);
  const [undoState, setUndoState] = useState<StoredUndo | null>(() => readStoredUndo(hero.id));
  const [inventoryInView, setInventoryInView] = useState(true);
  const [flashedItemIds, setFlashedItemIds] = useState<Set<string>>(() => new Set());
  const [flashedAffixIds, setFlashedAffixIds] = useState<Set<string>>(() => new Set());
  const [flashedArchetype, setFlashedArchetype] = useState(false);
  const [hoveredSouvenirId, setHoveredSouvenirId] = useState<string | null>(null);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [hoveredItemSource, setHoveredItemSource] = useState<'quick' | 'list' | null>(null);
  const [stageMode, setStageMode] = useState<MatchStageMode>('auto');

  const spotlightRef = useRef<HTMLDivElement>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const inventoryAnchorRef = useRef<HTMLDivElement>(null);
  const prevItemRankRef = useRef<Map<string, number>>(new Map());
  const prevAffixRankRef = useRef<Map<string, number>>(new Map());
  const prevArchetypeRef = useRef<string | null>(null);
  const prevHeroIdRef = useRef<string | null>(null);
  const flashTimerRef = useRef<number | null>(null);
  const hoverLeaveTimerRef = useRef<number | null>(null);

  const cancelHoverLeave = () => {
    if (hoverLeaveTimerRef.current !== null) {
      window.clearTimeout(hoverLeaveTimerRef.current);
      hoverLeaveTimerRef.current = null;
    }
  };

  const handleHoverItemStart = (id: string, source: 'quick' | 'list') => {
    cancelHoverLeave();
    setHoveredSouvenirId(null);
    setHoveredItemId(id);
    setHoveredItemSource(source);
  };

  const handleHoverItemEnd = (id: string, source: 'quick' | 'list') => {
    cancelHoverLeave();
    hoverLeaveTimerRef.current = window.setTimeout(() => {
      hoverLeaveTimerRef.current = null;
      setHoveredItemId((cur) => (cur === id ? null : cur));
      setHoveredItemSource((cur) => (cur === source ? null : cur));
    }, 90);
  };

  const handleHoverSouvenirStart = (id: string) => {
    cancelHoverLeave();
    setHoveredItemId(null);
    setHoveredItemSource(null);
    setHoveredSouvenirId(id);
  };

  const handleHoverSouvenirEnd = (id: string) => {
    cancelHoverLeave();
    hoverLeaveTimerRef.current = window.setTimeout(() => {
      hoverLeaveTimerRef.current = null;
      setHoveredSouvenirId((cur) => (cur === id ? null : cur));
    }, 90);
  };

  const heroTab: HeroSubTab = activeSubTab ?? internalTab;
  const setHeroTab = (tab: HeroSubTab) => {
    setInternalTab(tab);
    onChangeSubTab?.(tab);
  };

  const isEsports = theme === 'esports';
  const wave1Heroes = useMemo(() => HEROES.filter((h) => h.wave1Ready), []);

  const advisor = useMemo(() => computeHeroAdvisor(guide, loadout), [guide, loadout]);
  const bossCheckpoint = useMemo(
    () => computeBossCheckpoint(guide, loadout, stageMode),
    [guide, loadout, stageMode]
  );
  const souvenirNamesById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const [id, s] of Object.entries(SOUVENIRS)) {
      map[id] = s.name;
    }
    return map;
  }, []);
  const synergyHighlights = useMemo(
    () =>
      computeSynergyHighlights({
        guide,
        hoveredSouvenirId,
        hoveredItemId,
        recommendedItems: advisor.recommendedItems,
        recommendedAffixes: advisor.recommendedAffixes,
        souvenirNamesById,
      }),
    [
      guide,
      hoveredSouvenirId,
      hoveredItemId,
      advisor.recommendedItems,
      advisor.recommendedAffixes,
      souvenirNamesById,
    ]
  );
  const affixStacks = useMemo(() => getAffixStacks(loadout), [loadout]);
  const ownedComponents = useMemo(() => getOwnedComponents(loadout), [loadout]);
  const ownedComponentEntries = useMemo(
    () => Object.entries(ownedComponents).filter(([, count]) => count > 0),
    [ownedComponents]
  );

  const ownedS = useMemo(() => new Set(loadout.souvenirs), [loadout.souvenirs]);
  const ownedI = useMemo(() => new Set(loadout.items), [loadout.items]);

  // B2: Aghanim's Shard НЕ занимает слот инвентаря
  const hasShard = ownedI.has('aghanims-shard');
  const slotItems = useMemo(
    () => loadout.items.filter((id) => id !== 'aghanims-shard'),
    [loadout.items]
  );

  const allowedSharedSouvenirIds = useMemo(
    () => getAllowedSharedSouvenirIds(hero.id, guide),
    [hero.id, guide]
  );

  // B9: отключаем «Сравнить 3», если осталось < 2 некупленных кандидатов (с учётом полного общего пула и банов героя)
  const unownedCandidateCount = useMemo(() => {
    const ids = new Set([...guide.personalSouvenirIds, ...allowedSharedSouvenirIds]);
    return [...ids].filter(
      (id) => isSouvenirAllowedForHero(SOUVENIRS[id], hero.id) && !ownedS.has(id)
    ).length;
  }, [guide.personalSouvenirIds, allowedSharedSouvenirIds, hero.id, ownedS]);
  const canCompare = unownedCandidateCount >= 2;

  // Сброс локального UI и загрузка Undo при смене героя (B6: Undo БЕЗ таймера, из localStorage)
  useEffect(() => {
    setOpenRecipes({});
    setAffixChooserOpen(false);
    setDiscountOpen(false);
    setDiscountSearch('');
    setInspectedSouvenirId(null);
    setManualItemsOpen(false);
    setManualItemSearch('');
    setShowAllItems(false);
    setShowAllAffixes(false);
    setShowAllSharedSouvenirs(false);
    setSharedSouvenirSearch('');
    setHighlightedAffixId(null);
    setPendingScrollAffixId(null);
    cancelHoverLeave();
    setHoveredSouvenirId(null);
    setHoveredItemId(null);
    setHoveredItemSource(null);
    setStageMode('auto');
    setUndoState(readStoredUndo(hero.id));
  }, [hero.id]);

  // Очистка таймера задержки снятия hover-подсветки при размонтировании
  useEffect(() => {
    return () => {
      cancelHoverLeave();
    };
  }, []);

  // #9 Sticky Loadout Bar: отслеживаем видимость блока инвентаря
  useEffect(() => {
    if (heroTab !== 'advisor') {
      setInventoryInView(true);
      return;
    }
    const el = inventoryAnchorRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInventoryInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInventoryInView(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '-64px 0px 0px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [heroTab, isEsports, hero.id]);

  // #10a Subtle Recalculation Flash: подсвечиваем резкие перестановки после изменения сборки
  useEffect(() => {
    const curItemRank = new Map<string, number>();
    advisor.recommendedItems.forEach((r, idx) => curItemRank.set(r.entry.id, idx));

    const curAffixRank = new Map<string, number>();
    advisor.recommendedAffixes.forEach((r, idx) => curAffixRank.set(r.entry.id, idx));

    if (prevHeroIdRef.current !== hero.id) {
      prevHeroIdRef.current = hero.id;
      prevItemRankRef.current = curItemRank;
      prevAffixRankRef.current = curAffixRank;
      prevArchetypeRef.current = advisor.title;
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
        flashTimerRef.current = null;
      }
      setFlashedItemIds(new Set());
      setFlashedAffixIds(new Set());
      setFlashedArchetype(false);
      return;
    }

    const nextItems: string[] = [];
    for (let idx = 0; idx < Math.min(6, advisor.recommendedItems.length); idx++) {
      const id = advisor.recommendedItems[idx].entry.id;
      const prevRank = prevItemRankRef.current.get(id);
      const enteredTop3 = idx < 3 && (prevRank === undefined || prevRank >= 3);
      const jumpedUp = prevRank !== undefined && prevRank - idx >= 2;
      if (enteredTop3 || jumpedUp) {
        nextItems.push(id);
        if (nextItems.length >= 2) break;
      }
    }

    const nextAffixes: string[] = [];
    for (let idx = 0; idx < Math.min(6, advisor.recommendedAffixes.length); idx++) {
      const id = advisor.recommendedAffixes[idx].entry.id;
      const prevRank = prevAffixRankRef.current.get(id);
      const enteredTop3 = idx < 3 && (prevRank === undefined || prevRank >= 3);
      const jumpedUp = prevRank !== undefined && prevRank - idx >= 2;
      if (enteredTop3 || jumpedUp) {
        nextAffixes.push(id);
        if (nextAffixes.length >= 2) break;
      }
    }

    const archetypeChanged =
      prevArchetypeRef.current !== null && advisor.title !== prevArchetypeRef.current;

    prevItemRankRef.current = curItemRank;
    prevAffixRankRef.current = curAffixRank;
    prevArchetypeRef.current = advisor.title;

    if (nextItems.length > 0 || nextAffixes.length > 0 || archetypeChanged) {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
      setFlashedItemIds(new Set(nextItems));
      setFlashedAffixIds(new Set(nextAffixes));
      setFlashedArchetype(archetypeChanged);
      flashTimerRef.current = window.setTimeout(() => {
        setFlashedItemIds(new Set());
        setFlashedAffixIds(new Set());
        setFlashedArchetype(false);
        flashTimerRef.current = null;
      }, 900);
    }
  }, [hero.id, advisor.recommendedItems, advisor.recommendedAffixes, advisor.title]);

  // Очистка таймера вспышки пересчёта при размонтировании
  useEffect(() => {
    return () => {
      if (flashTimerRef.current !== null) {
        window.clearTimeout(flashTimerRef.current);
      }
    };
  }, []);

  // Плавный скролл к карточке примочки после раскрытия списка
  useEffect(() => {
    if (!pendingScrollAffixId) return;
    const el = document.getElementById(`affix-card-${pendingScrollAffixId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setPendingScrollAffixId(null);
    } else if (showAllAffixes) {
      setPendingScrollAffixId(null);
    }
  }, [pendingScrollAffixId, showAllAffixes]);

  // Очистка таймера подсветки карточки примочки
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const totalMarked =
    loadout.souvenirs.length +
    loadout.items.length +
    advisor.ownedComponentCount +
    Object.values(affixStacks).reduce((s, a) => s + a.length, 0);

  const cloneLoadout = (src: RunLoadout): RunLoadout => {
    const st = getAffixStacks(src);
    const clonedStacks: Record<string, number[]> = {};
    for (const [k, v] of Object.entries(st)) clonedStacks[k] = [...v];
    return {
      souvenirs: [...src.souvenirs],
      items: [...src.items],
      components: getOwnedComponents(src),
      affixStacks: clonedStacks,
    };
  };

  const clearUndo = () => {
    setUndoState(null);
    writeStoredUndo(hero.id, null);
  };

  useHotkeys([
    {
      code: 'KeyC',
      shift: false,
      handler: (e) => {
        if (canCompare && !chooserOpen && !affixChooserOpen && !document.querySelector('[role="dialog"]')) {
          e.preventDefault();
          setChooserOpen(true);
        }
      },
    },
    {
      code: 'KeyA',
      shift: false,
      handler: (e) => {
        if (
          advisor.allSelectableAffixes.length >= 2 &&
          !affixChooserOpen &&
          !chooserOpen &&
          !document.querySelector('[role="dialog"]')
        ) {
          e.preventDefault();
          setAffixChooserOpen(true);
        }
      },
    },
    {
      code: 'KeyZ',
      ctrlOrMeta: true,
      shift: false,
      handler: (e) => {
        if (undoState) {
          e.preventDefault();
          onUpdateLoadout(undoState.prev);
          clearUndo();
        }
      },
    },
  ]);

  const saveUndo = (label: string, prev: RunLoadout) => {
    const next: StoredUndo = { label, prev: cloneLoadout(prev) };
    setUndoState(next);
    writeStoredUndo(hero.id, next);
  };

  const commitManualUpdate = (next: RunLoadout) => {
    if (undoState) clearUndo();
    onUpdateLoadout(next);
  };

  const toggleList = (bucket: 'souvenirs' | 'items', id: string) => {
    const prev = loadout[bucket];
    const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
    commitManualUpdate({
      souvenirs: bucket === 'souvenirs' ? next : loadout.souvenirs,
      items: bucket === 'items' ? next : loadout.items,
      components: ownedComponents,
      affixStacks,
    });
  };

  const handleAcquireItem = (itemId: string) => {
    commitManualUpdate(
      acquireCompletedItem(
        {
          souvenirs: loadout.souvenirs,
          items: loadout.items,
          components: ownedComponents,
          affixStacks,
        },
        itemId
      )
    );
  };

  const handleRemoveItem = (itemId: string) => {
    commitManualUpdate(
      removeCompletedItem(
        {
          souvenirs: loadout.souvenirs,
          items: loadout.items,
          components: ownedComponents,
          affixStacks,
        },
        itemId
      )
    );
  };

  const handleToggleRecipePart = (itemId: string, part: RecipePartStatus) => {
    commitManualUpdate(
      toggleRecipePart(
        {
          souvenirs: loadout.souvenirs,
          items: loadout.items,
          components: ownedComponents,
          affixStacks,
        },
        itemId,
        part
      )
    );
  };

  const handleDecrementComponent = (componentKey: string) => {
    commitManualUpdate(
      toggleOwnedComponent(
        {
          souvenirs: loadout.souvenirs,
          items: loadout.items,
          components: ownedComponents,
          affixStacks,
        },
        componentKey,
        -1
      )
    );
  };

  // B5: не сбрасываем inspectedSouvenirId молча при клике toggle на сувенире
  const handleToggleSouvenir = (id: string) => {
    toggleList('souvenirs', id);
  };

  const handleInspectSouvenir = (id: string) => {
    setInspectedSouvenirId((prev) => {
      const next = prev === id ? null : id;
      if (next && window.innerWidth <= 1024) {
        window.requestAnimationFrame(() => {
          spotlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      return next;
    });
  };

  const scrollToAffixCard = (affixId: string) => {
    const inTopSix = advisor.recommendedAffixes.slice(0, 6).some((r) => r.entry.id === affixId);
    if (!showAllAffixes && !inTopSix) {
      setShowAllAffixes(true);
      setPendingScrollAffixId(affixId);
    } else {
      document.getElementById(`affix-card-${affixId}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
    setHighlightedAffixId(affixId);
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedAffixId((prev) => (prev === affixId ? null : prev));
    }, 1500);
  };

  const addAffixCopy = (affixId: string, level: number) => {
    const current = affixStacks[affixId] ?? [];
    commitManualUpdate({
      souvenirs: loadout.souvenirs,
      items: loadout.items,
      components: ownedComponents,
      affixStacks: {
        ...affixStacks,
        [affixId]: [...current, level],
      },
    });
  };

  /** Повысить уровень конкретной копии примочки на +1 (учитывает maxGrade / level4Cap) */
  const upgradeAffixCopy = (affixId: string, copyIndex: number) => {
    const current = affixStacks[affixId] ?? [];
    if (copyIndex < 0 || copyIndex >= current.length) return;
    const targetAf = advisor.allSelectableAffixes.find((a) => a.id === affixId);
    const maxLv = targetAf ? getAffixMaxLv(targetAf) : 7;
    if (current[copyIndex] >= maxLv) return;
    const updated = current.map((lv, i) => (i === copyIndex ? Math.min(maxLv, lv + 1) : lv));
    commitManualUpdate({
      souvenirs: loadout.souvenirs,
      items: loadout.items,
      components: ownedComponents,
      affixStacks: {
        ...affixStacks,
        [affixId]: updated,
      },
    });
  };

  /** Апнуть лучшую копию целевой примочки прямо из блока Улучшалки (не выше maxGrade) */
  const upgradeBestCopyOf = (affixId: string) => {
    const current = affixStacks[affixId] ?? [];
    const targetAf = advisor.allSelectableAffixes.find((a) => a.id === affixId);
    const maxLv = targetAf ? getAffixMaxLv(targetAf) : 7;
    let bestIdx = -1;
    let bestLv = -1;
    current.forEach((lv, i) => {
      if (lv < maxLv && lv > bestLv) {
        bestLv = lv;
        bestIdx = i;
      }
    });
    if (bestIdx !== -1) upgradeAffixCopy(affixId, bestIdx);
  };

  const removeAffixCopy = (affixId: string, copyIndex: number) => {
    const current = affixStacks[affixId] ?? [];
    const filtered = current.filter((_, idx) => idx !== copyIndex);
    const nextStacks: Record<string, number[]> = { ...affixStacks };
    if (filtered.length === 0) delete nextStacks[affixId];
    else nextStacks[affixId] = filtered;
    commitManualUpdate({
      souvenirs: loadout.souvenirs,
      items: loadout.items,
      components: ownedComponents,
      affixStacks: nextStacks,
    });
  };

  const resetRun = () => {
    if (totalMarked > 0) {
      saveUndo('Выбор сброшен', loadout);
    }
    setInspectedSouvenirId(null);
    onUpdateLoadout({ souvenirs: [], items: [], components: {}, affixStacks: {} });
  };

  const toggleRecipe = (id: string) => {
    setOpenRecipes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // A9: семантические токены вместо разрозненных hex
  const accentColor =
    advisor.accentKind === 'amber'
      ? 'var(--warn)'
      : advisor.accentKind === 'emerald'
        ? 'var(--ok)'
        : advisor.accentKind === 'gold'
          ? 'var(--accent)'
          : 'var(--info)';

  // Реальные игровые цвета грейдов примочек «Балагана безумия»:
  // 1 Зелёная → 2 Синяя → 3 Розовая → 4 Легендарная (золотая) → 5 Древняя (красная) → 6 Божеств. (бирюз.) → 7 Бессм. (фиолет.)
  const levelColor = (lv: number) => {
    if (lv >= 7) return '#c084fc'; // Бессмертная (фиолетовая)
    if (lv === 6) return '#22d3ee'; // Божественная (бирюзовая)
    if (lv === 5) return '#f05a28'; // Древняя (красная)
    if (lv === 4) return '#e8a23a'; // Легендарная (золотая)
    if (lv === 3) return '#f073d8'; // Редкая (розовая)
    if (lv === 2) return '#4a9eff'; // Необычная (синяя)
    return '#38c94e'; // Обычная (зелёная)
  };

  const ultLv1SouvId = useMemo(
    () => guide.ultLv1SouvenirIds.find((id) => ownedS.has(id)) ?? null,
    [guide.ultLv1SouvenirIds, ownedS]
  );

  const ultPlus1Ids = useMemo(() => {
    if (guide.ultMaxLvPlus1SouvenirIds) {
      return new Set(guide.ultMaxLvPlus1SouvenirIds);
    }
    return new Set(
      guide.ultLv1SouvenirIds.filter((id) => Boolean(SOUVENIRS[id]?.grantsUltMaxLvPlus1))
    );
  }, [guide.ultMaxLvPlus1SouvenirIds, guide.ultLv1SouvenirIds]);

  const ultMaxLvPlus1 = Boolean(ultLv1SouvId && ultPlus1Ids.has(ultLv1SouvId));

  const ultOnlyLv1Names = guide.ultLv1SouvenirIds
    .filter((id) => !ultPlus1Ids.has(id))
    .map((id) => SOUVENIRS[id]?.name)
    .filter(Boolean)
    .join(' или ');

  const ultPlus1Names = guide.ultLv1SouvenirIds
    .filter((id) => ultPlus1Ids.has(id))
    .map((id) => SOUVENIRS[id]?.name)
    .filter(Boolean)
    .join(' или ');

  const ultLv1Hint = ultLv1SouvId && advisor.ultAtLv1SouvenirName
    ? ultMaxLvPlus1
      ? `Активен ${advisor.ultAtLv1SouvenirName}: ультимейт открывается с 1-го уровня и получает +1 к макс. уровню (4 ранга).`
      : `Активен ${advisor.ultAtLv1SouvenirName}: ультимейт открывается с 1-го уровня (без +1 к макс. уровню — 3 ранга: 1, 6, 12).`
    : ultOnlyLv1Names && ultPlus1Names
      ? `${ultOnlyLv1Names} открывает ультимейт с 1-го уровня (без +1 к макс. уровню — 3 ранга). ${ultPlus1Names} открывает с 1-го уровня и даёт +1 к макс. уровню (4 ранга).`
      : ultPlus1Names
        ? `При выпадении ${ultPlus1Names} ультимейт открывается сразу на 1-м уровне и получает +1 к макс. уровню (4 ранга).`
        : ultOnlyLv1Names
          ? `При выпадении ${ultOnlyLv1Names} ультимейт открывается сразу на 1-м уровне (без +1 к макс. уровню — 3 ранга: 1, 6, 12).`
          : 'Сетка автоматически подстраивается под выбранные сувениры.';

  const ownedAffixEntries = useMemo(() => {
    return advisor.allSelectableAffixes
      .map((af) => ({ af, stacks: affixStacks[af.id] ?? [] }))
      .filter((x) => x.stacks.length > 0);
  }, [advisor.allSelectableAffixes, affixStacks]);

  const portraitImgClass = (imgPath: string) => {
    if (imgPath.endsWith('.svg')) return 'w-9 h-9 object-contain';
    if (imgPath.includes('theme-') || imgPath.includes('/grades/')) return 'w-full h-full object-contain p-1.5';
    if (imgPath.includes('_vert.jpg')) return 'w-full h-full object-cover object-top';
    return 'w-full h-full object-cover object-center';
  };

  const visibleRecommendedItems = showAllItems
    ? advisor.recommendedItems
    : advisor.recommendedItems.slice(0, 6);

  const visibleRecommendedAffixes = showAllAffixes
    ? advisor.recommendedAffixes
    : advisor.recommendedAffixes.slice(0, 6);

  const recommendedItemScoreById = useMemo(() => {
    const map = new Map<string, { score: number; isPinnedBoot?: boolean }>();
    for (const r of advisor.recommendedItems) {
      map.set(r.entry.id, { score: r.score, isPinnedBoot: r.isPinnedBoot });
    }
    return map;
  }, [advisor.recommendedItems]);

  // Все сборные предметы и реликвии из реального пула героя (без базовых компонентов)
  const heroCraftableItemIds = useMemo(
    () => getHeroCraftableItemIds(hero.id, guide),
    [hero.id, guide]
  );

  const offPoolDiscountItems = useMemo(
    () => (discountOpen ? getOffPoolDiscountItems(hero.id, guide) : []),
    [discountOpen, hero.id, guide]
  );

  const evaluatedDiscountItems = useMemo(() => {
    if (!discountOpen) return [];
    const verdictRank: Record<'TAKE' | 'SITUATIONAL' | 'SKIP', number> = {
      TAKE: 0,
      SITUATIONAL: 1,
      SKIP: 2,
    };
    return offPoolDiscountItems
      .filter((item) =>
        matchDotaQuery(discountSearch, item.name, item.category, ...item.stats)
      )
      .map((item) => evaluateDiscountItem(guide, loadout, item.id))
      .filter((ev): ev is NonNullable<typeof ev> => ev !== null)
      .sort((a, b) => {
        const vDiff = verdictRank[a.verdict] - verdictRank[b.verdict];
        if (vDiff !== 0) return vDiff;
        return a.item.name.localeCompare(b.item.name, 'ru');
      });
  }, [discountOpen, offPoolDiscountItems, discountSearch, guide, loadout]);

  const quickAddCount = isEsports ? 6 : 8;
  const quickAddItems = useMemo(
    () => advisor.recommendedItems.slice(0, quickAddCount),
    [advisor.recommendedItems, quickAddCount]
  );

  const quickAddIds = useMemo(
    () => new Set(quickAddItems.map((r) => r.entry.id)),
    [quickAddItems]
  );

  const remainingCraftableItems = useMemo(() => {
    return heroCraftableItemIds
      .filter((id) => !ownedI.has(id) && !quickAddIds.has(id))
      .sort((a, b) => {
        const sa = recommendedItemScoreById.get(a)?.score ?? -1;
        const sb = recommendedItemScoreById.get(b)?.score ?? -1;
        if (sa !== sb) return sb - sa;
        return (ITEMS[a]?.name ?? a).localeCompare(ITEMS[b]?.name ?? b, 'ru');
      });
  }, [heroCraftableItemIds, ownedI, quickAddIds, recommendedItemScoreById]);

  const filteredAllItems = useMemo(() => {
    if (!manualItemSearch.trim()) return remainingCraftableItems;
    return heroCraftableItemIds
      .filter((id) => {
        if (ownedI.has(id)) return false;
        const it = ITEMS[id];
        if (!it) return false;
        return matchDotaQuery(manualItemSearch, it.name, it.category, it.id);
      })
      .sort((a, b) => {
        const sa = recommendedItemScoreById.get(a)?.score ?? -1;
        const sb = recommendedItemScoreById.get(b)?.score ?? -1;
        if (sa !== sb) return sb - sa;
        return (ITEMS[a]?.name ?? a).localeCompare(ITEMS[b]?.name ?? b, 'ru');
      });
  }, [manualItemSearch, remainingCraftableItems, heroCraftableItemIds, ownedI, recommendedItemScoreById]);

  const { featuredPersonalSouvenirIds, primarySharedSouvenirIds, extraSharedSouvenirIds } = useMemo(() => {
    const allowedPersonal = guide.personalSouvenirIds.filter((id) =>
      isSouvenirAllowedForHero(SOUVENIRS[id], hero.id)
    );
    const uniqueOnly = allowedPersonal.filter((id) => SOUVENIRS[id]?.isHeroOnly);
    // У большинства героев 4 личных сувенира, у Invoker — 5 (все isHeroOnly)
    const featured =
      uniqueOnly.length >= 5
        ? uniqueOnly.slice(0, 5)
        : uniqueOnly.length >= 4
          ? uniqueOnly.slice(0, 4)
          : allowedPersonal.slice(0, 4);
    const featuredSet = new Set(featured);
    const extraPersonal = allowedPersonal.filter((id) => !featuredSet.has(id));
    const ownedExtraShared = allowedSharedSouvenirIds.filter(
      (id) => !featuredSet.has(id) && ownedS.has(id)
    );

    const primarySet = new Set<string>([
      ...extraPersonal,
      ...guide.sharedSouvenirIds,
      ...ownedExtraShared,
    ]);
    const primary = [...primarySet]
      .filter((id) => !featuredSet.has(id) && isSouvenirAllowedForHero(SOUVENIRS[id], hero.id))
      .sort((a, b) => {
        const aOwned = ownedS.has(a) ? 1 : 0;
        const bOwned = ownedS.has(b) ? 1 : 0;
        if (aOwned !== bOwned) return bOwned - aOwned;
        return (advisor.souvenirScores[b]?.score ?? 0) - (advisor.souvenirScores[a]?.score ?? 0);
      });

    const extra = allowedSharedSouvenirIds
      .filter((id) => !featuredSet.has(id) && !primarySet.has(id))
      .sort((a, b) => {
        const diff = (advisor.souvenirScores[b]?.score ?? 0) - (advisor.souvenirScores[a]?.score ?? 0);
        if (diff !== 0) return diff;
        return (SOUVENIRS[a]?.name ?? a).localeCompare(SOUVENIRS[b]?.name ?? b);
      });

    return {
      featuredPersonalSouvenirIds: featured,
      primarySharedSouvenirIds: primary,
      extraSharedSouvenirIds: extra,
    };
  }, [
    guide.personalSouvenirIds,
    guide.sharedSouvenirIds,
    allowedSharedSouvenirIds,
    hero.id,
    ownedS,
    advisor.souvenirScores,
  ]);

  const filteredExtraSharedSouvenirIds = useMemo(() => {
    if (!sharedSouvenirSearch.trim()) return extraSharedSouvenirIds;
    return extraSharedSouvenirIds.filter((id) => {
      const s = SOUVENIRS[id];
      if (!s) return false;
      return matchDotaQuery(sharedSouvenirSearch, s.name, s.description, s.id);
    });
  }, [extraSharedSouvenirIds, sharedSouvenirSearch]);

  const inspectedSpotlight = useMemo(() => {
    if (!inspectedSouvenirId || !SOUVENIRS[inspectedSouvenirId]) return null;
    const entry = SOUVENIRS[inspectedSouvenirId];
    const info = advisor.souvenirScores[inspectedSouvenirId];
    return {
      entry,
      score: info?.score ?? (entry.heroIds?.includes(hero.id) ? 84 : 60),
      reason: info?.reason ?? entry.description,
      isOwned: ownedS.has(inspectedSouvenirId),
    };
  }, [inspectedSouvenirId, advisor.souvenirScores, hero.id, ownedS]);

  // Метрики берём напрямую из advisor.ts (Shard уже исключён из «Слоты: X/6» и выведен отдельно)
  const displayMetrics = advisor.metrics;

  // ==================== REUSABLE BLOCKS ====================

  const abilityStrip = (
    <div className={`flex items-center ${isEsports ? 'gap-1.5' : 'gap-2'} flex-nowrap sm:flex-wrap`}>
      {guide.abilities.map((ab) => (
        <div
          key={ab.name}
          className={`relative ${isEsports ? 'w-9 h-9 rounded-md' : 'w-11 h-11 sm:w-12 sm:h-12 rounded-lg'} overflow-hidden border shrink-0 shadow-sm`}
          style={{ borderColor: ab.priority === 1 ? 'var(--accent)' : 'var(--border-strong)' }}
          title={`${ab.name} (${ab.key}) — приоритет #${ab.priority}: ${ab.note}`}
        >
          <img src={ab.img} alt={ab.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <span
            className="absolute bottom-0 right-0 px-1 py-0.5 font-extrabold leading-none text-xs rounded-tl"
            style={{ background: 'rgba(0,0,0,0.88)', color: 'var(--accent)' }}
          >
            {ab.key}
          </span>
        </div>
      ))}
    </div>
  );

  const renderQuickAddTile = (
    id: string,
    scoreInfo?: { score: number; isPinnedBoot?: boolean }
  ) => {
    const it = ITEMS[id];
    if (!it) return null;
    const badgeStyle = scoreInfo
      ? quickScoreStyle(scoreInfo.score)
      : { background: 'rgba(0,0,0,0.78)', color: 'var(--accent)' };
    return (
      <button
        key={id}
        type="button"
        onClick={() => handleAcquireItem(it.id)}
        onMouseEnter={() => handleHoverItemStart(it.id, 'quick')}
        onMouseLeave={() => handleHoverItemEnd(it.id, 'quick')}
        title={
          scoreInfo
            ? `${it.name} (${it.cost} з.) — ${scoreInfo.isPinnedBoot ? 'Сапог #1 • ' : ''}приоритет ${scoreInfo.score}% • добавить`
            : `${it.name} (${it.cost} з.) • добавить`
        }
        aria-label={`Добавить ${it.name}`}
        className={`w-full min-h-[44px] px-2 py-1.5 rounded-lg border cursor-pointer flex items-center gap-2 text-left transition hover:opacity-95 min-w-0 ${(hoveredItemId === it.id && hoveredItemSource === 'quick') || (synergyHighlights.itemIds.has(it.id) && hoveredItemId !== it.id) ? 'bb-synergy-glow' : ''}`}
        style={{
          background: 'var(--bg-page)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="relative w-11 h-8 rounded overflow-hidden shrink-0 border"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <EntityIcon
            src={it.img}
            alt={it.name}
            fallbackIcon="package"
            className="w-full h-full object-cover"
          />
        </div>
        <span
          className="flex-1 min-w-0 text-xs font-semibold leading-tight break-words"
          style={{ color: 'var(--text-main)' }}
        >
          {it.name}
        </span>
        <span
          className="shrink-0 text-xs font-mono font-extrabold px-1.5 py-0.5 rounded leading-none whitespace-nowrap"
          style={
            scoreInfo
              ? badgeStyle
              : { background: 'var(--surface-elevated)', color: 'var(--accent)' }
          }
        >
          {scoreInfo ? `${scoreInfo.isPinnedBoot ? '#1 ' : ''}${scoreInfo.score}%` : `${it.cost}з`}
        </span>
      </button>
    );
  };

  const totalSlotTiles = Math.max(6, slotItems.length);

  const ownedItemsSection = (
    <div
      className={
        isEsports
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 items-start min-w-0'
          : 'grid grid-cols-1 lg:grid-cols-[216px_minmax(0,1fr)] gap-3 items-start min-w-0'
      }
    >
      {/* Left Column — Слоты героя (compact 6-slot Dota 2 backpack + Shard + Components) */}
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            Слоты героя
          </span>
          <div className="flex items-center gap-1 flex-wrap">
            <span
              className="text-xs font-mono font-bold px-1.5 py-0.5 rounded whitespace-nowrap leading-none"
              style={{
                background: slotItems.length > 6 ? 'var(--danger-soft)' : 'var(--bg-page)',
                color: slotItems.length > 6 ? 'var(--danger)' : 'var(--accent)',
                border: `1px solid ${slotItems.length > 6 ? 'var(--danger)' : 'var(--border-subtle)'}`,
              }}
              title="В Dota 2 у героя 6 основных слотов (Aghanim's Shard слот не занимает)"
            >
              Слоты: {slotItems.length}/6
            </span>
            {slotItems.length > 6 && (
              <span
                className="text-xs font-extrabold px-1.5 py-0.5 t-pill whitespace-nowrap leading-none"
                style={{
                  background: 'var(--danger-soft)',
                  color: 'var(--danger)',
                  border: '1px solid var(--danger)',
                }}
              >
                +{slotItems.length - 6} {pluralRu(slotItems.length - 6, 'лишний', 'лишних', 'лишних')}
              </span>
            )}
            {hasShard && (
              <button
                type="button"
                onClick={() => handleRemoveItem('aghanims-shard')}
                title="Aghanim's Shard не занимает слот инвентаря — нажмите, чтобы убрать"
                aria-label="Убрать Aghanim's Shard"
                className="text-xs font-extrabold px-2 py-0.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[26px] t-pill whitespace-nowrap leading-none inline-flex items-center gap-1 cursor-pointer transition hover:opacity-90"
                style={{
                  background: 'var(--ok-soft)',
                  color: 'var(--ok)',
                  border: '1px solid var(--ok)',
                }}
              >
                <span>Shard ✓</span>
                <X className="w-3 h-3 shrink-0" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {Array.from({ length: totalSlotTiles }, (_, idx) => {
            const itemId = slotItems[idx];
            const it = itemId ? ITEMS[itemId] : undefined;
            const slotHeightClass = isEsports ? 'h-11 min-h-[44px]' : 'h-12 min-h-[48px]';
            if (!itemId || !it) {
              return (
                <div
                  key={`empty-slot-${idx}`}
                  role="img"
                  aria-label={`Пустой слот ${idx + 1}`}
                  className={`w-full ${slotHeightClass} rounded-lg border border-dashed flex items-center justify-center select-none`}
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span aria-hidden="true" className="text-xs font-mono opacity-40">{idx + 1}</span>
                </div>
              );
            }
            const isOverflow = idx >= 6;
            return (
              <button
                key={`owned-${itemId}-${idx}`}
                type="button"
                onClick={() => handleRemoveItem(itemId)}
                title={`${it.name} — убрать из слота ${idx + 1}`}
                aria-label={`Убрать ${it.name} из слота ${idx + 1}`}
                className={`relative w-full ${slotHeightClass} rounded-lg overflow-hidden border cursor-pointer p-0 transition hover:opacity-90`}
                style={{
                  background: 'var(--bg-page)',
                  borderColor: isOverflow ? 'var(--danger)' : 'var(--accent)',
                }}
              >
                <EntityIcon
                  src={it.img}
                  alt={it.name}
                  fallbackIcon="package"
                  className="w-full h-full object-cover"
                />
                <span
                  className="absolute top-0 right-0 bg-black/75 rounded-bl p-0.5 flex items-center justify-center leading-none"
                  style={{ color: isOverflow ? 'var(--danger)' : 'var(--text-main)' }}
                >
                  <X className="w-3 h-3" />
                </span>
              </button>
            );
          })}
        </div>

        {ownedComponentEntries.length > 0 && (
          <div
            className="space-y-1 pt-1.5 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--ok)' }}>
                Компоненты в сборке ({advisor.ownedComponentCount})
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ownedComponentEntries.map(([key, count]) => {
                const meta = resolveComponentMeta(key);
                return (
                  <button
                    key={`comp-${key}`}
                    type="button"
                    onClick={() => handleDecrementComponent(key)}
                    title={`${meta.label} — убрать 1 шт.`}
                    className="inv-chip px-2 py-0.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] flex items-center gap-1.5 cursor-pointer max-w-full"
                    style={{
                      background: 'var(--ok-soft)',
                      borderColor: 'var(--ok)',
                    }}
                  >
                    <EntityIcon
                      src={meta.img}
                      alt={meta.label}
                      fallbackIcon="package"
                      glyphOnly
                      className="w-5 h-3.5 object-cover rounded-sm shrink-0"
                    />
                    <span
                      className={`text-[13px] font-semibold ${isEsports ? 'break-words text-left' : 'truncate'}`}
                      style={{ color: 'var(--text-main)' }}
                    >
                      {meta.label}
                    </span>
                    {count > 1 && (
                      <span
                        className="text-xs font-mono font-bold px-1 py-0.5 rounded leading-none shrink-0"
                        style={{ background: 'var(--bg-page)', color: 'var(--ok)' }}
                      >
                        ×{count}
                      </span>
                    )}
                    {meta.cost !== undefined && (
                      <span className="text-xs font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                        {meta.cost}
                      </span>
                    )}
                    <X className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--ok)' }} />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Right Column — Быстро добавить (compact horizontal tiles + % priority + «Все предметы») */}
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            Быстро добавить
          </span>
          {(remainingCraftableItems.length > 0 || manualItemsOpen) && (
            <button
              type="button"
              onClick={() =>
                setManualItemsOpen((v) => {
                  if (v) setManualItemSearch('');
                  return !v;
                })
              }
              aria-expanded={manualItemsOpen}
              className="min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] px-2.5 py-0.5 text-xs font-bold t-pill border cursor-pointer transition inline-flex items-center gap-1"
              style={{
                background: manualItemsOpen ? 'var(--accent-soft)' : 'var(--bg-page)',
                borderColor: manualItemsOpen ? 'var(--border-strong)' : 'var(--border-subtle)',
                color: manualItemsOpen ? 'var(--accent)' : 'var(--text-muted)',
              }}
            >
              <span>
                {manualItemsOpen
                  ? 'Скрыть все'
                  : `Все предметы (+${remainingCraftableItems.length})`}
              </span>
            </button>
          )}
        </div>

        {quickAddItems.length > 0 ? (
          <div className={isEsports ? 'grid grid-cols-2 gap-1.5' : 'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-1.5'}>
            {quickAddItems.map((r) =>
              renderQuickAddTile(r.entry.id, { score: r.score, isPinnedBoot: r.isPinnedBoot })
            )}
          </div>
        ) : (
          <div className="text-xs py-1.5" style={{ color: 'var(--text-muted)' }}>
            Все рекомендованные предметы уже куплены.
          </div>
        )}

        {manualItemsOpen && (
          <div
            className="space-y-2 pt-2 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                id="advisor-manual-item-search"
                name="advisor-manual-item-search"
                type="text"
                value={manualItemSearch}
                onChange={(e) => setManualItemSearch(e.target.value)}
                placeholder="Поиск сборного предмета..."
                aria-label="Поиск сборного предмета"
                className="w-full min-h-[44px] sm:min-h-[36px] pl-8 pr-12 sm:pr-10 py-1 text-[13px] t-pill focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              />
              {manualItemSearch && (
                <button
                  type="button"
                  aria-label="Очистить поиск предметов"
                  onClick={() => setManualItemSearch('')}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                  style={{ background: 'transparent', color: 'var(--text-muted)' }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {filteredAllItems.length === 0 ? (
              <div className="text-[13px] py-1" style={{ color: 'var(--text-muted)' }}>
                {manualItemSearch.trim()
                  ? `Предмет «${manualItemSearch}» не найден в сборном пуле героя.`
                  : 'Все остальные предметы уже показаны выше или куплены.'}
              </div>
            ) : (
              <div
                className={`max-h-60 overflow-y-auto pr-0.5 grid gap-1.5 ${
                  isEsports ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4'
                }`}
              >
                {filteredAllItems.map((id) =>
                  renderQuickAddTile(id, recommendedItemScoreById.get(id))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  // B10: В инвентаре чипы вставленных примочек — read-only (без дублирующих ↑/×!)
  // Клик скроллит и на 1.5 сек подсвечивает карточку примочки справа
  const socketedAffixesSection = ownedAffixEntries.length > 0 && (
    <div className="space-y-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
      <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
        Вставленные примочки{showHints ? ' (клик — перейти к карточке)' : ''}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {ownedAffixEntries.map(({ af, stacks }) =>
          stacks.map((lv, idx) => (
            <button
              key={`${af.id}-${idx}`}
              type="button"
              onClick={() => scrollToAffixCard(af.id)}
              title={`Перейти к карточке «${af.abilityName} — ${af.stat}»`}
              className="px-2 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] rounded flex items-center gap-1.5 border text-[13px] font-semibold cursor-pointer transition hover:opacity-90"
              style={{
                background: 'var(--bg-page)',
                borderColor: `${levelColor(lv)}80`,
                color: 'var(--text-main)',
              }}
            >
              <EntityIcon
                src={af.abilityImg}
                alt={af.abilityName}
                fallbackIcon="sparkles"
                glyphOnly
                className="w-4 h-4 object-cover rounded-sm shrink-0"
              />
              <span className="max-w-[130px] truncate">{af.abilityName}</span>
              <span
                className="px-1.5 py-0.5 rounded font-mono font-extrabold text-xs leading-none"
                style={{ background: levelColor(lv), color: '#0c0f15' }}
              >
                Ур.{lv}
              </span>
            </button>
          ))
        )}
      </div>
    </div>
  );

  // ==================== HEADER & NAV ====================

  // ==================== ON-DEMAND SOUVENIR INSPECT BLOCK (открывается по клику на (i)) ====================
  const renderInspectBlock = (compact: boolean) => {
    if (!inspectedSpotlight) return null;

    return (
      <div
        ref={spotlightRef}
        className={`t-panel t-card-featured ${compact ? 'p-2.5 space-y-1.5' : 'px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2'}`}
        style={{ borderLeft: '3px solid var(--accent)' }}
      >
        <div className={`flex items-start ${compact ? 'gap-2' : 'sm:items-center gap-2.5'} min-w-0 flex-1`}>
          <EntityIcon
            src={inspectedSpotlight.entry.img}
            alt={inspectedSpotlight.entry.name}
            className="w-8 h-8 object-cover rounded border shrink-0"
            style={{ borderColor: 'var(--border-strong)' }}
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span
                  className="text-xs font-extrabold uppercase tracking-wide px-1.5 py-0.5 t-pill whitespace-nowrap leading-none"
                  style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  Разбор: {inspectedSpotlight.entry.name}
                </span>
                {!compact && (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded font-mono"
                    style={{ background: 'var(--bg-page)', color: 'var(--text-muted)' }}
                  >
                    {inspectedSpotlight.entry.heroIds?.includes(hero.id) ? 'Личный' : 'Общий'}
                  </span>
                )}
                {inspectedSpotlight.isOwned ? (
                  <span
                    className="text-xs font-extrabold px-1.5 py-0.5 t-pill whitespace-nowrap leading-none"
                    style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
                  >
                    ✓ Взят
                  </span>
                ) : (
                  renderScoreBadge(inspectedSpotlight.score, compact)
                )}
              </div>

              {compact && (
                <button
                  type="button"
                  aria-label="Закрыть разбор сувенира"
                  title="Закрыть разбор"
                  onClick={() => setInspectedSouvenirId(null)}
                  className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] lg:min-w-[26px] lg:min-h-[26px] t-pill flex items-center justify-center cursor-pointer border shrink-0"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <p
              className="text-[13px] m-0 leading-snug"
              style={{ color: 'var(--text-main)' }}
            >
              {inspectedSpotlight.reason}
            </p>
          </div>
        </div>

        <div className={`flex items-center gap-1.5 shrink-0 ${compact ? 'pt-0.5' : ''}`}>
          <button
            type="button"
            onClick={() => handleToggleSouvenir(inspectedSpotlight.entry.id)}
            className={`${compact ? 'flex-1' : ''} px-3 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[32px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1 border`}
            style={
              inspectedSpotlight.isOwned
                ? {
                    background: 'var(--danger-soft)',
                    borderColor: 'var(--danger)',
                    color: 'var(--danger)',
                  }
                : {
                    background: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }
            }
          >
            {inspectedSpotlight.isOwned ? (
              <>
                <X className="w-3.5 h-3.5" />
                <span>Убрать</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>Взял</span>
              </>
            )}
          </button>

          {!compact && (
            <button
              type="button"
              aria-label="Закрыть разбор сувенира"
              title="Закрыть разбор"
              onClick={() => setInspectedSouvenirId(null)}
              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] lg:min-w-[32px] lg:min-h-[32px] t-pill flex items-center justify-center cursor-pointer border shrink-0"
              style={{
                background: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderSharedSouvenirsSection = (compactChips: boolean) => (
    <div
      className={`${compactChips ? 'space-y-1.5' : 'space-y-1'} pt-1.5 border-t`}
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          Общие и остальные сувениры
        </div>
        {extraSharedSouvenirIds.length > 0 && (
          <button
            type="button"
            onClick={() => setShowAllSharedSouvenirs((v) => !v)}
            aria-expanded={showAllSharedSouvenirs}
            className="px-2.5 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[34px] text-xs font-bold t-pill cursor-pointer border inline-flex items-center gap-1 transition"
            style={{
              background: showAllSharedSouvenirs ? 'var(--accent-soft)' : 'var(--bg-page)',
              borderColor: showAllSharedSouvenirs ? 'var(--border-strong)' : 'var(--border-subtle)',
              color: 'var(--accent)',
            }}
          >
            <span>
              {showAllSharedSouvenirs
                ? 'Скрыть лишние'
                : `Показать все общие (+${extraSharedSouvenirIds.length})`}
            </span>
            {showAllSharedSouvenirs ? (
              <ChevronUp className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            )}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {primarySharedSouvenirIds.map((id) => {
          const s = SOUVENIRS[id];
          if (!s) return null;
          const info = advisor.souvenirScores[id];
          return (
            <SouvenirChip
              key={id}
              souvenir={s}
              active={ownedS.has(id)}
              isInspected={inspectedSouvenirId === id}
              isSynergyHighlighted={synergyHighlights.souvenirIds.has(id)}
              score={info?.score ?? 60}
              reason={info?.reason ?? s.description}
              compact
              onToggle={() => handleToggleSouvenir(id)}
              onInspect={() => handleInspectSouvenir(id)}
              onHoverStart={() => handleHoverSouvenirStart(id)}
              onHoverEnd={() => handleHoverSouvenirEnd(id)}
            />
          );
        })}
      </div>

      {showAllSharedSouvenirs && extraSharedSouvenirIds.length > 0 && (
        <div
          className="space-y-1.5 pt-1.5 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              id="advisor-shared-souvenir-search"
              name="advisor-shared-souvenir-search"
              type="text"
              value={sharedSouvenirSearch}
              onChange={(e) => setSharedSouvenirSearch(e.target.value)}
              placeholder="Поиск по общим сувенирам..."
              aria-label="Поиск по общим сувенирам"
              className="w-full min-h-[44px] sm:min-h-[36px] pl-9 pr-12 sm:pr-11 py-1.5 text-[13px] t-pill focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              style={{
                background: 'var(--bg-page)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
            {sharedSouvenirSearch && (
              <button
                type="button"
                aria-label="Очистить поиск общих сувениров"
                onClick={() => setSharedSouvenirSearch('')}
                className="absolute right-0.5 sm:right-1 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                style={{ background: 'var(--surface-elevated)', color: 'var(--text-main)' }}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {filteredExtraSharedSouvenirIds.length === 0 ? (
            <div className="t-panel p-3 text-center space-y-2">
              <div className="text-[13px] font-semibold" style={{ color: 'var(--text-main)' }}>
                Сувенир «{sharedSouvenirSearch}» не найден
              </div>
              <button
                type="button"
                onClick={() => setSharedSouvenirSearch('')}
                className="px-3 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1.5"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить поиск</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 max-h-56 overflow-y-auto pr-0.5">
              {filteredExtraSharedSouvenirIds.map((id) => {
                const s = SOUVENIRS[id];
                if (!s) return null;
                const info = advisor.souvenirScores[id];
                return (
                  <SouvenirChip
                    key={id}
                    souvenir={s}
                    active={ownedS.has(id)}
                    isInspected={inspectedSouvenirId === id}
                    isSynergyHighlighted={synergyHighlights.souvenirIds.has(id)}
                    score={info?.score ?? 60}
                    reason={info?.reason ?? s.description}
                    compact
                    onToggle={() => handleToggleSouvenir(id)}
                    onInspect={() => handleInspectSouvenir(id)}
                    onHoverStart={() => handleHoverSouvenirStart(id)}
                    onHoverEnd={() => handleHoverSouvenirEnd(id)}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );

  // ==================== HUD SIDEBAR INVENTORY (3-колоночный боевой режим) ====================
  const hudInventorySidebar = (
    <aside className="t-card p-2.5 space-y-2.5">
      {/* Sidebar Header — A3: HUD H2 = text-base (16px) */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <h2 className="theme-heading text-base font-bold m-0 whitespace-nowrap">Инвентарь</h2>
          {!inventoryOpen && (
            <span className="lg:hidden text-xs font-semibold truncate" style={{ color: 'var(--text-muted)' }}>
              Сув.: <strong style={{ color: 'var(--accent)' }}>{loadout.souvenirs.length}</strong> •{' '}
              <strong style={{ color: 'var(--accent)' }}>{slotItems.length}/6</strong>
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {totalMarked > 0 && (
            <button
              type="button"
              onClick={resetRun}
              className="px-2.5 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[30px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
              style={{
                background: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Сбросить</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setInventoryOpen((v) => !v)}
            className="lg:hidden px-2.5 py-1 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <span>{inventoryOpen ? 'Свернуть' : 'Развернуть'}</span>
            {inventoryOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className={`${inventoryOpen ? 'block' : 'hidden lg:block'} space-y-2.5`}>
        {/* 1. Личные сувениры — A6: grid-cols-1 sm:grid-cols-2 */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-1">
            <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
              Личные сувениры
            </div>
            {showHints && (
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                i — разбор
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {featuredPersonalSouvenirIds.map((id, idx) => {
              const s = SOUVENIRS[id];
              if (!isSouvenirAllowedForHero(s, hero.id)) return null;
              const info = advisor.souvenirScores[id];
              // 5-я карточка (Invoker) растягивается на всю ширину, чтобы не было «сироты» в 2 колонках
              const spanLast =
                featuredPersonalSouvenirIds.length % 2 === 1 &&
                idx === featuredPersonalSouvenirIds.length - 1;
              return (
                <div key={id} className={`flex flex-col min-w-0 [&>*]:flex-1 ${spanLast ? 'sm:col-span-2' : ''}`}>
                <PersonalSouvenirCard
                  souvenir={s}
                  active={ownedS.has(id)}
                  isInspected={inspectedSouvenirId === id}
                  isSynergyHighlighted={synergyHighlights.souvenirIds.has(id)}
                  score={info?.score ?? 84}
                  reason={info?.reason ?? s.description}
                  compact
                  onToggle={() => handleToggleSouvenir(id)}
                  onInspect={() => handleInspectSouvenir(id)}
                  onHoverStart={() => handleHoverSouvenirStart(id)}
                  onHoverEnd={() => handleHoverSouvenirEnd(id)}
                />
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Общие и остальные сувениры */}
        {renderSharedSouvenirsSection(true)}

        {/* 3. Разбор выбранного сувенира (по клику на i) */}
        {renderInspectBlock(true)}

        {/* 4. Купленные предметы */}
        <div className="pt-1.5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          {ownedItemsSection}
        </div>

        {/* 5. Вставленные примочки (read-only) */}
        {socketedAffixesSection}
      </div>
    </aside>
  );

  // ==================== FULL-WIDTH INVENTORY («Подробная», статус перенесён в шапку героя) ====================
  const detailedInventoryPanel = (
    <div className="t-card p-2.5 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <h2 className="theme-heading text-lg font-bold m-0 whitespace-nowrap leading-tight">
            Инвентарь и сувениры
          </h2>
          {!inventoryOpen && (
            <span className="text-[13px] whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
              Сув.: <strong style={{ color: 'var(--accent)' }}>{loadout.souvenirs.length}</strong> • Слоты:{' '}
              <strong style={{ color: 'var(--accent)' }}>{slotItems.length}/6</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {totalMarked > 0 && (
            <button
              type="button"
              onClick={resetRun}
              className="px-2.5 py-0.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[30px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
              style={{
                background: 'var(--danger-soft)',
                borderColor: 'var(--danger)',
                color: 'var(--danger)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Сбросить</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setInventoryOpen((v) => !v)}
            className="px-2.5 py-0.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[30px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <span>{inventoryOpen ? 'Свернуть' : 'Развернуть'}</span>
            {inventoryOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {inventoryOpen && (
        <div className="space-y-1.5">
          {/* Личные сувениры — A6: grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 */}
          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--accent)' }}>
                Личные сувениры {hero.name}
              </div>
              {showHints && (
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Клик — взять • <span style={{ color: 'var(--accent)' }}>i</span> — разбор
                </span>
              )}
            </div>
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-1.5 ${
                featuredPersonalSouvenirIds.length === 5
                  ? 'lg:grid-cols-5'
                  : 'lg:grid-cols-2 xl:grid-cols-4'
              }`}
            >
              {featuredPersonalSouvenirIds.map((id, idx) => {
                const s = SOUVENIRS[id];
                if (!isSouvenirAllowedForHero(s, hero.id)) return null;
                const info = advisor.souvenirScores[id];
                const subtitle = `${idx < 3 ? `Топ #${idx + 1}` : `${idx + 1}-й`}${s.pickRate ? ` • ${s.pickRate}` : ''}`;
                return (
                  <div
                    key={id}
                    className={`flex flex-col min-w-0 [&>*]:flex-1 ${
                      featuredPersonalSouvenirIds.length === 5 && idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                  <PersonalSouvenirCard
                    souvenir={s}
                    active={ownedS.has(id)}
                    isInspected={inspectedSouvenirId === id}
                    isSynergyHighlighted={synergyHighlights.souvenirIds.has(id)}
                    score={info?.score ?? 84}
                    reason={info?.reason ?? s.description}
                    subtitle={subtitle}
                    onToggle={() => handleToggleSouvenir(id)}
                    onInspect={() => handleInspectSouvenir(id)}
                    onHoverStart={() => handleHoverSouvenirStart(id)}
                    onHoverEnd={() => handleHoverSouvenirEnd(id)}
                  />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Общие и остальные сувениры компактными чипами */}
          {renderSharedSouvenirsSection(false)}

          {/* Разбор выбранного сувенира (открывается только по клику на i) */}
          {renderInspectBlock(false)}

          {/* Купленные предметы — рюкзак слева + быстрое добавление справа */}
          <div className="pt-1.5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            {ownedItemsSection}
          </div>

          {/* Read-only socketed affixes */}
          {socketedAffixesSection}
        </div>
      )}
    </div>
  );

  // ==================== ITEMS PANEL ====================
  const itemsPanel = (
    <div className={`t-card ${isEsports ? 'p-2.5 space-y-2' : 'p-3.5 space-y-2.5'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="theme-heading text-base font-bold m-0">
          {isEsports ? 'Предметы' : 'Что покупать дальше'}
        </h3>
        <button
          type="button"
          onClick={() =>
            setDiscountOpen((v) => {
              if (v) setDiscountSearch('');
              return !v;
            })
          }
          aria-expanded={discountOpen}
          className="min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] px-2.5 py-0.5 text-xs font-bold t-pill border cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition hover:opacity-90"
          style={
            discountOpen
              ? {
                  background: 'var(--accent-soft)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent)',
                }
              : {
                  background: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }
          }
        >
          <span>Скидка −20%?</span>
          {discountOpen ? (
            <ChevronUp className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 shrink-0" />
          )}
        </button>
      </div>

      {discountOpen && (
        <div
          className="t-panel p-2.5 space-y-2 border"
          style={{ borderColor: 'var(--border-strong)', background: 'var(--bg-page)' }}
        >
          <div className="text-xs leading-snug break-words" style={{ color: 'var(--text-muted)' }}>
            Внепуловые предметы из лавки за −20% (не входят в основной пул героя)
          </div>

          <div className="relative">
            <Search
              className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              id="advisor-discount-search"
              name="advisor-discount-search"
              type="text"
              value={discountSearch}
              onChange={(e) => setDiscountSearch(e.target.value)}
              placeholder="Поиск внепулового предмета..."
              aria-label="Поиск внепулового предмета со скидкой"
              className="w-full min-h-[44px] sm:min-h-[36px] pl-8 pr-12 sm:pr-10 py-1 text-[13px] t-pill focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
            {discountSearch && (
              <button
                type="button"
                aria-label="Очистить поиск скидок"
                onClick={() => setDiscountSearch('')}
                className="absolute right-0.5 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                style={{ background: 'transparent', color: 'var(--text-muted)' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {evaluatedDiscountItems.length === 0 ? (
            <div className="text-[13px] py-1.5 text-center" style={{ color: 'var(--text-muted)' }}>
              {discountSearch.trim()
                ? `Внепуловый предмет «${discountSearch}» не найден.`
                : 'Нет доступных внепуловых предметов для проверки.'}
            </div>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-1.5 pr-0.5">
              {evaluatedDiscountItems.map((ev) => {
                const isAlreadyOwned = ownedI.has(ev.item.id);
                const verdictStyle =
                  ev.verdict === 'TAKE'
                    ? {
                        background: 'var(--ok-soft)',
                        borderColor: 'var(--ok)',
                        color: 'var(--ok)',
                      }
                    : ev.verdict === 'SITUATIONAL'
                      ? {
                          background: 'var(--warn-soft)',
                          borderColor: 'var(--warn)',
                          color: 'var(--warn)',
                        }
                      : {
                          background: 'var(--bg-page)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-muted)',
                        };

                return (
                  <div
                    key={ev.item.id}
                    className="rounded-lg p-2 border flex items-start gap-2"
                    style={{
                      background: 'var(--surface)',
                      borderColor:
                        ev.verdict === 'TAKE'
                          ? 'var(--ok)'
                          : ev.verdict === 'SITUATIONAL'
                            ? 'var(--warn)'
                            : 'var(--border-subtle)',
                    }}
                  >
                    <EntityIcon
                      src={ev.item.img}
                      alt={ev.item.name}
                      fallbackIcon="package"
                      className="w-11 h-8 object-cover rounded border shrink-0"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span
                            className="text-[13px] font-bold leading-tight break-words"
                            style={{ color: 'var(--text-main)' }}
                          >
                            {ev.item.name}
                          </span>
                          <span className="text-xs font-mono inline-flex items-center gap-1 whitespace-nowrap">
                            <span
                              className="line-through opacity-70"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              {ev.item.cost}
                            </span>
                            <strong style={{ color: 'var(--accent)' }}>{ev.discountCost}з</strong>
                            <span style={{ color: 'var(--ok)' }}>−{ev.savedGold}</span>
                          </span>
                          <span
                            className="text-xs font-bold px-1.5 py-0.5 t-pill border leading-none whitespace-nowrap"
                            style={verdictStyle}
                          >
                            {ev.verdictLabel}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={isAlreadyOwned}
                          onClick={() => handleAcquireItem(ev.item.id)}
                          className="px-2 py-0.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] text-xs font-bold t-pill border cursor-pointer inline-flex items-center gap-0.5 shrink-0 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                          style={
                            isAlreadyOwned
                              ? {
                                  background: 'var(--bg-page)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-muted)',
                                }
                              : {
                                  background: 'var(--bg-page)',
                                  borderColor: 'var(--border-strong)',
                                  color: 'var(--accent)',
                                }
                          }
                        >
                          {isAlreadyOwned ? (
                            <span>Взят</span>
                          ) : (
                            <>
                              <Plus className="w-3 h-3 shrink-0" />
                              <span>Взял</span>
                            </>
                          )}
                        </button>
                      </div>

                      <p
                        className="text-xs m-0 leading-snug break-words"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {ev.reason}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className={isEsports ? 'space-y-2' : 'space-y-2.5'}>
        {visibleRecommendedItems.map(
          ({ entry: it, score, reason, buildStatus, isPinnedBoot, ownedComponentNote, componentBonus }, idx) => {
          const isOpen = Boolean(openRecipes[it.id]);
          const parts = buildStatus?.parts ?? [];
          const hasOwnedParts = Boolean(buildStatus && buildStatus.ownedCount > 0);
          return (
            <div
              key={it.id}
              onMouseEnter={() => handleHoverItemStart(it.id, 'list')}
              onMouseLeave={() => handleHoverItemEnd(it.id, 'list')}
              className={`t-panel ${isEsports ? 'p-2 space-y-1.5' : 'p-3 space-y-2'} ${flashedItemIds.has(it.id) ? 'bb-rank-flash' : ''} ${(hoveredItemId === it.id && hoveredItemSource === 'list') || (synergyHighlights.itemIds.has(it.id) && hoveredItemId !== it.id) ? 'bb-synergy-glow' : ''}`}
              style={hasOwnedParts ? { borderColor: 'var(--ok)' } : undefined}
            >
              <div className={`flex items-start ${isEsports ? 'gap-2' : 'gap-2.5'}`}>
                <div className="relative shrink-0">
                  <EntityIcon
                    src={it.img}
                    alt={it.name}
                    fallbackIcon="package"
                    className={`${isEsports ? 'w-11 h-8' : 'w-14 h-10'} object-cover rounded border`}
                    style={{ borderColor: 'var(--border-subtle)' }}
                  />
                  <span
                    className="absolute -top-1.5 -left-1.5 w-5 h-5 text-xs t-pill flex items-center justify-center font-extrabold leading-none"
                    style={{
                      background: 'var(--bg-page)',
                      border: '1px solid var(--border-strong)',
                      color: 'var(--accent)',
                    }}
                  >
                    {idx + 1}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                      <span className={`font-bold ${isEsports ? 'text-[13px]' : 'text-[15px]'} truncate`}>
                        {it.name}
                      </span>
                      {isPinnedBoot && (
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 t-pill whitespace-nowrap leading-none border"
                          style={{
                            background: 'var(--accent-soft)',
                            borderColor: 'var(--accent)',
                            color: 'var(--accent)',
                          }}
                          title="Лучший апнутый сапог для текущей сборки закреплён на #1 до покупки"
                        >
                          Сапог #1
                        </span>
                      )}
                      {hasOwnedParts && buildStatus ? (
                        <span
                          className="text-xs px-1.5 py-0.5 rounded flex items-center gap-1.5 font-mono shrink-0"
                          style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
                          title={`Полная стоимость: ${it.cost}, уже взято: ${buildStatus.ownedCost}, осталось: ${buildStatus.remainingCost}`}
                        >
                          <span className="line-through opacity-70" style={{ color: 'var(--text-muted)' }}>
                            {it.cost}
                          </span>
                          <span
                            className="flex items-center gap-0.5 font-bold"
                            style={{ color: buildStatus.remainingCost === 0 ? 'var(--ok)' : 'var(--accent)' }}
                          >
                            <Coins className="w-3 h-3" />
                            {buildStatus.remainingCost === 0
                              ? 'Готово: 0'
                              : `Осталось: ${buildStatus.remainingCost}`}
                          </span>
                        </span>
                      ) : (
                        <span
                          className="text-xs px-1.5 py-0.5 rounded flex items-center gap-0.5 font-mono shrink-0"
                          style={{ background: 'var(--bg-page)', color: 'var(--accent)' }}
                        >
                          <Coins className="w-3 h-3" />
                          {it.cost}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {renderScoreBadge(score, isEsports)}
                      <button
                        type="button"
                        onClick={() => handleAcquireItem(it.id)}
                        className="px-2.5 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-0.5"
                        style={{
                          background: 'var(--bg-page)',
                          border: '1px solid var(--border-strong)',
                          color: 'var(--accent)',
                        }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Взял</span>
                      </button>
                    </div>
                  </div>

                  {it.stats.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {it.stats.slice(0, isEsports ? 3 : 4).map((st, sIdx) => (
                        <span
                          key={`${it.id}-st-${sIdx}`}
                          className="text-xs px-1.5 py-0.5 rounded"
                          style={{
                            background: 'var(--bg-page)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-main)',
                          }}
                        >
                          {st}
                        </span>
                      ))}
                    </div>
                  )}

                  {hasOwnedParts && ownedComponentNote && (
                    <div
                      className="mt-1.5 px-2 py-1 rounded text-xs font-semibold flex flex-wrap items-center justify-between gap-1.5 leading-snug border"
                      style={{
                        background: 'var(--ok-soft)',
                        borderColor: 'var(--ok)',
                        color: 'var(--ok)',
                      }}
                    >
                      <span className="flex items-center gap-1 min-w-0">
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate sm:whitespace-normal">{ownedComponentNote}</span>
                      </span>
                      {componentBonus !== undefined && componentBonus > 0 && (
                        <span
                          className="px-1.5 py-0.5 rounded font-mono font-bold leading-none shrink-0"
                          style={{ background: 'var(--bg-page)', color: 'var(--ok)' }}
                        >
                          +{componentBonus}% приоритет
                        </span>
                      )}
                    </div>
                  )}

                  {it.invisWarning && (
                    <div
                      title={it.invisWarning}
                      className="mt-1.5 px-2 py-1 rounded text-xs font-semibold flex items-start gap-1.5 leading-snug"
                      style={{
                        background: 'var(--warn-soft)',
                        border: '1px solid var(--warn)',
                        color: 'var(--warn)',
                      }}
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        True Sight 3500 у боссов
                        {!isEsports && (
                          <span style={{ color: 'var(--text-main)' }}> — {it.invisWarning}</span>
                        )}
                      </span>
                    </div>
                  )}

                  <p
                    className={`${isEsports ? 'text-[13px] leading-snug' : 'text-[15px] leading-relaxed'} m-0 mt-1.5`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {reason}
                  </p>

                  {parts.length > 0 && buildStatus && (
                    <div className="mt-1.5">
                      <button
                        type="button"
                        onClick={() => toggleRecipe(it.id)}
                        aria-expanded={isOpen}
                        className="w-full px-2.5 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[30px] rounded text-[13px] font-semibold cursor-pointer flex items-center justify-between gap-2 border transition"
                        style={{
                          background: isOpen ? 'var(--surface)' : 'var(--bg-page)',
                          borderColor: hasOwnedParts
                            ? 'var(--ok)'
                            : isOpen
                              ? 'var(--border-strong)'
                              : 'var(--border-subtle)',
                          color: hasOwnedParts ? 'var(--ok)' : 'var(--accent)',
                        }}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span className="truncate">
                            {hasOwnedParts
                              ? buildStatus.remainingCost === 0
                                ? `Сборка (${buildStatus.ownedCount}/${buildStatus.totalCount} • готово к сборке)`
                                : `Сборка (${buildStatus.ownedCount}/${buildStatus.totalCount} • осталось ${buildStatus.remainingCost})`
                              : `Сборка (${parts.length} ч.)`}
                          </span>
                        </span>
                        <span className="text-xs font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                          {isOpen ? 'Скрыть' : 'Открыть'}
                        </span>
                      </button>

                      {isOpen && (
                        <div
                          className="mt-1.5 rounded-lg p-2 space-y-1.5 border"
                          style={{
                            background: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div className="space-y-1">
                            {parts.map((part, pIdx) => {
                              const isItemSlot = part.owned && part.source === 'item';
                              return (
                                <div
                                  key={`${it.id}-${part.key}-${pIdx}`}
                                  className={`flex items-center justify-between gap-2 ${isEsports ? 'px-2 py-1' : 'px-2.5 py-1.5'} rounded border transition`}
                                  style={
                                    part.owned
                                      ? {
                                          background: 'var(--ok-soft)',
                                          borderColor: 'var(--ok)',
                                        }
                                      : {
                                          background: 'var(--surface)',
                                          borderColor: 'var(--border-subtle)',
                                        }
                                  }
                                >
                                  <div className="flex items-center gap-2 min-w-0 flex-1">
                                    <EntityIcon
                                      src={part.img}
                                      alt={part.name}
                                      fallbackIcon="package"
                                      glyphOnly
                                      className="w-7 h-5 object-cover rounded-sm shrink-0 border"
                                      style={{
                                        borderColor: part.owned ? 'var(--ok)' : 'var(--border-subtle)',
                                      }}
                                    />
                                    <div className="min-w-0 flex items-center gap-1.5 flex-wrap">
                                      {part.owned && (
                                        <Check
                                          className="w-3.5 h-3.5 shrink-0"
                                          style={{ color: 'var(--ok)' }}
                                          aria-hidden="true"
                                        />
                                      )}
                                      <span
                                        title={part.name}
                                        className="text-[13px] font-semibold leading-tight break-words"
                                        style={{ color: 'var(--text-main)' }}
                                      >
                                        {part.name}
                                      </span>
                                      {part.cost !== undefined && (
                                        <span
                                          className="text-xs font-mono shrink-0"
                                          style={{ color: part.owned ? 'var(--ok)' : 'var(--accent)' }}
                                        >
                                          ({part.cost})
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => handleToggleRecipePart(it.id, part)}
                                    title={
                                      !part.owned
                                        ? `Взять компонент ${part.name}`
                                        : isItemSlot
                                          ? 'Убрать из слота инвентаря'
                                          : `Снять компонент ${part.name}`
                                    }
                                    className="px-2.5 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] text-xs font-bold t-pill cursor-pointer flex items-center gap-1 border shrink-0 transition"
                                    style={
                                      !part.owned
                                        ? {
                                            background: 'var(--bg-page)',
                                            borderColor: 'var(--border-strong)',
                                            color: 'var(--accent)',
                                          }
                                        : isItemSlot
                                          ? {
                                              background: 'var(--surface)',
                                              borderColor: 'var(--ok)',
                                              color: 'var(--ok)',
                                            }
                                          : {
                                              background: 'var(--ok)',
                                              borderColor: 'var(--ok)',
                                              color: '#031a10',
                                            }
                                    }
                                  >
                                    {part.owned && <Check className="w-3.5 h-3.5 shrink-0" />}
                                    <span>
                                      {!part.owned ? 'Взять' : isItemSlot ? 'В слоте' : 'Взято'}
                                    </span>
                                  </button>
                                </div>
                              );
                            })}
                          </div>

                          <div
                            className="pt-1.5 border-t flex flex-wrap items-center justify-between gap-2"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            <div className="flex items-center gap-1.5 text-[13px] font-semibold">
                              <Coins
                                className="w-3.5 h-3.5 shrink-0"
                                style={{
                                  color: buildStatus.remainingCost === 0 ? 'var(--ok)' : 'var(--accent)',
                                }}
                              />
                              <span
                                style={{
                                  color: buildStatus.remainingCost === 0 ? 'var(--ok)' : 'var(--text-main)',
                                }}
                              >
                                {buildStatus.remainingCost === 0 ? (
                                  'Все компоненты взяты — 0'
                                ) : (
                                  <>
                                    Осталось до сборки:{' '}
                                    <strong className="font-mono" style={{ color: 'var(--accent)' }}>
                                      {buildStatus.remainingCost}
                                    </strong>
                                  </>
                                )}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleAcquireItem(it.id)}
                              className="px-3 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[30px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5 border shrink-0 transition"
                              style={
                                buildStatus.remainingCost === 0
                                  ? {
                                      background: 'var(--ok)',
                                      borderColor: 'var(--ok)',
                                      color: '#031a10',
                                    }
                                  : {
                                      background: 'var(--accent)',
                                      borderColor: 'var(--accent)',
                                      color: 'var(--accent-text)',
                                    }
                              }
                            >
                              <PackageCheck className="w-3.5 h-3.5 shrink-0" />
                              <span>Собрать предмет</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {advisor.recommendedItems.length > 6 && (
        <button
          type="button"
          onClick={() => setShowAllItems((v) => !v)}
          aria-expanded={showAllItems}
          className="w-full py-2 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer border"
          style={{
            background: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent)',
          }}
        >
          {showAllItems
            ? 'Показать топ-6 предметов'
            : `Показать ещё ситуативные предметы (+${advisor.recommendedItems.length - 6})`}
        </button>
      )}
    </div>
  );

  // ==================== AFFIXES & UPGRADER PANEL (B3, B10, B12, A8) ====================
  const upg = advisor.upgraderAdvice;
  const upgColor =
    upg.verdict === 'BUY_NOW'
      ? 'var(--ok)'
      : upg.verdict === 'SAVE_OR_WAIT'
        ? 'var(--warn)'
        : 'var(--text-muted)';

  const affixesPanel = (
    <div className={`t-card ${isEsports ? 'p-2.5 space-y-2' : 'p-3.5 space-y-3'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="theme-heading text-base font-bold m-0">
            Примочки и Улучшалка
          </h3>
          {onOpenGrades && (
            <button
              type="button"
              onClick={onOpenGrades}
              className="text-xs min-h-[44px] sm:min-h-[36px] lg:min-h-0 inline-flex items-center font-bold underline bg-transparent border-0 p-0 cursor-pointer whitespace-nowrap"
              style={{ color: 'var(--accent)' }}
            >
              Грейды 1–7 ↗
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {showHints && (
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              +1..+4 лавка • +5 Улучшалка
            </span>
          )}
          <button
            type="button"
            disabled={advisor.allSelectableAffixes.length < 2}
            onClick={() => setAffixChooserOpen(true)}
            title="Сравнить 3 предложенные примочки (клавиша A)"
            className="min-h-[44px] sm:min-h-[36px] lg:min-h-[28px] px-2.5 py-0.5 text-xs font-bold t-pill border cursor-pointer inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: 'var(--accent-soft)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent)',
            }}
          >
            <span>Сравнить 3</span>
          </button>
        </div>
      </div>

      {/* СОВЕТ ПО УЛУЧШАЛКЕ ПРИМОЧЕК — B3: explanation показывается ВСЕГДА, включая SKIP_EARLY */}
      <div
        className={`t-panel ${isEsports ? 'p-2' : 'p-3'} space-y-1`}
        style={{
          borderColor:
            upg.verdict === 'BUY_NOW'
              ? 'var(--ok)'
              : upg.verdict === 'SAVE_OR_WAIT'
                ? 'var(--warn)'
                : 'var(--border-subtle)',
          background:
            upg.verdict === 'BUY_NOW'
              ? 'var(--ok-soft)'
              : upg.verdict === 'SAVE_OR_WAIT'
                ? 'var(--warn-soft)'
                : 'var(--bg-page)',
        }}
      >
        <div className={`flex items-start ${isEsports ? 'gap-2' : 'gap-2.5'}`}>
          {upg.targetImg ? (
            <img
              src={upg.targetImg}
              alt={upg.targetName ?? 'Улучшалка'}
              loading="lazy"
              decoding="async"
              className={`${isEsports ? 'w-8 h-8' : 'w-10 h-10'} object-cover rounded-lg border shrink-0`}
              style={{ borderColor: upgColor }}
            />
          ) : (
            <div
              className={`${isEsports ? 'w-8 h-8' : 'w-10 h-10'} rounded-lg border shrink-0 flex items-center justify-center`}
              style={{ background: 'var(--surface)', borderColor: upgColor }}
            >
              <ArrowUpCircle className="w-4 h-4" style={{ color: upgColor }} />
            </div>
          )}

          <div className="flex-1 min-w-0 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <div className="flex flex-wrap items-center gap-1">
                <span
                  className="text-xs font-extrabold px-2 py-0.5 t-pill flex items-center gap-1 leading-none"
                  style={{
                    background: upg.verdict === 'SKIP_EARLY' ? 'var(--surface-elevated)' : upgColor,
                    color: upg.verdict === 'SKIP_EARLY' ? 'var(--text-main)' : '#07140d',
                  }}
                >
                  <ArrowUpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Улучшалка: {upg.badge}</span>
                </span>
                {upg.upgradePath && (
                  <span
                    className="text-xs font-mono font-bold px-1.5 py-0.5 rounded"
                    style={{ background: 'var(--bg-page)', color: 'var(--accent)', border: '1px solid var(--border-subtle)' }}
                  >
                    {upg.upgradePath}
                  </span>
                )}
              </div>

              {upg.targetAffixId && upg.verdict === 'BUY_NOW' && (
                <button
                  type="button"
                  onClick={() => upgradeBestCopyOf(upg.targetAffixId!)}
                  className="px-2.5 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[30px] text-[13px] font-extrabold t-pill cursor-pointer flex items-center gap-1"
                  style={{ background: 'var(--ok)', color: '#031a10' }}
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>Апнуть +1 ур.</span>
                </button>
              )}
            </div>
            <div className={`${isEsports ? 'text-[13px]' : 'text-[15px]'} font-bold leading-snug`} style={{ color: 'var(--text-main)' }}>
              {upg.headline}
            </div>
            <p className={`${isEsports ? 'text-[13px] leading-snug' : 'text-[15px] leading-relaxed'} m-0`} style={{ color: 'var(--text-muted)' }}>
              {upg.explanation}
            </p>
          </div>
        </div>
      </div>

      {/* СТАБИЛЬНЫЙ СПИСОК ПРИМОЧЕК */}
      <div className={isEsports ? 'space-y-2' : 'space-y-2.5'}>
        {visibleRecommendedAffixes.map(
          ({ entry: af, score, reason, currentStacks, recommendedMinLevel, minLevelLabel }) => {
            const isSouv = af.sourceKind === 'souvenir';
            const stacks = currentStacks ?? [];
            const maxLv = getAffixMaxLv(af);
            const isLevel4Cap = maxLv === 4;
            const allowedShopLevels = SHOP_LEVELS.filter((lv) => {
              if (af.minGrade && lv < af.minGrade) return false;
              const val = af.values[lv - 1];
              return Boolean(val && val.trim() !== '' && val.trim() !== '—');
            });
            const hasMultiStats = Boolean(af.stats && af.stats.length > 1);

            const isHighlighted = highlightedAffixId === af.id;
            const maxOwnedLv = stacks.length > 0 ? Math.max(...stacks) : 0;
            const extraLevels =
              maxOwnedLv >= 5 && maxLv >= 5
                ? ([5, 6, 7] as const).filter((lv) => lv <= maxOwnedLv && lv <= maxLv)
                : [];

            return (
              <div
                key={af.id}
                id={`affix-card-${af.id}`}
                className={`t-panel ${isEsports ? 'p-2 gap-2' : 'p-3 gap-2.5'} flex items-start transition-shadow ${flashedAffixIds.has(af.id) ? 'bb-rank-flash' : ''} ${synergyHighlights.affixIds.has(af.id) ? 'bb-synergy-glow' : ''}`}
                style={
                  isHighlighted
                    ? {
                        borderColor: 'var(--accent)',
                        boxShadow: '0 0 0 2px var(--accent)',
                      }
                    : stacks.length > 0
                      ? { borderColor: 'var(--accent)' }
                      : isSouv
                        ? { borderColor: 'var(--border-strong)' }
                        : undefined
                }
              >
                <EntityIcon
                  src={af.abilityImg}
                  alt={af.abilityName}
                  fallbackIcon={isSouv ? 'gift' : 'sparkles'}
                  className={`${isEsports ? 'w-8 h-8' : 'w-10 h-10'} object-cover rounded border shrink-0`}
                  style={{ borderColor: isSouv ? 'var(--accent)' : 'var(--border-subtle)' }}
                />
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <div className={`${isEsports ? 'text-[13px]' : 'text-[15px]'} font-bold flex items-center gap-1.5 flex-wrap min-w-0`}>
                      {isSouv && (
                        <span
                          className="px-1.5 py-0.5 rounded font-extrabold text-xs leading-none"
                          style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
                        >
                          СУВЕНИР
                        </span>
                      )}
                      <span style={{ color: 'var(--accent)' }}>{af.abilityName}</span>
                      <span>— {af.stat}</span>
                    </div>
                    {renderScoreBadge(score, isEsports)}
                  </div>

                  {/* Структурированные теги примочки (CRIT-14 / CRIT-16) */}
                  {(af.requiresShard || af.requiresScepter || af.isInnate || isLevel4Cap) && (
                    <div className="flex flex-wrap items-center gap-1">
                      {af.requiresShard && (
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 rounded leading-none"
                          style={{
                            background: 'rgba(244,190,79,0.14)',
                            border: '1px solid rgba(244,190,79,0.45)',
                            color: 'var(--accent)',
                          }}
                        >
                          Shard
                        </span>
                      )}
                      {af.requiresScepter && (
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 rounded leading-none"
                          style={{
                            background: 'rgba(216,170,82,0.2)',
                            border: '1px solid var(--border-strong)',
                            color: 'var(--accent)',
                          }}
                        >
                          Scepter
                        </span>
                      )}
                      {af.isInnate && (
                        <span
                          className="text-xs font-semibold px-1.5 py-0.5 rounded leading-none"
                          style={{
                            background: 'var(--surface-elevated)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-main)',
                          }}
                        >
                          Врождённая
                        </span>
                      )}
                      {isLevel4Cap && (
                        <span
                          className="text-xs font-bold px-1.5 py-0.5 rounded leading-none"
                          style={{
                            background: 'var(--warn-soft)',
                            border: '1px solid var(--warn)',
                            color: 'var(--warn)',
                          }}
                        >
                          Потолок: Ур. 4
                        </span>
                      )}
                    </div>
                  )}

                  {/* A8: +1..+4 нейтральные, цветом выделяем ТОЛЬКО рекомендуемый уровень; B10: +5 скрыт при потолке Ур.4 */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    {minLevelLabel && (
                      <span
                        className="text-xs font-semibold flex items-center gap-1 px-1.5 py-0.5 rounded"
                        style={{
                          background: 'var(--bg-page)',
                          color: levelColor(Math.min(maxLv, recommendedMinLevel ?? 3)),
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <Target className="w-3 h-3 shrink-0" />
                        <span>{minLevelLabel}</span>
                      </span>
                    )}

                    <div className="flex items-center gap-1 flex-wrap">
                      {allowedShopLevels.map((lv) => {
                        const isBestTarget = lv === recommendedMinLevel;
                        return (
                          <button
                            key={lv}
                            type="button"
                            onClick={() => addAffixCopy(af.id, lv)}
                            title={`Добавить копию Ур.${lv}${isBestTarget ? ' (рекомендуемый уровень)' : ''}`}
                            className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] lg:min-h-[28px] lg:min-w-[34px] px-2 text-xs rounded font-mono font-bold cursor-pointer transition border hover:opacity-90"
                            style={{
                              background: isBestTarget ? `${levelColor(lv)}22` : 'var(--bg-page)',
                              color: isBestTarget ? levelColor(lv) : 'var(--text-main)',
                              borderColor: isBestTarget ? levelColor(lv) : 'var(--border-subtle)',
                            }}
                          >
                            +{lv}
                          </button>
                        );
                      })}

                      {maxLv >= 5 && (
                        <>
                          <span
                            aria-hidden="true"
                            className="w-px h-5 mx-0.5"
                            style={{ background: 'var(--border-subtle)' }}
                          />

                          <button
                            type="button"
                            onClick={() => addAffixCopy(af.id, 5)}
                            title="Получено Улучшалкой (выше лавки)"
                            className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] lg:min-h-[28px] lg:min-w-0 px-2 text-xs rounded font-mono font-bold cursor-pointer transition border inline-flex items-center justify-center gap-1 hover:opacity-90"
                            style={{
                              background: recommendedMinLevel === 5 ? `${levelColor(5)}22` : 'var(--bg-page)',
                              color: recommendedMinLevel === 5 ? levelColor(5) : 'var(--text-main)',
                              borderColor: recommendedMinLevel === 5 ? levelColor(5) : 'var(--border-subtle)',
                            }}
                          >
                            <ArrowUpCircle className="w-3 h-3 shrink-0" style={{ color: levelColor(5) }} />
                            <span>+5</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Вставленные копии: ↑ (апгрейд до maxLv: Ур.4 или Ур.7) и × (удалить) ТОЛЬКО здесь (B10) */}
                  {stacks.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        У вас ({stacks.length} шт.):
                      </span>
                      {stacks.map((lv, idx) => (
                        <div
                          key={`${af.id}-st-${idx}`}
                          className="inline-flex items-center rounded overflow-hidden border"
                          style={{ borderColor: levelColor(lv), background: 'var(--bg-page)' }}
                        >
                          <span
                            className="px-2 py-1 font-mono text-xs font-extrabold leading-none"
                            style={{ background: levelColor(lv), color: '#0c0f15' }}
                            title={gradeLabel(lv)}
                          >
                            Ур.{lv}
                          </span>
                          {lv < maxLv && (
                            <button
                              type="button"
                              aria-label={`Повысить до Ур.${lv + 1}`}
                              title={`Апнуть Улучшалкой до ${gradeLabel(lv + 1)}`}
                              onClick={() => upgradeAffixCopy(af.id, idx)}
                              className="w-11 h-11 sm:w-9 sm:h-9 lg:w-7 lg:h-7 cursor-pointer border-0 flex items-center justify-center"
                              style={{ background: 'var(--surface)', color: 'var(--ok)' }}
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            type="button"
                            aria-label="Удалить копию"
                            title="Убрать копию"
                            onClick={() => removeAffixCopy(af.id, idx)}
                            className="w-11 h-11 sm:w-9 sm:h-9 lg:w-7 lg:h-7 cursor-pointer border-0 flex items-center justify-center"
                            style={{ background: 'var(--bg-page)', color: 'var(--text-muted)' }}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Значения по уровням: поддержка сдвоенных/строенных stats[] (CRIT-16) */}
                  {hasMultiStats && af.stats ? (
                    <div className="space-y-1.5">
                      {af.stats.map((stLine, stIdx) => {
                        const visibleVals = stLine.values
                          .map((v, i) => ({ v, lvNum: i + 1 }))
                          .filter(({ v }) => Boolean(v && v.trim() !== '' && v.trim() !== '—'));
                        return (
                          <div key={`${af.id}-statline-${stIdx}`} className="space-y-1">
                            <div
                              className="text-xs font-semibold leading-tight"
                              style={{ color: 'var(--text-main)' }}
                            >
                              {stLine.name}:
                            </div>
                            <div
                              className={
                                isEsports && visibleVals.length >= 4
                                  ? 'grid grid-cols-2 gap-1'
                                  : 'flex flex-wrap items-center gap-1'
                              }
                            >
                              {visibleVals.map(({ v, lvNum }) => (
                                <span
                                  key={`${stIdx}-${lvNum}`}
                                  className="text-xs px-1.5 py-0.5 rounded font-mono whitespace-nowrap"
                                  style={{
                                    background: 'var(--bg-page)',
                                    border: '1px solid var(--border-subtle)',
                                    color: levelColor(lvNum),
                                  }}
                                >
                                  Ур.{lvNum}: <strong>{v}</strong>
                                </span>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                      {extraLevels.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1">
                          {extraLevels.map((lvNum) => (
                            <span
                              key={lvNum}
                              className="text-xs px-1.5 py-0.5 rounded font-mono whitespace-nowrap"
                              style={{
                                background: 'var(--bg-page)',
                                border: '1px dashed var(--border-subtle)',
                                color: levelColor(lvNum),
                              }}
                            >
                              Ур.{lvNum}: <strong>н/д</strong>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1">
                      {af.values.map((v, i) => {
                        const lvNum = i + 1;
                        if (!v || v.trim() === '' || v.trim() === '—') return null;
                        return (
                          <span
                            key={i}
                            className="text-xs px-1.5 py-0.5 rounded font-mono whitespace-nowrap"
                            style={{
                              background: 'var(--bg-page)',
                              border: '1px solid var(--border-subtle)',
                              color: levelColor(lvNum),
                            }}
                          >
                            Ур.{lvNum}: <strong>{v}</strong>
                          </span>
                        );
                      })}
                      {extraLevels.map((lvNum) => (
                        <span
                          key={lvNum}
                          className="text-xs px-1.5 py-0.5 rounded font-mono whitespace-nowrap"
                          style={{
                            background: 'var(--bg-page)',
                            border: '1px dashed var(--border-subtle)',
                            color: levelColor(lvNum),
                          }}
                        >
                          Ур.{lvNum}: <strong>{af.values[lvNum - 1] || 'н/д'}</strong>
                        </span>
                      ))}
                    </div>
                  )}

                  <p
                    className={`${isEsports ? 'text-[13px] leading-snug' : 'text-[15px] leading-relaxed'} m-0`}
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {reason}
                  </p>
                </div>
              </div>
            );
          }
        )}
      </div>

      {advisor.recommendedAffixes.length > 6 && (
        <button
          type="button"
          onClick={() => setShowAllAffixes((v) => !v)}
          aria-expanded={showAllAffixes}
          className="w-full py-2 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer border"
          style={{
            background: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent)',
          }}
        >
          {showAllAffixes
            ? 'Показать топ-6 примочек'
            : `Показать все остальные примочки (+${advisor.recommendedAffixes.length - 6})`}
        </button>
      )}
    </div>
  );

  // ==================== UNIFIED COMPACT HERO HEADER (A7: 64px figurine, inline back + select, no clipping on 768px) ====================
  const winButton = (compactMobile: boolean) => (
    <button
      type="button"
      onClick={onToggleCompleted}
      className={`${compactMobile ? 'px-2.5' : 'px-3'} py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[32px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1 border shrink-0 whitespace-nowrap`}
      style={{
        background: isCompleted ? 'var(--ok-soft)' : 'var(--bg-page)',
        borderColor: isCompleted ? 'var(--ok)' : 'var(--border-subtle)',
        color: isCompleted ? 'var(--ok)' : 'var(--text-muted)',
      }}
    >
      <Check className="w-3.5 h-3.5 shrink-0" />
      {compactMobile ? (
        <>
          <span className="hidden sm:inline">{isCompleted ? 'Победа' : 'Отметить победу'}</span>
          <span className="sm:hidden">Победа</span>
        </>
      ) : (
        <span>{isCompleted ? 'Победа' : 'Отметить победу'}</span>
      )}
    </button>
  );

  const heroHeader = (
    <div className="space-y-2">
      {/* Отдельная верхняя строка: ← Все герои + выпадающий переключатель героев с поиском */}
      <div className="relative flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5 shrink-0 whitespace-nowrap transition hover:opacity-90"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Все герои</span>
        </button>

        <HeroSwitcher heroes={wave1Heroes} current={hero} onSelect={onSwitchHero} />
      </div>

      {/* Чистая карточка героя с крупным портретом + сводка сборки по центру + фиксированная кнопка победы справа */}
      <div className={`t-card ${isEsports ? 'px-3 py-2' : 'px-3 py-2.5 sm:px-4 sm:py-3'}`}>
        <div className="flex flex-col lg:flex-row lg:items-center gap-3.5">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 lg:shrink-0">
            {hero.figureImg ? (
              <div
                className={`relative ${isEsports ? 'w-20 h-20 rounded-xl' : 'w-24 h-24 sm:w-32 sm:h-32 rounded-2xl'} shrink-0 flex items-end justify-center overflow-hidden border`}
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(244,190,79,0.22) 0%, rgba(15,15,20,0.95) 76%)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <img
                  src={hero.figureImg}
                  alt={hero.name}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] select-none"
                />
              </div>
            ) : (
              <img
                src={hero.img}
                alt={hero.name}
                decoding="async"
                fetchPriority="high"
                className={`${isEsports ? 'w-24 h-16' : 'w-28 h-20 sm:w-36 sm:h-24'} object-cover rounded-xl border shrink-0`}
                style={{ borderColor: 'var(--border-strong)' }}
              />
            )}

            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <h1 className={`theme-heading ${isEsports ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-bold m-0 leading-tight`}>
                  {hero.name}
                </h1>
                <span className={`tier-${hero.tier} text-[13px] font-extrabold px-2.5 py-1 rounded leading-none shrink-0`}>
                  {hero.tier}-тир
                </span>
                <span
                  className="text-[13px] px-2.5 py-1 t-pill font-semibold whitespace-nowrap shrink-0"
                  style={{ background: 'var(--ok-soft)', color: 'var(--ok)' }}
                >
                  {hero.cost === 0 ? 'Бесплатный' : '100 шест.'}
                </span>
              </div>
              <div className="text-[15px] font-medium" style={{ color: 'var(--text-muted)' }}>
                {hero.attr} • {hero.role}
              </div>
              <div className="flex items-center gap-2.5 pt-0.5">{abilityStrip}</div>
            </div>
          </div>

          <div
            className="flex-1 min-w-0 lg:border-l lg:pl-4 space-y-1.5"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="theme-heading text-base font-bold whitespace-nowrap" style={{ color: 'var(--text-main)' }}>
                  Сборка героя
                </span>
                <span
                  className="text-xs font-extrabold px-2 py-0.5 t-pill whitespace-nowrap leading-none"
                  style={{ background: accentColor, color: '#0c0f15' }}
                >
                  {advisor.badge}
                </span>
                <span className="text-[13px] font-semibold" style={{ color: 'var(--text-main)' }}>
                  {advisor.title}
                </span>
                <button
                  type="button"
                  onClick={() => setHeroTab('progression')}
                  className="inline-flex items-center min-h-[44px] sm:min-h-[28px] px-2 -my-2 sm:my-0 text-xs font-bold underline bg-transparent border-0 cursor-pointer shrink-0 whitespace-nowrap"
                  style={{ color: 'var(--accent)' }}
                >
                  Сетка 1–15 →
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {displayMetrics.slice(0, 2).map((m) => (
                  <span
                    key={m.label}
                    className="inline-flex items-center text-xs px-2 py-0.5 t-pill whitespace-nowrap"
                    style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{m.label}:&nbsp;</span>
                    <strong style={{ color: 'var(--accent)' }}>{m.value}</strong>
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`px-3 py-1.5 rounded-lg text-[13px] leading-snug ${flashedArchetype ? 'bb-rank-flash' : ''}`}
              style={{
                background: 'var(--surface-elevated)',
                borderLeft: `3px solid ${accentColor}`,
                color: 'var(--text-main)',
              }}
            >
              {advisor.summary}
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 pt-0.5">
              <div className="inline-flex items-center gap-1.5 shrink-0">
                <span
                  className="text-xs font-bold uppercase tracking-wide whitespace-nowrap"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Этап
                </span>
                <div
                  className="inline-flex items-center p-0.5 t-pill border shrink-0"
                  style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                  role="group"
                  aria-label="Этап матча"
                  title={
                    bossCheckpoint.isAuto
                      ? `Автоопределение этапа: ${bossCheckpoint.stage} (по слотам). Нажмите цифру для ручного выбора.`
                      : `Выбран этап ${bossCheckpoint.stage} вручную. Нажмите повторно, чтобы вернуть Авто.`
                  }
                >
                  {([1, 2, 3] as const).map((s) => {
                    const isActive = bossCheckpoint.stage === s;
                    const isManual = stageMode === s;
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStageMode((prev) => (prev === s ? 'auto' : s))}
                        aria-pressed={isActive}
                        title={
                          isManual
                            ? `Этап ${s} (ручной) — нажмите снова, чтобы вернуть Авто`
                            : isActive
                              ? `Этап ${s} (Авто) — нажмите, чтобы зафиксировать`
                              : `Переключить чекпоинт на этап ${s}`
                        }
                        className="min-h-[44px] min-w-[44px] sm:min-h-[32px] sm:min-w-[32px] lg:min-h-[24px] lg:min-w-[28px] px-2 text-xs font-bold t-pill cursor-pointer border-0 transition hover:opacity-90"
                        style={
                          isManual
                            ? {
                                background: 'var(--accent)',
                                color: 'var(--accent-text)',
                              }
                            : isActive
                              ? {
                                  background: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                }
                              : {
                                  background: 'transparent',
                                  color: 'var(--text-muted)',
                                }
                        }
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                className="flex-1 min-w-0 px-2.5 py-1 rounded-lg border text-xs leading-snug"
                style={
                  bossCheckpoint.status === 'ready'
                    ? {
                        background: 'var(--ok-soft)',
                        borderColor: 'var(--ok)',
                        color: 'var(--ok)',
                      }
                    : {
                        background: 'var(--warn-soft)',
                        borderColor: 'var(--warn)',
                        color: 'var(--warn)',
                      }
                }
              >
                <span className="font-extrabold whitespace-nowrap">
                  {bossCheckpoint.bossLabel}:{' '}
                </span>
                <span className="font-semibold break-words" style={{ color: 'var(--text-main)' }}>
                  {bossCheckpoint.headline}
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenBosses}
                className="min-h-[44px] sm:min-h-[34px] lg:min-h-[28px] px-2.5 text-xs font-bold t-pill border cursor-pointer shrink-0 whitespace-nowrap transition hover:opacity-90"
                style={{
                  background: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent)',
                }}
              >
                Боссы →
              </button>
            </div>
          </div>

          {/* Фиксированная правая колонка — кнопка победы никогда не сдвигается при смене сборки */}
          <div className="shrink-0 self-start lg:self-center">{winButton(false)}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-2">
      {/* Undo Banner — B6: БЕЗ таймера, сохраняется в localStorage */}
      {undoState && (
        <div
          className="t-card px-3.5 py-2 flex flex-wrap items-center justify-between gap-2"
          style={{ borderColor: 'var(--warn)', background: 'var(--warn-soft)' }}
        >
          <span className="text-[13px] sm:text-[15px] font-semibold" style={{ color: 'var(--warn)' }}>
            {undoState.label}. Предыдущую сборку можно вернуть.
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onUpdateLoadout(undoState.prev);
                clearUndo();
              }}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] lg:min-h-[34px] text-[13px] font-extrabold t-pill cursor-pointer flex items-center gap-1"
              style={{ background: 'var(--warn)', color: '#140c02' }}
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>Отменить</span>
            </button>
            <button
              type="button"
              aria-label="Закрыть уведомление"
              onClick={clearUndo}
              className="w-11 h-11 sm:w-9 sm:h-9 lg:w-8 lg:h-8 t-pill flex items-center justify-center cursor-pointer border-0"
              style={{ background: 'var(--bg-page)', color: 'var(--text-main)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Header */}
      {heroHeader}

      {/* HERO SUB-NAV TABS — без скроллбара и без обрезания на 375px / 768px */}
      <div
        className="t-card p-1 flex flex-wrap items-center justify-between gap-1"
        style={{ background: 'var(--surface)' }}
      >
        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              { id: 'advisor', label: 'Советник в катке', shortLabel: 'Советник', icon: Zap },
              { id: 'progression', label: 'Прокачка, шестерёнки и План Б', shortLabel: 'Прокачка', icon: Cog },
              {
                id: 'encounters',
                label: `Гости и капитаны (${guide.guestPicks.length + guide.dangerousCaptains.length})`,
                shortLabel: 'Гости',
                icon: Users,
              },
            ] as const
          ).map(({ id, label, shortLabel, icon: Icon }) => {
            const active = heroTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setHeroTab(id)}
                className="px-2 sm:px-2.5 lg:px-3 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[34px] text-[13px] t-pill cursor-pointer flex items-center gap-1 sm:gap-1.5 font-bold transition border whitespace-nowrap"
                style={
                  active
                    ? {
                        background: 'var(--accent)',
                        color: 'var(--accent-text)',
                        borderColor: 'var(--accent)',
                      }
                    : {
                        background: 'var(--bg-page)',
                        color: 'var(--text-main)',
                        borderColor: 'var(--border-subtle)',
                      }
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:block" />
                <span className="hidden lg:inline">{label}</span>
                <span className="lg:hidden">{shortLabel}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!canCompare}
          title={
            canCompare
              ? 'Сравнить до 3 предложенных сувениров'
              : 'Осталось меньше 2 некупленных сувениров для сравнения'
          }
          onClick={() => setChooserOpen(true)}
          className="px-2 sm:px-2.5 lg:px-3 py-1 min-h-[44px] sm:min-h-[36px] lg:min-h-[34px] text-[13px] font-extrabold t-pill cursor-pointer flex items-center gap-1 sm:gap-1.5 border transition hover:opacity-90 whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: 'var(--accent-soft)',
            borderColor: 'var(--border-strong)',
            color: 'var(--accent)',
          }}
        >
          <Gift className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden lg:inline">Сравнить 3 сувенира</span>
          <span className="lg:hidden">Сравнить 3</span>
        </button>
      </div>

      {/* TAB 1: LIVE MATCH ADVISOR */}
      {heroTab === 'advisor' && (
        <div className={`space-y-2 ${!inventoryInView ? 'pb-16 md:pb-0' : ''}`}>
          <StickyLoadoutBar
            visible={!inventoryInView}
            heroName={hero.name}
            heroImg={hero.img}
            slotItems={slotItems}
            hasShard={hasShard}
            souvenirCount={loadout.souvenirs.length}
            canCompareSouvenirs={canCompare}
            hasUndo={Boolean(undoState)}
            onRemoveItem={handleRemoveItem}
            onScrollToInventory={() => {
              inventoryAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onOpenSouvenirChooser={() => setChooserOpen(true)}
            onOpenAffixChooser={() => setAffixChooserOpen(true)}
            onUndo={
              undoState
                ? () => {
                    onUpdateLoadout(undoState.prev);
                    clearUndo();
                  }
                : undefined
            }
          />
          {isEsports ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-start">
              <div ref={inventoryAnchorRef} className="lg:col-span-4">
                {hudInventorySidebar}
              </div>
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-2.5 items-start">
                {itemsPanel}
                {affixesPanel}
              </div>
            </div>
          ) : (
            <>
              <div ref={inventoryAnchorRef}>{detailedInventoryPanel}</div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-start">
                {itemsPanel}
                {affixesPanel}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 2: SKILL BUILD (1-15) + COG UPGRADES + PLAN B + TIPS */}
      {heroTab === 'progression' && (
        <div className="space-y-4">
          <SkillBuildGrid
            abilities={guide.abilities}
            skillBuildDefault={guide.skillBuildDefault}
            skillBuildUltLv1={guide.skillBuildUltLv1}
            ultAtLv1SouvenirName={advisor.ultAtLv1SouvenirName}
            ultMaxLvPlus1={ultMaxLvPlus1}
            ultLv1Hint={ultLv1Hint}
            showHints={showHints}
            compact={isEsports}
            hasUltLv1Option={guide.ultLv1SouvenirIds.length > 0}
          />

          <div className="t-card p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Cog className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <h2 className="theme-heading text-base font-bold m-0">
                Улучшения за шестерёнки до начала катки ({hero.name})
              </h2>
            </div>
            <UpgradeLadder plan={guide.cogUpgrades} />
          </div>

          <div className="t-card p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="text-xs font-extrabold px-2.5 py-0.5 t-pill"
                style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
              >
                Универсальная сборка / План Б
              </span>
              <h2 className="theme-heading text-base font-bold m-0">
                {guide.planB.title}
              </h2>
            </div>

            <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-main)' }}>
              {guide.planB.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
              <div className="t-panel p-3 space-y-2">
                <div className="font-bold" style={{ color: 'var(--accent)' }}>
                  Универсальное ядро предметов:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(guide.planB.keyItems).map(([itemId, info]) => {
                    const it = ITEMS[itemId];
                    if (!it) return null;
                    return (
                      <div
                        key={itemId}
                        title={info.reason}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded"
                        style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
                      >
                        <EntityIcon
                          src={it.img}
                          alt={it.name}
                          fallbackIcon="package"
                          glyphOnly
                          className="w-6 h-4 object-cover rounded-sm shrink-0"
                        />
                        <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                          {it.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="t-panel p-3 space-y-2">
                <div className="font-bold" style={{ color: 'var(--accent)' }}>
                  Лучшие общие сувениры и цель у Помятыша:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(guide.planB.keySouvenirs).map(([souvId, info]) => {
                    const s = SOUVENIRS[souvId];
                    if (!s) return null;
                    return (
                      <div
                        key={souvId}
                        title={info.reason}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded"
                        style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
                      >
                        <EntityIcon
                          src={s.img}
                          alt={s.name}
                          glyphOnly
                          className="w-5 h-5 object-cover rounded-sm shrink-0"
                        />
                        <span className="font-semibold" style={{ color: 'var(--text-main)' }}>
                          {s.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--accent)' }}>Способности без личного сувенира: </strong>
              {guide.planB.skillNote}
            </div>
          </div>

          <div className="t-card p-4 space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <h2 className="theme-heading text-base font-bold m-0">
                Первые лавки и фишки игры за {hero.name}
              </h2>
            </div>
            <div className="t-panel p-3 text-[15px] leading-relaxed" style={{ color: 'var(--text-main)' }}>
              <strong style={{ color: 'var(--accent)' }}>Первые лавки: </strong>
              {guide.firstShopTip}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {guide.tips.map((t) => (
                <div key={t.title} className="t-panel p-3 space-y-1.5">
                  <div className="font-bold text-[15px]" style={{ color: 'var(--text-main)' }}>
                    {t.title}
                  </div>
                  <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {t.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BACKSTAGE GUESTS + DANGEROUS CAPTAINS */}
      {heroTab === 'encounters' && (
        <div className="space-y-3">
          {showHints ? (
            <div className="flex flex-wrap items-center justify-between gap-2 t-panel px-3.5 py-2.5 text-[13px]">
              <span style={{ color: 'var(--text-muted)' }}>
                Ниже показаны рекомендации именно для <strong style={{ color: 'var(--text-main)' }}>{hero.name}</strong>.
              </span>
              <button
                type="button"
                onClick={onOpenBosses}
                className="font-bold flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer min-h-[44px] sm:min-h-[28px]"
                style={{ color: 'var(--accent)' }}
              >
                <span>Полный справочник боссов и гостей</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onOpenBosses}
                className="px-3 py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5 border"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent)',
                }}
              >
                <span>Полный справочник боссов и гостей</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
            {/* Guests */}
            <div className="t-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <h2 className="theme-heading text-base font-bold m-0">
                    Гости после волн (кого брать)
                  </h2>
                </div>
                <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  {guide.guestPicks.length}{' '}
                  {pluralRu(guide.guestPicks.length, 'гость', 'гостя', 'гостей')}
                </span>
              </div>

              <div className="space-y-2.5 text-[15px]">
                {guide.guestPicks.map((g) => (
                  <div key={g.npcName} className="t-panel p-3 flex items-start gap-3">
                    <div
                      className="w-14 h-14 rounded-xl border shrink-0 overflow-hidden flex items-center justify-center"
                      style={{ background: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
                    >
                      <img src={g.img} alt={g.npcName} loading="lazy" decoding="async" className={portraitImgClass(g.img)} />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="font-bold text-[15px]" style={{ color: 'var(--accent)' }}>
                        {g.npcName}
                      </div>
                      <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                        Что брать: {g.pick}
                      </div>
                      <p className="m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {g.why}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dangerous Captains */}
            <div className="t-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Skull className="w-4 h-4" style={{ color: 'var(--danger)' }} />
                  <h2 className="theme-heading text-base font-bold m-0">
                    Опасные капитаны против {hero.name}
                  </h2>
                </div>
                <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  {guide.dangerousCaptains.length}{' '}
                  {pluralRu(guide.dangerousCaptains.length, 'угроза', 'угрозы', 'угроз')}
                </span>
              </div>

              <div className="space-y-2.5 text-[15px]">
                {guide.dangerousCaptains.map((cap) => (
                  <div
                    key={cap.nameEn}
                    className="t-panel p-3 flex items-start gap-3"
                    style={{ borderColor: 'var(--danger-soft)' }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl border shrink-0 overflow-hidden flex items-center justify-center"
                      style={{ background: 'var(--bg-page)', borderColor: 'var(--danger)' }}
                    >
                      <img src={cap.img} alt={cap.nameRu} loading="lazy" decoding="async" className={portraitImgClass(cap.img)} />
                    </div>
                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold text-[15px]" style={{ color: 'var(--danger)' }}>
                          {cap.nameRu}{' '}
                          <span className="font-normal text-[13px]" style={{ color: 'var(--text-muted)' }}>
                            ({cap.nameEn})
                          </span>
                        </span>
                        <span className="px-2 py-0.5 rounded font-semibold text-xs" style={{ background: 'var(--bg-page)', color: 'var(--accent)' }}>
                          {cap.rounds}
                        </span>
                      </div>
                      <p className="m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        <strong style={{ color: 'var(--danger)' }}>Чем опасен: </strong>
                        {cap.danger}
                      </p>
                      <p className="m-0 leading-relaxed" style={{ color: 'var(--text-main)' }}>
                        <strong style={{ color: 'var(--ok)' }}>Что делать: </strong>
                        {cap.counter}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {chooserOpen && (
        <SouvenirChooserModal
          hero={hero}
          guide={guide}
          loadout={loadout}
          showHints={showHints}
          onPickWinner={(sid) => {
            if (!ownedS.has(sid)) {
              toggleList('souvenirs', sid);
            }
            setInspectedSouvenirId(null);
          }}
          onClose={() => setChooserOpen(false)}
        />
      )}

      {affixChooserOpen && (
        <AffixChooserModal
          heroName={hero.name}
          guide={guide}
          loadout={loadout}
          allAffixes={advisor.allSelectableAffixes}
          onPick={(id, lv) => {
            addAffixCopy(id, lv);
            setAffixChooserOpen(false);
          }}
          onClose={() => setAffixChooserOpen(false)}
        />
      )}
    </div>
  );
}
