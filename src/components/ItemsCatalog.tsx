import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Coins, Eye, Gem, RotateCcw, Search, Shield, Skull, Sparkles, Tag, X } from 'lucide-react';
import { ITEMS } from '../data/items';
import { HEROES } from '../data/heroes';
import type { ItemCategory } from '../types/game';

const CATEGORIES: Array<'ALL' | ItemCategory> = [
  'ALL',
  'Реликвия',
  'Урон',
  'Магия и КД',
  'Защита и лечение',
  'Аура и поддержка',
  'Обувь',
];

interface AffixGradeRow {
  tier: string;
  nameRu: string;
  nameEn: string;
  color: string;
  img: string;
  source: string;
  note: string;
}

const AFFIX_GRADES: AffixGradeRow[] = [
  {
    tier: 'Ур. 1',
    nameRu: 'Обычная (зелёная)',
    nameEn: 'Common',
    color: '#38c94e',
    img: './assets/grades/grade-common.webp',
    source: 'Лавка с 1-го раунда',
    note: 'Стартовый грейд для первых гнёзд на ранних раундах.',
  },
  {
    tier: 'Ур. 2',
    nameRu: 'Необычная (синяя)',
    nameEn: 'Uncommon',
    color: '#4a9eff',
    img: './assets/grades/grade-uncommon.webp',
    source: 'Лавка / дроп с этапов',
    note: 'Заметное усиление; часто выгодно ставить 2–3 копии ключевой примочки.',
  },
  {
    tier: 'Ур. 3',
    nameRu: 'Редкая (розовая)',
    nameEn: 'Rare',
    color: '#f073d8',
    img: './assets/grades/grade-rare.webp',
    source: 'Лавка (с этапа 2) + сувенирные',
    note: 'С этого грейда открываются сувенирные примочки и редкие статы (+заряды Fervor).',
  },
  {
    tier: 'Ур. 4',
    nameRu: 'Легендарная (золотая)',
    nameEn: 'Legendary',
    color: '#e8a23a',
    img: './assets/grades/grade-legendary.webp',
    source: 'Потолок обычной лавки',
    note: 'Максимум, который можно купить напрямую в лавке (шанс растёт от ветки «Везение»).',
  },
  {
    tier: 'Ур. 5',
    nameRu: 'Древняя (красная)',
    nameEn: 'Ancient',
    color: '#f05a28',
    img: './assets/grades/grade-ancient.webp',
    source: 'Улучшалка (главный топ-грейд в катке)',
    note: 'Не продаётся в лавке — главная цель для Улучшалки из Легендарной (Ур. 4).',
  },
  {
    tier: 'Ур. 6',
    nameRu: 'Божественная (бирюзовая)',
    nameEn: 'Divine',
    color: '#22d3ee',
    img: './assets/grades/grade-divine.webp',
    source: 'Повторное улучшение свыше Древней',
    note: 'Редкий скрытый грейд из файлов игры — получается повторным апгрейдом Древней (Ур. 5).',
  },
  {
    tier: 'Ур. 7',
    nameRu: 'Бессмертная (фиолетовая)',
    nameEn: 'Immortal',
    color: '#c084fc',
    img: './assets/grades/grade-immortal.webp',
    source: 'Предельный скрытый грейд (файлы игры)',
    note: 'Максимальный теоретический грейд при многократном применении Улучшалок.',
  },
  {
    tier: 'Особая',
    nameRu: 'Жуткая (проклятая)',
    nameEn: 'Eldritch',
    color: '#94a3b8',
    img: './assets/grades/grade-eldritch.webp',
    source: 'Со сложности «Шут» и выше',
    note: 'Негативный штраф на примочке. Снимается Очистителем примочек (625 з., 500 со скидкой).',
  },
];

interface CursedAffixRef {
  id: string;
  stat: string;
}

/** Все 11 жутких (проклятых) примочек (C001–C011) из audit/truth_7041.json */
const CURSED_AFFIXES: CursedAffixRef[] = [
  { id: 'C001', stat: '−4 к скорости передвижения' },
  { id: 'C002', stat: '−5 к урону' },
  { id: 'C003', stat: '−1% к усилению заклинаний' },
  { id: 'C004', stat: '−5 к скорости атаки' },
  { id: 'C005', stat: '−30 к здоровью' },
  { id: 'C006', stat: '−30 к мане' },
  { id: 'C007', stat: '+1% к ценам в лавке' },
  { id: 'C008', stat: '−3 к силе' },
  { id: 'C009', stat: '−3 к ловкости' },
  { id: 'C010', stat: '−3 к интеллекту' },
  { id: 'C011', stat: '−2 ко всем атрибутам' },
];

