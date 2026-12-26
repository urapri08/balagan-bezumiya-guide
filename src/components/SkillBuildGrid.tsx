import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { HeroAbility } from '../types/game';

interface SkillBuildGridProps {
  abilities: HeroAbility[];
  skillBuildDefault: Array<'Q' | 'W' | 'E' | 'R'>;
  skillBuildUltLv1: Array<'Q' | 'W' | 'E' | 'R'>;
  ultAtLv1SouvenirName: string | null;
  ultMaxLvPlus1?: boolean;
  ultLv1Hint: string;
  showHints: boolean;
  compact?: boolean;
  /** false — у героя нет сувенира «ульт с 1-го ур.»: переключатель и подсказки про него скрываются */
  hasUltLv1Option?: boolean;
}

const LEVELS = Array.from({ length: 15 }, (_, i) => i + 1);

function deriveUltLv1ThreeRanks(
  base: Array<'Q' | 'W' | 'E' | 'R'>
): Array<'Q' | 'W' | 'E' | 'R'> {
  const next = [...base];
  const rIndices = next
    .map((k, idx) => (k === 'R' ? idx : -1))
    .filter((idx) => idx >= 0);
  if (next[0] !== 'R' && rIndices.length >= 3) {
    const firstSkill = next[0];
    const lastR = rIndices[rIndices.length - 1];
    next[0] = 'R';
    next[lastR] = firstSkill;
  }
  return next;
}

