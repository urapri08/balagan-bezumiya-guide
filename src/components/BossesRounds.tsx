import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, ArrowLeft, Clock, Eye, Search, Shield, Skull, Sparkles, Swords, Users, X } from 'lucide-react';
import { BOSSES, DIFFICULTY_LEVELS, PATCH_1217_HIGHLIGHTS, ROUND_STAGES } from '../data/bosses';
import { BESTIARY, type BestiaryFaction } from '../data/bestiary';
import { BACKSTAGE_GUESTS, NPC_AFFIXES } from '../data/guests';

type BossSection = 'bosses' | 'bestiary' | 'guests' | 'rounds';

interface BossesRoundsProps {
  showHints: boolean;
  initialSection?: BossSection;
  onChangeSection?: (s: BossSection) => void;
  returnHero?: { id: string; name: string } | null;
  onReturnToHero?: (heroId: string) => void;
}

export function BossesRounds({
  showHints,
  initialSection = 'bosses',
  onChangeSection,
  returnHero,
  onReturnToHero,
}: BossesRoundsProps) {
  const [section, setSection] = useState<BossSection>(initialSection);
  const [stageFilter, setStageFilter] = useState<'ALL' | '4' | '9' | '14'>('ALL');
  const [selectedBossId, setSelectedBossId] = useState<string | null>(null);
  const [bestiaryFaction, setBestiaryFaction] = useState<'ALL' | BestiaryFaction>('ALL');
  const [bestiaryRole, setBestiaryRole] = useState<'ALL' | 'elite' | 'wave'>('ALL');
  const [bestiarySearch, setBestiarySearch] = useState('');

  const filteredBestiary = useMemo(() => {
    const q = bestiarySearch.trim().toLowerCase();
    return BESTIARY.filter((e) => {
      if (bestiaryFaction !== 'ALL' && !e.factions.includes(bestiaryFaction)) return false;
      if (bestiaryRole === 'elite' && e.role === 'Волна') return false;
      if (bestiaryRole === 'wave' && e.role !== 'Волна') return false;
      if (q) {
        const hay = `${e.nameRu} ${e.nameEn} ${e.abilities.join(' ')} ${e.tactic}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bestiaryFaction, bestiaryRole, bestiarySearch]);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  const selectSection = (next: BossSection) => {
    setSection(next);
    onChangeSection?.(next);
  };

  const filteredBosses = BOSSES.filter((b) => {
    if (selectedBossId) return b.id === selectedBossId;
    if (stageFilter === 'ALL') return true;
    return b.round.includes(stageFilter);
  });

  return (
    <div className="space-y-4">
      {/* Header & Section Switcher */}
      <div className="t-card t-card-featured p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1.5 max-w-2xl">
          {returnHero && onReturnToHero && (
            <button
              type="button"
              onClick={() => onReturnToHero(returnHero.id)}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1.5 border"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent)',
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Назад к {returnHero.name}</span>
            </button>
          )}
          <h1 className="theme-heading text-xl sm:text-2xl font-bold m-0">
            Боссы, гости и карта 15 раундов
          </h1>
          {showHints && (
            <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Все 7 боссов с иконками способностей и контр-тактикой, сделки гостей за кулисами и лимиты лавки.
            </p>
          )}
        </div>

        <div
          className="flex flex-wrap items-center gap-1 p-1 t-pill"
          style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
        >
          {(
            [
              { id: 'bosses', label: 'Боссы (7)', icon: Shield },
              { id: 'bestiary', label: `Бестиарий (${BESTIARY.length})`, icon: Skull },
              { id: 'guests', label: 'Гости', icon: Users },
              { id: 'rounds', label: 'Раунды 1–15', icon: Swords },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => selectSection(id)}
              className="px-3 py-2 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5"
              style={
                section === id
                  ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                  : { background: 'transparent', color: 'var(--text-muted)' }
              }
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Patch 17 Dec (build 7041) Prominent True Sight 3500 Warning + Summary Strip (full on Bosses, compact 1-line on other tabs) */}
      {section === 'bosses' ? (
        <div
          className="t-card p-3.5 sm:p-4 space-y-3"
          style={{
            background: 'var(--danger-soft)',
            borderColor: 'var(--secondary)',
          }}
        >
          <div className="flex items-start gap-2.5">
            <Eye className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--danger)' }} />
            <div className="space-y-1 min-w-0">
              <div className="font-bold text-base leading-snug" style={{ color: 'var(--danger)' }}>
                Аура True Sight 3500 у всех боссов (патч 17 декабря, сборка 7041)
              </div>
              <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-main)' }}>
                Невидимость (<strong className="font-mono text-[13px]">Trickster Cloak</strong>,{' '}
                <strong className="font-mono text-[13px]">Glimmer Cape</strong>,{' '}
                <strong className="font-mono text-[13px]">Shadow Blade</strong>,{' '}
                <strong className="font-mono text-[13px]">Silver Edge</strong>) НЕ скрывает от боссов в радиусе 3500. Не стройте защиту на инвизе против автоматонов и Кольяччи.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {PATCH_1217_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="t-panel px-2.5 py-2 space-y-0.5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xs font-bold flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{item.label}</span>
                </div>
                <div className="text-[13px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className="t-card px-3 py-2 flex items-center gap-2 text-xs sm:text-[13px]"
          style={{
            background: 'var(--danger-soft)',
            borderColor: 'var(--secondary)',
          }}
        >
          <Eye className="w-4 h-4 shrink-0" style={{ color: 'var(--danger)' }} />
          <span className="truncate" style={{ color: 'var(--text-main)' }}>
            <strong style={{ color: 'var(--danger)' }}>True Sight 3500 у всех боссов</strong> (сборка 7041) — невидимость не скрывает от боссов.
          </span>
        </div>
      )}

      {/* SECTION 1: BOSSES WITH 7-BOSS QUICK JUMP STRIP */}
      {section === 'bosses' && (
        <div className="space-y-3.5">
          {/* Quick 1-click Boss Portrait Picker + Stage Filter */}
          <div className="t-card p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['ALL', 'Все (7)'],
                    ['4', 'Раунд 4'],
                    ['9', 'Раунд 9'],
                    ['14', 'Финал: Кольяччи'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setSelectedBossId(null);
                      setStageFilter(val);
                    }}
                    className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer"
                    style={
                      !selectedBossId && stageFilter === val
                        ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                        : { background: 'var(--bg-page)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }
                    }
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              {showHints && (
                <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                  Быстрый выбор босса в 1 клик:
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {BOSSES.map((b) => {
                const active = selectedBossId === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBossId(active ? null : b.id)}
                    className="px-2.5 py-1.5 min-h-[44px] sm:min-h-[36px] t-pill cursor-pointer flex items-center gap-2 border transition"
                    style={
                      active
                        ? {
                            background: 'var(--accent-soft)',
                            borderColor: 'var(--accent)',
                            color: 'var(--accent)',
                          }
                        : {
                            background: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-main)',
                          }
                    }
                  >
                    <img src={b.img} alt={b.nameRu} loading="lazy" decoding="async" className="w-7 h-7 object-cover rounded-full shrink-0" />
                    <span className="text-[13px] font-bold whitespace-nowrap">{b.nameRu}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredBosses.map((b) => (
              <div
                key={b.id}
                className={`t-card p-4 space-y-3.5 ${b.id === 'cogliacci' ? 't-card-featured' : ''}`}
              >
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <img
                    src={b.img}
                    alt={b.nameRu}
                    loading="lazy"
                    decoding="async"
                    className="w-24 h-24 object-cover rounded-xl border shrink-0"
                    style={{ borderColor: b.id === 'cogliacci' ? 'var(--accent)' : 'var(--border-strong)' }}
                  />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-xs font-extrabold px-2 py-0.5 t-pill"
                        style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        {b.round}
                      </span>
                      <span className="text-[13px]" style={{ color: 'var(--text-muted)' }}>
                        Комната: {b.room}
                      </span>
                    </div>
                    <h2 className="theme-heading text-lg font-bold m-0">
                      {b.nameRu}{' '}
                      <span className="text-[13px] font-normal" style={{ color: 'var(--text-muted)' }}>
                        ({b.baseHero})
                      </span>
                    </h2>
                    <div className="flex flex-wrap gap-2 text-[13px]">
                      <span className="t-panel px-2 py-0.5">
                        <span style={{ color: 'var(--text-muted)' }}>Здоровье: </span>
                        <strong className="font-mono">{b.hpRange}</strong>
                      </span>
                      <span className="t-panel px-2 py-0.5">
                        <span style={{ color: 'var(--text-muted)' }}>Броня: </span>
                        <strong className="font-mono">{b.armorRange}</strong>
                      </span>
                      <span className="t-panel px-2 py-0.5">
                        <span style={{ color: 'var(--text-muted)' }}>Сопр. магии: </span>
                        <strong className="font-mono">{b.magicResRange}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="p-2.5 rounded-lg text-[15px] flex items-start gap-2 leading-relaxed"
                  style={{ background: 'var(--danger-soft)', border: '1px solid rgba(244,63,94,0.32)' }}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--danger)' }} />
                  <div>
                    <strong style={{ color: 'var(--danger)' }}>Главная угроза: </strong>
                    <span style={{ color: 'var(--text-main)' }}>{b.mainThreat}</span>
                  </div>
                </div>

                {/* Способности босса с иконками 128px и контр-тактикой */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>Способности босса и как с ними бороться</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {b.abilities.map((ab) => (
                      <div key={ab.name} className="t-panel p-2.5 flex items-start gap-2.5">
                        <img
                          src={ab.img}
                          alt={ab.name}
                          loading="lazy"
                          decoding="async"
                          className="w-12 h-12 object-cover rounded-lg border shrink-0"
                          style={{ borderColor: 'var(--border-strong)' }}
                        />
                        <div className="min-w-0 flex-1 space-y-1 text-[15px]">
                          <div className="flex items-center justify-between gap-1.5 flex-wrap">
                            <span className="font-bold" style={{ color: 'var(--text-main)' }}>
                              {ab.name}
                            </span>
                            <span
                              className="font-mono px-1.5 py-0.5 rounded text-xs"
                              style={{ background: 'var(--bg-page)', color: 'var(--accent)' }}
                            >
                              {ab.cooldown}
                            </span>
                          </div>
                          <p className="m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            {ab.effect}
                          </p>
                          <p className="m-0 leading-relaxed" style={{ color: 'var(--ok)' }}>
                            <strong>Контр:</strong> {ab.counter}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Общая тактика боя */}
                <div className="space-y-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                    <Shield className="w-3.5 h-3.5" />
                    <span>Общий план на бой:</span>
                  </div>
                  <ul className="m-0 pl-4 space-y-1 text-[15px] leading-relaxed" style={{ color: 'var(--text-main)' }}>
                    {b.howToCounter.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 1B: BESTIARY (27 VERIFIED ENEMIES, CAPTAINS & MINI-BOSSES) */}
      {section === 'bestiary' && (
        <div className="space-y-3.5">
          <h2 className="theme-heading text-lg font-bold m-0 px-0.5">
            Бестиарий: {BESTIARY.length} врагов, капитанов и мини-боссов
          </h2>
          <div className="t-card p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['ALL', 'Клоуны', 'Лягушки', 'Вселенские ужасы'] as const).map((fac) => (
                  <button
                    key={fac}
                    type="button"
                    onClick={() => setBestiaryFaction(fac)}
                    className="px-3 py-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer border"
                    style={
                      bestiaryFaction === fac
                        ? { background: 'var(--accent)', borderColor: 'var(--accent)', color: 'var(--accent-text)' }
                        : { background: 'var(--bg-page)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }
                    }
                  >
                    {fac === 'ALL' ? 'Все фракции' : fac}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['ALL', 'Все'],
                    ['elite', 'Мини-боссы и капитаны'],
                    ['wave', 'Волны'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBestiaryRole(val)}
                    className="px-2.5 py-1 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[34px] text-xs font-bold t-pill cursor-pointer border"
                    style={
                      bestiaryRole === val
                        ? { background: 'var(--accent-soft)', borderColor: 'var(--border-strong)', color: 'var(--accent)' }
                        : { background: 'var(--bg-page)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }
                    }
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: 'var(--text-muted)' }}
                />
                <input
                  id="bestiary-search"
                  name="bestiarySearch"
                  type="text"
                  value={bestiarySearch}
                  onChange={(e) => setBestiarySearch(e.target.value)}
                  placeholder="Поиск по названию или способности..."
                  aria-label="Поиск по бестиарию"
                  className="w-full min-h-[44px] sm:min-h-[36px] pl-9 pr-12 sm:pr-10 py-1.5 text-[13px] t-pill outline-none"
                  style={{
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                />
                {bestiarySearch && (
                  <button
                    type="button"
                    aria-label="Очистить поиск"
                    onClick={() => setBestiarySearch('')}
                    className="absolute right-0.5 sm:right-1 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                    style={{ background: 'transparent', color: 'var(--text-muted)' }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Показано: <strong style={{ color: 'var(--text-main)' }}>{filteredBestiary.length}</strong> из {BESTIARY.length} • базовое HP (растёт от сложности)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredBestiary.map((en) => {
              const isMini = en.role === 'Мини-босс';
              const isCap = en.role === 'Капитан';
              const isThemeIcon = en.img.includes('theme-');
              return (
                <div
                  key={en.id}
                  className={`t-card p-3.5 space-y-2.5 ${isMini ? 't-card-featured' : ''}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-14 h-14 rounded-xl border shrink-0 overflow-hidden flex items-center justify-center"
                      style={{
                        background: 'var(--bg-page)',
                        borderColor: isMini ? 'var(--danger)' : isCap ? 'var(--border-strong)' : 'var(--border-subtle)',
                      }}
                    >
                      <img
                        src={en.img}
                        alt={en.nameRu}
                        loading="lazy"
                        decoding="async"
                        className={
                          isThemeIcon
                            ? 'w-full h-full object-contain p-1.5'
                            : en.img.includes('_vert.')
                              ? 'w-full h-full object-cover object-top'
                              : 'w-full h-full object-cover object-center'
                        }
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className="text-xs font-bold px-2 py-0.5 t-pill"
                          style={
                            isMini
                              ? { background: 'var(--danger-soft)', color: 'var(--danger)' }
                              : isCap
                                ? { background: 'var(--accent-soft)', color: 'var(--accent)' }
                                : { background: 'var(--bg-page)', color: 'var(--text-muted)' }
                          }
                        >
                          {en.role}
                        </span>
                        {en.factions.map((f) => (
                          <span
                            key={f}
                            className="text-xs px-1.5 py-0.5 rounded"
                            style={{ background: 'var(--bg-page)', color: 'var(--text-muted)' }}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                      <h3 className="theme-heading text-base font-bold m-0 leading-snug" style={{ color: 'var(--text-main)' }}>
                        {en.nameRu}{' '}
                        <span className="text-xs font-normal font-mono" style={{ color: 'var(--text-muted)' }}>
                          ({en.nameEn})
                        </span>
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-xs">
                    <span className="t-panel px-2 py-0.5">
                      <span style={{ color: 'var(--text-muted)' }}>HP: </span>
                      <strong className="font-mono" style={{ color: 'var(--text-main)' }}>
                        {en.hp.toLocaleString('ru-RU')}
                      </strong>
                    </span>
                    <span className="t-panel px-2 py-0.5" style={{ color: 'var(--text-muted)' }}>
                      {en.attackType === 'способности' ? 'Атака: способности' : en.attackType}
                    </span>
                    <span className="t-panel px-2 py-0.5 font-mono" style={{ color: 'var(--accent)' }}>
                      R{en.rounds.join(', ')}
                    </span>
                  </div>

                  {en.abilities.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {en.abilities.map((ab) => (
                        <span
                          key={ab}
                          className="text-xs font-mono font-bold px-2 py-0.5 t-pill border"
                          style={{
                            background: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-main)',
                          }}
                        >
                          {ab}
                        </span>
                      ))}
                    </div>
                  )}

                  <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {en.tactic}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION 2: BACKSTAGE NEUTRAL GUESTS + ALL 20 STRUCTURED NPC AFFIXES */}
      {section === 'guests' && (
        <div className="space-y-4">
          {/* Structured 20 NPC Affixes (N001–N020 from truth_7041.json) */}
          <div className="t-card p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="theme-heading text-lg font-bold m-0" style={{ color: 'var(--accent)' }}>
                Все NPC-примочки гостей за кулисами ({NPC_AFFIXES.length} шт.)
              </h2>
              <span
                className="text-xs font-mono font-bold px-2 py-0.5 t-pill"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                N001–N020 • сборка 7041
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
              {NPC_AFFIXES.map((affix) => (
                <div key={affix.id} className="t-panel p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>
                      {affix.source}
                    </span>
                    <span
                      className="text-xs font-mono px-1.5 py-0.5 rounded"
                      style={{ background: 'var(--bg-page)', color: 'var(--text-muted)' }}
                    >
                      {affix.id}
                    </span>
                  </div>
                  <div className="text-[13px] font-bold leading-snug" style={{ color: 'var(--text-main)' }}>
                    {affix.name}
                  </div>
                  <div className="text-[13px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                    {affix.stat}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {BACKSTAGE_GUESTS.map((guest) => {
            const isSvg = guest.img.endsWith('.svg');
            return (
              <div key={guest.id} className="t-card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-14 h-14 rounded-xl border shrink-0 overflow-hidden flex items-center justify-center"
                      style={{
                        background: 'var(--bg-page)',
                        borderColor: 'var(--border-strong)',
                      }}
                    >
                      <img
                        src={guest.img}
                        alt={guest.nameRu}
                        loading="lazy"
                        decoding="async"
                        className={
                          isSvg
                            ? 'w-9 h-9 object-contain'
                            : guest.img.includes('/grades/')
                              ? 'w-full h-full object-contain p-1.5'
                              : guest.img.includes('_vert.')
                                ? 'w-full h-full object-cover object-top'
                                : 'w-full h-full object-cover object-center'
                        }
                      />
                    </div>
                    <div>
                      <h2 className="theme-heading text-lg font-bold m-0">
                        {guest.nameRu}{' '}
                        <span className="text-[13px] font-normal" style={{ color: 'var(--text-muted)' }}>
                          ({guest.nameEn})
                        </span>
                      </h2>
                      <div className="text-[13px] mt-0.5" style={{ color: 'var(--accent)' }}>
                        {guest.rounds} • {guest.category}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {guest.offers.map((offer) => (
                    <div key={offer.name} className="t-panel p-3 space-y-1 text-[15px] leading-relaxed">
                      <div className="font-bold text-base" style={{ color: 'var(--text-main)' }}>
                        {offer.name}
                      </div>
                      <div style={{ color: 'var(--accent)' }}>{offer.effect}</div>
                      <div style={{ color: 'var(--text-muted)' }}>
                        <strong style={{ color: 'var(--ok)' }}>Кому брать: </strong>
                        {offer.bestFor}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      )}

      {/* SECTION 3: 15 ROUNDS ROADMAP + OFFICIAL DIFFICULTY LEVELS */}
      {section === 'rounds' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {ROUND_STAGES.map((st) => (
              <div key={st.stage} className="t-card p-4 space-y-2.5 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="theme-heading font-bold text-base" style={{ color: 'var(--accent)' }}>
                      {st.stage}
                    </span>
                    <span
                      className="text-xs font-semibold px-2 py-0.5 t-pill"
                      style={{ background: 'var(--bg-page)', color: 'var(--text-main)' }}
                    >
                      {st.rounds}
                    </span>
                  </div>
                  <div className="text-[13px] font-semibold" style={{ color: 'var(--danger)' }}>
                    {st.shopCap}
                  </div>
                  <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-main)' }}>
                    {st.summary}
                  </p>
                </div>
                <ul
                  className="m-0 pl-4 space-y-1.5 text-[15px] leading-relaxed pt-2 border-t"
                  style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
                >
                  {st.details.map((d, i) => (
                    <li key={i}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="t-card p-3.5 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="theme-heading text-lg font-bold m-0" style={{ color: 'var(--accent)' }}>
                Уровни сложности, цена жизни и перенос характеристик
              </h2>
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                Жизнь от покупки к покупке НЕ дорожает
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
              {DIFFICULTY_LEVELS.map((d) => (
                <div key={d.level} className="t-panel p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-[13px]" style={{ color: 'var(--text-main)' }}>
                      {d.nameRu}
                    </span>
                    <span
                      className="text-xs font-mono px-1.5 py-0.5 rounded"
                      style={{ background: 'var(--bg-page)', color: 'var(--accent)' }}
                    >
                      Ур. {d.level}
                    </span>
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {d.nameEn}
                  </div>
                  <div className="text-[13px] font-mono pt-1 border-t" style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent)' }}>
                    Жизнь: {d.lifePrice} ({d.lifeDiscountPrice})
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Перенос: <strong style={{ color: 'var(--text-main)' }}>{d.carryOver}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
