import type { JSX } from 'react';
import { CheckCircle2, Flame, Sparkles } from 'lucide-react';
import type { PurifierAdvice, PurifierTargetAdvice } from '../../engine/advisor';

export interface PurifierBannerProps {
  purifierAdvice: PurifierAdvice;
  compact?: boolean;
}

const PRIORITY_STYLES: Record<
  PurifierTargetAdvice['priority'],
  { bg: string; border: string; color: string }
> = {
  HIGH: {
    bg: 'var(--danger-soft)',
    border: 'var(--danger)',
    color: 'var(--danger)',
  },
  MEDIUM: {
    bg: 'var(--warn-soft)',
    border: 'var(--warn)',
    color: 'var(--warn)',
  },
  LOW: {
    bg: 'var(--surface-elevated)',
    border: 'var(--border-subtle)',
    color: 'var(--text-muted)',
  },
};

export function PurifierBanner({
  purifierAdvice,
  compact = false,
}: PurifierBannerProps): JSX.Element | null {
  if (!purifierAdvice.show) return null;

  const isBuyNow = purifierAdvice.verdict === 'BUY_NOW';
  const needsCleanse = purifierAdvice.needsCleanse;

  const panelBorder = !needsCleanse
    ? 'var(--border-subtle)'
    : isBuyNow
      ? 'var(--danger)'
      : 'var(--warn)';
  const panelBg = !needsCleanse
    ? 'var(--bg-page)'
    : isBuyNow
      ? 'var(--danger-soft)'
      : 'var(--warn-soft)';
  const verdictColor = !needsCleanse
    ? 'var(--ok)'
    : isBuyNow
      ? 'var(--danger)'
      : 'var(--warn)';
  const badgeStyle = !needsCleanse
    ? { background: 'var(--ok-soft)', color: 'var(--ok)', border: '1px solid var(--ok)' }
    : isBuyNow
      ? { background: 'var(--danger)', color: '#1a070b', border: '1px solid var(--danger)' }
      : { background: 'var(--warn)', color: '#140c02', border: '1px solid var(--warn)' };

  return (
    <section
      aria-label="Рекомендация по очищению примочек"
      className={`t-panel ${compact ? 'p-2' : 'p-3'} space-y-2`}
      style={{
        borderColor: panelBorder,
        background: panelBg,
      }}
    >
      <div className={`flex items-start ${compact ? 'gap-2' : 'gap-2.5'}`}>
        <div
          className={`${compact ? 'w-8 h-8' : 'w-10 h-10'} rounded-lg border shrink-0 flex items-center justify-center`}
          style={{
            background: 'var(--surface)',
            borderColor: verdictColor,
          }}
        >
          {needsCleanse ? (
            <Sparkles className="w-4 h-4" style={{ color: verdictColor }} />
          ) : (
            <CheckCircle2 className="w-4 h-4" style={{ color: verdictColor }} />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <span
                className="text-xs font-extrabold px-2.5 py-0.5 t-pill inline-flex items-center gap-1 leading-none"
                style={badgeStyle}
              >
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>{purifierAdvice.decisionLabel}</span>
              </span>
              <span
                className="text-xs font-mono font-bold px-1.5 py-0.5 rounded"
                style={{
                  background: 'var(--bg-page)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                Жутких: {purifierAdvice.cursedCount}
              </span>
            </div>

            <span
              className="text-xs font-mono font-semibold px-2 py-0.5 rounded"
              style={{
                background: 'var(--bg-page)',
                color: 'var(--text-muted)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              {purifierAdvice.shopCost} з. в лавке • {purifierAdvice.discountCost} з. со скидкой −20% •{' '}
              {purifierAdvice.pogoCount}× у Пого
            </span>
          </div>

          <div
            className={`${compact ? 'text-[13px]' : 'text-[15px]'} font-bold leading-snug`}
            style={{ color: 'var(--text-main)' }}
          >
            {purifierAdvice.decisionLabel}: {purifierAdvice.headline}
          </div>

          <p
            className={`${compact ? 'text-[13px] leading-snug' : 'text-[15px] leading-relaxed'} m-0`}
            style={{ color: 'var(--text-muted)' }}
          >
            {purifierAdvice.explanation}
          </p>
        </div>
      </div>

      {purifierAdvice.targets.length > 0 && (
        <div
          className="pt-1.5 border-t space-y-1.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div
            className="text-xs font-bold uppercase tracking-wide"
            style={{ color: 'var(--text-muted)' }}
          >
            Цели к очищению
          </div>
          <div className="space-y-1">
            {purifierAdvice.targets.map((target) => {
              const pStyle = PRIORITY_STYLES[target.priority];
              const isAttached = target.sourceKind === 'attached';
              const penaltyText = isAttached
                ? target.valueText || target.label
                : `${target.label}${target.count > 1 ? ` ×${target.count}` : ''}`;

              return (
                <div
                  key={target.id}
                  className="rounded-lg px-2.5 py-2 border flex flex-wrap items-start gap-2"
                  style={{
                    background: 'var(--surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span
                    className="text-xs font-extrabold px-2 py-0.5 rounded border leading-none shrink-0 mt-0.5"
                    style={{
                      background: pStyle.bg,
                      borderColor: pStyle.border,
                      color: pStyle.color,
                    }}
                  >
                    {target.priorityLabel}
                  </span>

                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {isAttached ? (
                        <span
                          className="text-xs font-semibold px-1.5 py-0.5 rounded leading-none"
                          style={{
                            background: 'var(--accent-soft)',
                            border: '1px solid var(--border-strong)',
                            color: 'var(--accent)',
                          }}
                        >
                          На примочке: {target.parentAffixLabel ?? 'Примочка'}
                        </span>
                      ) : (
                        <span
                          className="text-xs font-semibold px-1.5 py-0.5 rounded leading-none"
                          style={{
                            background: 'var(--danger-soft)',
                            border: '1px solid var(--danger)',
                            color: 'var(--danger)',
                          }}
                        >
                          Отдельная жуткая
                        </span>
                      )}
                      <span
                        className="text-[13px] font-bold"
                        style={{ color: 'var(--text-main)' }}
                      >
                        {penaltyText}
                      </span>
                    </div>

                    <span
                      className="text-xs block leading-snug"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {target.reason}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
