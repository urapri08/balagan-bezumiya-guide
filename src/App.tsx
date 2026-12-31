import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { HEROES } from './data/heroes';
import { hasHeroGuide, loadHeroGuide } from './data/guides';
import { usePersistentState } from './hooks/usePersistentState';
import { useHotkeys, focusVisibleSearchInput } from './hooks/useHotkeys';
import { useWakeLock } from './hooks/useWakeLock';
import { Header } from './components/Header';
import { HeroGrid } from './components/HeroGrid';
import { HeroAdvisor } from './components/HeroAdvisor';
import { ItemsCatalog } from './components/ItemsCatalog';
import { BossesRounds } from './components/BossesRounds';
import { DataSourcesModal } from './components/DataSourcesModal';
import { HotkeysModal } from './components/HotkeysModal';
import { getAttachedCursedAffixes } from './engine/advisor';
import type { AppTab, FontPreset, RunLoadout, ThemeMode, Wave1HeroGuide } from './types/game';

const ShuffleHelperModal = lazy(() =>
  import('./components/ShuffleHelperModal').then((m) => ({ default: m.ShuffleHelperModal }))
);

const EMPTY_LOADOUT: RunLoadout = { souvenirs: [], items: [], components: {}, affixStacks: {} };

function normalizeLoadout(raw?: RunLoadout): RunLoadout {
  if (!raw) return EMPTY_LOADOUT;
  const rawCursed = raw.cursedAffixes;
  let cursedAffixes: Record<string, number> | undefined;
  if (rawCursed && typeof rawCursed === 'object' && !Array.isArray(rawCursed)) {
    const cleaned: Record<string, number> = {};
    for (const [k, v] of Object.entries(rawCursed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v > 0) {
        cleaned[k] = Math.floor(v);
      }
    }
    if (Object.keys(cleaned).length > 0) cursedAffixes = cleaned;
  }
  const npcAffixes = Array.isArray(raw.npcAffixes)
    ? raw.npcAffixes.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
    : undefined;

  const baseNormalized: RunLoadout = {
    ...raw,
    souvenirs: Array.isArray(raw.souvenirs) ? raw.souvenirs : [],
    items: Array.isArray(raw.items) ? raw.items : [],
    components: raw.components && typeof raw.components === 'object' ? raw.components : {},
    cursedAffixes,
    npcAffixes: npcAffixes && npcAffixes.length > 0 ? npcAffixes : undefined,
  };

  const sanitizedAttached = getAttachedCursedAffixes(baseNormalized);

  return {
    ...baseNormalized,
    attachedCursedAffixes:
      Object.keys(sanitizedAttached).length > 0 ? sanitizedAttached : undefined,
  };
}

export type HeroSubTab = 'advisor' | 'progression' | 'encounters';
export type BossesSection = 'bosses' | 'bestiary' | 'guests' | 'rounds';

const HERO_SUB_TABS = new Set<HeroSubTab>(['advisor', 'progression', 'encounters']);
const BOSSES_SECTIONS = new Set<BossesSection>(['bosses', 'bestiary', 'guests', 'rounds']);

interface RouteState {
  tab: AppTab;
  heroId: string | null;
  heroSubTab: HeroSubTab;
  openGrades: boolean;
  bossesSection: BossesSection;
}