interface ItemAffixRef {
  id: string;
  stat: string;
  description: string;
  values: [string, string, string, string];
  pickRate: number | null;
}

/** Все 6 предметных примочек (I001–I006) из audit/truth_7041.json */
const ITEM_AFFIXES: ItemAffixRef[] = [
  {
    id: 'I001',
    stat: 'Активная способность',
    description: 'значения активной способности предмета',
    values: ['+30%', '+55%', '+80%', '+105%'],
    pickRate: null,
  },
  {
    id: 'I002',
    stat: 'Базовые характеристики',
    description: 'характеристики и пассивные способности предмета',
    values: ['+25%', '+50%', '+75%', '+100%'],
    pickRate: 37,
  },
  {
    id: 'I003',
    stat: 'Второй заряд',
    description: 'доп. заряды активной способности',
    values: ['—', '—', '—', '+1'],
    pickRate: 20,
  },
  {
    id: 'I004',
    stat: 'Общий усилитель',
    description: 'сила остальных примочек предмета',
    values: ['—', '+15%', '+25%', '+35%'],
    pickRate: 42,
  },
  {
    id: 'I005',
    stat: 'Соседний усилитель',
    description: 'сила примочек в гнёздах сверху и снизу',
    values: ['+25%', '+50%', '+75%', '+100%'],
    pickRate: null,
  },
  {
    id: 'I006',
    stat: 'Усилитель Acorn Shot',
    description: 'сила примочек Acorn Shot',
    values: ['+25%', '+50%', '+75%', '+100%'],
    pickRate: null,
  },
];

const SHOP_CAP_SCHEDULE: Array<{ round: string; cap: string }> = [
  { round: 'После R1', cap: '1000' },
  { round: 'После R2', cap: '2000' },
  { round: 'После R3', cap: '3000' },
  { round: 'После R5', cap: '4000' },
  { round: 'После R6', cap: '6000' },
  { round: 'R7–R13', cap: '10 000' },
];

const SHOP_CONSUMABLES: Array<{ name: string; price: string; discount: string; note: string }> = [
  {
    name: 'Дополнительная жизнь',
    price: '500–800',
    discount: '400–640',
    note: 'Клоун 500/400, Остряк 600/480, Шут 700/560, Арлекин / Король кукол / Безумие 800/640 — от покупки к покупке НЕ дорожает.',
  },
  {
    name: 'Очиститель примочек',
    price: '625',
    discount: '500',
    note: 'Снимает жуткие примочки (патч 17 дек.: снижена с 1000; у Пого 2 шт. за выбор).',
  },
  {
    name: 'Улучшалка примочек',
    price: '1500',
    discount: '1200',
    note: '+1 уровень примочки (ур. 5–7 только улучшением или Пого; не работает выше потолка ур. 4).',
  },
  {
    name: 'Тома атрибутов',
    price: '500 (+500)',
    discount: '−20%',
    note: 'Первый том 500, каждый следующий на +500 дороже, без лимита покупок.',
  },
  {
    name: 'Переброс лавки',
    price: '75 (+75/босс)',
    discount: '—',
    note: '75 золота + 75 за каждого пройденного босса (патч 10 дек.); закреплённый предмет остаётся.',
  },
  {
    name: 'Свитки зачарования',
    price: '500 / 1000 / 1600 / 2400',
    discount: '−20%',
    note: 'По уровню примочки: Ур. 1 — 500, Ур. 2 — 1000, Ур. 3 — 1600, Ур. 4 — 2400.',
  },
];

const INVIS_ITEM_NAMES = new Set(['Trickster Cloak', 'Glimmer Cape', 'Shadow Blade', 'Silver Edge']);

interface ItemsCatalogProps {
  showHints: boolean;
  openGradesInitially?: boolean;
}

