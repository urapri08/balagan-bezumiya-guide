import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { HeroCogPlan, UpgradeBranchId } from '../types/game';

interface UpgradeLadderProps {
  plan: HeroCogPlan;
}

type BudgetKey = 'all' | 'b9' | 'b12' | 'b15' | 'b20' | 'b30';

export function UpgradeLadder({ plan }: UpgradeLadderProps) {
  const [budget, setBudget] = useState<BudgetKey>('all');
  const [showSteps, setShowSteps] = useState(false);

  // Плавная и нормализованная интерполяция суммы узлов между b9 и b15 для бюджета ≈12 очков
  const b12Map = useMemo(() => {
    const keys = Array.from(
      new Set<UpgradeBranchId>([
        ...(Object.keys(plan.budgetNodes.b9) as UpgradeBranchId[]),
        ...(Object.keys(plan.budgetNodes.b15) as UpgradeBranchId[]),
      ])
    );
    const investByKey = new Map(plan.ladder.map((b) => [b.id, b.investPct]));

    let sum9 = 0;
    let sum15 = 0;
    const entries = keys.map((k) => {
      const low = plan.budgetNodes.b9[k] ?? 0;
      const high = Math.max(low, plan.budgetNodes.b15[k] ?? low);
      sum9 += low;
      sum15 += high;
      const exactMid = (low + high) / 2;
      const val = Math.round(exactMid);
      return {
        k,
        low,
        high,
        val,
        frac: exactMid - Math.floor(exactMid),
        invest: investByKey.get(k) ?? 0,
      };
    });

    const target = Math.min(sum15, Math.max(sum9, Math.round((sum9 + sum15) / 2)));
    let current = entries.reduce((acc, e) => acc + e.val, 0);

    // Нормализуем сумму ровно к середине между b9 и b15 без резких скачков
    while (current > target) {
      const candidates = entries
        .filter((e) => e.val > e.low)
        .sort((a, b) => a.invest - b.invest || b.val - a.val);
      if (candidates.length === 0) break;
      candidates[0].val -= 1;
      current -= 1;
    }
    while (current < target) {
      const candidates = entries
        .filter((e) => e.val < e.high)
        .sort((a, b) => b.invest - a.invest || b.frac - a.frac);
      if (candidates.length === 0) break;
      candidates[0].val += 1;
      current += 1;
    }

    const out: Partial<Record<UpgradeBranchId, number>> = {};
    for (const e of entries) {
      if (e.val > 0) out[e.k] = e.val;
    }
    return out;
  }, [plan.budgetNodes, plan.ladder]);

  const activeBudgetMap =
    budget === 'all'
      ? null
      : budget === 'b12'
        ? b12Map
        : plan.budgetNodes[budget];

  const activeBudgetTotal = activeBudgetMap
    ? Object.values(activeBudgetMap).reduce((acc, n) => acc + (n ?? 0), 0)
    : null;

  return (
    <div className="space-y-3.5">
      <div className="space-y-1">
        <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-main)' }}>
          {plan.metaBranches}
        </p>
        <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {plan.why}
        </p>
      </div>

      {/* 8-Branch Color-Coded Segmented Bar Chart — zero overlap at 1024/1440px! */}
      <div
        className="t-panel p-3.5 sm:p-4 space-y-2.5"
        style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
      >
        {plan.ladder.map((branch) => {
          const recNodes = activeBudgetMap ? (activeBudgetMap[branch.id] ?? 0) : null;

          return (
            <div
              key={branch.id}
              className="grid grid-cols-1 md:grid-cols-[156px_minmax(0,1fr)_auto] items-center gap-2 md:gap-4"
            >
              {/* Icon + Branch Name */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    background: `color-mix(in srgb, ${branch.color} 18%, transparent)`,
                    boxShadow: `0 0 12px color-mix(in srgb, ${branch.color} 30%, transparent)`,
                    border: `1px solid color-mix(in srgb, ${branch.color} 45%, transparent)`,
                  }}
                >
                  <img src={branch.icon} alt={branch.name} loading="lazy" decoding="async" className="w-4 h-4 object-contain" />
                </div>
                <span className="font-bold text-[15px] truncate" style={{ color: 'var(--text-main)' }}>
                  {branch.name}
                </span>
              </div>

              {/* 8 Segments */}
              <div className="grid grid-cols-8 gap-1.5 items-center min-w-0">
                {branch.segments.map((alpha, idx) => {
                  const nodeNum = idx + 1;
                  const isRecommended = recNodes !== null ? nodeNum <= recNodes : false;
                  const fillOpacity =
                    recNodes !== null ? (isRecommended ? 0.95 : 0.14) : Math.max(0.14, alpha);

                  return (
                    <div
                      key={idx}
                      title={`${branch.name} — узел ${nodeNum}/8 (${Math.round(alpha * 100)}% игроков доходят сюда)`}
                      className="h-3 rounded-full transition-all duration-200"
                      style={{
                        backgroundColor: branch.color,
                        opacity: fillOpacity,
                        boxShadow:
                          recNodes !== null && isRecommended
                            ? `0 0 10px color-mix(in srgb, ${branch.color} 65%, transparent)`
                            : 'none',
                      }}
                    />
                  );
                })}
              </div>

              {/* Right Stats — auto-sized, never overlaps bar */}
              <div className="flex flex-wrap items-center justify-between md:justify-end gap-x-3 gap-y-1 text-[13px] tabular-nums md:min-w-[255px]">
                {recNodes !== null ? (
                  <span
                    className="font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap"
                    style={
                      recNodes > 0
                        ? {
                            background: `color-mix(in srgb, ${branch.color} 22%, transparent)`,
                            color: branch.color,
                            border: `1px solid color-mix(in srgb, ${branch.color} 55%, transparent)`,
                          }
                        : { color: 'var(--text-muted)' }
                    }
                  >
                    {recNodes > 0 ? `Качать: ${recNodes} / 8 узлов` : 'Пока пропустить'}
                  </span>
                ) : (
                  <>
                    <span className="whitespace-nowrap">
                      <strong className="text-[15px] font-mono" style={{ color: 'var(--text-main)' }}>
                        {branch.investPct}%
                      </strong>{' '}
                      <span style={{ color: 'var(--text-muted)' }}>вкладывают</span>
                    </span>
                    <span className="whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
                      {branch.to4Pct}% — до 4-го
                    </span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Budget Selector (complete contiguous ranges: до 9 | ≈10–14 | 15–19 | 20–29 | 30+) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
          <span style={{ color: 'var(--text-muted)' }} className="mr-1 font-semibold">
            У меня очков:
          </span>
          {(
            [
              ['all', 'Все игроки'],
              ['b9', 'до 9'],
              ['b12', '≈10–14'],
              ['b15', '15–19'],
              ['b20', '20–29'],
              ['b30', '30+'],
            ] as const
          ).map(([key, label]) => {
            const active = budget === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setBudget(key)}
                className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold rounded-full cursor-pointer transition border"
                style={
                  active
                    ? {
                        background: 'var(--accent)',
                        color: 'var(--accent-text)',
                        borderColor: 'var(--accent)',
                      }
                    : {
                        background: 'var(--bg-page)',
                        color: 'var(--text-main)',
                        borderColor: 'var(--border-subtle)',
                      }
                }
              >
                {label}
              </button>
            );
          })}
          {budget === 'b12' && activeBudgetTotal !== null && (
            <span className="text-xs font-semibold px-2 py-0.5 t-pill" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
              ≈12 очков ({activeBudgetTotal} узл.)
            </span>
          )}
        </div>

        {plan.steps.length > 0 && (
          <button
            type="button"
            onClick={() => setShowSteps((v) => !v)}
            className="text-[13px] font-bold px-2.5 py-1.5 min-h-[44px] sm:min-h-[36px] t-pill cursor-pointer flex items-center gap-1 border"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent)',
            }}
          >
            <span>Пошаговый план по шестерёнкам</span>
            {showSteps ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Rendered plan.steps */}
      {showSteps && plan.steps.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[15px]">
          {plan.steps.map((st) => (
            <div
              key={st.points}
              className="t-panel p-2.5 space-y-1"
              style={{ background: 'var(--bg-page)' }}
            >
              <div className="flex items-center justify-between gap-2">
                <strong style={{ color: 'var(--accent)' }}>{st.points} очков</strong>
                <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                  ~{st.cogs} шест.
                </span>
              </div>
              <div style={{ color: 'var(--text-main)' }}>{st.build}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
