import type {
  BackstageGuest,
  CursedAffixEntry,
  CursedAffixId,
  CursedAffixLevel,
  NpcAffixEntry,
} from '../types/game';

export type { NpcAffixEntry };

/**
 * Достоверные параметры Очистителя примочек из audit/truth_7041.json (патч 7.42a / сборка 7041).
 */
export const PURIFIER_MECHANICS = {
  shopCost: 625,
  discountCost: 500,
  pogoCount: 2,
} as const;

/**
 * Все 11 жутких (проклятых) примочек (C001–C011) из audit/truth_7041.json.
 */
export const CURSED_AFFIXES: CursedAffixEntry[] = [
  {
    id: 'C001',
    stat: '−4 к скорости передвижения',
    shortLabel: '−4 скорость',
    domain: 'moveSpeed',
    severityGroup: 'combat',
    unitName: 'Скорость передвижения',
    attachedValues: ['−4', '−8', '−12', '−16'],
  },
  {
    id: 'C002',
    stat: '−5 к урону',
    shortLabel: '−5 урон',
    domain: 'damage',
    severityGroup: 'combat',
    unitName: 'Урон',
    attachedValues: ['−5', '−10', '−15', '−20'],
  },
  {
    id: 'C003',
    stat: '−1% к усилению заклинаний',
    shortLabel: '−1% усил. заклинаний',
    domain: 'spellAmp',
    severityGroup: 'combat',
    unitName: 'Усиление заклинаний',
    attachedValues: ['−1%', '−2%', '−3%', '−4%'],
  },
  {
    id: 'C004',
    stat: '−5 к скорости атаки',
    shortLabel: '−5 скор. атаки',
    domain: 'attackSpeed',
    severityGroup: 'combat',
    unitName: 'Скорость атаки',
    attachedValues: ['−5', '−10', '−15', '−20'],
  },
  {
    id: 'C005',
    stat: '−30 к здоровью',
    shortLabel: '−30 HP',
    domain: 'hp',
    severityGroup: 'combat',
    unitName: 'Здоровье',
    attachedValues: ['−30', '−60', '−90', '−120'],
  },
  {
    id: 'C006',
    stat: '−30 к мане',
    shortLabel: '−30 маны',
    domain: 'mana',
    severityGroup: 'combat',
    unitName: 'Мана',
    attachedValues: ['−30', '−60', '−90', '−120'],
  },
  {
    id: 'C007',
    stat: '+1% к ценам в лавке',
    shortLabel: '+1% цены в лавке',
    domain: 'shopPricePct',
    severityGroup: 'economy',
    unitName: 'Цены в лавке',
    attachedValues: ['+1%', '+2%', '+3%', '+4%'],
  },
  {
    id: 'C008',
    stat: '−3 к силе',
    shortLabel: '−3 сила',
    domain: 'str',
    severityGroup: 'attribute',
    unitName: 'Сила',
    attachedValues: ['−3', '−6', '−9', '−12'],
  },
  {
    id: 'C009',
    stat: '−3 к ловкости',
    shortLabel: '−3 ловкость',
    domain: 'agi',
    severityGroup: 'attribute',
    unitName: 'Ловкость',
    attachedValues: ['−3', '−6', '−9', '−12'],
  },
  {
    id: 'C010',
    stat: '−3 к интеллекту',
    shortLabel: '−3 интеллект',
    domain: 'int',
    severityGroup: 'attribute',
    unitName: 'Интеллект',
    attachedValues: ['−3', '−6', '−9', '−12'],
  },
  {
    id: 'C011',
    stat: '−2 ко всем атрибутам',
    shortLabel: '−2 ко всем атрибутам',
    domain: 'allStats',
    severityGroup: 'attribute',
    unitName: 'Все атрибуты',
    attachedValues: ['−2', '−4', '−6', '−8'],
  },
];

export const CURSED_AFFIX_BY_ID: Record<string, CursedAffixEntry> = Object.fromEntries(
  CURSED_AFFIXES.map((entry) => [entry.id, entry])
);

/**
 * Возвращает значение привязанной жуткой примочки для уровня 1..4 (или '' для legacy 'cursed').
 */
export function getCursedAffixAttachedValue(
  id: CursedAffixId | 'cursed',
  level: CursedAffixLevel
): string {
  if (id === 'cursed') return '';
  const entry = CURSED_AFFIX_BY_ID[id];
  if (!entry) return '';
  const idx = Math.max(0, Math.min(3, Math.round(level) - 1));
  return entry.attachedValues[idx] ?? entry.attachedValues[0];
}

