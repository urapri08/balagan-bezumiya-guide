import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, Check, RotateCcw, Search, Sparkles, Trophy, X } from 'lucide-react';
import {
  compareAffixChoices,
  getAllowedShopGrades,
  type AffixChoiceInput,
} from '../engine/advisor';
import { EntityIcon } from './SouvenirCard';
import type { HeroAffix, RunLoadout, Wave1HeroGuide } from '../types/game';
import { matchDotaQuery } from '../utils/search';

interface AffixChooserModalProps {
  heroName: string;
  guide: Wave1HeroGuide;
  loadout: RunLoadout;
  allAffixes: HeroAffix[];
  onPick: (affixId: string, level: number) => void;
  onClose: () => void;
}

function getValidShopGrades(af: HeroAffix): number[] {
  const allowed = getAllowedShopGrades(af);
  if (allowed.length > 0) return allowed;
  const minG = af.minGrade ?? 1;
  const fallback: number[] = [];
  for (let lv = minG; lv <= 4; lv++) {
    const val = af.values[lv - 1];
    if (val && val.trim() !== '' && val.trim() !== '—') {
      fallback.push(lv);
    }
  }
  return fallback.length > 0 ? fallback : [Math.min(4, Math.max(minG, 3))];
}

function getDefaultShopGrade(af: HeroAffix): number {
  const valid = getValidShopGrades(af);
  const preferred = Math.max(af.minGrade ?? 1, 3);
  if (valid.includes(preferred)) return preferred;
  const higher = valid.find((lv) => lv >= preferred);
  if (higher !== undefined) return higher;
  return valid[valid.length - 1];
}