export function ItemsCatalog({ showHints, openGradesInitially = false }: ItemsCatalogProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'ALL' | ItemCategory>('ALL');
  const [heroFilter, setHeroFilter] = useState<string>('ALL');
  // Свёрнуто по умолчанию, чтобы каталог предметов был сразу на первом экране!
  const [showGrades, setShowGrades] = useState<boolean>(Boolean(openGradesInitially));
  const [showShopRules, setShowShopRules] = useState(false);

  useEffect(() => {
    if (openGradesInitially) {
      setShowGrades(true);
    }
  }, [openGradesInitially]);

  const searchRef = useRef<HTMLInputElement>(null);
  const wave1Heroes = useMemo(() => HEROES.filter((h) => h.wave1Ready), []);
  const allItems = useMemo(() => Object.values(ITEMS), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape' && document.activeElement === searchRef.current) {
        searchRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const hasActiveFilters = search.trim().length > 0 || category !== 'ALL' || heroFilter !== 'ALL';

  const resetFilters = () => {
    setSearch('');
    setCategory('ALL');
    setHeroFilter('ALL');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allItems
      .filter((it) => {
        if (category !== 'ALL' && it.category !== category) return false;
        if (heroFilter !== 'ALL' && !it.recommendedFor.includes('all') && !it.recommendedFor.includes(heroFilter)) {
          return false;
        }
        if (q) {
          const hay = `${it.name} ${it.stats.join(' ')} ${it.components ?? ''} ${it.effect} ${it.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => a.cost - b.cost);
  }, [allItems, search, category, heroFilter]);

  return (
    <div className="space-y-4">
      {/* Compact Header + Collapsible Reference Drawers */}
      <div className="t-card t-card-featured p-3.5 sm:p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="theme-heading text-xl sm:text-2xl font-bold m-0">
              Предметы и рецепты
            </h1>
            {showHints && (
              <p className="text-[15px] m-0 mt-0.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {allItems.length} проверенных предметов и реликвий с иконками компонентов сборки.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowShopRules((v) => !v)}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5 border"
              style={{
                background: showShopRules ? 'var(--accent-soft)' : 'var(--bg-page)',
                borderColor: showShopRules ? 'var(--border-strong)' : 'var(--border-subtle)',
                color: showShopRules ? 'var(--accent)' : 'var(--text-main)',
              }}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Лимиты лавки и −20%</span>
              {showShopRules ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setShowGrades((v) => !v)}
              className="px-3 py-1.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5 border"
              style={{
                background: showGrades ? 'var(--accent-soft)' : 'var(--bg-page)',
                borderColor: showGrades ? 'var(--border-strong)' : 'var(--border-subtle)',
                color: showGrades ? 'var(--accent)' : 'var(--text-main)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Таблица грейдов примочек (1–7)</span>
              {showGrades ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Collapsible Shop Cap + -20% Special Offer + Consumables Table (build 7041) */}
        {showShopRules && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
              <div className="lg:col-span-7 t-panel p-3 space-y-2">
                <div className="text-[13px] font-bold" style={{ color: 'var(--accent)' }}>
                  Потолок цены в лавке по раундам (сборка 7041)
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {SHOP_CAP_SCHEDULE.map((row) => (
                    <div
                      key={row.round}
                      className="rounded px-2 py-1.5 text-center border"
                      style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {row.round}
                      </div>
                      <div className="text-[13px] font-mono font-bold" style={{ color: 'var(--text-main)' }}>
                        {row.cap}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="m-0 text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  R4 и R9 — боссы (отдельного порога нет). Шанс выпадения улучшений уже купленных компонентов{' '}
                  <strong style={{ color: 'var(--text-main)' }}>в 12 раз выше</strong> — собирайте ядро через дешёвые части.
                </p>
              </div>

              <div
                className="lg:col-span-5 t-panel p-3 flex items-start gap-3"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <div className="flex items-center gap-1.5 shrink-0">
                  <img
                    src="./assets/grades/reroll.webp"
                    alt="Обновление лавки"
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 object-contain rounded border p-1"
                    style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                  />
                  <img
                    src="./assets/grades/life.webp"
                    alt="Дополнительная жизнь"
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 object-contain rounded border p-1"
                    style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                  />
                </div>
                <div className="text-[13px] space-y-1 min-w-0">
                  <div className="font-bold flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                    <Tag className="w-3.5 h-3.5 shrink-0" />
                    <span>Спецпредложение лавки (−20%)</span>
                  </div>
                  <p className="m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    В каждой лавке 1 товар со скидкой <strong style={{ color: 'var(--text-main)' }}>−20%</strong> (закрепить нельзя).
                    Дополнительная жизнь: <strong style={{ color: 'var(--text-main)' }}>500–800 → 400–640</strong> (не дорожает),
                    Очиститель: <strong style={{ color: 'var(--text-main)' }}>625 → 500</strong>,
                    Улучшалка: <strong style={{ color: 'var(--text-main)' }}>1500 → 1200</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Таблица расходников лавки (сборка 7041) */}
            <div className="t-panel p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[13px] font-bold" style={{ color: 'var(--accent)' }}>
                  Таблица расходников лавки (сборка 7041)
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    Цена / со скидкой −20%
                  </span>
                  <span className="md:hidden text-xs font-mono" style={{ color: 'var(--accent)' }}>
                    ← прокрутка →
                  </span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="border-b" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                      <th className="py-1.5 pr-3 font-semibold">Товар</th>
                      <th className="py-1.5 pr-3 font-semibold whitespace-nowrap">Цена</th>
                      <th className="py-1.5 pr-3 font-semibold whitespace-nowrap">Со скидкой −20%</th>
                      <th className="py-1.5 font-semibold">Правило (7041)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SHOP_CONSUMABLES.map((row) => (
                      <tr key={row.name} className="border-b last:border-b-0" style={{ borderColor: 'var(--border-subtle)' }}>
                        <td className="py-1.5 pr-3 font-bold whitespace-nowrap" style={{ color: 'var(--text-main)' }}>
                          {row.name}
                        </td>
                        <td className="py-1.5 pr-3 font-mono whitespace-nowrap" style={{ color: 'var(--accent)' }}>
                          {row.price}
                        </td>
                        <td className="py-1.5 pr-3 font-mono whitespace-nowrap" style={{ color: 'var(--ok)' }}>
                          {row.discount}
                        </td>
                        <td className="py-1.5 leading-snug" style={{ color: 'var(--text-muted)' }}>
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Collapsible Affix Grades Table + 11 Cursed (C001–C011) + 6 Item Affixes (I001–I006) */}
        {showGrades && (
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {AFFIX_GRADES.map((g) => (
                <div
                  key={g.nameEn}
                  className="t-panel p-2.5 flex items-start gap-2.5"
                  style={{ borderColor: `${g.color}40` }}
                >
                  <img
                    src={g.img}
                    alt={g.nameRu}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 object-contain rounded-lg p-1 shrink-0"
                    style={{ background: 'var(--bg-page)', border: `1px solid ${g.color}55` }}
                  />
                  <div className="min-w-0 flex-1 space-y-0.5 text-[13px]">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold" style={{ color: g.color }}>
                        {g.nameRu}
                      </span>
                      <span
                        className="font-mono px-1.5 py-0.5 rounded text-xs shrink-0"
                        style={{ background: 'var(--bg-page)', color: g.color }}
                      >
                        {g.tier}
                      </span>
                    </div>
                    <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                      {g.source}
                    </div>
                    <p className="m-0 text-[13px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {g.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* All 11 Cursed (Eldritch) Affixes */}
            <div className="t-panel p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[13px] font-bold flex items-center gap-1.5" style={{ color: 'var(--danger)' }}>
                  <Skull className="w-4 h-4 shrink-0" />
                  <span>Жуткие (проклятые) примочки ({CURSED_AFFIXES.length} шт.)</span>
                </div>
                <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  C001–C011 • снимаются Очистителем (625 / 500 з.)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
                {CURSED_AFFIXES.map((c) => (
                  <div
                    key={c.id}
                    className="rounded px-2.5 py-1.5 flex items-center justify-between gap-2 border"
                    style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="text-[13px] font-semibold" style={{ color: 'var(--text-main)' }}>
                      {c.stat}
                    </span>
                    <span className="text-xs font-mono shrink-0" style={{ color: 'var(--danger)' }}>
                      {c.id}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* All 6 Item Affixes */}
            <div className="t-panel p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[13px] font-bold flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                  <Gem className="w-4 h-4 shrink-0" />
                  <span>Предметные примочки ({ITEM_AFFIXES.length} шт.)</span>
                </div>
                <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                  I001–I006 • Ур. 1 / Ур. 2 / Ур. 3 / Ур. 4
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {ITEM_AFFIXES.map((ia) => (
                  <div
                    key={ia.id}
                    className="rounded p-2.5 space-y-1 border"
                    style={{ background: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-bold" style={{ color: 'var(--text-main)' }}>
                        {ia.stat}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {ia.pickRate !== null && (
                          <span className="text-xs font-mono" style={{ color: 'var(--ok)' }}>
                            {ia.pickRate}%
                          </span>
                        )}
                        <span className="text-xs font-mono" style={{ color: 'var(--accent)' }}>
                          {ia.id}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {ia.description}
                    </div>
                    <div className="grid grid-cols-4 gap-1 pt-1">
                      {ia.values.map((val, idx) => (
                        <span
                          key={`${ia.id}-v-${idx}`}
                          className="text-xs font-mono text-center py-0.5 rounded border"
                          style={{
                            background: 'var(--surface)',
                            borderColor: 'var(--border-subtle)',
                            color: val === '—' ? 'var(--text-muted)' : 'var(--text-main)',
                          }}
                        >
                          {val}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filters (44px mobile search input, clear button, wrap chips, result counter) */}
      <div className="t-card p-3 space-y-2.5">
        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              ref={searchRef}
              id="items-search"
              name="itemsSearch"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Поиск предмета или эффекта..."
              aria-label="Поиск предмета или эффекта"
              className="w-full min-h-[44px] sm:min-h-[40px] pl-9 pr-12 sm:pr-10 py-2 text-[15px] t-pill outline-none"
              style={{
                background: 'var(--bg-page)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            />
            {search ? (
              <button
                type="button"
                aria-label="Очистить поиск"
                onClick={() => setSearch('')}
                className="absolute right-0.5 sm:right-1.5 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-9 sm:h-9 t-pill flex items-center justify-center cursor-pointer border-0"
                style={{ background: 'var(--surface-elevated)', color: 'var(--text-main)' }}
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <kbd
                className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-xs px-1.5 py-0.5 rounded font-mono"
                style={{
                  background: 'var(--surface-elevated)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                /
              </kbd>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className="px-2.5 py-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer transition"
                style={
                  category === c
                    ? { background: 'var(--accent)', color: 'var(--accent-text)', border: '1px solid var(--accent)' }
                    : { background: 'var(--bg-page)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }
                }
              >
                {c === 'ALL' ? 'Все' : c}
              </button>
            ))}
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {/* Mobile (< md): compact hero <select> so item catalog starts immediately */}
          <div className="flex md:hidden items-center gap-2 flex-1 min-w-[200px]">
            <label
              htmlFor="items-hero-filter"
              className="text-[13px] font-semibold shrink-0"
              style={{ color: 'var(--text-muted)' }}
            >
              Под героя:
            </label>
            <select
              id="items-hero-filter"
              name="heroFilter"
              value={heroFilter}
              onChange={(e) => setHeroFilter(e.target.value)}
              className="flex-1 min-h-[44px] px-3 py-2 text-[13px] font-bold t-pill outline-none cursor-pointer"
              style={{
                background: 'var(--bg-page)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <option value="ALL">Все герои</option>
              {wave1Heroes.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>

          {/* Desktop (md+): quick hero filter pills */}
          <div className="hidden md:flex flex-wrap items-center gap-1.5">
            <span className="text-[13px] font-semibold mr-1" style={{ color: 'var(--text-muted)' }}>
              Под героя:
            </span>
            <button
              type="button"
              onClick={() => setHeroFilter('ALL')}
              className="px-2.5 py-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer"
              style={
                heroFilter === 'ALL'
                  ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                  : { background: 'var(--bg-page)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }
              }
            >
              Все
            </button>
            {wave1Heroes.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHeroFilter(h.id)}
                className="px-2.5 py-1.5 min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-[34px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1.5"
                style={
                  heroFilter === h.id
                    ? { background: 'var(--accent)', color: 'var(--accent-text)' }
                    : { background: 'var(--bg-page)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }
                }
              >
                <img src={h.img} alt={h.name} loading="lazy" decoding="async" className="w-5 h-3.5 object-cover rounded-sm" />
                <span>{h.name}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-[13px]" style={{ color: 'var(--text-muted)' }}>
            <span>
              Найдено: <strong className="font-mono" style={{ color: 'var(--text-main)' }}>{filtered.length}</strong> из {allItems.length}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-2.5 py-1 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer flex items-center gap-1 border"
                style={{
                  background: 'var(--secondary-soft)',
                  borderColor: 'var(--secondary)',
                  color: 'var(--danger)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Empty Search State */}
      {filtered.length === 0 ? (
        <div className="t-card p-8 text-center space-y-3">
          <div className="theme-heading text-lg font-bold" style={{ color: 'var(--text-main)' }}>
            Предметы по этому запросу не найдены
          </div>
          <p className="text-[15px] m-0" style={{ color: 'var(--text-muted)' }}>
            Попробуйте другое название (например, Battle Fury, Spell Prism) или сбросьте фильтры категории и героя.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2.5 min-h-[44px] sm:min-h-[36px] text-[13px] font-bold t-pill cursor-pointer inline-flex items-center gap-2"
            style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
          >
            <RotateCcw className="w-4 h-4" />
            <span>Сбросить поиск и фильтры</span>
          </button>
        </div>
      ) : (
        <section className="space-y-3">
          <h2 className="theme-heading text-lg font-bold m-0 px-0.5">
            Каталог предметов ({filtered.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((item) => {
              const invisWarning =
                'invisWarning' in item
                  ? (item as { invisWarning?: string }).invisWarning
                  : INVIS_ITEM_NAMES.has(item.name)
                    ? 'True Sight 3500 у боссов'
                    : undefined;
              const FallbackIcon = item.category === 'Реликвия' ? Gem : item.category === 'Защита и лечение' ? Shield : Sparkles;

              return (
                <div key={item.id} className="t-card p-3.5 flex flex-col justify-between gap-2.5">
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3">
                      {item.img ? (
                        <img
                          src={item.img}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-12 object-cover rounded border shrink-0"
                          style={{ borderColor: item.category === 'Реликвия' ? 'var(--border-strong)' : 'var(--border-subtle)' }}
                        />
                      ) : (
                        <div
                          className="w-16 h-12 rounded border shrink-0 flex items-center justify-center"
                          style={{
                            background: 'var(--bg-page)',
                            borderColor: item.category === 'Реликвия' ? 'var(--border-strong)' : 'var(--border-subtle)',
                            color: 'var(--accent)',
                          }}
                          title={item.name}
                        >
                          <FallbackIcon className="w-5 h-5" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-base m-0 leading-snug">{item.name}</h3>
                          <span
                            className="text-xs font-bold font-mono px-2 py-0.5 t-pill shrink-0 flex items-center gap-1"
                            style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                          >
                            <Coins className="w-3 h-3" />
                            {item.cost}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span
                            className="inline-block text-xs font-semibold px-2 py-0.5 rounded"
                            style={{
                              background: 'var(--bg-page)',
                              color: item.category === 'Реликвия' ? 'var(--danger)' : 'var(--text-muted)',
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            {item.category}
                          </span>
                          {invisWarning && (
                            <span
                              className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded border"
                              style={{
                                background: 'var(--warn-soft)',
                                color: 'var(--warn)',
                                borderColor: 'rgba(251, 191, 36, 0.45)',
                              }}
                              title={invisWarning}
                            >
                              <Eye className="w-3 h-3 shrink-0" />
                              <span>True Sight 3500 у боссов</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Проверенные характеристики предмета */}
                    {item.stats.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.stats.map((st, sIdx) => (
                          <span
                            key={`${item.id}-st-${sIdx}`}
                            className="text-xs font-semibold px-2 py-0.5 rounded"
                            style={{
                              background: 'var(--bg-page)',
                              border: '1px solid var(--border-subtle)',
                              color: 'var(--text-main)',
                            }}
                          >
                            {st}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="text-[15px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {item.effect}
                    </p>
                  </div>

                  {item.recipeParts && item.recipeParts.length > 0 ? (
                    <div className="t-panel p-2 space-y-1.5">
                      <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        Собирается из:
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {item.recipeParts.map((part, idx) => (
                          <div key={`${part.name}-${idx}`} className="flex items-center gap-1">
                            {idx > 0 && (
                              <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>
                                +
                              </span>
                            )}
                            <div
                              className="flex items-center gap-1.5 px-1.5 py-1 rounded"
                              style={{ background: 'var(--bg-page)', border: '1px solid var(--border-subtle)' }}
                            >
                              {part.img ? (
                                <img src={part.img} alt={part.name} loading="lazy" decoding="async" className="w-7 h-5 object-cover rounded-sm" />
                              ) : (
                                <span
                                  className="w-7 h-5 rounded-sm flex items-center justify-center text-xs font-bold font-mono"
                                  style={{ background: 'var(--surface)', color: 'var(--accent)' }}
                                >
                                  {part.name.slice(0, 1)}
                                </span>
                              )}
                              <span className="text-xs font-semibold" style={{ color: 'var(--text-main)' }}>
                                {part.name}
                              </span>
                              {part.cost && (
                                <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                  ({part.cost})
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : item.components ? (
                    <div className="t-panel px-2.5 py-1.5 text-[13px]" style={{ color: 'var(--text-main)' }}>
                      <span style={{ color: 'var(--accent)' }} className="font-semibold">
                        Сборка:{' '}
                      </span>
                      {item.components}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
