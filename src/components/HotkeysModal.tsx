import { useEffect } from 'react';
import type { JSX } from 'react';
import { Keyboard, X } from 'lucide-react';

interface HotkeysModalProps {
  open: boolean;
  onClose: () => void;
}

interface HotkeyRow {
  keys: string[];
  ruHint?: string;
  description: string;
}

const HOTKEY_ROWS: HotkeyRow[] = [
  {
    keys: ['C'],
    ruHint: 'С',
    description: 'Сравнить 3 сувенира (на экране героя)',
  },
  {
    keys: ['A'],
    ruHint: 'Ф',
    description: 'Сравнить 3 примочки (на экране героя)',
  },
  {
    keys: ['N'],
    ruHint: 'Т',
    description: 'Открыть/закрыть «Напёрстки»',
  },
  {
    keys: ['H'],
    ruHint: 'Р',
    description: 'Переключить «Подробная» ↔ «HUD»',
  },
  {
    keys: ['Ctrl', 'Z'],
    description: 'Отменить сброс сборки (Undo)',
  },
  {
    keys: ['/'],
    description: 'Перейти в поиск на текущем экране',
  },
  {
    keys: ['?'],
    description: 'Показать/скрыть эту шпаргалку',
  },
];

export function HotkeysModal({ open, onClose }: HotkeysModalProps): JSX.Element | null {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 backdrop-blur-sm"
      style={{ background: 'rgba(6,6,10,0.80)' }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="hotkeys-modal-title"
        className="t-card t-card-featured w-full max-w-md overflow-hidden shadow-2xl"
        style={{ background: 'var(--surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-subtle)', background: 'var(--surface-elevated)' }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Keyboard className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
            <div className="min-w-0">
              <h2 id="hotkeys-modal-title" className="theme-heading text-lg font-bold m-0 truncate">
                Горячие клавиши
              </h2>
              <p className="text-xs m-0" style={{ color: 'var(--text-muted)' }}>
                Работают в русской и английской раскладках
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть шпаргалку клавиш"
            className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] t-pill border flex items-center justify-center cursor-pointer shrink-0 transition hover:opacity-90"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hotkeys list */}
        <div className="p-4 space-y-2">
          {HOTKEY_ROWS.map((row) => (
            <div
              key={row.keys.join('+')}
              className="t-panel px-3 py-2 flex items-center justify-between gap-3"
            >
              <span className="text-[13px] leading-snug" style={{ color: 'var(--text-main)' }}>
                {row.description}
              </span>
              <div className="flex items-center gap-1 shrink-0">
                {row.keys.map((keyLabel, idx) => (
                  <span key={keyLabel} className="inline-flex items-center gap-1">
                    {idx > 0 && (
                      <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                        +
                      </span>
                    )}
                    <kbd
                      className="px-2 py-1 rounded border font-mono text-xs font-bold leading-none"
                      style={{
                        background: 'var(--bg-page)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--accent)',
                      }}
                    >
                      {keyLabel}
                    </kbd>
                  </span>
                ))}
                {row.ruHint && (
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    ({row.ruHint})
                  </span>
                )}
              </div>
            </div>
          ))}

          <p className="text-xs m-0 pt-1 text-center leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Не работают в полях поиска и при Alt-Tab.{' '}
            <span className="whitespace-nowrap">
              Закрыть —{' '}
              <kbd
                className="px-1.5 py-0.5 rounded border font-mono text-xs font-semibold"
                style={{
                  background: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-main)',
                }}
              >
                Esc
              </kbd>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