export function AffixChooserModal({
  heroName,
  guide,
  loadout,
  allAffixes,
  onPick,
  onClose,
}: AffixChooserModalProps) {
  const [selected, setSelected] = useState<AffixChoiceInput[]>([]);
  const [search, setSearch] = useState('');
  const [limitHint, setLimitHint] = useState(false);

  const affixById = useMemo(
    () => new Map(allAffixes.map((af) => [af.id, af])),
    [allAffixes]
  );

  // Закрытие по Escape + блокировка скролла фона
  useEffect(() => {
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
  }, [onClose]);

  const filteredAffixes = useMemo(
    () =>
      allAffixes.filter((af) =>
        matchDotaQuery(search, af.abilityName, af.stat, af.souvenirName)
      ),
    [allAffixes, search]
  );

  const selectedIds = useMemo(
    () => new Set(selected.map((c) => c.affixId)),
    [selected]
  );

  const toggleAffix = (af: HeroAffix) => {
    setSelected((prev) => {
      if (prev.some((c) => c.affixId === af.id)) {
        setLimitHint(false);
        return prev.filter((c) => c.affixId !== af.id);
      }
      if (prev.length >= 3) {
        setLimitHint(true);
        return prev;
      }
      setLimitHint(false);
      return [...prev, { affixId: af.id, level: getDefaultShopGrade(af) }];
    });
  };

  const removeSlot = (affixId: string) => {
    setLimitHint(false);
    setSelected((prev) => prev.filter((c) => c.affixId !== affixId));
  };

  const setSlotLevel = (affixId: string, level: number) => {
    setSelected((prev) =>
      prev.map((c) => (c.affixId === affixId ? { ...c, level } : c))
    );
  };

  const verdict = useMemo(() => {
    if (selected.length < 2) return [];
    return compareAffixChoices(guide, loadout, selected);
  }, [guide, loadout, selected]);

  const winner = verdict[0] ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(5px)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Сравнить 3 примочки — ${heroName}`}
        className="t-card t-card-featured max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--surface-elevated)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Sparkles className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0">
              <h2 className="theme-heading text-lg font-bold m-0 truncate">
                Сравнить 3 примочки — {heroName}
              </h2>
              <p className="text-[13px] m-0 leading-snug" style={{ color: 'var(--text-muted)' }}>
                Выберите до 3 предложенных примочек и укажите их грейд (Ур.1–4).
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

        {/* Scrollable Content */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* 3-Slot Selected Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[0, 1, 2].map((slotIdx) => {
              const choice = selected[slotIdx];
              const af = choice ? affixById.get(choice.affixId) : undefined;
              const isWin = Boolean(winner && choice && winner.affixId === choice.affixId);
              const validGrades = af ? getValidShopGrades(af) : [];

              if (!choice || !af) {
                return (
                  <div
                    key={slotIdx}
                    className="t-panel p-2.5 flex items-center justify-center min-h-[76px] text-center text-[13px]"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      background: 'var(--bg-page)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Вариант {slotIdx + 1} — выберите ниже
                  </div>
                );
              }

              const isSouv = af.sourceKind === 'souvenir';

              return (
                <div
                  key={choice.affixId}
                  className="t-panel p-2.5 space-y-2 min-h-[76px]"
                  style={{
                    borderColor: isWin ? 'var(--ok)' : 'var(--border-strong)',
                    background: isWin ? 'var(--ok-soft)' : 'var(--bg-page)',
                  }}
                >
                  <div className="flex items-start gap-2">
                    <EntityIcon
                      src={af.abilityImg}
                      alt={af.abilityName}
                      fallbackIcon={isSouv ? 'gift' : 'sparkles'}
                      className="w-9 h-9 object-cover rounded shrink-0 border"
                      style={{ borderColor: isWin ? 'var(--ok)' : 'var(--border-subtle)' }}
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className="text-[13px] font-bold leading-tight break-words"
                        style={{ color: 'var(--text-main)' }}
                      >
                        <span style={{ color: 'var(--accent)' }}>{af.abilityName}</span> — {af.stat}
                      </div>
                      {isWin && (
                        <div className="text-xs font-semibold mt-0.5" style={{ color: 'var(--ok)' }}>
                          #1 Лучший выбор
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={`Убрать ${af.abilityName} — ${af.stat}`}
                      onClick={() => removeSlot(choice.affixId)}
                      className="min-w-[44px] min-h-[44px] sm:min-w-[32px] sm:min-h-[32px] -mt-1 -mr-1 t-pill flex items-center justify-center cursor-pointer border-0 shrink-0"
                      style={{ background: 'transparent', color: 'var(--text-muted)' }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Inline grade selector pills Ур.1..Ур.4 */}
                  <div className="flex flex-wrap items-center gap-1">
                    {validGrades.map((lv) => {
                      const active = choice.level === lv;
                      return (
                        <button
                          key={lv}
                          type="button"
                          onClick={() => setSlotLevel(choice.affixId, lv)}
                          aria-pressed={active}
                          className="min-h-[44px] sm:min-h-[30px] px-2 py-0.5 text-xs font-mono font-bold t-pill border cursor-pointer transition"
                          style={
                            active
                              ? {
                                  background: 'var(--accent)',
                                  borderColor: 'var(--accent)',
                                  color: 'var(--accent-text)',
                                }
                              : {
                                  background: 'var(--surface)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-main)',
                                }
                          }
                        >
                          Ур.{lv}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {limitHint && (
            <div
              className="px-3 py-2 rounded text-[13px] font-semibold flex items-center gap-2"
              style={{
                background: 'var(--warn-soft)',
                border: '1px solid var(--warn)',
                color: 'var(--warn)',
              }}
            >
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Выбрано 3 из 3 вариантов — уберите один слот сверху, чтобы добавить другой.</span>
            </div>
          )}

          {/* Search Input */}
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              id="affix-chooser-search"
              name="affix-chooser-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск примочки по способности или стате..."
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
                aria-label="Очистить поиск примочек"
                onClick={() => setSearch('')}
                className="absolute right-0.5 sm:right-1 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                style={{ background: 'var(--surface-elevated)', color: 'var(--text-main)' }}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Verdict Section (appears as soon as >= 2 affixes are selected) */}
          {verdict.length >= 2 && (
            <div className="space-y-2">
              <div
                className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: 'var(--ok)' }}
              >
                <Trophy className="w-4 h-4" />
                <span>Вердикт советника</span>
              </div>

              <div className="space-y-1.5">
                {verdict.map((ev, idx) => {
                  const isTop = idx === 0;
                  const isSouv = ev.entry.sourceKind === 'souvenir';
                  return (
                    <div
                      key={`${ev.affixId}-${ev.level}`}
                      className="t-panel p-2.5 flex items-start gap-2.5"
                      style={
                        isTop
                          ? { borderColor: 'var(--ok)', background: 'var(--ok-soft)' }
                          : undefined
                      }
                    >
                      <EntityIcon
                        src={ev.entry.abilityImg}
                        alt={ev.entry.abilityName}
                        fallbackIcon={isSouv ? 'gift' : 'sparkles'}
                        className="w-10 h-10 object-cover rounded border shrink-0"
                        style={{ borderColor: isTop ? 'var(--ok)' : 'var(--border-subtle)' }}
                      />
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                            <span
                              className="text-xs font-extrabold px-2 py-0.5 t-pill whitespace-nowrap"
                              style={
                                isTop
                                  ? { background: 'var(--ok)', color: '#031a10' }
                                  : ev.verdict === 'GOOD'
                                    ? {
                                        background: 'var(--accent-soft)',
                                        color: 'var(--accent)',
                                        border: '1px solid var(--border-strong)',
                                      }
                                    : { background: 'var(--bg-page)', color: 'var(--text-muted)' }
                              }
                            >
                              {isTop
                                ? '#1 Лучший выбор'
                                : `#${idx + 1} ${ev.verdict === 'GOOD' ? 'Хороший вариант' : 'Слабее'}`}
                            </span>
                            <span
                              className="text-xs font-mono font-bold px-1.5 py-0.5 rounded whitespace-nowrap"
                              style={{
                                background: 'var(--bg-page)',
                                border: '1px solid var(--border-subtle)',
                                color: 'var(--accent)',
                              }}
                            >
                              {ev.effectiveScore}%
                            </span>
                            <span
                              className="text-xs font-mono font-bold px-1.5 py-0.5 rounded whitespace-nowrap"
                              style={{
                                background: 'var(--bg-page)',
                                border: '1px solid var(--border-subtle)',
                                color: 'var(--text-main)',
                              }}
                            >
                              Ур.{ev.level}
                            </span>
                            <span className="font-bold text-[15px] break-words">
                              <span style={{ color: 'var(--accent)' }}>{ev.entry.abilityName}</span> —{' '}
                              {ev.entry.stat}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onPick(ev.affixId, ev.level)}
                            className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1 shrink-0 border"
                            style={
                              isTop
                                ? {
                                    background: 'var(--ok)',
                                    borderColor: 'var(--ok)',
                                    color: '#031a10',
                                  }
                                : {
                                    background: 'var(--bg-page)',
                                    borderColor: 'var(--border-strong)',
                                    color: 'var(--accent)',
                                  }
                            }
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>Взять Ур.{ev.level}</span>
                          </button>
                        </div>

                        {ev.warnings.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {ev.warnings.map((w, wIdx) => (
                              <span
                                key={`${ev.affixId}-warn-${wIdx}`}
                                className="text-xs font-semibold px-2 py-0.5 rounded leading-snug"
                                style={{
                                  background: 'var(--warn-soft)',
                                  border: '1px solid var(--warn)',
                                  color: 'var(--warn)',
                                }}
                              >
                                {w}
                              </span>
                            ))}
                          </div>
                        )}

                        <p
                          className="text-[13px] m-0 leading-snug break-words"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {ev.reason}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Affix Picker List */}
          <div className="space-y-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <h3
              className="text-xs font-bold uppercase tracking-wide m-0"
              style={{ color: 'var(--accent)' }}
            >
              Доступные примочки ({filteredAffixes.length})
            </h3>

            {filteredAffixes.length === 0 ? (
              <div className="t-panel p-5 text-center space-y-2">
                <div className="text-[15px] font-bold" style={{ color: 'var(--text-main)' }}>
                  Примочка «{search}» не найдена
                </div>
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="px-3.5 py-2 min-h-[44px] sm:min-h-[38px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1.5"
                  style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Сбросить поиск</span>
                </button>
              </div>
            ) : (
              <div className="max-h-64 overflow-y-auto pr-0.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {filteredAffixes.map((af) => {
                  const isPicked = selectedIds.has(af.id);
                  const isSouv = af.sourceKind === 'souvenir';
                  const validGrades = getValidShopGrades(af);
                  return (
                    <button
                      key={af.id}
                      type="button"
                      onClick={() => toggleAffix(af)}
                      className={`inv-chip ${isPicked ? 'owned' : ''} p-2.5 min-h-[56px] flex items-center gap-2.5 text-left cursor-pointer`}
                      style={{
                        borderColor: isPicked ? 'var(--accent)' : undefined,
                        background: isPicked ? 'var(--accent-soft)' : undefined,
                      }}
                    >
                      <EntityIcon
                        src={af.abilityImg}
                        alt={af.abilityName}
                        fallbackIcon={isSouv ? 'gift' : 'sparkles'}
                        className="w-9 h-9 object-cover rounded shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div
                          className="text-[13px] font-bold leading-tight break-words"
                          style={{ color: isPicked ? 'var(--accent)' : 'var(--text-main)' }}
                        >
                          {isSouv && (
                            <span
                              className="mr-1 px-1 py-0.5 rounded text-xs font-extrabold leading-none"
                              style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}
                            >
                              СУВ
                            </span>
                          )}
                          <span>{af.abilityName}</span> — {af.stat}
                        </div>
                        <div className="text-xs font-semibold" style={{ color: isPicked ? 'var(--accent)' : 'var(--text-muted)' }}>
                          {isPicked
                            ? 'В сравнении'
                            : `Ур.${validGrades[0]}–${validGrades[validGrades.length - 1]}${af.requiresShard ? ' • Shard' : ''}${af.requiresScepter ? ' • Scepter' : ''}`}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
