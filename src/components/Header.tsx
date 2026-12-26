import { BookOpen, Database, Grid3X3, HelpCircle, Shield, Sun, Swords, Type, Zap, Sparkles } from 'lucide-react';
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
  onOpenShuffle,
  wakeLockSupported,
  wakeLockActive,
  onToggleWakeLock,
}: HeaderProps) {
  return (
    <header
      className="md:sticky md:top-0 z-40 backdrop-blur-md border-b"
      style={{
        background: 'color-mix(in srgb, var(--bg-page) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-2 sm:px-4 py-1 sm:py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-1 sm:gap-x-2 gap-y-1 sm:gap-y-2">
        {/* Brand */}
        <div className="flex items-center gap-1 sm:gap-2 min-h-[44px] sm:min-h-[38px] shrink-0">
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-1 sm:gap-2 min-h-[44px] sm:min-h-[38px] text-left cursor-pointer bg-transparent border-0 p-0 shrink-0"
          >
            <img
              src="./assets/boss/cogliacci.webp"
              alt="Балаган безумия"
              decoding="async"
              fetchPriority="high"
              className="w-6 h-6 sm:w-8 sm:h-8 object-cover t-pill border shrink-0"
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

        {/* Main Nav Tabs — single row on lg+, cleanly wrapped row on <1024px (no collision at 768px) */}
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

        {/* Right: Shuffle Helper + Sources + Font Toggle + Hints Toggle + View Density Switcher */}
        <div className="order-2 lg:order-3 flex items-center gap-0.5 sm:gap-1.5 shrink-0">
          {onOpenShuffle && (
            <button
              type="button"
              onClick={onOpenShuffle}
              aria-label="Трекер мини-игры Напёрстки (4×6)"
              title="Трекер мини-игры «Напёрстки» (Mystery Shuffle 4×6) — запись, авто-распознавание и карта"
              className="w-11 h-11 sm:w-9 sm:h-9 md:w-auto md:h-auto md:px-2.5 md:py-1.5 md:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1.5 transition border whitespace-nowrap shrink-0 hover:opacity-90"
              style={{
                background: 'var(--accent-soft)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent)',
              }}
            >
              <Grid3X3 className="w-4 h-4 md:w-3.5 md:h-3.5 shrink-0" />
              <span className="hidden md:inline">Напёрстки</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSources}
            aria-label="Откуда сборки и данные"
            title="Откуда данные, сборки и проценты (battlepass.ru, сборка 7041)"
            className="w-11 h-11 sm:w-9 sm:h-9 xl:w-auto xl:h-auto xl:px-2.5 xl:py-1.5 xl:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1.5 transition border whitespace-nowrap shrink-0 hover:opacity-90"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <Database className="w-4 h-4 xl:w-3.5 xl:h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span className="hidden xl:inline">Источники</span>
          </button>

          <button
            type="button"
            onClick={onToggleFont}
            aria-label="Переключить шрифт"
            title={
              fontPreset === 'hybrid'
                ? 'Шрифт: Гибрид (русский — Dota, английский — Классика). Клик → Dota'
                : fontPreset === 'dota'
                  ? 'Шрифт: Dota 2 (Reaver + Radiance). Клик → Классика'
                  : 'Шрифт: Классика (Spectral + Golos Text). Клик → Гибрид'
            }
            className="w-11 h-11 sm:w-9 sm:h-9 xl:w-auto xl:h-auto xl:px-2.5 xl:py-1.5 xl:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1.5 transition border whitespace-nowrap shrink-0 hover:opacity-90"
            style={{
              background: 'var(--surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <Type className="w-4 h-4 xl:w-3.5 xl:h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span className="hidden xl:inline">
              {fontPreset === 'hybrid' ? 'Гибрид' : fontPreset === 'dota' ? 'Dota' : 'Классика'}
            </span>
          </button>

          {wakeLockSupported && onToggleWakeLock && (
            <button
              type="button"
              onClick={onToggleWakeLock}
              aria-label="Не гасить экран во время катки"
              aria-pressed={Boolean(wakeLockActive)}
              title="Не гасить экран во время катки (Wake Lock)"
              className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[36px] lg:min-h-[32px] px-2 xl:px-2.5 py-1 text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1.5 transition border whitespace-nowrap shrink-0 hover:opacity-90"
              style={
                wakeLockActive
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
              <Sun className="w-4 h-4 xl:w-3.5 xl:h-3.5 shrink-0" />
              <span className="hidden xl:inline">{wakeLockActive ? 'Не гасить' : 'Экран'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleHints}
            aria-label="Подсказки"
            aria-pressed={showHints}
            title={showHints ? 'Скрыть обучающие подсказки' : 'Показать обучающие подсказки'}
            className="w-11 h-11 sm:w-9 sm:h-9 xl:w-auto xl:h-auto xl:px-2.5 xl:py-1.5 xl:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1.5 transition border whitespace-nowrap shrink-0 hover:opacity-90"
            style={
              showHints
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
            <HelpCircle className="w-4 h-4 xl:w-3.5 xl:h-3.5 shrink-0" />
            <span className="hidden xl:inline">Подсказки</span>
          </button>

          {showDensityToggle && (
            <div
              className="flex items-center p-0.5 sm:p-1 t-pill shrink-0"
              style={{ background: 'var(--surface)', border: '1px solid var(--border-strong)' }}
              title="Вид: «Подробная» (2-колоночный гайд) / «HUD» (компактный 3-колоночный экран)"
            >
              <button
                type="button"
                onClick={() => onChangeTheme('carnival')}
                className="px-1.5 sm:px-2.5 py-1 sm:py-1.5 min-w-[44px] sm:min-w-0 min-h-[44px] sm:min-h-[34px] text-xs sm:text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1 transition whitespace-nowrap"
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
                className="px-1.5 sm:px-2.5 py-1 sm:py-1.5 min-w-[44px] sm:min-w-0 min-h-[44px] sm:min-h-[34px] text-xs sm:text-[13px] font-bold t-pill cursor-pointer flex items-center justify-center gap-1 transition whitespace-nowrap"
                style={
                  theme === 'esports'
                    ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                    : { background: 'transparent', color: 'var(--text-muted)' }
                }
              >
                <Zap className="hidden sm:inline-block w-3.5 h-3.5 shrink-0" />
                <span>HUD</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
