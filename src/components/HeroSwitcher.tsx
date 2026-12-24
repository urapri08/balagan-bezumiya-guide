import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import type { HeroEntry } from '../types/game';

interface HeroSwitcherProps {
  heroes: HeroEntry[];
  current: HeroEntry;
  onSelect: (heroId: string) => void;
}

function normalize(s: string): string {
  return s.toLowerCase().replace(/ё/g, 'е').trim();
}

/**
 * Компактный переключатель героев: кнопка «Сменить героя» + поповер с поиском
 * по имени / алиасу и списком всех доступных героев. Рассчитан на 31+ героя.
 */
export function HeroSwitcher({ heroes, current, onSelect }: HeroSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  const sorted = useMemo(
    () => [...heroes].sort((a, b) => a.name.localeCompare(b.name, 'ru')),
    [heroes]
  );

  const filtered = useMemo(() => {
    const q = normalize(query);
    if (!q) return sorted;
    return sorted.filter((h) => normalize(`${h.name} ${h.aliases.join(' ')}`).includes(q));
  }, [sorted, query]);

  const close = (returnFocus: boolean) => {
    setOpen(false);
    setQuery('');
    if (returnFocus) triggerRef.current?.focus();
  };

  const select = (heroId: string) => {
    close(true);
    if (heroId !== current.id) onSelect(heroId);
  };

  // Закрытие по Escape и клику / тапу снаружи
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
      }
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        close(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Фокус в поиск и подсветка текущего героя при открытии
  useEffect(() => {
    if (!open) return;
    const idx = sorted.findIndex((h) => h.id === current.id);
    setActiveIdx(Math.max(idx, 0));
    const t = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [open, sorted, current.id]);

  // Держим активный пункт в зоне видимости
  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [open, activeIdx, filtered]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const h = filtered[Math.min(activeIdx, filtered.length - 1)];
      if (h) select(h.id);
    }
  };

  return (
    <div ref={wrapRef} className="sm:relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? close(false) : setOpen(true))}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        title="Сменить героя"
        className="pl-1.5 pr-2.5 py-1 min-h-[38px] sm:min-h-[34px] t-pill border flex items-center gap-2 cursor-pointer whitespace-nowrap transition hover:opacity-90 max-w-full"
        style={{
          background: open ? 'var(--accent-soft)' : 'var(--surface)',
          borderColor: open ? 'var(--accent)' : 'var(--border-subtle)',
          color: 'var(--text-main)',
        }}
      >
        <img
          src={current.img}
          alt=""
          decoding="async"
          className="w-6 h-6 object-cover rounded-full border shrink-0"
          style={{ borderColor: 'var(--accent)' }}
        />
        <span className="flex flex-col items-start leading-tight min-w-0 text-left">
          <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            Сменить героя
          </span>
          <span className="text-[13px] font-bold truncate max-w-[9.5rem] sm:max-w-[13rem]">
            {current.name}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          style={{ color: 'var(--accent)' }}
        />
      </button>

      {open && (
        <div
          className="absolute z-50 left-0 right-0 sm:right-auto top-full mt-1.5 sm:w-[390px] t-card overflow-hidden"
          style={{
            background: 'var(--surface-elevated, var(--surface))',
            border: '1px solid var(--border-strong)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
          }}
        >
          <div className="p-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--text-muted)' }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Поиск героя (RU / EN)..."
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-label="Поиск героя"
                className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-10 py-2 text-[15px] t-pill outline-none"
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Очистить поиск"
                  onClick={() => {
                    setQuery('');
                    setActiveIdx(0);
                    inputRef.current?.focus();
                  }}
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                  style={{ background: 'var(--surface-elevated)', color: 'var(--text-main)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="Герои"
            className="m-0 p-1.5 list-none overflow-y-auto max-h-[min(60vh,420px)] space-y-0.5"
          >
            {filtered.length === 0 && (
              <li className="px-3 py-4 text-[15px] text-center" style={{ color: 'var(--text-muted)' }}>
                Никого не нашли — попробуйте другое имя
              </li>
            )}
            {filtered.map((h, idx) => {
              const isCurrent = h.id === current.id;
              const isActive = idx === activeIdx;
              return (
                <li key={h.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isCurrent}
                    data-idx={idx}
                    onClick={() => select(h.id)}
                    onMouseMove={() => idx !== activeIdx && setActiveIdx(idx)}
                    className="w-full text-left flex items-center gap-2.5 px-2 py-1.5 min-h-[44px] sm:min-h-[38px] cursor-pointer border transition-colors"
                    style={{
                      borderRadius: 'var(--radius-sm)',
                      background: isCurrent
                        ? 'var(--accent-soft)'
                        : isActive
                          ? 'var(--surface)'
                          : 'transparent',
                      borderColor: isCurrent ? 'var(--accent)' : isActive ? 'var(--border-strong)' : 'transparent',
                      color: 'var(--text-main)',
                    }}
                  >
                    <img
                      src={h.img}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 object-cover rounded-full border shrink-0"
                      style={{ borderColor: isCurrent ? 'var(--accent)' : 'var(--border-subtle)' }}
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block text-[14px] font-bold truncate">{h.name}</span>
                      <span className="block text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                        {h.role}
                      </span>
                    </span>
                    {h.inProgress && (
                      <span
                        className="text-xs font-semibold px-1.5 py-0.5 leading-none t-pill border shrink-0"
                        style={{
                          background: 'var(--warn-soft)',
                          borderColor: 'var(--warn)',
                          color: 'var(--warn)',
                        }}
                      >
                        На доработке
                      </span>
                    )}
                    <span
                      className={`tier-${h.tier} text-xs font-extrabold px-1.5 py-0.5 leading-none rounded shrink-0`}
                      title={`${h.tier}-тир`}
                    >
                      {h.tier}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
