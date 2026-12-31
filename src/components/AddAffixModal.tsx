import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpCircle, Check, Flame, Gift, Plus, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import { CURSED_AFFIXES, NPC_AFFIXES } from '../data/guests';
import type { CursedAffixId, HeroAffix } from '../types/game';
import { matchDotaQuery } from '../utils/search';
import { EntityIcon } from './SouvenirCard';

export interface AddAffixModalProps {
  open: boolean;
  heroName: string;
  allAffixes: HeroAffix[];
  onAddRegularAffix: (affixId: string, level: number) => void;
  onAddCursedAffix: (cursedId: CursedAffixId) => void;
  onAddAncientAffix: (npcId: string) => void;
  onClose: () => void;
}

type CategoryFilter = 'all' | 'abilities' | 'souvenirs' | 'cursed' | 'ancient';

const SHOP_LEVELS = [1, 2, 3, 4] as const;

function getAllowedShopLevels(af: HeroAffix): number[] {
  const minG = af.minGrade ?? 1;
  const levels: number[] = [];
  for (const lv of SHOP_LEVELS) {
    if (lv < minG) continue;
    const hasValue =
      af.stats && af.stats.length > 0
        ? af.stats.some((st) => {
            const v = st.values[lv - 1];
            return Boolean(v && v.trim() !== '' && v.trim() !== '—');
          })
        : Boolean(
            af.values[lv - 1] &&
              af.values[lv - 1].trim() !== '' &&
              af.values[lv - 1].trim() !== '—'
          );
    if (hasValue) levels.push(lv);
  }
  return levels;
}

function getAffixMaxLv(af: Pick<HeroAffix, 'maxGrade' | 'level4Cap'>): number {
  return af.maxGrade ?? (af.level4Cap ? 4 : 7);
}

