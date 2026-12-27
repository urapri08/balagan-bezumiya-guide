import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  Check,
  ClipboardPaste,
  Gift,
  ImageUp,
  Loader2,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { SOUVENIRS } from '../data/souvenirs';
import {
  compareSouvenirChoices,
  getAllowedSharedSouvenirIds,
  isRandomAffixChoiceId,
  RANDOM_AFFIX_CHOICES,
  RANDOM_AFFIX_LEGENDARY_ID,
  RANDOM_AFFIX_RARE_ID,
} from '../engine/advisor';
import { matchSouvenirsFromImageBlob } from '../engine/souvenirMatcher';
import { EntityIcon } from './SouvenirCard';
import type { HeroEntry, RunLoadout, SouvenirEntry, Wave1HeroGuide } from '../types/game';
import { matchDotaQuery } from '../utils/search';

interface SouvenirChooserModalProps {
  hero: HeroEntry;
  guide: Wave1HeroGuide;
  loadout: RunLoadout;
  showHints: boolean;
  onPickWinner: (souvenirId: string) => void;
  onClose: () => void;
}

export function SouvenirChooserModal({
  hero,
  guide,
  loadout,
  showHints,
  onPickWinner,
  onClose,
}: SouvenirChooserModalProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [limitHint, setLimitHint] = useState(false);
  const [scanState, setScanState] = useState<
    | { kind: 'idle' }
    | { kind: 'scanning' }
    | { kind: 'ok'; count: number; elapsedMs: number }
    | { kind: 'error'; message: string }
  >({ kind: 'idle' });
  const scanReqIdRef = useRef(0);

  const ownedSet = useMemo(() => new Set(loadout.souvenirs), [loadout.souvenirs]);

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

  const isAllowedForHero = (s: SouvenirEntry | undefined): s is SouvenirEntry =>
    Boolean(s && !s.disabledGlobally && !s.disabledForHeroes?.includes(hero.id));

  const personalPool = useMemo(
    () => guide.personalSouvenirIds.map((id) => SOUVENIRS[id]).filter(isAllowedForHero),
    [guide.personalSouvenirIds, hero.id]
  );

  const sharedPool = useMemo(
    () =>
      getAllowedSharedSouvenirIds(hero.id, guide)
        .map((id) => SOUVENIRS[id])
        .filter(isAllowedForHero),
    [guide, hero.id]
  );

  const selectableCandidates = useMemo(() => {
    const seen = new Set<string>();
    const list: Array<{ id: string; img: string }> = [];
    for (const s of [
      ...personalPool,
      ...sharedPool,
      RANDOM_AFFIX_CHOICES[RANDOM_AFFIX_RARE_ID],
      RANDOM_AFFIX_CHOICES[RANDOM_AFFIX_LEGENDARY_ID],
    ]) {
      if (!s || !s.img || ownedSet.has(s.id) || seen.has(s.id)) continue;
      seen.add(s.id);
      list.push({ id: s.id, img: s.img });
    }
    return list;
  }, [personalPool, sharedPool, ownedSet]);

  const runImageMatch = useCallback(
    async (blob: Blob) => {
      const reqId = ++scanReqIdRef.current;
      setScanState({ kind: 'scanning' });
      try {
        const { matches, elapsedMs } = await matchSouvenirsFromImageBlob(blob, selectableCandidates);
        if (scanReqIdRef.current !== reqId) return;
        if (matches.length === 0) {
          setScanState({ kind: 'error', message: 'Не удалось распознать сувениры на скриншоте' });
          return;
        }
        setSelected(matches.slice(0, 3).map((m) => m.id));
        setLimitHint(false);
        setScanState({ kind: 'ok', count: matches.length, elapsedMs });
      } catch {
        if (scanReqIdRef.current !== reqId) return;
        setScanState({ kind: 'error', message: 'Не удалось прочитать изображение из буфера' });
      }
    },
    [selectableCandidates]
  );

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      let imageFile: File | null = null;
      if (items) {
        for (let i = 0; i < items.length; i++) {
          const item = items[i];
          if (item.type.startsWith('image/')) {
            imageFile = item.getAsFile();
            if (imageFile) break;
          }
        }
      }
      if (!imageFile && e.clipboardData?.files) {
        for (let i = 0; i < e.clipboardData.files.length; i++) {
          const file = e.clipboardData.files[i];
          if (file.type.startsWith('image/')) {
            imageFile = file;
            break;
          }
        }
      }
      if (!imageFile) return;
      e.preventDefault();
      void runImageMatch(imageFile);
    };

    window.addEventListener('paste', onPaste);
    return () => {
      window.removeEventListener('paste', onPaste);
    };
  }, [runImageMatch]);

  const handleClipboardButtonClick = async () => {
    if (!navigator.clipboard || typeof navigator.clipboard.read !== 'function') {
      setScanState({
        kind: 'error',
        message: 'Нажмите Ctrl+V в этом окне или выберите скриншот из файла',
      });
      return;
    }
    try {
      const clipboardItems = await navigator.clipboard.read();
      for (const item of clipboardItems) {
        const imageType = item.types.find((t) => t.startsWith('image/'));
        if (imageType) {
          const blob = await item.getType(imageType);
          await runImageMatch(blob);
          return;
        }
      }
      setScanState({ kind: 'error', message: 'Не удалось прочитать изображение из буфера' });
    } catch {
      setScanState({ kind: 'error', message: 'Не удалось прочитать изображение из буфера' });
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setScanState({ kind: 'error', message: 'Не удалось прочитать изображение из буфера' });
      return;
    }
    void runImageMatch(file);
  };

  const filteredPersonal = useMemo(
    () => personalPool.filter((s) => matchDotaQuery(search, s.name, s.description)),
    [personalPool, search]
  );

  const filteredShared = useMemo(
    () => sharedPool.filter((s) => matchDotaQuery(search, s.name, s.description)),
    [sharedPool, search]
  );

  const totalFiltered = filteredPersonal.length + filteredShared.length;

  const toggleSlot = (id: string) => {
    if (ownedSet.has(id)) return; // Уже в инвентаре — нельзя сравнивать повторно
    setSelected((prev) => {
      if (prev.includes(id)) {
        setLimitHint(false);
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 3) {
        setLimitHint(true);
        return prev; // Не выкидываем 1-й слот молча!
      }
      setLimitHint(false);
      return [...prev, id];
    });
  };

  const verdict = useMemo(() => {
    if (selected.length < 2) return [];
    return compareSouvenirChoices(guide, loadout, selected);
  }, [guide, loadout, selected]);

  const winner = verdict[0] ?? null;

  const renderPickerCard = (s: SouvenirEntry, isPersonal: boolean) => {
    const isOwned = ownedSet.has(s.id);
    const isPicked = selected.includes(s.id);
    return (
      <button
        key={s.id}
        type="button"
        disabled={isOwned}
        onClick={() => toggleSlot(s.id)}
        className={`inv-chip ${isPicked ? 'owned' : ''} p-2.5 min-h-[56px] flex items-center gap-2 text-left`}
        style={{
          cursor: isOwned ? 'not-allowed' : 'pointer',
          opacity: isOwned ? 0.5 : 1,
          borderColor: isPicked ? 'var(--accent)' : undefined,
          background: isPicked ? 'var(--accent-soft)' : undefined,
        }}
      >
        <EntityIcon src={s.img} alt={s.name} className="w-10 h-10 object-cover rounded shrink-0" />
        <div className="min-w-0 flex-1 space-y-0.5">
          <div
            title={s.name}
            className="text-[13px] font-bold leading-tight line-clamp-2"
            style={{ color: isPicked ? 'var(--accent)' : 'var(--text-main)' }}
          >
            {s.name}
          </div>
          <div
            className="text-xs font-semibold"
            style={{
              color: isOwned
                ? 'var(--text-muted)'
                : isPicked
                  ? 'var(--accent)'
                  : 'var(--text-muted)',
            }}
          >
            {isOwned ? 'В инвентаре' : isPicked ? 'В сравнении' : isPersonal ? 'Личный' : 'Общий'}
          </div>
        </div>
      </button>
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
        aria-label={`Сравнить 3 сувенира для ${hero.name}`}
        className="t-card t-card-featured max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--surface-elevated)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Gift className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0">
              <h2 className="theme-heading text-lg font-bold m-0 truncate">
                Сравнить 3 сувенира для {hero.name}
              </h2>
              {showHints && (
                <p className="text-[13px] m-0 leading-snug" style={{ color: 'var(--text-muted)' }}>
                  Отметьте до 3 вариантов из игры — советник выберет лучший под вашу сборку.
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Закрыть"
            onClick={onClose}
            className="w-11 h-11 sm:w-10 sm:h-10 t-pill flex items-center justify-center cursor-pointer border-0 shrink-0"
            style={{ background: 'var(--bg-page)', color: 'var(--text-main)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 space-y-4 overflow-y-auto flex-1">
          {/* Compact Screenshot Scan Utility Strip */}
          <div
            className="t-panel px-3 py-2 flex flex-wrap items-center justify-between gap-2"
            style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleClipboardButtonClick}
                disabled={scanState.kind === 'scanning'}
                className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1.5 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-60"
                style={{
                  background: 'var(--accent-soft)',
                  border: '1px solid var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                {scanState.kind === 'scanning' ? (
                  <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                ) : (
                  <ClipboardPaste className="w-4 h-4 shrink-0" />
                )}
                <span>Вставить скрин (Ctrl+V)</span>
              </button>

              <label
                htmlFor="souvenir-scan-file"
                className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-1.5 transition focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)]"
                style={{
                  background: 'var(--surface-elevated)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                <ImageUp className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span>Из файла</span>
                <input
                  type="file"
                  accept="image/*"
                  id="souvenir-scan-file"
                  name="souvenirScanFile"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
            </div>

            {scanState.kind !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className="text-[13px] font-semibold leading-snug break-words max-w-full"
                style={{
                  color:
                    scanState.kind === 'ok'
                      ? 'var(--ok)'
                      : scanState.kind === 'error'
                        ? 'var(--danger)'
                        : 'var(--accent)',
                }}
              >
                {scanState.kind === 'scanning'
                  ? 'Распознаём скриншот…'
                  : scanState.kind === 'ok'
                    ? `Распознано ${scanState.count} ${scanState.count === 1 ? 'сувенир' : 'сувенира'} за ${scanState.elapsedMs} мс — при необходимости поправьте кликом`
                    : scanState.message}
              </div>
            )}
          </div>

          {/* 3 Visual Offer Slots */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[0, 1, 2].map((slotIdx) => {
              const sid = selected[slotIdx];
              const s = sid ? (SOUVENIRS[sid] ?? RANDOM_AFFIX_CHOICES[sid] ?? null) : null;
              const isRandomAffix = Boolean(sid && isRandomAffixChoiceId(sid));
              const isWin = winner && winner.entry.id === sid;
              return (
                <button
                  key={slotIdx}
                  type="button"
                  disabled={!sid}
                  onClick={() => sid && toggleSlot(sid)}
                  className="t-panel p-2.5 flex items-center gap-2.5 min-h-[68px] text-left transition"
                  style={{
                    cursor: sid ? 'pointer' : 'default',
                    borderColor: isWin
                      ? 'var(--ok)'
                      : sid
                        ? 'var(--border-strong)'
                        : 'var(--border-subtle)',
                    background: isWin ? 'var(--ok-soft)' : 'var(--bg-page)',
                  }}
                >
                  {s ? (
                    <>
                      <EntityIcon
                        src={s.img}
                        alt={s.name}
                        fallbackIcon={isRandomAffix ? 'sparkles' : 'gift'}
                        className="w-11 h-11 object-cover rounded shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div
                          title={s.name}
                          className="text-[13px] font-bold leading-tight line-clamp-2"
                          style={{ color: 'var(--text-main)' }}
                        >
                          {s.name}
                        </div>
                        <div
                          className="text-xs mt-0.5"
                          style={{ color: isWin ? 'var(--ok)' : 'var(--text-muted)' }}
                        >
                          {isWin ? '🏆 Лучший выбор' : 'Нажмите, чтобы убрать'}
                        </div>
                      </div>
                      <X className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                    </>
                  ) : (
                    <div className="w-full text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
                      Вариант {slotIdx + 1} — выберите ниже
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Выбор после босса 1 / 2: сравнение сувениров со случайной Редкой (Ур. 3) или Легендарной (Ур. 4) примочкой */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wide shrink-0" style={{ color: 'var(--text-muted)' }}>
              После босса Р4/Р9:
            </span>
            {[
              { id: RANDOM_AFFIX_RARE_ID, label: 'Случайная Редкая (Ур. 3)', color: '#f073d8' },
              { id: RANDOM_AFFIX_LEGENDARY_ID, label: 'Случайная Легендарная (Ур. 4)', color: '#e8a23a' },
            ].map(({ id, label, color }) => {
              const picked = selected.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleSlot(id)}
                  aria-pressed={picked}
                  className="px-2.5 py-1 min-h-[44px] sm:min-h-[34px] text-xs font-bold t-pill border cursor-pointer inline-flex items-center gap-1.5 transition hover:opacity-90"
                  style={
                    picked
                      ? { background: `${color}24`, borderColor: color, color }
                      : { background: 'var(--bg-page)', borderColor: 'var(--border-subtle)', color }
                  }
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{picked ? `✓ ${label}` : `+ ${label}`}</span>
                </button>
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
              <span>Выбрано 3 из 3 вариантов — кликните по любому слоту сверху, чтобы освободить место.</span>
            </div>
          )}

          {/* Search Input — always visible near top, never pushed off-screen by Verdict */}
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              id="souvenir-chooser-search"
              name="souvenir-chooser-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск сувенира..."
              aria-label="Поиск сувенира"
              className="w-full min-h-[44px] pl-9 pr-12 sm:pr-11 py-2 text-[15px] t-pill outline-none"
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

          {/* LIVE VERDICT — compact strip below search so search stays visible at top */}
          {verdict.length >= 2 && (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: 'var(--ok)' }}
                >
                  <Trophy className="w-4 h-4" />
                  <span>Вердикт советника</span>
                </div>
                {winner && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isRandomAffixChoiceId(winner.entry.id)) {
                        onPickWinner(winner.entry.id);
                      }
                      onClose();
                    }}
                    className="px-3.5 py-2 min-h-[44px] sm:min-h-[38px] text-[13px] font-extrabold t-pill cursor-pointer flex items-center gap-1.5 shadow"
                    style={{ background: 'var(--ok)', color: '#031a10' }}
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {isRandomAffixChoiceId(winner.entry.id)
                        ? 'Беру примочку (закрыть)'
                        : `Взять ${winner.entry.name}`}
                    </span>
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                {verdict.map((v, idx) => (
                  <div
                    key={v.entry.id}
                    className="t-panel p-2.5 flex items-start gap-2.5"
                    style={
                      idx === 0
                        ? { borderColor: 'var(--ok)', background: 'var(--ok-soft)' }
                        : undefined
                    }
                  >
                    <EntityIcon
                      src={v.entry.img}
                      alt={v.entry.name}
                      fallbackIcon={isRandomAffixChoiceId(v.entry.id) ? 'sparkles' : 'gift'}
                      className="w-10 h-10 object-cover rounded border shrink-0"
                      style={{ borderColor: idx === 0 ? 'var(--ok)' : 'var(--border-subtle)' }}
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-bold text-[15px]">{v.entry.name}</span>
                          <span
                            className="text-xs font-extrabold px-2 py-0.5 t-pill"
                            style={
                              idx === 0
                                ? { background: 'var(--ok)', color: '#031a10' }
                                : { background: 'var(--bg-page)', color: 'var(--text-muted)' }
                            }
                          >
                            {v.verdictTag} ({v.score}%)
                          </span>
                        </div>
                        {idx > 0 && !isRandomAffixChoiceId(v.entry.id) && (
                          <button
                            type="button"
                            onClick={() => {
                              onPickWinner(v.entry.id);
                              onClose();
                            }}
                            className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer"
                            style={{
                              background: 'var(--bg-page)',
                              border: '1px solid var(--border-subtle)',
                              color: 'var(--text-main)',
                            }}
                          >
                            Всё равно взять
                          </button>
                        )}
                      </div>
                      <p className="text-[13px] m-0 leading-snug" style={{ color: 'var(--text-main)' }}>
                        {v.reason}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Souvenir Picker — split into Personal and Shared sections */}
          <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>

            {totalFiltered === 0 ? (
              <div className="t-panel p-5 text-center space-y-2">
                <div className="text-[15px] font-bold" style={{ color: 'var(--text-main)' }}>
                  Сувенир «{search}» не найден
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
              <div className="space-y-3">
                {filteredPersonal.length > 0 && (
                  <div className="space-y-2">
                    <h3
                      className="text-xs font-bold uppercase tracking-wide m-0"
                      style={{ color: 'var(--accent)' }}
                    >
                      Личные сувениры ({filteredPersonal.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {filteredPersonal.map((s) => renderPickerCard(s, true))}
                    </div>
                  </div>
                )}

                {filteredShared.length > 0 && (
                  <div className="space-y-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3
                      className="text-xs font-bold uppercase tracking-wide m-0"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Общие сувениры ({filteredShared.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {filteredShared.map((s) => renderPickerCard(s, false))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
