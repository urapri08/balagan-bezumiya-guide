import type { JSX } from 'react';
import { ArrowUp, Gift, Sparkles, Undo2, X } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { EntityIcon } from '../SouvenirCard';

export interface StickyLoadoutBarProps {
  visible: boolean;
  showHints?: boolean;
  heroName: string;
  heroImg: string;
  slotItems: string[];
  hasShard: boolean;
  souvenirCount: number;
  canCompareSouvenirs: boolean;
  hasUndo: boolean;
  onRemoveItem: (itemId: string) => void;
  onScrollToInventory: () => void;
  onOpenSouvenirChooser: () => void;
  onOpenAffixChooser: () => void;
  onUndo?: () => void;
}

const MAX_SLOTS = 6;

export function StickyLoadoutBar({
  visible,
  showHints = true,
  heroName,
  heroImg,
  slotItems,
  hasShard,
  souvenirCount,
  canCompareSouvenirs,
  hasUndo,
  onRemoveItem,
  onScrollToInventory,
  onOpenSouvenirChooser,
  onOpenAffixChooser,
  onUndo,
}: StickyLoadoutBarProps): JSX.Element | null {
  if (!visible) return null;

  const isOverCap = slotItems.length > MAX_SLOTS;
  const isFull = slotItems.length === MAX_SLOTS;
  const emptySlotCount = Math.max(0, MAX_SLOTS - slotItems.length);

  return (
    <>
      {/* Desktop & tablet: compact sticky loadout bar right below Header (2-row header 113px at md, 1-row 61px at lg+) */}
      <div
        className="hidden md:block sticky top-[116px] lg:top-[64px] z-30 mb-3"
        role="region"
        aria-label="Быстрая панель сборки"
      >
        <div
          className="px-3 py-1.5 rounded-xl border backdrop-blur-md flex items-center justify-between gap-2"
          style={{
            background: 'color-mix(in srgb, var(--surface) 94%, transparent)',
            borderColor: 'var(--border-strong)',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
          }}
        >
          {/* Left: hero mini icon + 6 mini-slots + counters */}
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={heroImg}
              alt={heroName}
              title={heroName}
              className="w-7 h-5 rounded object-cover shrink-0 border"
              style={{ borderColor: 'var(--border-subtle)' }}
            />

            <div className="flex items-center gap-1" aria-label="Слоты предметов">
              {slotItems.map((itemId, idx) => {
                const item = ITEMS[itemId];
                const itemName = item?.name ?? itemId;
                const overflow = idx >= MAX_SLOTS;
                return (
                  <button
                    key={`${itemId}-${idx}`}
                    type="button"
                    onClick={() => onRemoveItem(itemId)}
                    title={`Убрать ${itemName}`}
                    aria-label={`Убрать ${itemName}`}
                    className="group relative w-8 h-6 rounded overflow-hidden border cursor-pointer shrink-0 transition-transform hover:scale-105"
                    style={{
                      borderColor: overflow ? 'var(--danger)' : 'var(--accent)',
                      background: 'var(--bg-page)',
                    }}
                  >
                    <EntityIcon
                      src={item?.img}
                      alt={itemName}
                      fallbackIcon="package"
                      glyphOnly
                      className="w-full h-full object-cover"
                    />
                    <span
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(10, 10, 14, 0.72)' }}
                    >
                      <X className="w-3 h-3" style={{ color: 'var(--danger)' }} />
                    </span>
                  </button>
                );
              })}

              {Array.from({ length: emptySlotCount }).map((_, idx) => (
                <div
                  key={`empty-${idx}`}
                  aria-hidden="true"
                  className="w-8 h-6 rounded border border-dashed shrink-0"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    background: 'rgba(255, 255, 255, 0.02)',
                  }}
                />
              ))}
            </div>

            <span
              className="text-xs font-mono font-bold px-2 py-0.5 t-pill border whitespace-nowrap"
              style={
                isOverCap
                  ? {
                      background: 'var(--danger-soft)',
                      borderColor: 'var(--danger)',
                      color: 'var(--danger)',
                    }
                  : isFull
                    ? {
                        background: 'var(--ok-soft)',
                        borderColor: 'var(--ok)',
                        color: 'var(--ok)',
                      }
                    : {
                        background: 'var(--surface-elevated)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-muted)',
                      }
              }
            >
              {slotItems.length}/{MAX_SLOTS}
            </span>

            {hasShard && (
              <span
                className="text-xs font-bold px-2 py-0.5 t-pill border whitespace-nowrap"
                style={{
                  background: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                Shard ✓
              </span>
            )}
          </div>

          {/* Right: quick actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSouvenirChooser}
              disabled={!canCompareSouvenirs}
              title="Сравнить 3 сувенира (клавиша C)"
              className="min-h-[32px] px-2.5 text-xs font-bold t-pill border inline-flex items-center gap-1 whitespace-nowrap transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <Gift className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              Сравнить 3 сув.
              {showHints && (
                <kbd
                  aria-hidden="true"
                  className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded border font-mono text-xs font-semibold leading-none shrink-0"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  C
                </kbd>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenAffixChooser}
              title="Сравнить 3 примочки (клавиша A)"
              className="min-h-[32px] px-2.5 text-xs font-bold t-pill border inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer"
              style={{
                background: 'var(--surface-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
              Сравнить 3 прим.
              {showHints && (
                <kbd
                  aria-hidden="true"
                  className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded border font-mono text-xs font-semibold leading-none shrink-0"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  A
                </kbd>
              )}
            </button>

            {hasUndo && onUndo && (
              <button
                type="button"
                onClick={onUndo}
                title="Отменить (Ctrl+Z)"
                className="min-h-[32px] px-2.5 text-xs font-bold t-pill border inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  background: 'var(--warn-soft)',
                  borderColor: 'var(--warn)',
                  color: 'var(--warn)',
                }}
              >
                <Undo2 className="w-3.5 h-3.5 shrink-0" />
                Отменить
                {showHints && (
                  <kbd
                    aria-hidden="true"
                    className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded border font-mono text-xs font-semibold leading-none shrink-0"
                    style={{
                      background: 'var(--bg-page)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Ctrl+Z
                  </kbd>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onScrollToInventory}
              className="min-h-[32px] px-2.5 text-xs font-bold t-pill border inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--accent)',
                color: 'var(--accent)',
              }}
            >
              <ArrowUp className="w-3.5 h-3.5 shrink-0" />
              Рюкзак
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: fixed bottom thumb bar */}
      <div
        className="md:hidden fixed bottom-2 left-2 right-2 z-30 pb-[env(safe-area-inset-bottom)]"
        role="region"
        aria-label="Быстрая панель сборки"
      >
        <div
          className="rounded-2xl border p-1.5 shadow-2xl backdrop-blur-md flex items-center justify-between gap-1.5"
          style={{
            background: 'color-mix(in srgb, var(--surface) 95%, transparent)',
            borderColor: 'var(--border-strong)',
          }}
        >
          <button
            type="button"
            onClick={onScrollToInventory}
            className="min-h-[44px] flex-1 px-2.5 text-xs font-bold t-pill border cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
            style={{
              background: 'var(--surface-elevated)',
              borderColor: isOverCap ? 'var(--danger)' : 'var(--border-subtle)',
              color: isOverCap ? 'var(--danger)' : 'var(--text-main)',
            }}
          >
            Слоты {slotItems.length}/{MAX_SLOTS} • Сув. {souvenirCount} ↑
          </button>

          <button
            type="button"
            onClick={onOpenSouvenirChooser}
            disabled={!canCompareSouvenirs}
            className="min-h-[44px] px-2.5 text-xs font-bold t-pill border cursor-pointer shrink-0 whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed"
            style={{
              background: 'var(--accent-soft)',
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
            }}
          >
            Сувениры
          </button>

          <button
            type="button"
            onClick={onOpenAffixChooser}
            className="min-h-[44px] px-2.5 text-xs font-bold t-pill border cursor-pointer shrink-0 whitespace-nowrap"
            style={{
              background: 'var(--surface-elevated)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            Примочки
          </button>
        </div>
      </div>
    </>
  );
}