export function AddAffixModal({
  open,
  heroName,
  allAffixes,
  onAddRegularAffix,
  onAddCursedAffix,
  onAddAncientAffix,
  onClose,
}: AddAffixModalProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [addedFeedback, setAddedFeedback] = useState<{
    key: string;
    label: string;
    count: number;
  } | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setSearch('');
    setCategory('all');
    setAddedFeedback(null);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const triggerFeedback = (key: string, label: string) => {
    setAddedFeedback((prev) => ({
      key,
      label,
      count: prev && prev.key === key ? prev.count + 1 : 1,
    }));
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setAddedFeedback(null);
    }, 2400);
  };

  const filteredAbilities = useMemo(
    () =>
      allAffixes.filter(
        (af) =>
          af.sourceKind !== 'souvenir' &&
          matchDotaQuery(
            search,
            af.abilityName,
            af.stat,
            'способность',
            af.requiresShard ? 'shard шард' : '',
            af.requiresScepter ? 'scepter скипетр аганим' : '',
            af.isInnate ? 'врожденная innate' : ''
          )
      ),
    [allAffixes, search]
  );

  const filteredSouvenirs = useMemo(
    () =>
      allAffixes.filter(
        (af) =>
          af.sourceKind === 'souvenir' &&
          matchDotaQuery(
            search,
            af.abilityName,
            af.stat,
            af.souvenirName,
            'сувенир',
            af.requiresShard ? 'shard шард' : '',
            af.requiresScepter ? 'scepter скипетр аганим' : '',
            af.isInnate ? 'врожденная innate' : ''
          )
      ),
    [allAffixes, search]
  );

  const filteredCursed = useMemo(
    () =>
      CURSED_AFFIXES.filter((c) =>
        matchDotaQuery(search, c.unitName, c.stat, c.shortLabel, 'жуткая проклятая cursed')
      ),
    [search]
  );

  const filteredAncient = useMemo(
    () =>
      NPC_AFFIXES.filter((n) =>
        matchDotaQuery(
          search,
          n.source,
          n.name,
          n.shortName,
          n.stat,
          'древняя гость ancient npc',
          ...(n.tags ?? [])
        )
      ),
    [search]
  );

  if (!open) return null;

  const showAbilities = category === 'all' || category === 'abilities';
  const showSouvenirs = category === 'all' || category === 'souvenirs';
  const showCursed = category === 'all' || category === 'cursed';
  const showAncient = category === 'all' || category === 'ancient';

  const visibleAbilities = showAbilities ? filteredAbilities : [];
  const visibleSouvenirs = showSouvenirs ? filteredSouvenirs : [];
  const visibleCursed = showCursed ? filteredCursed : [];
  const visibleAncient = showAncient ? filteredAncient : [];
  const totalVisible =
    visibleAbilities.length +
    visibleSouvenirs.length +
    visibleCursed.length +
    visibleAncient.length;
  const totalAllFiltered =
    filteredAbilities.length +
    filteredSouvenirs.length +
    filteredCursed.length +
    filteredAncient.length;

  const categoryChips: Array<{ id: CategoryFilter; label: string; count: number }> = [
    { id: 'all', label: 'Все', count: totalAllFiltered },
    { id: 'abilities', label: 'Способности', count: filteredAbilities.length },
    { id: 'souvenirs', label: 'Сувениры', count: filteredSouvenirs.length },
    { id: 'cursed', label: 'Жуткие', count: filteredCursed.length },
    { id: 'ancient', label: 'Древние', count: filteredAncient.length },
  ];

  const renderHeroAffixCard = (af: HeroAffix) => {
    const isSouv = af.sourceKind === 'souvenir';
    const maxLv = getAffixMaxLv(af);
    const isLevel4Cap = maxLv === 4;
    const allowedLevels = getAllowedShopLevels(af);
    const isJustAdded = addedFeedback?.key === `reg:${af.id}`;

    return (
      <div
        key={af.id}
        className="t-panel p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition"
        style={{
          borderColor: isJustAdded
            ? 'var(--ok)'
            : isSouv
              ? 'rgba(244, 190, 79, 0.58)'
              : 'var(--border-subtle)',
          background: isJustAdded ? 'var(--ok-soft)' : 'var(--surface-elevated)',
        }}
      >
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <EntityIcon
            src={af.abilityImg}
            alt={af.abilityName}
            fallbackIcon={isSouv ? 'gift' : 'sparkles'}
            className="w-9 h-9 object-cover rounded border shrink-0"
            style={{
              borderColor: isSouv ? 'var(--accent)' : 'var(--border-subtle)',
            }}
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="text-[13px] font-bold leading-snug flex flex-wrap items-center gap-1.5">
              {isSouv && (
                <span
                  className="px-1.5 py-0.5 rounded font-extrabold text-xs leading-none"
                  style={{
                    background: 'var(--accent-soft)',
                    border: '1px solid rgba(244, 190, 79, 0.45)',
                    color: 'var(--accent)',
                  }}
                >
                  СУВЕНИР
                </span>
              )}
              <span style={{ color: 'var(--accent)' }}>{af.abilityName}</span>
              <span style={{ color: 'var(--text-main)' }}>— {af.stat}</span>
            </div>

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
                      background: 'var(--bg-page)',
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
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 shrink-0">
          {allowedLevels.map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                onAddRegularAffix(af.id, lv);
                triggerFeedback(`reg:${af.id}`, `${af.abilityName} — ${af.stat} (Ур.${lv})`);
              }}
              title={`Добавить ${af.abilityName} (Ур.${lv})`}
              className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] px-2 text-xs rounded font-mono font-bold cursor-pointer transition border hover:opacity-90"
              style={{
                background: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              +{lv}
            </button>
          ))}

          {maxLv >= 5 && (
            <button
              type="button"
              onClick={() => {
                onAddRegularAffix(af.id, 5);
                triggerFeedback(`reg:${af.id}`, `${af.abilityName} — ${af.stat} (Ур.5)`);
              }}
              title={`Добавить ${af.abilityName} (Ур.5, Улучшалка)`}
              className="min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] px-2 text-xs rounded font-mono font-bold cursor-pointer transition border inline-flex items-center justify-center gap-1 hover:opacity-90"
              style={{
                background: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent)',
              }}
            >
              <ArrowUpCircle className="w-3 h-3 shrink-0" />
              <span>+5</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(5px)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Добавить примочку — ${heroName}`}
        className="t-card t-card-featured max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--surface-elevated)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Plus className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0">
              <h2 className="theme-heading text-lg font-bold m-0 truncate">
                Добавить примочку — {heroName}
              </h2>
              <p className="text-[13px] m-0 leading-snug" style={{ color: 'var(--text-muted)' }}>
                Поиск по способностям, сувенирам, жутким и древним примочкам.
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] sm:min-w-[40px] sm:min-h-[40px] t-pill flex items-center justify-center cursor-pointer border-0 shrink-0"
            style={{ background: 'var(--bg-page)', color: 'var(--text-main)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search + Category Filter Bar (sticky inside modal) */}
        <div
          className="px-4 pt-3 pb-2.5 border-b space-y-2.5 shrink-0"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--surface)' }}
        >
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              id="add-affix-search"
              name="addAffixSearch"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск примочки по способности, стату или источнику..."
              aria-label="Поиск примочки"
              className="w-full min-h-[44px] pl-9 pr-12 sm:pr-11 py-2 text-[15px] t-pill focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              style={{
                background: 'var(--bg-page)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
            {search && (
              <button
                type="button"
                aria-label="Очистить поиск"
                onClick={() => setSearch('')}
                className="absolute right-0.5 sm:right-1 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                style={{ background: 'var(--surface-elevated)', color: 'var(--text-main)' }}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Категории примочек">
            {categoryChips.map((chip) => {
              const active = category === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(chip.id)}
                  className="min-h-[44px] sm:min-h-[36px] px-3 py-1 text-[13px] font-bold t-pill cursor-pointer border transition inline-flex items-center gap-1.5"
                  style={
                    active
                      ? {
                          background: 'var(--accent)',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent-text)',
                        }
                      : {
                          background: 'var(--bg-page)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-main)',
                        }
                  }
                >
                  <span>{chip.label}</span>
                  <span
                    className="text-xs font-mono px-1.5 py-0.5 rounded leading-none"
                    style={
                      active
                        ? { background: 'rgba(0,0,0,0.2)', color: 'var(--accent-text)' }
                        : { background: 'var(--surface-elevated)', color: 'var(--text-muted)' }
                    }
                  >
                    {chip.count}
                  </span>
                </button>
              );
            })}
          </div>

          {addedFeedback && (
            <div
              role="status"
              aria-live="polite"
              className="px-3 py-2 rounded-lg border text-[13px] font-bold flex items-center justify-between gap-2"
              style={{
                background: 'var(--ok-soft)',
                borderColor: 'var(--ok)',
                color: 'var(--ok)',
              }}
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <Check className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  Добавлено: {addedFeedback.label}
                  {addedFeedback.count > 1 ? ` (×${addedFeedback.count})` : ''}
                </span>
              </span>
            </div>
          )}
        </div>

        {/* Scrollable List */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {totalVisible === 0 ? (
            <div className="t-panel p-5 text-center space-y-2.5">
              <div className="text-[15px] font-bold" style={{ color: 'var(--text-main)' }}>
                {search ? `По запросу «${search}» ничего не найдено` : 'Нет доступных примочек'}
              </div>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="px-3.5 py-2 min-h-[44px] sm:min-h-[38px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1.5"
                  style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Сбросить поиск</span>
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Hero Ability Affixes */}
              {visibleAbilities.length > 0 && (
                <section className="space-y-2" aria-label="Способности">
                  <h3
                    className="text-xs font-bold uppercase tracking-wider m-0"
                    style={{ color: 'var(--text-main)' }}
                  >
                    Способности ({visibleAbilities.length})
                  </h3>
                  <div className="space-y-2">
                    {visibleAbilities.map(renderHeroAffixCard)}
                  </div>
                </section>
              )}

              {/* Souvenir Affixes */}
              {visibleSouvenirs.length > 0 && (
                <section className="space-y-2" aria-label="Сувениры">
                  <h3
                    className="text-xs font-bold uppercase tracking-wider m-0 flex items-center gap-1.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Gift className="w-3.5 h-3.5" />
                    <span>Сувениры ({visibleSouvenirs.length})</span>
                  </h3>
                  <div className="space-y-2">
                    {visibleSouvenirs.map(renderHeroAffixCard)}
                  </div>
                </section>
              )}

              {/* Cursed Affixes (standalone 1x only, NO level selector) */}
              {visibleCursed.length > 0 && (
                <section className="space-y-2" aria-label="Жуткие примочки">
                  <h3
                    className="text-xs font-bold uppercase tracking-wider m-0 flex items-center gap-1.5"
                    style={{ color: 'var(--danger)' }}
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Жуткие примочки ({visibleCursed.length})</span>
                  </h3>
                  <div className="space-y-1.5">
                    {visibleCursed.map((c) => {
                      const isJustAdded = addedFeedback?.key === `cursed:${c.id}`;
                      return (
                        <div
                          key={c.id}
                          className="t-panel p-2.5 flex items-center justify-between gap-2.5 transition"
                          style={{
                            borderColor: isJustAdded ? 'var(--ok)' : 'var(--danger)',
                            background: isJustAdded
                              ? 'var(--ok-soft)'
                              : 'var(--surface-elevated)',
                          }}
                        >
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className="text-xs font-extrabold px-1.5 py-0.5 rounded leading-none"
                                style={{
                                  background: 'var(--danger-soft)',
                                  color: 'var(--danger)',
                                }}
                              >
                                Жуткая
                              </span>
                              <span
                                className="text-[13px] font-bold"
                                style={{ color: 'var(--text-main)' }}
                              >
                                {c.unitName}
                              </span>
                            </div>
                            <div className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                              {c.stat}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onAddCursedAffix(c.id);
                              triggerFeedback(`cursed:${c.id}`, `${c.unitName} (${c.stat})`);
                            }}
                            className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 text-[13px] font-bold t-pill cursor-pointer border inline-flex items-center gap-1 shrink-0 transition hover:opacity-90"
                            style={{
                              background: 'var(--danger-soft)',
                              borderColor: 'var(--danger)',
                              color: 'var(--danger)',
                            }}
                          >
                            <Plus className="w-3.5 h-3.5 shrink-0" />
                            <span>Добавить</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Ancient (Guest) Affixes */}
              {visibleAncient.length > 0 && (
                <section className="space-y-2" aria-label="Древние примочки">
                  <h3
                    className="text-xs font-bold uppercase tracking-wider m-0 flex items-center gap-1.5"
                    style={{ color: 'var(--accent)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Древние примочки ({visibleAncient.length})</span>
                  </h3>
                  <div className="space-y-1.5">
                    {visibleAncient.map((n) => {
                      const isJustAdded = addedFeedback?.key === `ancient:${n.id}`;
                      return (
                        <div
                          key={n.id}
                          className="t-panel p-2.5 flex items-center justify-between gap-2.5 transition"
                          style={{
                            borderColor: isJustAdded
                              ? 'var(--ok)'
                              : 'var(--border-strong)',
                            background: isJustAdded
                              ? 'var(--ok-soft)'
                              : 'var(--surface-elevated)',
                          }}
                        >
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className="text-xs font-extrabold px-1.5 py-0.5 rounded leading-none"
                                style={{
                                  background: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                }}
                              >
                                Древняя
                              </span>
                              <span
                                className="text-xs font-semibold px-1.5 py-0.5 rounded leading-none"
                                style={{
                                  background: 'var(--bg-page)',
                                  border: '1px solid var(--border-subtle)',
                                  color: 'var(--text-muted)',
                                }}
                              >
                                {n.source}
                              </span>
                              <span
                                className="text-[13px] font-bold"
                                style={{ color: 'var(--text-main)' }}
                              >
                                {n.name}
                              </span>
                            </div>
                            <div className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                              {n.stat}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              onAddAncientAffix(n.id);
                              triggerFeedback(`ancient:${n.id}`, `${n.source}: ${n.name}`);
                            }}
                            className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 text-[13px] font-bold t-pill cursor-pointer border inline-flex items-center gap-1 shrink-0 transition hover:opacity-90"
                            style={{
                              background: 'var(--accent-soft)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--accent)',
                            }}
                          >
                            <Plus className="w-3.5 h-3.5 shrink-0" />
                            <span>Добавить</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-4 py-2.5 border-t flex items-center justify-end gap-2 shrink-0"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--surface-elevated)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] sm:min-h-[38px] px-4 py-1.5 text-[13px] font-bold t-pill cursor-pointer border-0"
            style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            Готово
          </button>
        </div>
      </div>
    </div>
  );
}