export function SkillBuildGrid({
  abilities,
  skillBuildDefault,
  skillBuildUltLv1,
  ultAtLv1SouvenirName,
  ultMaxLvPlus1 = false,
  ultLv1Hint,
  showHints,
  compact = false,
  hasUltLv1Option = true,
}: SkillBuildGridProps) {
  const [manualMode, setManualMode] = useState<'auto' | 'default' | 'ult1'>('auto');

  const usingUltLv1 =
    hasUltLv1Option &&
    (manualMode === 'ult1' || (manualMode === 'auto' && Boolean(ultAtLv1SouvenirName)));
  const sequence = !usingUltLv1
    ? skillBuildDefault
    : ultMaxLvPlus1
      ? skillBuildUltLv1
      : deriveUltLv1ThreeRanks(skillBuildDefault);

  const keyOrder: Record<string, number> = { Q: 0, W: 1, E: 2, R: 3, D: 4 };
  const orderedAbilities = [...abilities].sort(
    (a, b) => (keyOrder[a.key] ?? 9) - (keyOrder[b.key] ?? 9)
  );

  return (
    <div className="t-card p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="theme-heading text-base font-bold m-0">
            Прокачка способностей по уровням <span className="whitespace-nowrap">(1–15)</span>
          </h2>
          {hasUltLv1Option && ultAtLv1SouvenirName && manualMode !== 'default' && (
            <span
              className="text-xs font-bold px-2.5 py-1 t-pill flex items-center gap-1"
              style={{
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--border-strong)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {ultMaxLvPlus1
                  ? `Ульт с 1-го ур. и +1 к макс. ур. (${ultAtLv1SouvenirName})`
                  : `Ульт доступен с 1-го ур. (${ultAtLv1SouvenirName})`}
              </span>
            </span>
          )}
        </div>

        {hasUltLv1Option && (
        <div
          className="flex items-center gap-1 p-1 t-pill"
          style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setManualMode('default')}
            className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer transition"
            style={
              !usingUltLv1
                ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                : { background: 'transparent', color: 'var(--text-muted)' }
            }
          >
            Обычная
          </button>
          <button
            type="button"
            onClick={() => setManualMode('ult1')}
            className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer transition"
            style={
              usingUltLv1
                ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                : { background: 'transparent', color: 'var(--text-muted)' }
            }
            title={ultLv1Hint}
          >
            Ульт с 1-го ур.
          </button>
        </div>
        )}
      </div>

      {/* Мобильная подсказка горизонтального скролла */}
      <div className="sm:hidden text-[13px] font-semibold flex items-center justify-between" style={{ color: 'var(--accent)' }}>
        <span>← Прокрутите сетку уровней 1–15 вправо →</span>
      </div>

      {/* Сетка прокачки с липкой колонкой названий способностей и правым fade-индикатором */}
      <div className="relative">
        <div className="overflow-x-auto pb-1.5">
          <div className="min-w-[580px] sm:min-w-[640px] space-y-1.5 pr-4 sm:pr-0">
            <div
              className={`grid items-center gap-1 ${
                compact
                  ? 'grid-cols-[132px_repeat(15,minmax(28px,1fr))] sm:grid-cols-[156px_repeat(15,minmax(28px,1fr))]'
                  : 'grid-cols-[132px_repeat(15,minmax(28px,1fr))] sm:grid-cols-[188px_repeat(15,minmax(30px,1fr))]'
              }`}
            >
              <div
                className={`sticky left-0 z-10 w-[132px] ${compact ? 'sm:w-[156px]' : 'sm:w-[188px]'} text-[13px] font-semibold pl-1 pr-2 py-1 border-r`}
                style={{
                  color: 'var(--text-muted)',
                  background: 'var(--surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                Способность
              </div>
              {LEVELS.map((lv) => (
                <div
                  key={lv}
                  className="text-center font-mono font-bold text-xs"
                  style={{
                    color: lv === 1 || lv === 6 || lv === 12 || lv === 15 ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {lv}
                </div>
              ))}
            </div>

            {orderedAbilities.map((ab) => {
              const isUlt = ab.key === 'R';
              return (
                <div
                  key={ab.key}
                  className={`grid items-center gap-1 ${
                    compact
                      ? 'grid-cols-[132px_repeat(15,minmax(28px,1fr))] sm:grid-cols-[156px_repeat(15,minmax(28px,1fr))]'
                      : 'grid-cols-[132px_repeat(15,minmax(28px,1fr))] sm:grid-cols-[188px_repeat(15,minmax(30px,1fr))]'
                  }`}
                >
                  <div
                    className={`sticky left-0 z-10 w-[132px] ${compact ? 'sm:w-[156px]' : 'sm:w-[188px]'} flex items-center gap-1.5 sm:gap-2 pr-1.5 sm:pr-2 py-0.5 min-w-0 border-r`}
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                    title={ab.note}
                  >
                    <div
                      className="relative w-7 h-7 sm:w-9 sm:h-9 rounded overflow-hidden border shrink-0"
                      style={{
                        borderColor: isUlt ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <img src={ab.img} alt={ab.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      <span
                        className="absolute bottom-0 right-0 px-1 font-extrabold leading-none text-xs"
                        style={{ background: 'rgba(0,0,0,0.88)', color: 'var(--accent)' }}
                      >
                        {ab.key}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold truncate" style={{ color: 'var(--text-main)' }}>
                        {ab.name}
                      </div>
                      <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                        Приоритет #{ab.priority}
                      </div>
                    </div>
                  </div>

                  {LEVELS.map((lv) => {
                    const picked = sequence[lv - 1] === ab.key;
                    return (
                      <div
                        key={lv}
                        className="h-8 rounded flex items-center justify-center font-mono text-[13px] font-extrabold transition-all"
                        style={
                          picked
                            ? {
                                background: isUlt
                                  ? 'linear-gradient(135deg, #f4be4f 0%, #c68c2e 100%)'
                                  : 'linear-gradient(135deg, #d8aa52 0%, #9b742d 100%)',
                                color: '#0c0f15',
                                boxShadow: '0 0 0 1px rgba(245, 206, 118, 0.55), 0 2px 6px rgba(0, 0, 0, 0.35)',
                              }
                            : {
                                background: 'rgba(255, 255, 255, 0.03)',
                                border: '1px solid var(--border-subtle)',
                                color: 'transparent',
                              }
                        }
                        title={picked ? `Уровень ${lv}: качаем ${ab.name} (${ab.key})` : undefined}
                      >
                        {picked ? lv : '·'}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
        {/* Правый градиент-подсказка скролла на узких экранах */}
        <div
          className="sm:hidden pointer-events-none absolute top-0 right-0 bottom-2 w-8"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, var(--surface) 92%)',
          }}
        />
      </div>

      {hasUltLv1Option && (showHints || Boolean(ultAtLv1SouvenirName) || manualMode !== 'auto') && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[15px] leading-relaxed pt-1" style={{ color: 'var(--text-muted)' }}>
          {(showHints || Boolean(ultAtLv1SouvenirName)) ? (
            <span>
              <strong style={{ color: 'var(--accent)' }}>Совет:</strong> {ultLv1Hint}
            </span>
          ) : (
            <span />
          )}
          {manualMode !== 'auto' && (
            <button
              type="button"
              onClick={() => setManualMode('auto')}
              className="underline bg-transparent border-0 p-0 cursor-pointer text-[13px] font-semibold min-h-[44px] sm:min-h-[36px] inline-flex items-center"
              style={{ color: 'var(--accent)' }}
            >
              Вернуть авто-режим по сувенирам
            </button>
          )}
        </div>
      )}
    </div>
  );
}