/**
 * Человекочитаемое представление привязанной жуткой примочки (без внутренних кодов).
 */
export function formatCursedAffixAttached(
  id: CursedAffixId | 'cursed',
  level: CursedAffixLevel
): string {
  if (id === 'cursed') return 'Жуткая примочка';
  const entry = CURSED_AFFIX_BY_ID[id];
  if (!entry) return 'Жуткая примочка';
  const val = getCursedAffixAttachedValue(id, level);
  return val ? `${entry.unitName}: ${val}` : entry.unitName;
}

/**
 * Проверенные гости за кулисами (нейтральные персонажи после волн) из файлов игры «Балаган безумия».
 * Используются настоящие иконки Тёмного карнавала и баффов режима.
 */
/**
 * Все 20 структурированных NPC-примочек из audit/truth_7041.json (N001–N020).
 */
export const NPC_AFFIXES: NpcAffixEntry[] = [
  {
    id: 'N001',
    source: 'Смышлик',
    name: "Большие радиусы Смышлика (Keeno's Area of Effect)",
    stat: '+65 к радиусам заклинаний; +8% к длительности перезарядок',
    guestId: 'keeno',
    shortName: 'Большие радиусы',
    tags: ['radius', 'aoe', 'cdr-penalty'],
  },
  {
    id: 'N002',
    source: 'Смышлик',
    name: "Быстрые перезарядки Смышлика (Keeno's Cooldown Reduction)",
    stat: '+9% к уменьшению перезарядок; –30 от радиусов заклинаний',
    guestId: 'keeno',
    shortName: 'Быстрые перезарядки',
    tags: ['cdr', 'radius-penalty'],
  },
  {
    id: 'N003',
    source: 'Брызгун',
    name: 'Всплеск (Splash)',
    stat: '+10 к силе; –5 ловкости',
    guestId: 'bryzgun',
    shortName: 'Всплеск (+10 СИЛ / −5 ЛОВ)',
    tags: ['splash', 'str-up', 'agi-down'],
  },
  {
    id: 'N004',
    source: 'Брызгун',
    name: 'Всплеск (Splash)',
    stat: '+10 к силе; –5 интеллекта',
    guestId: 'bryzgun',
    shortName: 'Всплеск (+10 СИЛ / −5 ИНТ)',
    tags: ['splash', 'str-up', 'int-down'],
  },
  {
    id: 'N005',
    source: 'Брызгун',
    name: 'Всплеск (Splash)',
    stat: '+10 к ловкости; –5 силы',
    guestId: 'bryzgun',
    shortName: 'Всплеск (+10 ЛОВ / −5 СИЛ)',
    tags: ['splash', 'agi-up', 'str-down'],
  },
  {
    id: 'N006',
    source: 'Брызгун',
    name: 'Всплеск (Splash)',
    stat: '+10 к ловкости; –5 интеллекта',
    guestId: 'bryzgun',
    shortName: 'Всплеск (+10 ЛОВ / −5 ИНТ)',
    tags: ['splash', 'agi-up', 'int-down'],
  },
  {
    id: 'N007',
    source: 'Брызгун',
    name: 'Всплеск (Splash)',
    stat: '+10 к интеллекту; –5 силы',
    guestId: 'bryzgun',
    shortName: 'Всплеск (+10 ИНТ / −5 СИЛ)',
    tags: ['splash', 'int-up', 'str-down'],
  },
  {
    id: 'N008',
    source: 'Брызгун',
    name: 'Всплеск (Splash)',
    stat: '+10 к интеллекту; –5 ловкости',
    guestId: 'bryzgun',
    shortName: 'Всплеск (+10 ИНТ / −5 ЛОВ)',
    tags: ['splash', 'int-up', 'agi-down'],
  },
  {
    id: 'N009',
    source: 'Брызгун',
    name: 'Погружение (Plunge)',
    stat: '+30 к силе; –20 ловкости',
    guestId: 'bryzgun',
    shortName: 'Погружение (+30 СИЛ / −20 ЛОВ)',
    tags: ['plunge', 'str-up', 'agi-down'],
  },
  {
    id: 'N010',
    source: 'Брызгун',
    name: 'Погружение (Plunge)',
    stat: '+30 к силе; –20 интеллекта',
    guestId: 'bryzgun',
    shortName: 'Погружение (+30 СИЛ / −20 ИНТ)',
    tags: ['plunge', 'str-up', 'int-down'],
  },
  {
    id: 'N011',
    source: 'Брызгун',
    name: 'Погружение (Plunge)',
    stat: '+30 к ловкости; –20 силы',
    guestId: 'bryzgun',
    shortName: 'Погружение (+30 ЛОВ / −20 СИЛ)',
    tags: ['plunge', 'agi-up', 'str-down'],
  },
  {
    id: 'N012',
    source: 'Брызгун',
    name: 'Погружение (Plunge)',
    stat: '+30 к ловкости; –20 интеллекта',
    guestId: 'bryzgun',
    shortName: 'Погружение (+30 ЛОВ / −20 ИНТ)',
    tags: ['plunge', 'agi-up', 'int-down'],
  },
  {
    id: 'N013',
    source: 'Брызгун',
    name: 'Погружение (Plunge)',
    stat: '+30 к интеллекту; –20 силы',
    guestId: 'bryzgun',
    shortName: 'Погружение (+30 ИНТ / −20 СИЛ)',
    tags: ['plunge', 'int-up', 'str-down'],
  },
  {
    id: 'N014',
    source: 'Брызгун',
    name: 'Погружение (Plunge)',
    stat: '+30 к интеллекту; –20 ловкости',
    guestId: 'bryzgun',
    shortName: 'Погружение (+30 ИНТ / −20 ЛОВ)',
    tags: ['plunge', 'int-up', 'agi-down'],
  },
  {
    id: 'N015',
    source: 'Асмодель',
    name: 'Заклятая сделка (Hexed Bargain)',
    stat: 'Цены в лавке на 10% ниже; –15% максимальной маны',
    guestId: 'asmodeal',
    shortName: 'Заклятая сделка',
    tags: ['shop-discount', 'mana-penalty'],
  },
  {
    id: 'N016',
    source: 'Крепыш',
    name: 'Рост (Grow)',
    stat: '+25% к макс. здоровью; –25 скорости передвижения',
    guestId: 'krepysh',
    shortName: 'Рост',
    tags: ['hp-up', 'ms-penalty'],
  },
  {
    id: 'N017',
    source: 'Крепыш',
    name: 'Сушка (Shrink)',
    stat: '+65 к скорости передвижения; –15% макс. здоровья',
    guestId: 'krepysh',
    shortName: 'Сушка',
    tags: ['ms-up', 'hp-penalty'],
  },
  {
    id: 'N018',
    source: 'Электрик',
    name: "Сопротивление магии от Электрика (Zappy's Magic Resistance)",
    stat: '+15% к сопротивлению магии',
    guestId: 'zappy',
    shortName: 'Сопротивление магии',
    tags: ['magic-resist'],
  },
  {
    id: 'N019',
    source: 'Электрик',
    name: "Усиление заклинаний от Электрика (Zappy's Spell Amplification)",
    stat: '+8% к урону от заклинаний',
    guestId: 'zappy',
    shortName: 'Усиление заклинаний',
    tags: ['spell-amp'],
  },
  {
    id: 'N020',
    source: 'Пого',
    name: 'Стеклянная пушка (Glass Cannon)',
    stat: '+10% к наносимому урону; +10% к получаемому урону',
    guestId: 'pogo',
    shortName: 'Стеклянная пушка',
    tags: ['damage-up', 'damage-taken-up', 'udarnik'],
  },
];

