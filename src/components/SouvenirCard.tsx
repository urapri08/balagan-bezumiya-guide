import { useEffect, useState, type CSSProperties } from 'react';
import { Check, Gift, Info, Package, Sparkles } from 'lucide-react';
import type { SouvenirEntry } from '../types/game';

export interface EntityIconProps {
  src?: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallbackIcon?: 'gift' | 'package' | 'sparkles';
  glyphOnly?: boolean;
}

/**
 * Безопасная иконка для сувениров, предметов и компонентов:
 * при пустом `src` (`''`) или ошибке загрузки не рендерит `<img>`,
 * а показывает аккуратную графитово-золотую плашку с монограммой или иконкой.
 */
export function EntityIcon({
  src,
  alt,
  className = '',
  style,
  fallbackIcon = 'gift',
  glyphOnly = false,
}: EntityIconProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const trimmed = src?.trim() ?? '';
  if (!trimmed || failed) {
    const initials = alt
      .split(/[\s'"—-]+/)
      .filter((w) => w.length > 0 && /[a-zA-Zа-яА-ЯёЁ0-9]/.test(w[0]))
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');

    const Icon =
      fallbackIcon === 'package'
        ? Package
        : fallbackIcon === 'sparkles'
          ? Sparkles
          : Gift;

    return (
      <div
        role="img"
        aria-label={alt}
        title={alt}
        className={`${className} border flex items-center justify-center select-none`}
        style={{
          background:
            'linear-gradient(135deg, rgba(42,37,30,0.96) 0%, rgba(22,20,18,0.98) 100%)',
          borderColor: 'rgba(244,190,79,0.45)',
          color: '#f4be4f',
          ...style,
        }}
      >
        {!glyphOnly && initials ? (
          <span className="font-mono font-bold text-xs leading-none tracking-tight">
            {initials}
          </span>
        ) : (
          <Icon className={glyphOnly ? 'w-3 h-3' : 'w-4 h-4'} />
        )}
      </div>
    );
  }

  return (
    <img
      src={trimmed}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}

export function scoreBadgeClass(score: number): string {
  if (score >= 95) return 'score-crit';
  if (score >= 88) return 'score-high';
  return 'score-med';
}

export function renderScoreBadge(score: number, compact = false) {
  if (score >= 95) {
    return (
      <span
        className={`score-crit text-xs ${compact ? 'px-1.5' : 'px-2'} font-extrabold py-0.5 t-pill whitespace-nowrap leading-none`}
      >
        {compact ? `${score}%` : `${score}% • Топ`}
      </span>
    );
  }
  if (score >= 88) {
    return (
      <span
        className={`score-high text-xs ${compact ? 'px-1.5' : 'px-2'} font-extrabold py-0.5 t-pill whitespace-nowrap leading-none`}
      >
        {compact ? `${score}%` : `${score}% • Сильно`}
      </span>
    );
  }
  return (
    <span
      className={`score-med text-xs ${compact ? 'px-1.5' : 'px-2'} font-bold py-0.5 t-pill whitespace-nowrap leading-none`}
    >
      {compact ? `${score}%` : `${score}% • Хорошо`}
    </span>
  );
}

export interface PersonalSouvenirCardProps {
  souvenir: SouvenirEntry;
  active: boolean;
  isInspected: boolean;
  isSynergyHighlighted?: boolean;
  score: number;
  reason: string;
  subtitle?: string;
  compact?: boolean;
  onToggle: () => void;
  onInspect: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}

/**
 * Общая карточка личного сувенира для обоих режимов («Подробная» и «HUD»).
 * A6: название всегда с line-clamp-2 leading-tight + title; бейдж 99% / ✓ строго ПОД названием.
 * A5: кнопка (i) визуально 26–28px, но реальная хит-зона ≥36×36px на <640px и зазор ≥6px от чипа.
 * A8: не более 3 акцентных цветов в карточке (нейтральный фон, акцентная рамка, бейдж оценки).
 */
export function PersonalSouvenirCard({
  souvenir,
  active,
  isInspected,
  isSynergyHighlighted = false,
  score,
  reason,
  subtitle,
  compact = false,
  onToggle,
  onInspect,
  onHoverStart,
  onHoverEnd,
}: PersonalSouvenirCardProps) {
  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`inv-chip ${active ? 'owned' : ''} ${isSynergyHighlighted ? 'bb-synergy-glow' : ''} flex items-center gap-1.5 min-w-0 ${compact ? 'p-1' : 'p-1.5'}`}
      style={
        isInspected
          ? {
              borderColor: 'var(--border-strong)',
              boxShadow: '0 0 0 1px var(--border-strong)',
            }
          : undefined
      }
    >
      <button
        type="button"
        onClick={onToggle}
        title={`${souvenir.name} — ${reason}`}
        className={`flex-1 min-w-0 ${compact ? 'p-0.5 min-h-[44px] gap-1.5' : 'p-1 min-h-[50px] gap-2'} flex items-center text-left cursor-pointer bg-transparent border-0`}
      >
        <EntityIcon
          src={souvenir.img}
          alt={souvenir.name}
          className={`${compact ? 'w-8 h-8' : 'w-9 h-9'} object-cover rounded border shrink-0`}
          style={{ borderColor: active ? 'var(--accent)' : 'var(--border-subtle)' }}
        />
        <div className="min-w-0 flex-1 space-y-1">
          <div
            title={souvenir.name}
            className="text-[13px] font-bold leading-tight line-clamp-2 break-words"
            style={{ color: active ? 'var(--accent)' : 'var(--text-main)' }}
          >
            {souvenir.name}
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {active ? (
              <span
                className="inline-block text-xs font-extrabold px-1.5 py-0.5 t-pill leading-none whitespace-nowrap"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                {compact ? '✓' : '✓ Взят'}
              </span>
            ) : (
              renderScoreBadge(score, true)
            )}
            {subtitle && (
              <span
                className="text-xs leading-none truncate"
                style={{ color: 'var(--text-muted)' }}
              >
                {subtitle}
              </span>
            )}
          </div>
        </div>
      </button>

      <button
        type="button"
        aria-label={`Подробнее о сувенире ${souvenir.name}`}
        aria-pressed={isInspected}
        title="Подробный разбор сувенира"
        onClick={onInspect}
        className="min-w-[44px] min-h-[44px] sm:min-w-[28px] sm:min-h-[28px] shrink-0 flex items-center justify-center cursor-pointer bg-transparent border-0 p-0"
      >
        <span
          className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] rounded-md flex items-center justify-center border transition"
          style={{
            borderColor: isInspected ? 'var(--border-strong)' : 'var(--border-subtle)',
            background: isInspected ? 'var(--accent-soft)' : 'var(--surface)',
            color: isInspected ? 'var(--accent)' : 'var(--text-muted)',
          }}
        >
          <Info className="w-3.5 h-3.5" />
        </span>
      </button>
    </div>
  );
}

