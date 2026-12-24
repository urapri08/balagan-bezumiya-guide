import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Crown,
  Download,
  Link2,
  RotateCcw,
  Search,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { HeroEntry, HeroRole, HeroTier, ThemeMode } from '../types/game';

interface HeroGridProps {
  heroes: HeroEntry[];
  theme: ThemeMode;
  showHints: boolean;
  completedIds: string[];
  onToggleCompleted: (heroId: string) => void;
  onReplaceCompleted: (ids: string[]) => void;
  onOpenHero: (heroId: string) => void;
}

function parseDoneFromHash(validIds: Set<string>): string[] | null {
  const hash = window.location.hash;
  const qIdx = hash.indexOf('?');
  if (qIdx === -1) return null;
  const params = new URLSearchParams(hash.slice(qIdx + 1));
  if (!params.has('done')) return null;
  const raw = params.get('done') ?? '';
  const ids = raw
    .split(',')
    .map((s) => s.trim())
    .filter((id) => validIds.has(id));
  const clean = [...new Set(ids)];
  return clean.length > 0 ? clean : null;
}

function stripDoneFromHash() {
  const hash = window.location.hash;
  const qIdx = hash.indexOf('?');
  if (qIdx === -1) return;
  const base = hash.slice(0, qIdx) || '#/heroes';
  const params = new URLSearchParams(hash.slice(qIdx + 1));
  params.delete('done');
  const rest = params.toString();
  const next = rest ? `${base}?${rest}` : base;
  window.history.replaceState(null, '', next);
}