export const NPC_AFFIX_BY_ID: Record<string, NpcAffixEntry> = Object.fromEntries(
  NPC_AFFIXES.map((entry) => [entry.id, entry])
);

export const BACKSTAGE_GUESTS: BackstageGuest[] = [
  {
    id: 'keeno',
    nameRu: 'Смышлик',
    nameEn: 'Keeno',
    img: './assets/guests/keeno-face.webp',
    rounds: 'Между раундами',
    category: 'Сделка с плюсом и минусом',
    offers: [
      {
        name: "Keeno's Area of Effect (Большие радиусы Смышлика)",
        effect: '+65 к радиусам заклинаний; +8% к длительности перезарядок',
        bestFor: 'Largo (радиус Frogstomp), Snapfire (Scatterblast и Mortimer Kisses), Legion Commander (Overwhelming Odds).',
      },
      {
        name: "Keeno's Cooldown Reduction (Быстрые перезарядки Смышлика)",
        effect: '+9% к уменьшению перезарядок; –30 от радиусов заклинаний',
        bestFor: "Герои, которым важен частый ультимейт или короткий откат (Legion Commander с Commander's Warhorn / Bronze Legion Emblem, Muerta, Troll Warlord).",
      },
    ],
  },
  {
    id: 'krepysh',
    nameRu: 'Крепыш (Кентавр-силач)',
    nameEn: 'Grow / Shrink',
    img: './assets/guests/krepysh.webp',
    rounds: 'Между раундами',
    category: 'Сделка с плюсом и минусом',
    offers: [
      {
        name: 'Grow (Рост)',
        effect: '+25% к макс. здоровью; –25 скорости передвижения',
        bestFor: 'Танки и герои ближнего боя с хорошей подвижностью или предметами на скорость (Legion Commander с Pyrebrand, Largo).',
      },
      {
        name: 'Shrink (Сушка)',
        effect: '+65 к скорости передвижения; –15% макс. здоровья',
        bestFor: 'Стрелки, которым критично уворачиваться от боссов и Кольяччи (Snapfire, Muerta, Troll Warlord в дальней форме).',
      },
    ],
  },
  {
    id: 'bryzgun',
    nameRu: 'Брызгун',
    nameEn: 'Splash / Plunge',
    img: './assets/guests/bryzgun.webp',
    rounds: 'Между раундами',
    category: 'Сделка с плюсом и минусом',
    offers: [
      {
        name: 'Всплеск (Splash) — +10 к силе; –5 ловкости',
        effect: '+10 к силе; –5 ловкости',
        bestFor: 'Безопасный плюс к силе для танков и силовиков, которым не нужна ловкость (Legion Commander, Largo, Axe).',
      },
      {
        name: 'Всплеск (Splash) — +10 к силе; –5 интеллекта',
        effect: '+10 к силе; –5 интеллекта',
        bestFor: 'Силовики с низким расходом маны (Legion Commander, Troll Warlord при нехватке выживаемости).',
      },
      {
        name: 'Всплеск (Splash) — +10 к ловкости; –5 силы',
        effect: '+10 к ловкости; –5 силы',
        bestFor: 'Ловкачи с надёжной позиционкой — не берите на хрупких героях при нехватке HP.',
      },
      {
        name: 'Всплеск (Splash) — +10 к ловкости; –5 интеллекта',
        effect: '+10 к ловкости; –5 интеллекта',
        bestFor: 'Оптимальный безопасный обмен для керри-ловкачей (Troll Warlord, Sniper, Ursa, Kez).',
      },
      {
        name: 'Всплеск (Splash) — +10 к интеллекту; –5 силы',
        effect: '+10 к интеллекту; –5 силы',
        bestFor: 'Маги и дальники, если уверены в увороте от атак боссов.',
      },
      {
        name: 'Всплеск (Splash) — +10 к интеллекту; –5 ловкости',
        effect: '+10 к интеллекту; –5 ловкости',
        bestFor: 'Идеальный безопасный плюс для интовиков (Muerta, Invoker, Oracle, Keeper of the Light).',
      },
      {
        name: 'Погружение (Plunge) — +30 к силе; –20 ловкости',
        effect: '+30 к силе; –20 ловкости',
        bestFor: 'Мощный разгон урона и HP для Largo, Axe, Mars, Legion Commander.',
      },
      {
        name: 'Погружение (Plunge) — +30 к силе; –20 интеллекта',
        effect: '+30 к силе; –20 интеллекта',
        bestFor: 'Силовики без большой зависимости от маны (осторожно на ранних этапах!).',
      },
      {
        name: 'Погружение (Plunge) — +30 к ловкости; –20 силы',
        effect: '+30 к ловкости; –20 силы',
        bestFor: 'Очень рискованно: −20 силы сильно режет HP. Только при хорошем запасе выживаемости.',
      },
      {
        name: 'Погружение (Plunge) — +30 к ловкости; –20 интеллекта',
        effect: '+30 к ловкости; –20 интеллекта',
        bestFor: 'Отличный разгон DPS на ловкачах, если маны хватает на ключевые кнопки.',
      },
      {
        name: 'Погружение (Plunge) — +30 к интеллекту; –20 силы',
        effect: '+30 к интеллекту; –20 силы',
        bestFor: 'Высокий риск потери HP — берите только при хорошем позиционировании и барьере.',
      },
      {
        name: 'Погружение (Plunge) — +30 к интеллекту; –20 ловкости',
        effect: '+30 к интеллекту; –20 ловкости',
        bestFor: 'Топовый выбор для магов и Muerta: огромный прирост урона без потери здоровья.',
      },
    ],
  },
  {
    id: 'zappy',
    nameRu: 'Электрик',
    nameEn: 'Zappy',
    img: './assets/guests/zappy.webp',
    rounds: 'Между раундами',
    category: 'Сделка с плюсом и минусом',
    offers: [
      {
        name: "Zappy's Magic Resistance (Сопротивление магии от Электрика)",
        effect: '+15% к сопротивлению магии (без штрафа!)',
        bestFor: 'Берётся почти всегда перед Lich-автоматоном, Pugna-автоматоном и Кольяччи, особенно героям ближнего боя.',
      },
      {
        name: "Zappy's Spell Amplification (Усиление заклинаний от Электрика)",
        effect: '+8% к урону от заклинаний (без штрафа!)',
        bestFor: 'Отличный бесплатный плюс для Largo, Snapfire (Dragon Shells / Autocannon) и Muerta (Dead Shot / Pierce the Veil).',
      },
    ],
  },
  {
    id: 'asmodeal',
    nameRu: 'Асмодель',
    nameEn: 'Asmodeal',
    img: './assets/guests/asmodeal-face.webp',
    rounds: 'Раунды 2–9',
    category: 'Сделка с плюсом и минусом',
    offers: [
      {
        name: 'Hexed Bargain (Заклятая сделка)',
        effect: 'Забирает 1 ячейку жизни; цены в лавке на 10% ниже; –15% максимальной маны',
        bestFor: 'Выгодно брать рано только если прокачана 3-я жизнь в ветке «Ресурсы» и герою не критичен запас маны (Legion Commander, Troll Warlord).',
      },
      {
        name: 'Unwavering Condition (+40% сопр. магии, +30% сопр. эффектам, +10 ко всем атрибутам; потолок 1800 HP)',
        effect: 'Забирает 1 ячейку жизни и выдаёт предмет в слот инвентаря (4 гнезда под примочки, продажа 375 з.). Статы: +40% к сопротивлению магии, +30% к сопротивлению эффектам, +10 ко всем атрибутам. Пассивно: максимальное здоровье не может превышать 1800 (баг с разгоном потолка HP примочками исправлен; примочка на базовые бонусы предмета усиливает только резисты и атрибуты).',
        bestFor: 'В большинстве забегов НЕ брать (пропускать): потеря ячейки жизни, занятый слот и потолок 1800 HP слишком опасны на поздних раундах и Кольяччи. Редкое ситуативное исключение при 3+ жизнях — герои с защитой поверх HP (Dazzle, Oracle, Windranger, Muerta), если разгонять резисты примочкой на базовые бонусы предмета и держать броню/уклонение. Танкам и милишникам — строго НЕ брать.',
      },
      {
        name: 'Золото за ячейку жизни',
        effect: 'Обмен 1 ячейки жизни на крупную сумму золота для быстрого выхода в ключевые слоты или реликвии',
        bestFor: 'Только при уверенной игре в команде с прокачанной 3-й жизнью в ветке «Ресурсы».',
      },
    ],
  },
  {
    id: 'pogo',
    nameRu: 'Пого',
    nameEn: 'Pogo',
    img: './assets/guests/pogo-face.webp',
    rounds: 'Между раундами (спасение)',
    category: 'Особая услуга за кулисами',
    offers: [
      {
        name: 'Случайная примочка',
        effect: 'Получить случайную примочку случайной редкости',
        bestFor: 'Хороший вариант в ранних и средних раундах, когда в предметах много пустых гнёзд. (Примечание: Glass Cannon / «Стеклянная пушка» в актуальной сборке выпадает у спасённого Ударника.)',
      },
      {
        name: 'Улучшатель примочек',
        effect: 'Получить инструмент, позволяющий увеличить редкость примочки до следующей',
        bestFor: 'Главный выбор для разгона ключевой редкой/эпической примочки на основном сувенире или слоте.',
      },
      {
        name: '2× Очиститель примочек (патч 17 дек.)',
        effect: 'Получить инструменты, снимающие жуткие проклятья с примочек (2 очистителя вместо 1)',
        bestFor: 'Всегда полезно на сложностях «Арлекин»+ и перед финальными раундами при неудачных «жутких» примочках.',
      },
    ],
  },
  {
    id: 'udarnik',
    nameRu: 'Ударник',
    nameEn: 'Glass Cannon NPC',
    img: './assets/guests/udarnik.webp',
    rounds: 'Между раундами (спасение)',
    category: 'Сделка с плюсом и минусом',
    offers: [
      {
        name: 'Примочка «Стеклянной пушки» (Glass Cannon)',
        effect: 'Наносить на 10% больше урона, но получать на 10% больше урона',
        bestFor: 'Дальним стрелкам с хорошим позиционированием (Muerta, Snapfire с Ballista, Sniper). Не берите на танках и милишниках на высокой сложности.',
      },
      {
        name: 'Золото',
        effect: 'Получить 750 золота',
        bestFor: 'Надёжная альтернатива для танков и героев ближнего боя, которым опасно получать +10% дополнительного урона.',
      },
    ],
  },
  {
    id: 'crumpy',
    nameRu: 'Помятыш',
    nameEn: 'Crumpy',
    img: './assets/guests/crumpy.webp',
    rounds: 'После боссов (раунды 4 и 9)',
    category: 'Особая услуга за кулисами',
    offers: [
      {
        name: 'Сувенирная примочка (Редкая / Легендарная)',
        effect: "Усиливает уже имеющийся сувенир (например, +2/3 пехотинца на Commander's Warhorn или +1/2 цели на Spread Shooter)",
        bestFor: 'Главный выбор, если ваш основной личный сувенир уже выпал — вливайте апгрейды именно в него!',
      },
      {
        name: 'Случайный сувенир или обмен сувенира',
        effect: 'Позволяет добрать недостающий сувенир или поменять неудачный стартовый',
        bestFor: 'Обязательный выбор в запасном плане, если на старте не выпал ни один из Топ-3 личных сувениров.',
      },
    ],
  },
  {
    id: 'eggmund',
    nameRu: 'Яйкин',
    nameEn: 'Eggmund',
    img: './assets/guests/eggmund.webp',
    rounds: 'Раунды 1 и 6 (шанс 50%)',
    category: 'Особая услуга за кулисами',
    offers: [
      {
        name: 'Взять яйцо',
        effect: 'Яйцо уменьшает получаемое вами лечение и разбивается при смерти. Верните его после следующего босса — каждый в группе получит по 500 золота',
        bestFor: 'Надёжный разгон экономики на ранних этажах. Давайте игроку с лучшей выживаемостью и без зависимости от вампиризма/лечения.',
      },
    ],
  },
  {
    id: 'shifty',
    nameRu: 'Проносчик',
    nameEn: 'Shifty',
    img: './assets/guests/shifty.webp',
    rounds: 'Раунды 5–10',
    category: 'Особая услуга за кулисами',
    offers: [
      {
        name: 'Заполнить ячейки примочек (1 200 золота)',
        effect: 'Забирает предмет и спустя два зала возвращает его со всеми ячейками, заполненными примочками',
        bestFor: 'Отдавайте второстепенный слот (например, обувь или ранний предмет), без которого команда спокойно пройдёт 2 комнаты.',
      },
    ],
  },
  {
    id: 'smitty',
    nameRu: 'Ковщик',
    nameEn: 'Smitty',
    img: './assets/guests/smitty.webp',
    rounds: 'Раунды 8–13',
    category: 'Особая услуга за кулисами',
    offers: [
      {
        name: 'Наладить примочки (1 200 золота)',
        effect: 'Меняет все примочки предмета на улучшающие только одну случайную способность или сувенир. Редкость остаётся прежней',
        bestFor: 'Перекручивайте предметы с разбросанными или ненужными примочками, чтобы сфокусировать редкость на ключевом навыке/сувенире.',
      },
    ],
  },
  {
    id: 'utility_guests',
    nameRu: 'Дузя, Копирка и Переработус',
    nameEn: 'Doozy / Ditto / Recycleseus',
    img: './assets/guests/cogsnout-face.webp',
    rounds: 'Раунды 7–13',
    category: 'Особая услуга за кулисами',
    offers: [
      {
        name: 'Копирка (Ditto, раунды 7–13)',
        effect: 'Копирует случайную примочку на выбранном предмете',
        bestFor: 'Лучше всего использовать на предметах с сильной легендарной или сувенирной примочкой.',
      },
      {
        name: 'Переработус (Recycleseus, раунды 9–13)',
        effect: 'Достаёт все примочки из старого предмета',
        bestFor: 'Спасает редкие и легендарные примочки из устаревших слотов перед заменой на финальную сборку.',
      },
      {
        name: 'Дузя (Doozy, раунды 12–13)',
        effect: 'Даёт усилитель примочек или +1 заряд предмета',
        bestFor: 'Перед финалом (Кольяччи) чаще всего выгоднее брать усилитель примочек.',
      },
    ],
  },
];