function parseHashRoute(): RouteState {
  const full = window.location.hash.replace(/^#\/?/, '').trim();
  const qIdx = full.indexOf('?');
  const path = qIdx >= 0 ? full.slice(0, qIdx) : full;

  if (!path || path === 'heroes') {
    return { tab: 'heroes', heroId: null, heroSubTab: 'advisor', openGrades: false, bossesSection: 'bosses' };
  }
  if (path === 'items' || path === 'items/grades') {
    return {
      tab: 'items',
      heroId: null,
      heroSubTab: 'advisor',
      openGrades: path === 'items/grades',
      bossesSection: 'bosses',
    };
  }
  if (path === 'bosses' || path.startsWith('bosses/')) {
    const rawSec = path.slice(7) as BossesSection;
    return {
      tab: 'bosses',
      heroId: null,
      heroSubTab: 'advisor',
      openGrades: false,
      bossesSection: BOSSES_SECTIONS.has(rawSec) ? rawSec : 'bosses',
    };
  }
  if (path.startsWith('hero/')) {
    const [id, rawSub] = path.slice(5).split('/');
    if (hasHeroGuide(id)) {
      const sub = rawSub as HeroSubTab;
      return {
        tab: 'heroes',
        heroId: id,
        heroSubTab: HERO_SUB_TABS.has(sub) ? sub : 'advisor',
        openGrades: false,
        bossesSection: 'bosses',
      };
    }
  }
  return { tab: 'heroes', heroId: null, heroSubTab: 'advisor', openGrades: false, bossesSection: 'bosses' };
}

function writeHashRoute(route: {
  tab: AppTab;
  heroId: string | null;
  heroSubTab?: HeroSubTab;
  openGrades?: boolean;
  bossesSection?: BossesSection;
}) {
  let target: string;
  if (route.tab === 'heroes' && route.heroId) {
    target =
      route.heroSubTab && route.heroSubTab !== 'advisor'
        ? `#/hero/${route.heroId}/${route.heroSubTab}`
        : `#/hero/${route.heroId}`;
  } else if (route.tab === 'heroes') {
    target = '#/heroes';
  } else if (route.tab === 'items') {
    target = route.openGrades ? '#/items/grades' : '#/items';
  } else {
    target =
      route.bossesSection && route.bossesSection !== 'bosses'
        ? `#/bosses/${route.bossesSection}`
        : '#/bosses';
  }
  if (window.location.hash !== target) {
    window.location.hash = target;
  }
}

export function App() {
  const [theme, setTheme] = usePersistentState<ThemeMode>('bb_theme_v1', 'carnival');
  const [fontPreset, setFontPreset] = usePersistentState<FontPreset>('bb_font_v3', 'hybrid');
  const [showHints, setShowHints] = usePersistentState<boolean>('bb_hints_v1', true);
  const [completedHeroes, setCompletedHeroes] = usePersistentState<string[]>('bb_completed_heroes_v1', []);
  const [runByHero, setRunByHero] = usePersistentState<Record<string, RunLoadout>>('bb_runs_v1', {});

  const initialRoute = parseHashRoute();
  const [activeTab, setActiveTab] = useState<AppTab>(initialRoute.tab);
  const [selectedHeroId, setSelectedHeroId] = useState<string | null>(initialRoute.heroId);
  const [heroSubTab, setHeroSubTab] = useState<HeroSubTab>(initialRoute.heroSubTab);
  const [openGrades, setOpenGrades] = useState<boolean>(initialRoute.openGrades);
  const [bossesSection, setBossesSection] = useState<BossesSection>(initialRoute.bossesSection);
  const [returnHeroId, setReturnHeroId] = useState<string | null>(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [shuffleOpen, setShuffleOpen] = useState(false);
  const [hotkeysOpen, setHotkeysOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState<Wave1HeroGuide | null>(null);
  const [guideLoading, setGuideLoading] = useState(false);
  const wakeLock = useWakeLock();

  const lastViewKeyRef = useRef<string>(`${initialRoute.tab}:${initialRoute.heroId ?? ''}`);

  useEffect(() => {
    let cancelled = false;
    if (!selectedHeroId || !hasHeroGuide(selectedHeroId)) {
      setSelectedGuide(null);
      setGuideLoading(false);
      return;
    }
    setGuideLoading(true);
    loadHeroGuide(selectedHeroId).then((guide) => {
      if (!cancelled) {
        setSelectedGuide(guide);
        setGuideLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selectedHeroId]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', fontPreset);
  }, [fontPreset]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute();
      const nextViewKey = `${next.tab}:${next.heroId ?? ''}`;
      setActiveTab(next.tab);
      setSelectedHeroId(next.heroId);
      setHeroSubTab(next.heroSubTab);
      setOpenGrades(next.openGrades);
      setBossesSection(next.bossesSection);
      if (nextViewKey !== lastViewKeyRef.current) {
        lastViewKeyRef.current = nextViewKey;
        if (next.tab !== 'bosses') {
          setReturnHeroId(null);
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleCompleted = useCallback(
    (heroId: string) => {
      setCompletedHeroes((prev) =>
        prev.includes(heroId) ? prev.filter((id) => id !== heroId) : [...prev, heroId]
      );
    },
    [setCompletedHeroes]
  );

  const openHero = useCallback((heroId: string, subTab: HeroSubTab = 'advisor') => {
    lastViewKeyRef.current = `heroes:${heroId}`;
    setReturnHeroId(null);
    setSelectedHeroId(heroId);
    setActiveTab('heroes');
    setHeroSubTab(subTab);
    setOpenGrades(false);
    writeHashRoute({ tab: 'heroes', heroId, heroSubTab: subTab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectTab = useCallback((tab: AppTab) => {
    lastViewKeyRef.current = `${tab}:`;
    setReturnHeroId(null);
    setActiveTab(tab);
    setSelectedHeroId(null);
    setHeroSubTab('advisor');
    setOpenGrades(false);
    setBossesSection('bosses');
    writeHashRoute({ tab, heroId: null, openGrades: false, bossesSection: 'bosses' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleChangeHeroSubTab = useCallback(
    (sub: HeroSubTab) => {
      setHeroSubTab(sub);
      if (selectedHeroId) {
        writeHashRoute({ tab: 'heroes', heroId: selectedHeroId, heroSubTab: sub });
      }
    },
    [selectedHeroId]
  );

  const handleOpenGrades = useCallback(() => {
    lastViewKeyRef.current = 'items:';
    setReturnHeroId(null);
    setActiveTab('items');
    setSelectedHeroId(null);
    setOpenGrades(true);
    writeHashRoute({ tab: 'items', heroId: null, openGrades: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenBossesFromHero = useCallback(() => {
    if (!selectedHeroId) return;
    lastViewKeyRef.current = 'bosses:';
    setReturnHeroId(selectedHeroId);
    setActiveTab('bosses');
    setSelectedHeroId(null);
    setBossesSection('bosses');
    setOpenGrades(false);
    writeHashRoute({ tab: 'bosses', heroId: null, bossesSection: 'bosses' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [selectedHeroId]);

  const handleChangeBossesSection = useCallback((section: BossesSection) => {
    setBossesSection(section);
    writeHashRoute({ tab: 'bosses', heroId: null, bossesSection: section });
  }, []);

  useHotkeys([
    {
      code: 'KeyN',
      shift: false,
      handler: (e) => {
        e.preventDefault();
        setShuffleOpen((v) => !v);
      },
    },
    {
      code: 'KeyH',
      shift: false,
      handler: (e) => {
        e.preventDefault();
        setTheme((t) => (t === 'esports' ? 'carnival' : 'esports'));
      },
    },
    {
      key: '?',
      handler: (e) => {
        e.preventDefault();
        setHotkeysOpen((v) => !v);
      },
    },
    {
      code: 'Slash',
      shift: true,
      handler: (e) => {
        if (e.defaultPrevented) return;
        e.preventDefault();
        setHotkeysOpen((v) => !v);
      },
    },
    {
      code: 'Slash',
      shift: false,
      handler: (e) => {
        if (focusVisibleSearchInput()) {
          e.preventDefault();
        }
      },
    },
    {
      key: 'Escape',
      allowInInput: true,
      handler: () => {
        if (hotkeysOpen) {
          setHotkeysOpen(false);
        }
      },
    },
  ]);

  const selectedHero = selectedHeroId ? HEROES.find((h) => h.id === selectedHeroId) ?? null : null;
  const activeGuide = selectedGuide && selectedGuide.heroId === selectedHeroId ? selectedGuide : null;
  const returnHeroObj = returnHeroId ? HEROES.find((h) => h.id === returnHeroId) ?? null : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        theme={theme}
        onChangeTheme={setTheme}
        fontPreset={fontPreset}
        onToggleFont={() =>
          setFontPreset((f) => (f === 'hybrid' ? 'dota' : f === 'dota' ? 'classic' : 'hybrid'))
        }
        showHints={showHints}
        onToggleHints={() => setShowHints((v) => !v)}
        activeTab={activeTab}
        showDensityToggle={activeTab === 'heroes' && Boolean(selectedHeroId)}
        onSelectTab={handleSelectTab}
        onGoHome={() => handleSelectTab('heroes')}
        onOpenSources={() => setSourcesOpen(true)}
        onOpenHotkeys={() => setHotkeysOpen(true)}
        onOpenShuffle={() => setShuffleOpen(true)}
        wakeLockSupported={wakeLock.supported}
        wakeLockActive={wakeLock.active}
        onToggleWakeLock={() => {
          void wakeLock.toggle();
        }}
      />

      <main
        className={`max-w-[1440px] w-full mx-auto px-3 sm:px-4 ${theme === 'esports' ? 'py-2 sm:py-2.5' : 'py-3 sm:py-4'} pb-14 flex-1`}
      >
        {activeTab === 'heroes' && selectedHero && activeGuide ? (
          <HeroAdvisor
            key={selectedHero.id}
            hero={selectedHero}
            guide={activeGuide}
            theme={theme}
            showHints={showHints}
            loadout={normalizeLoadout(runByHero[selectedHero.id])}
            isCompleted={completedHeroes.includes(selectedHero.id)}
            activeSubTab={heroSubTab}
            onChangeSubTab={handleChangeHeroSubTab}
            onToggleCompleted={() => toggleCompleted(selectedHero.id)}
            onUpdateLoadout={(next) =>
              setRunByHero((prev) => ({
                ...prev,
                [selectedHero.id]: next,
              }))
            }
            onBack={() => handleSelectTab('heroes')}
            onSwitchHero={(id) => openHero(id, 'advisor')}
            onOpenBosses={handleOpenBossesFromHero}
            onOpenGrades={handleOpenGrades}
          />
        ) : activeTab === 'heroes' && selectedHero && guideLoading ? (
          <div className="t-card p-8 text-center space-y-2">
            <div className="theme-heading text-lg font-bold" style={{ color: 'var(--text-main)' }}>
              Загружаем гайд: {selectedHero.name}…
            </div>
          </div>
        ) : activeTab === 'heroes' ? (
          <HeroGrid
            heroes={HEROES}
            theme={theme}
            showHints={showHints}
            completedIds={completedHeroes}
            onToggleCompleted={toggleCompleted}
            onReplaceCompleted={setCompletedHeroes}
            onOpenHero={(id) => openHero(id, 'advisor')}
          />
        ) : activeTab === 'items' ? (
          <ItemsCatalog showHints={showHints} openGradesInitially={openGrades} />
        ) : (
          <BossesRounds
            showHints={showHints}
            initialSection={bossesSection}
            onChangeSection={handleChangeBossesSection}
            returnHero={returnHeroObj ? { id: returnHeroObj.id, name: returnHeroObj.name } : null}
            onReturnToHero={(heroId) => openHero(heroId, heroSubTab)}
          />
        )}
      </main>

      {sourcesOpen && <DataSourcesModal onClose={() => setSourcesOpen(false)} />}
      <HotkeysModal open={hotkeysOpen} onClose={() => setHotkeysOpen(false)} />
      {shuffleOpen && (
        <Suspense fallback={null}>
          <ShuffleHelperModal open={shuffleOpen} onClose={() => setShuffleOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}
export default App;
