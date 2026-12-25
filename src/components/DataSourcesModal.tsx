import { useEffect } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Database,
  ExternalLink,
  Info,
  Sparkles,
  X,
} from 'lucide-react';
import { PATCH_META } from '../data/generated/truth_7041';

interface DataSourcesModalProps {
  onClose: () => void;
}

const PRIMARY_SOURCES = [
  { label: 'Главная и обзор режима', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya' },
  { label: 'Герои, ранги, пулы и 117 билдов', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/geroi' },
  { label: 'Сувениры (184 активных + 2 отключённых)', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/suveniry' },
  { label: 'Примочки (848 записей, грейды 1–7)', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/primochki' },
  { label: 'Реликвии (25 шт. и рецепты)', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/relikvii' },
  { label: 'Лавка, лимиты R1–R13 и цены', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/lavka' },
  { label: 'Патчноут и изменения (17 дек., 7041)', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/izmeneniya' },
  { label: 'Предметы и компоненты', url: 'https://battlepass.ru/dota2/temnyy-karnaval/balagan-bezumiya/predmety' },
];

const SECONDARY_SOURCES = [
  { label: 'midwaymadness.org', desc: 'симулятор билдов и база сувениров/примочек', url: 'https://midwaymadness.org' },
  { label: 'midwaywiki.com/ru/run', desc: 'карточки боссов, способностей и гостей', url: 'https://midwaywiki.com/ru/run' },
  { label: 'escorenews.com', desc: 'гайды по механикам, шестерёнкам и фарму', url: 'https://escorenews.com' },
  { label: 'esport.vision', desc: 'обзоры общих сувениров и тир-листы', url: 'https://esport.vision' },
  { label: 'dota2.ru / Steam / Reddit', desc: 'разборы игроков и тактики на «Безумии»', url: 'https://dota2.ru' },
];

export function DataSourcesModal({ onClose }: DataSourcesModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 backdrop-blur-sm"
      style={{ background: 'rgba(6,6,10,0.78)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sources-modal-title"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto t-card border p-4 sm:p-6 space-y-5 shadow-2xl"
        style={{ borderColor: 'var(--border-strong)', background: 'var(--surface)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Database className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
              <h2 id="sources-modal-title" className="theme-heading text-lg sm:text-xl font-bold m-0">
                Откуда данные, сборки и проценты
              </h2>
            </div>
            <p className="text-[13px] m-0" style={{ color: 'var(--text-muted)' }}>
              Патч <strong style={{ color: 'var(--text-main)' }}>{PATCH_META.dotaPatch}</strong> • сборка{' '}
              <strong className="font-mono" style={{ color: 'var(--accent)' }}>{PATCH_META.patchBuild}</strong> (17 дек. 2026) •{' '}
              {PATCH_META.snapshot}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно источников"
            className="w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center cursor-pointer shrink-0 transition hover:opacity-90"
            style={{
              background: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Real match stats vs advisor score */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="t-panel p-3.5 space-y-2 border" style={{ borderColor: 'var(--ok-soft)' }}>
            <div className="flex items-center gap-2 font-bold text-[15px]" style={{ color: 'var(--ok)' }}>
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span>Реальная статистика матчей</span>
            </div>
            <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
              Пикрейты сувениров (например, <span className="font-mono font-bold">31% / 30% / 22%</span> у Legion Commander),
              проценты прокачки веток за шестерёнки («% вкладывают» и «% до 4-го узла»), ранги и дельта проходимости
              героев на сложности «Безумие» взяты напрямую из снимка{' '}
              <strong>110 366 матчей / 441 264 забега</strong> (24 дек. 2026) на{' '}
              <span style={{ color: 'var(--accent)' }}>battlepass.ru</span>.
            </p>
          </div>

          <div className="t-panel p-3.5 space-y-2 border" style={{ borderColor: 'var(--accent-soft)' }}>
            <div className="flex items-center gap-2 font-bold text-[15px]" style={{ color: 'var(--accent)' }}>
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Что означают проценты советника (99%, 96%...)</span>
            </div>
            <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--text-main)' }}>
              Это <strong>не винрейт матча</strong>, а <strong>оценка приоритета (0–99)</strong>, чтобы быстро сортировать,
              что брать прямо сейчас. Базовый вес задан по мета-сборкам <span style={{ color: 'var(--accent)' }}>battlepass.ru</span>,
              а поверх движок добавляет бонусы за синергии с вашим текущим инвентарём.
            </p>
          </div>
        </div>

        {/* 2. How priority score works */}
        <div className="t-panel p-3.5 sm:p-4 space-y-2.5 border" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2 font-bold text-[15px]" style={{ color: 'var(--text-main)' }}>
            <Info className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>Как советник считает рекомендации в катке</span>
          </div>
          <ul className="m-0 pl-4 space-y-1.5 text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            <li>
              <strong style={{ color: 'var(--text-main)' }}>Изолированные пулы лавки (31/31):</strong> советник рекомендует
              только те предметы и реликвии, которые реально падают этому герою в обычных слотах лавки.
            </li>
            <li>
              <strong style={{ color: 'var(--text-main)' }}>Динамические синергии (31/31 героев):</strong> движок{' '}
              <span className="font-mono">SOUVENIR_SYNERGIES</span> учитывает связки предметов и сувениров для всех 31 героев (Волна 1 + Волна 2): например,{' '}
              <span style={{ color: 'var(--text-main)' }}>Aghanim&apos;s Shard</span> поднимает{' '}
              <span style={{ color: 'var(--text-main)' }}>Bronze Legion Emblem</span> до{' '}
              <span className="font-mono">98%</span>, а ключевые слоты (<span style={{ color: 'var(--text-main)' }}>Battle Fury</span>,{' '}
              <span style={{ color: 'var(--text-main)' }}>Daedalus / Mjollnir</span>,{' '}
              <span style={{ color: 'var(--text-main)' }}>Octarine Core / Spell Prism</span>,{' '}
              <span style={{ color: 'var(--text-main)' }}>Guardian Greaves</span>,{' '}
              <span style={{ color: 'var(--text-main)' }}>Parasma</span>) дают бонус{' '}
              <span className="font-mono">+2…+4</span>; при 2+ личных сувенирах включается гибридный режим (<span className="font-mono">+3</span> к общим усилениям).
            </li>
            <li>
              <strong style={{ color: 'var(--text-main)' }}>Единая формула:</strong> проценты в карточках советника и в
              окне «Сравнить 3 сувенира» считаются одной функцией и всегда совпадают 1-в-1.
            </li>
            <li>
              <strong style={{ color: 'var(--text-main)' }}>Ограничения патча 17 дек.:</strong> 2 глобально отключённых
              сувенира (и <span style={{ color: 'var(--text-main)' }}>Voodoo Staff</span> для Largo) скрыты из советов;
              все боссы помечены аурой <span style={{ color: 'var(--text-main)' }}>True Sight 3500</span>; потолки примочек
              (<span className="font-mono">Ур. 4</span> и минимальные грейды) берутся напрямую из данных сборки 7041.
            </li>
          </ul>
        </div>

        {/* 3. What is verified automatically */}
        <div className="t-panel p-3.5 space-y-2 border" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2 font-bold text-[15px]" style={{ color: 'var(--text-main)' }}>
            <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--ok)' }} />
            <span>Объём проверенной базы (валидатор V01–V13)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            {[
              { value: '31', label: 'герой и пул лавки' },
              { value: '184', label: 'активных сувенира' },
              { value: '25', label: 'реликвий и рецепты' },
              { value: '848', label: 'примочек (все типы)' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg p-2.5 border"
                style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="font-mono font-extrabold text-lg leading-tight" style={{ color: 'var(--accent)' }}>
                  {stat.value}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Фактический слой (цены, рецепты, пулы, описания, грейды примочек, экономика и баны) генерируется из единого
            снимка сборки 7041 и проверяется 13 автопроверками при каждой сборке проекта. Тактические пояснения
            («почему брать», контрмеры против боссов/капитанов и советы по гостям) — редакционная выжимка поверх этих данных.
          </p>
        </div>

        {/* 4. Links */}
        <div className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-center gap-2 font-bold text-[15px]" style={{ color: 'var(--text-main)' }}>
              <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>Основные разделы-источники (battlepass.ru)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {PRIMARY_SOURCES.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 min-h-[44px] sm:min-h-0 rounded-lg border flex items-center justify-between gap-2 text-[13px] no-underline transition hover:opacity-90"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-main)',
                  }}
                >
                  <span className="truncate">{s.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              Дополнительные источники для механик и тактик
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SECONDARY_SOURCES.map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.desc}
                  className="px-2.5 py-1.5 min-h-[44px] sm:min-h-0 t-pill border inline-flex items-center gap-1.5 text-xs no-underline transition hover:opacity-90"
                  style={{
                    background: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <span className="font-semibold" style={{ color: 'var(--text-main)' }}>{s.label}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" style={{ color: 'var(--accent)' }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