export interface SouvenirChipProps {
  souvenir: SouvenirEntry;
  active: boolean;
  isInspected: boolean;
  isSynergyHighlighted?: boolean;
  score: number;
  reason: string;
  compact?: boolean;
  onToggle: () => void;
  onInspect: () => void;
  onHoverStart?: () => void;
  onHoverEnd?: () => void;
}

/**
 * Общий чип общего сувенира для обоих режимов («Подробная» и «HUD»).
 * A5: визуально компактная кнопка (i) 26px с хит-зоной ≥36×36px на <640px и зазором ≥6px от чипа.
 */
export function SouvenirChip({
  souvenir,
  active,
  isInspected,
  isSynergyHighlighted = false,
  score,
  reason,
  compact = false,
  onToggle,
  onInspect,
  onHoverStart,
  onHoverEnd,
}: SouvenirChipProps) {
  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`inv-chip ${active ? 'owned' : ''} ${isSynergyHighlighted ? 'bb-synergy-glow' : ''} max-w-full inline-flex items-center gap-1.5 ${compact ? 'pl-1.5 pr-0.5' : 'pl-2 pr-1'}`}
      style={
        isInspected
          ? {
              borderColor: 'var(--border-strong)',
              boxShadow: '0 0 0 1px var(--border-strong)',
            }
          : undefined
      }
    >
      <button
        type="button"
        onClick={onToggle}
        title={`${souvenir.name} — ${reason}`}
        className="py-1 min-h-[44px] sm:py-0.5 sm:min-h-[30px] flex items-center gap-1.5 min-w-0 cursor-pointer bg-transparent border-0 text-left"
      >
        <EntityIcon
          src={souvenir.img}
          alt={souvenir.name}
          glyphOnly
          className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} object-cover rounded shrink-0`}
        />
        <span
          title={souvenir.name}
          className="text-[13px] font-semibold truncate leading-tight"
          style={{ color: active ? 'var(--accent)' : 'var(--text-main)' }}
        >
          {souvenir.name}
        </span>
        {active ? (
          <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
        ) : score >= 85 ? (
          <span
            className={`${scoreBadgeClass(score)} text-xs font-extrabold px-1.5 py-0.5 t-pill leading-none shrink-0`}
          >
            {score}%
          </span>
        ) : null}
      </button>

      <button
        type="button"
        aria-label={`Подробнее о сувенире ${souvenir.name}`}
        aria-pressed={isInspected}
        title="Подробный разбор сувенира"
        onClick={onInspect}
        className="min-w-[44px] min-h-[44px] sm:min-w-[26px] sm:min-h-[26px] shrink-0 flex items-center justify-center cursor-pointer bg-transparent border-0 p-0"
      >
        <span
          className="w-[26px] h-[26px] rounded flex items-center justify-center border transition"
          style={{
            borderColor: isInspected ? 'var(--border-strong)' : 'var(--border-subtle)',
            background: isInspected ? 'var(--accent-soft)' : 'var(--surface)',
            color: isInspected ? 'var(--accent)' : 'var(--text-muted)',
          }}
        >
          <Info className="w-3 h-3" />
        </span>
      </button>
    </div>
  );
}
