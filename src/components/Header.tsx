import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Database,
  Grid3X3,
  HelpCircle,
  Keyboard,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Swords,
  Type,
  Zap,
} from 'lucide-react';
import type { AppTab, FontPreset, ThemeMode } from '../types/game';

interface HeaderProps {
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  fontPreset: FontPreset;
  onToggleFont: () => void;
  showHints: boolean;
  onToggleHints: () => void;
  activeTab: AppTab;
  showDensityToggle: boolean;
  onSelectTab: (tab: AppTab) => void;
  onGoHome: () => void;
  onOpenSources?: () => void;
  onOpenHotkeys?: () => void;
  onOpenShuffle?: () => void;
  wakeLockSupported?: boolean;
  wakeLockActive?: boolean;
  onToggleWakeLock?: () => void;
}

export function Header({
  theme,
  onChangeTheme,
  fontPreset,
  onToggleFont,
  showHints,
  onToggleHints,
  activeTab,
  showDensityToggle,
  onSelectTab,
  onGoHome,
  onOpenSources,
  onOpenHotkeys,
  onOpenShuffle,
  wakeLockSupported,
  wakeLockActive,
  onToggleWakeLock,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const fontLabel = fontPreset === 'hybrid' ? 'Гибрид' : fontPreset === 'dota' ? 'Dota' : 'Классика';

  return (
    <header
      className="md:sticky md:top-0 z-40 backdrop-blur-md border-b"
      style={{
        background: 'color-mix(in srgb, var(--bg-page) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-1 sm:py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-1.5 sm:gap-x-2 gap-y-1 sm:gap-y-2">
        {/* Brand */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-h-[44px] sm:min-h-[38px] shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-1.5 sm:gap-2 min-h-[44px] sm:min-h-[38px] text-left cursor-pointer bg-transparent border-0 p-0 shrink-0"
          >
            <img
              src="./assets/boss/cogliacci.webp"
              alt="Балаган безумия"
              decoding="async"
              fetchPriority="high"
              className="w-7 h-7 sm:w-8 sm:h-8 object-cover t-pill border shrink-0"
              style={{ borderColor: 'var(--border-strong)' }}
            />
            <div className="leading-tight min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="theme-heading font-bold text-[13px] tracking-normal sm:text-base whitespace-nowrap"
                  style={{ color: 'var(--text-main)' }}
                >
                  БАЛАГАН БЕЗУМИЯ
                </span>
              </div>
              {showHints && (
                <div className="text-xs hidden xl:block" style={{ color: 'var(--text-muted)' }}>
                  Советник билдов для Dota 2
                </div>
              )}
            </div>
          </button>
          <button
            type="button"
            onClick={onOpenSources}
            className="hidden xl:inline-flex items-center gap-1 text-xs px-1.5 py-0.5 t-pill font-bold font-mono cursor-pointer border-0 transition hover:opacity-85 shrink-0"
            title="Откуда данные и сборки (патч 7.42a, сборка 7041, 17 дек. 2026)"
            style={{ background: 'var(--secondary-soft)', color: 'var(--danger)' }}
          >
            7.42a • 7041
          </button>
        </div>

        {/* Main Nav Tabs — single row on lg+, cleanly wrapped row on <1024px */}
        <nav
          aria-label="Основная навигация"
          className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-center p-0.5 sm:p-1 t-pill gap-1"
          style={{ background: 'var(--surface)', border: '1px solid var(--border-subtle)' }}
        >
          {(
            [
              { id: 'heroes', label: 'Герои', icon: Shield },
              { id: 'items', label: 'Предметы', icon: BookOpen },
              { id: 'bosses', label: 'Боссы', icon: Swords },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                className="flex-1 lg:flex-initial justify-center px-2.5 sm:px-3.5 py-1 sm:py-1.5 min-h-[44px] sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5 transition whitespace-nowrap"
                style={
                  active
                    ? {
                        background: 'var(--surface-elevated)',
                        color: 'var(--accent)',
                        border: '1px solid var(--border-strong)',
                      }
                    : {
                        background: 'transparent',
                        color: 'var(--text-muted)',
                        border: '1px solid transparent',
                      }
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Shuffle Helper + View Density Switcher + Compact Settings Popover */}
        <div className="order-2 lg:order-3 flex items-center gap-1 sm:gap-1.5 shrink-0">
          {onOpenShuffle && (
            <button
              type="button"
              onClick={onOpenShuffle}
              aria-label="Трекер мини-игры Напёрстки (4×6)"
              title="Трекер мини-игры «Напёрстки» (Mystery Shuffle 4×6) — клавиша N"
              className="w-11 h-11 sm:w-9 sm:h-9 md:w-auto md:h-auto md:px-2.5 md:py-1.5 md:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1.5 transition border whitespace-nowrap shrink-0 hover:opacity-90"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent)',
              }}
            >
              <Grid3X3 className="w-4 h-4 md:w-3.5 md:h-3.5 shrink-0" />
              <span className="hidden md:inline">Напёрстки</span>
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
                  N
                </kbd>
              )}
            </button>
          )}

          {showDensityToggle && (
            <div
              className="flex items-center p-0.5 sm:p-1 t-pill shrink-0"
              style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}
              title="Вид: «Подробная» (2-колоночный гайд) / «HUD» (компактный 3-колоночный экран) — клавиша H"
            >
              <button
                type="button"
                onClick={() => onChangeTheme('carnival')}
                className="px-2 sm:px-2.5 py-1 sm:py-1.5 min-w-[44px] sm:min-w-0 min-h-[44px] sm:min-h-[34px] text-xs sm:text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1 transition whitespace-nowrap"
                style={
                  theme === 'carnival'
                    ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                    : { background: 'transparent', color: 'var(--text-muted)' }
                }
              >
                <Sparkles className="hidden sm:inline-block w-3.5 h-3.5 shrink-0" />
                <span>Подробная</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('esports')}
                className="px-2 sm:px-2.5 py-1 sm:py-1.5 min-w-[44px] sm:min-w-0 min-h-[44px] sm:min-h-[34px] text-xs sm:text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1 transition whitespace-nowrap"
                style={
                  theme === 'esports'
                    ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                    : { background: 'transparent', color: 'var(--text-muted)' }
                }
              >
                <Zap className="hidden sm:inline-block w-3.5 h-3.5 shrink-0" />
                <span>HUD</span>
              </button>
              {showHints && (
                <kbd
                  aria-hidden="true"
                  title="Переключить вид (клавиша H)"
                  className="hidden md:inline-flex items-center px-1.5 py-0.5 ml-1 mr-0.5 rounded border font-mono text-xs font-semibold leading-none shrink-0"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  H
                </kbd>
              )}
            </div>
          )}

          {/* Settings popover (Font, Hints, Wake Lock, Sources) */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Настройки и источники"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              title="Настройки: шрифт, подсказки, экран и источники данных"
              className="w-11 h-11 sm:w-9 sm:h-9 md:min-h-[34px] md:min-w-[34px] t-pill cursor-pointer flex items-center justify-center transition border shrink-0 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
              style={
                menuOpen || wakeLockActive
                  ? {
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent)',
                    }
                  : {
                      background: 'var(--surface)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }
              }
            >
              <Settings className="w-4 h-4 shrink-0" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label="Настройки приложения"
                className="absolute right-0 top-full mt-2 w-64 rounded-xl p-2 space-y-1.5 border shadow-2xl z-50"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={onToggleFont}
                  className="w-full min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer border flex items-center justify-between gap-2 text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                >
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <Type className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>Шрифт</span>
                  </span>
                  <span
                    className="text-xs font-bold px-2 py-0.5 t-pill leading-none"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {fontLabel}
                  </span>
                </button>

                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={showHints}
                  onClick={onToggleHints}
                  className="w-full min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer border flex items-center justify-between gap-2 text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: showHints ? 'var(--border-strong)' : 'var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                >
                  <span className="flex items-center gap-2 text-[13px] font-semibold">
                    <HelpCircle
                      className="w-4 h-4 shrink-0"
                      style={{ color: showHints ? 'var(--accent)' : 'var(--text-muted)' }}
                    />
                    <span>Подсказки</span>
                  </span>
                  <span
                    className="text-xs font-bold px-2 py-0.5 t-pill leading-none"
                    style={
                      showHints
                        ? { background: 'var(--ok-soft)', color: 'var(--ok)' }
                        : { background: 'var(--surface-elevated)', color: 'var(--text-muted)' }
                    }
                  >
                    {showHints ? 'ВКЛ' : 'ВЫКЛ'}
                  </span>
                </button>

                {wakeLockSupported && onToggleWakeLock && (
                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={Boolean(wakeLockActive)}
                    onClick={onToggleWakeLock}
                    className="w-full min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer border flex items-center justify-between gap-2 text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                    style={{
                      background: 'var(--bg-page)',
                      borderColor: wakeLockActive ? 'var(--border-strong)' : 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }}
                  >
                    <span className="flex items-center gap-2 text-[13px] font-semibold">
                      <Sun
                        className="w-4 h-4 shrink-0"
                        style={{ color: wakeLockActive ? 'var(--accent)' : 'var(--text-muted)' }}
                      />
                      <span>Не гасить экран</span>
                    </span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 t-pill leading-none"
                      style={
                        wakeLockActive
                          ? { background: 'var(--ok-soft)', color: 'var(--ok)' }
                          : { background: 'var(--surface-elevated)', color: 'var(--text-muted)' }
                      }
                    >
                      {wakeLockActive ? 'ВКЛ' : 'ВЫКЛ'}
                    </span>
                  </button>
                )}

                {onOpenHotkeys && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenHotkeys();
                    }}
                    className="w-full min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer border flex items-center justify-between gap-2 text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                    style={{
                      background: 'var(--bg-page)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }}
                  >
                    <span className="flex items-center gap-2 text-[13px] font-semibold">
                      <Keyboard className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                      <span>Горячие клавиши</span>
                    </span>
                    <span
                      className="text-xs font-mono font-bold px-1.5 py-0.5 rounded leading-none"
                      style={{
                        background: 'var(--surface-elevated)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--accent)',
                      }}
                    >
                      ?
                    </span>
                  </button>
                )}

                {onOpenSources && (
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenSources();
                    }}
                    className="w-full min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-lg cursor-pointer border flex items-center justify-between gap-2 text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)]"
                    style={{
                      background: 'var(--bg-page)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-main)',
                    }}
                  >
                    <span className="flex items-center gap-2 text-[13px] font-semibold">
                      <Database className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                      <span>Источники данных</span>
                    </span>
                    <span
                      className="text-xs font-mono font-bold px-1.5 py-0.5 t-pill leading-none"
                      style={{ background: 'var(--secondary-soft)', color: 'var(--danger)' }}
                    >
                      7041
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