export function HeroGrid({
  heroes,
  theme,
  showHints,
  completedIds,
  onToggleCompleted,
  onReplaceCompleted,
  onOpenHero,
}: HeroGridProps) {
  const [search, setSearch] = useState('');
  const [tier, setTier] = useState<'ALL' | HeroTier>('ALL');
  const [role, setRole] = useState<'ALL' | HeroRole>('ALL');
  const [unlock, setUnlock] = useState<'ALL' | 'FREE' | 'PAID'>('ALL');
  const [completionFilter, setCompletionFilter] = useState<'ALL' | 'DONE' | 'TODO'>('ALL');
  const [filtersOpenMobile, setFiltersOpenMobile] = useState(false);
  const [syncOpen, setSyncOpen] = useState(false);
  const [shareUrlFallback, setShareUrlFallback] = useState<string | null>(null);
  const [importText, setImportText] = useState('');
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [pendingLinkIds, setPendingLinkIds] = useState<string[] | null>(null);

  const searchRef = useRef<HTMLInputElement>(null);
  const validHeroIds = useMemo(() => new Set(heroes.map((h) => h.id)), [heroes]);
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);
  const isEsports = theme === 'esports';

  // Проверяем URL-параметр ?done=id1,id2 при загрузке и изменении hash
  useEffect(() => {
    const checkHash = () => {
      const found = parseDoneFromHash(validHeroIds);
      if (found) setPendingLinkIds(found);
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [validHeroIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape' && document.activeElement === searchRef.current) {
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasActiveFilters =
    search.trim().length > 0 ||
    tier !== 'ALL' ||
    role !== 'ALL' ||
    unlock !== 'ALL' ||
    completionFilter !== 'ALL';

  const resetFilters = () => {
    setSearch('');
    setTier('ALL');
    setRole('ALL');
    setUnlock('ALL');
    setCompletionFilter('ALL');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return heroes.filter((h) => {
      if (tier !== 'ALL' && h.tier !== tier) return false;
      if (role !== 'ALL' && h.role !== role) return false;
      if (unlock === 'FREE' && h.cost !== 0) return false;
      if (unlock === 'PAID' && h.cost === 0) return false;
      if (completionFilter === 'DONE' && !completedSet.has(h.id)) return false;
      if (completionFilter === 'TODO' && completedSet.has(h.id)) return false;
      if (q) {
        const hay = `${h.name} ${h.aliases.join(' ')} ${h.role} ${h.attr}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [heroes, search, tier, role, unlock, completionFilter, completedSet]);

  const readyHeroes = useMemo(() => filtered.filter((h) => h.wave1Ready), [filtered]);
  const rosterHeroes = useMemo(() => filtered.filter((h) => !h.wave1Ready), [filtered]);

  const allHeroesReady = useMemo(() => heroes.every((h) => h.wave1Ready), [heroes]);

  const progressPct = Math.round((completedIds.length / heroes.length) * 100);

  const shareUrl = useMemo(() => {
    const base = `${window.location.origin}${window.location.pathname}`;
    return completedIds.length > 0
      ? `${base}#/heroes?done=${completedIds.join(',')}`
      : `${base}#/heroes`;
  }, [completedIds]);

  const handleCopyLink = async () => {
    if (completedIds.length === 0) {
      setSyncNotice('Сначала отметьте хотя бы одного героя для ссылки.');
      return;
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareUrlFallback(null);
      setSyncNotice('Ссылка с отметками скопирована в буфер обмена!');
    } catch {
      setShareUrlFallback(shareUrl);
      setSyncNotice('Скопируйте ссылку из поля ниже.');
    }
  };

  const handleAcceptLinkImport = () => {
    if (!pendingLinkIds) return;
    onReplaceCompleted(pendingLinkIds);
    setPendingLinkIds(null);
    stripDoneFromHash();
    setSyncNotice(`Импортировано отметок из ссылки: ${pendingLinkIds.length} из ${heroes.length}`);
    setSyncOpen(true);
  };

  const handleDismissLinkImport = () => {
    setPendingLinkIds(null);
    stripDoneFromHash();
  };

  const handleCopyJson = async () => {
    const code = JSON.stringify(completedIds);
    try {
      await navigator.clipboard.writeText(code);
      setSyncNotice('JSON-код прогресса скопирован!');
    } catch {
      setImportText(code);
      setSyncNotice('Скопируйте JSON-код из поля ниже.');
    }
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(importText.trim());
      if (!Array.isArray(parsed)) throw new Error('Неверный формат');
      const clean = [...new Set(parsed.filter((id): id is string => typeof id === 'string' && validHeroIds.has(id)))];
      onReplaceCompleted(clean);
      setSyncNotice(`Загружено побед: ${clean.length} из ${heroes.length}`);
      setImportText('');
    } catch {
      setSyncNotice('Не удалось прочитать JSON — вставьте массив, полученный при экспорте.');
    }
  };

  const renderReadyCard = (h: HeroEntry) => {
    const isDone = completedSet.has(h.id);

    return (
      <div
        key={h.id}
        onClick={() => onOpenHero(h.id)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          // Не перехватываем Enter/Space, нажатые на вложенной кнопке победы
          if (e.target !== e.currentTarget) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenHero(h.id);
          }
        }}
        className="hero-tile cursor-pointer flex flex-col relative text-left"
        style={{
          borderColor: 'var(--accent)',
          boxShadow: '0 0 0 1px var(--accent), 0 8px 22px rgba(0,0,0,0.42)',
        }}
      >
        {isEsports ? (
          <>
            <div className="relative aspect-[16/9] w-full bg-black">
              <img src={h.img} alt={h.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              <span
                className={`tier-${h.tier} absolute top-1.5 left-1.5 text-xs font-extrabold px-1.5 py-0.5 leading-none rounded`}
              >
                {h.tier}
              </span>
              {h.inProgress && (
                <span
                  className="absolute bottom-1.5 left-1.5 text-xs font-bold px-1.5 py-0.5 leading-none rounded border"
                  title="Гайд уже работает по сборке 7041 и находится на доработке"
                  style={{
                    background: 'rgba(18, 13, 6, 0.88)',
                    borderColor: 'var(--warn)',
                    color: 'var(--warn)',
                  }}
                >
                  На доработке
                </span>
              )}
              <button
                type="button"
                aria-label={isDone ? `Снять отметку победы для ${h.name}` : `Отметить победу на ${h.name}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleCompleted(h.id);
                }}
                title={isDone ? 'Пройден на Короле кукол' : 'Отметить как пройденного'}
                className="absolute top-0.5 right-0.5 w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center cursor-pointer border-0 bg-transparent"
              >
                <span
                  className="w-6 h-6 rounded flex items-center justify-center border"
                  style={{
                    background: isDone ? 'var(--ok)' : 'rgba(8,11,17,0.82)',
                    borderColor: isDone ? 'var(--ok)' : 'rgba(255,255,255,0.34)',
                    color: isDone ? '#02150d' : '#e2e8f0',
                  }}
                >
                  <Check className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
            <div className="p-2 space-y-0.5">
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold text-[13px] truncate">{h.name}</span>
                <span
                  className="text-xs shrink-0 font-mono"
                  title={h.cost === 0 ? 'Бесплатный герой' : 'Открывается за 100 шестерёнок'}
                  style={{ color: h.cost === 0 ? 'var(--ok)' : 'var(--text-muted)' }}
                >
                  {h.cost === 0 ? '0 ⚙' : '100 ⚙'}
                </span>
              </div>
              <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                {h.role}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="relative h-28 sm:h-32 w-full bg-black">
              <img src={h.img} alt={h.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, rgba(15,15,19,0.08) 10%, rgba(22,21,27,0.96) 100%)',
                }}
              />
              <div className="absolute top-2 left-2 flex items-center gap-1.5">
                <span className={`tier-${h.tier} text-xs font-extrabold px-2 py-0.5 rounded-md shadow`}>
                  {h.tier}-тир
                </span>
                {h.inProgress && (
                  <span
                    className="text-xs font-bold px-2 py-0.5 t-pill border shadow"
                    title="Гайд уже работает по сборке 7041 и находится на доработке"
                    style={{
                      background: 'rgba(18, 13, 6, 0.88)',
                      borderColor: 'var(--warn)',
                      color: 'var(--warn)',
                    }}
                  >
                    На доработке
                  </span>
                )}
              </div>

              <div className="absolute top-1 right-1 flex items-center gap-1">
                <span
                  className="text-xs font-semibold px-2 py-0.5 t-pill"
                  title={h.cost === 0 ? 'Бесплатный стартовый герой' : 'Открывается за 100 шестерёнок'}
                  style={{
                    background: 'rgba(15,15,19,0.85)',
                    color: h.cost === 0 ? 'var(--ok)' : '#e2d4ea',
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                >
                  {h.cost === 0 ? 'Бесплатно' : '100 шест.'}
                </span>
                <button
                  type="button"
                  aria-label={isDone ? `Снять отметку победы для ${h.name}` : `Отметить победу на ${h.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleCompleted(h.id);
                  }}
                  title={isDone ? 'Пройден на Короле кукол (снять отметку)' : 'Отметить победу для Baby Roshan'}
                  className="w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center cursor-pointer border-0 bg-transparent -mr-1"
                >
                  <span
                    className="w-7 h-7 t-pill flex items-center justify-center border transition"
                    style={{
                      background: isDone ? 'var(--ok)' : 'rgba(15,15,19,0.85)',
                      borderColor: isDone ? 'var(--ok)' : 'rgba(255,255,255,0.34)',
                      color: isDone ? '#02150d' : '#e2e8f0',
                    }}
                  >
                    <Check className="w-4 h-4" />
                  </span>
                </button>
              </div>

              <div className="absolute bottom-2 left-3 right-3">
                <div className="theme-heading font-bold text-base leading-tight text-white truncate">
                  {h.name}
                </div>
                <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                  {h.attr} • {h.role}
                </div>
              </div>
            </div>

            <div className="p-3 pt-2 flex-1 flex flex-col justify-between gap-2">
              <p className="text-[15px] m-0 leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                {h.shortNote}
              </p>

              <div
                className="text-[13px] font-extrabold px-3 py-2 min-h-[44px] sm:min-h-[36px] t-pill text-center flex items-center justify-center gap-1.5"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Открыть советник →</span>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  // Компактные приглушённые карточки-трекеры (без hover-подъёма и без модалки-заглушки!)
  const renderTrackerCard = (h: HeroEntry) => {
    const isDone = completedSet.has(h.id);

    return (
      <button
        key={h.id}
        type="button"
        onClick={() => onToggleCompleted(h.id)}
        aria-pressed={isDone}
        aria-label={isDone ? `Снять отметку победы для ${h.name}` : `Отметить победу на ${h.name}`}
        className="w-full text-left cursor-pointer flex items-center gap-2.5 p-2 min-h-[44px] sm:min-h-[36px] border opacity-85 hover:opacity-100 transition-opacity"
        style={{
          background: isDone ? 'var(--ok-soft)' : 'var(--surface)',
          borderColor: isDone ? 'var(--ok)' : 'var(--border-subtle)',
          borderRadius: 'var(--radius-sm)',
          color: 'var(--text-main)',
        }}
      >
        <div className="relative w-14 h-9 rounded overflow-hidden shrink-0 bg-black border" style={{ borderColor: 'var(--border-subtle)' }}>
          <img src={h.img} alt={h.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <span
            className={`tier-${h.tier} absolute top-0.5 left-0.5 text-xs font-extrabold px-1 leading-tight rounded`}
          >
            {h.tier}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-bold text-[13px] truncate" style={{ color: 'var(--text-main)' }}>
              {h.name}
            </span>
          </div>
          <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
            {h.role} • {h.cost === 0 ? '0 ⚙' : '100 ⚙'}
          </div>
        </div>

        <span
          className="px-2 py-1 min-h-[30px] text-xs font-bold t-pill border flex items-center gap-1 shrink-0 whitespace-nowrap"
          style={
            isDone
              ? {
                  background: 'var(--ok)',
                  borderColor: 'var(--ok)',
                  color: '#02150d',
                }
              : {
                  background: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }
          }
        >
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span className={isEsports ? 'hidden sm:inline' : ''}>
            {isDone ? 'Пройден' : 'Отметить'}
          </span>
        </span>
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* Banner when ?done=... is found in URL hash */}
      {pendingLinkIds && (
        <div
          className="t-card p-3 sm:p-3.5 flex flex-wrap items-center justify-between gap-2.5"
          style={{ borderColor: 'var(--ok)', background: 'var(--ok-soft)' }}
        >
          <div className="text-[15px] font-semibold flex items-center gap-2" style={{ color: 'var(--text-main)' }}>
            <Link2 className="w-4 h-4 shrink-0" style={{ color: 'var(--ok)' }} />
            <span>
              Найдены отметки из ссылки (<strong>{pendingLinkIds.length} шт.</strong>)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAcceptLinkImport}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer border-0"
              style={{ background: 'var(--ok)', color: '#02150d' }}
            >
              Импортировать
            </button>
            <button
              type="button"
              onClick={handleDismissLinkImport}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer border"
              style={{
                background: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              Отмена
            </button>
          </div>
        </div>
      )}

      {/* Compact Hero Intro + Baby Roshan Tracker */}
      <div className="t-card t-card-featured p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <h1 className="theme-heading text-lg sm:text-2xl font-bold m-0">
            Советник сборок «Балагана безумия»
          </h1>
          {showHints && (
            <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Выберите героя и отмечайте выпавшие сувениры — сайт подскажет лучшие предметы, примочки, прокачку и Улучшалку.
            </p>
          )}
        </div>

        {/* Compact Baby Roshan Progress Bar + URL Link Transfer */}
        <div className="t-panel px-3 py-2.5 lg:min-w-[320px] space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[13px]">
            <span
              className="font-bold flex items-center gap-1.5"
              style={{ color: 'var(--text-main)' }}
              title="Отмечайте галочкой героев, за которых победили финального босса на сложности «Король кукол» и выше (награда: Cosmic Chaos Baby Roshan)"
            >
              <Crown className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>Трекер Baby Roshan</span>
            </span>
            <div className="flex items-center gap-1.5">
              <strong className="font-mono" style={{ color: 'var(--accent)' }}>
                {completedIds.length}/{heroes.length}
              </strong>
              <button
                type="button"
                onClick={() => {
                  setSyncOpen((v) => !v);
                  setSyncNotice(null);
                  setShareUrlFallback(null);
                }}
                className="min-h-[36px] px-2 text-[13px] font-semibold underline bg-transparent border-0 cursor-pointer inline-flex items-center"
                style={{ color: 'var(--text-muted)' }}
              >
                {syncOpen ? 'Скрыть' : 'Перенос'}
              </button>
            </div>
          </div>

          <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'var(--bg-page)' }}>
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${progressPct}%`, background: 'var(--accent)' }}
            />
          </div>

          {syncOpen && (
            <div className="pt-2 border-t space-y-2 text-[13px]" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="px-2.5 py-1.5 min-h-[36px] font-bold t-pill cursor-pointer flex items-center gap-1.5 border"
                  style={{
                    background: 'var(--accent)',
                    borderColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>Скопировать ссылку</span>
                </button>
                <span style={{ color: 'var(--text-muted)' }}>откроется на телефоне или другом ПК</span>
              </div>

              {shareUrlFallback && (
                <input
                  type="text"
                  readOnly
                  value={shareUrlFallback}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full px-2.5 py-1.5 text-[13px] rounded outline-none font-mono"
                  style={{
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                />
              )}

              {syncNotice && (
                <div className="text-[13px] font-semibold flex items-center gap-1" style={{ color: 'var(--ok)' }}>
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>{syncNotice}</span>
                </div>
              )}

              <details className="pt-1">
                <summary
                  className="cursor-pointer font-semibold text-xs min-h-[36px] flex items-center select-none"
                  style={{ color: 'var(--text-muted)' }}
                >
                  JSON-фолбэк
                </summary>
                <div className="pt-1.5 space-y-1.5">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="px-2.5 py-1.5 min-h-[36px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
                    style={{
                      background: 'var(--bg-page)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Скопировать JSON</span>
                  </button>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={importText}
                      onChange={(e) => setImportText(e.target.value)}
                      placeholder='["legion_commander"]'
                      className="flex-1 min-w-0 px-2.5 py-1.5 text-[13px] rounded outline-none"
                      style={{
                        background: 'var(--bg-page)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-main)',
                      }}
                    />
                    <button
                      type="button"
                      onClick={handleImportJson}
                      className="px-2.5 py-1.5 min-h-[36px] font-bold t-pill cursor-pointer flex items-center gap-1 shrink-0 border"
                      style={{
                        background: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-main)',
                      }}
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Загрузить</span>
                    </button>
                  </div>
                </div>
              </details>
            </div>
          )}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="t-card p-3 space-y-2.5">
        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск героя (RU / EN)..."
              className="w-full min-h-[44px] sm:min-h-[40px] pl-9 pr-10 py-2 text-[15px] t-pill outline-none"
              style={{
                background: 'var(--bg-page)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
            {search ? (
              <button
                type="button"
                aria-label="Очистить поиск"
                onClick={() => setSearch('')}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                style={{ background: 'var(--surface-elevated)', color: 'var(--text-main)' }}
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd
                className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-xs px-1.5 py-0.5 rounded font-mono"
                style={{
                  background: 'var(--surface-elevated)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
              {(['ALL', 'S', 'A', 'B', 'C'] as const).map((t) => (
                <FilterChip key={t} active={tier === t} onClick={() => setTier(t)}>
                  {t === 'ALL' ? 'Все тиры' : `${t}-тир`}
                </FilterChip>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpenMobile((v) => !v)}
              className="sm:hidden px-2.5 py-2 min-h-[44px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border shrink-0"
              style={{
                background: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <span>Фильтры</span>
              {filtersOpenMobile ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div
          className={`${filtersOpenMobile ? 'flex' : 'hidden sm:flex'} flex-wrap items-center justify-between gap-2 pt-2 border-t`}
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                ['ALL', 'Все роли'],
                ['Танк', 'Танк'],
                ['Керри / Урон', 'Керри / Урон'],
                ['Поддержка / Лечение', 'Поддержка'],
                ['Маг / Урон по области', 'Маг / AoE'],
              ] as const
            ).map(([val, label]) => (
              <FilterChip key={val} active={role === val} onClick={() => setRole(val)}>
                {label}
              </FilterChip>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <FilterChip
              active={unlock === 'FREE'}
              onClick={() => setUnlock(unlock === 'FREE' ? 'ALL' : 'FREE')}
              title="9 бесплатных стартовых героев (включая Bex & Bogg)"
            >
              Бесплатные (9)
            </FilterChip>
            <FilterChip
              active={unlock === 'PAID'}
              onClick={() => setUnlock(unlock === 'PAID' ? 'ALL' : 'PAID')}
              title="22 героя по 100 шестерёнок каждый (2200 шестерёнок за всех)"
            >
              За 100 шест. (22)
            </FilterChip>
            <FilterChip
              active={completionFilter === 'TODO'}
              onClick={() => setCompletionFilter(completionFilter === 'TODO' ? 'ALL' : 'TODO')}
            >
              Осталось пройти
            </FilterChip>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
                style={{
                  background: 'var(--secondary-soft)',
                  borderColor: 'var(--secondary)',
                  color: 'var(--danger)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty Search / Filter State */}
      {filtered.length === 0 ? (
        <div className="t-card p-8 text-center space-y-3">
          <div className="theme-heading text-lg font-bold" style={{ color: 'var(--text-main)' }}>
            По текущим фильтрам герои не найдены
          </div>
          <p className="text-[15px] m-0" style={{ color: 'var(--text-muted)' }}>
            Попробуйте изменить поисковый запрос или сбросить активные фильтры тира и роли.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-2"
            style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Сбросить поиск и фильтры</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* SECTION 1: READY INTERACTIVE ADVISORS */}
          {readyHeroes.length > 0 && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <h2 className="theme-heading text-lg font-bold m-0">
                    {allHeroesReady
                      ? `Все герои (${readyHeroes.length})`
                      : `Интерактивные советники (${readyHeroes.length})`}
                  </h2>
                </div>
                {showHints && (
                  <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                    Полный разбор сувениров, примочек, прокачки и Улучшалки
                  </span>
                )}
              </div>

              <div
                className={
                  isEsports
                    ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 xl:grid-cols-6 gap-2.5'
                    : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5'
                }
              >
                {readyHeroes.map((h) => renderReadyCard(h))}
              </div>
            </section>
          )}

          {/* SECTION 2: COMPACT BABY ROSHAN TRACKER (26 HEROES — click immediately toggles completion) */}
          {rosterHeroes.length > 0 && (
            <section className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                <h2 className="theme-heading text-lg font-bold m-0" style={{ color: 'var(--text-muted)' }}>
                  Трекер Baby Roshan / гайд скоро ({rosterHeroes.length})
                </h2>
                {showHints && (
                  <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                    Нажмите на героя, чтобы сразу отметить победу
                  </span>
                )}
              </div>

              <div
                className={
                  isEsports
                    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2'
                    : 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5'
                }
              >
                {rosterHeroes.map((h) => renderTrackerCard(h))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  title,
  children,
}: {
  active: boolean;
  onClick: () => void;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer whitespace-nowrap transition"
      style={
        active
          ? {
              background: 'var(--accent)',
              color: 'var(--accent-text)',
              border: '1px solid var(--accent)',
            }
          : {
              background: 'var(--bg-page)',
              color: 'var(--text-muted)',
              border: '1px solid var(--border-subtle)',
            }
      }
    >
      {children}
    </button>
  );
}
