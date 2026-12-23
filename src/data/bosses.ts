import type { BossEntry, RoundStageInfo } from '../types/game';

export const BOSSES: BossEntry[] = [
  {
    id: 'pugna',
    nameRu: 'Механический мессия',
    nameEn: 'Mechanical Messiah',
    baseHero: 'Pugna-автоматон',
    round: 'Раунд 4 (Этап 1)',
    room: 'Save Your Soul',
    hpRange: '12 500 – 15 500',
    armorRange: '4 – 8',
    magicResRange: '30% – 42%',
    img: './assets/boss/pugna.webp',
    mainThreat: 'Тотемы бездны (Nether Ward) и высасывание здоровья (Life Drain)',
    howToCounter: [
      'Ломайте тотемы бездны сразу после появления — каждому хватает 4 ударов.',
      'Life Drain прерывается, если нанести боссу 2000 урона — сохраняйте для этого урон и оглушения.',
      'Nether Blast делает пять взрывов подряд: выходите из опасной зоны целиком, а не на самый её край.',
      'Аура True Sight 3500 (патч 17 дек., сборка 7041): невидимость (Trickster Cloak, Glimmer Cape, Shadow Blade) НЕ скрывает от босса.',
    ],
    abilities: [
      { name: 'Nether Ward', cooldown: '32 с', img: './assets/boss-abil/pugna_nether_ward.webp', effect: 'Ставит до 2 тотемов (живут 60 с, радиус 1400), бьющих за применение заклинаний.', counter: 'Переключайтесь на тотем всей командой — он падает за 4 удара.' },
      { name: 'Nether Blast', cooldown: '6 с', img: './assets/boss-abil/pugna_nether_blast.webp', effect: '5 последовательных взрывов по 340–475 маг. урона (задержка 1,5 с).', counter: 'Выходите целиком за край круга сразу при появлении метки.' },
      { name: 'Decrepify', cooldown: '22 с', img: './assets/boss-abil/pugna_decrepify.webp', effect: '3 волны снарядов по арене (245–345 урона и замедление на 45%).', counter: 'Проходите в просветы между волнами, не прижимайтесь в упор.' },
      { name: 'Life Drain', cooldown: '40 с', img: './assets/boss-abil/pugna_life_drain.webp', effect: 'Высасывает здоровье выбранного героя с нарастающим уроном.', counter: 'Вливайте 2000 урона в босса или сбивайте оглушением — связь сразу рвётся.' },
      { name: 'Ward Swap', cooldown: '16 с', img: './assets/boss-abil/pugna_nether_ward_alt.webp', effect: 'Мгновенно меняется местами с живым тотемом бездны.', counter: 'Если ломать тотемы сразу, босс вообще не сможет прыгать по арене.' },
    ],
  },
  {
    id: 'tidehunter',
    nameRu: 'Махинация Мэльрона',
    nameEn: "Maelrawn's Fabrication",
    baseHero: 'Tidehunter-автоматон',
    round: 'Раунд 4 (Этап 1)',
    room: 'Anchor Management',
    hpRange: '15 000 – 18 600',
    armorRange: '4 – 8',
    magicResRange: '30% – 42%',
    img: './assets/boss/tidehunter.webp',
    mainThreat: 'Приковывание якорем на цепи и волна оглушения Ravage',
    howToCounter: [
      'Чтобы освободить прикованного союзника, нужно нанести 3 удара по якорю — бейте его всей командой.',
      'Ravage здесь летит узкой полосой: достаточно сделать шаг в сторону, чтобы не попасть в оглушение.',
      'После удара Anchor Smash ваш урон снижается на 25% — переждите эффект и не тратьте в это время главные способности.',
      'Аура True Sight 3500 (патч 17 дек., сборка 7041): невидимость (Trickster Cloak, Glimmer Cape, Shadow Blade) НЕ скрывает от босса.',
    ],
    abilities: [
      { name: 'Dead in the Water', cooldown: '12 с', img: './assets/boss-abil/tidehunter_dead_in_the_water.webp', effect: 'Приковывает героя цепью к тяжёлому якорю на месте.', counter: 'Всей командой нанесите 3 удара по якорю, чтобы мгновенно освободить союзника.' },
      { name: 'Ravage', cooldown: '15 с', img: './assets/boss-abil/tidehunter_ravage.webp', effect: 'Выпускает щупальца узкой полосой с длительным оглушением.', counter: 'Сделайте шаг в сторону от линии удара — не убегайте назад по прямой.' },
      { name: 'Anchor Smash', cooldown: '5 с', img: './assets/boss-abil/tidehunter_anchor_smash.webp', effect: 'Физический удар по кругу и снижение вашего урона на 25% на 5–6 с.', counter: 'Не жмите главные ультимейты и серии атак под дебаффом.' },
      { name: 'Gush', cooldown: '6 с', img: './assets/boss-abil/tidehunter_gush.webp', effect: 'Волна воды (410–575 урона, −40% скорости, −6 брони).', counter: 'Снимайте эффект способностями вроде Press the Attack или смещайтесь вбок.' },
      { name: 'Backstroke', cooldown: '15 с', img: './assets/boss-abil/tidehunter_arm_of_the_deep.webp', effect: 'Резкий рывок босса по арене с уроном по пути.', counter: 'Не стойте в узком углу, оставляйте место для отхода.' },
    ],
  },
  {
    id: 'life_stealer',
    nameRu: 'Зубастый зубач 2.0',
    nameEn: 'Toothy Toothums Mk2',
    baseHero: 'Два Lifestealer-автоматона сразу',
    round: 'Раунд 4 (Этап 1)',
    room: 'Devils Inside',
    hpRange: '8 500 – 10 500 (у каждого)',
    armorRange: '4 – 8',
    magicResRange: '35% – 47%',
    img: './assets/boss/life_stealer.webp',
    mainThreat: 'Два босса одновременно, ярость и взрыв при выходе из Infest',
    howToCounter: [
      'Следите за здоровьем обоих боссов: ниже 30% один прячется внутри напарника, а затем вырывается со взрывом.',
      'Если босс залез внутрь союзного героя (Infest), всем остальным нужно отойти — взрыв задевает радиус 450.',
      'Ярость длится 6 секунд: в это время боссы бегают и бьют намного сильнее — держите дистанцию или контроль.',
      'Аура True Sight 3500 (патч 17 дек., сборка 7041): невидимость (Trickster Cloak, Glimmer Cape, Shadow Blade) НЕ скрывает от боссов.',
    ],
    abilities: [
      { name: 'Rage', cooldown: 'порог HP', img: './assets/boss-abil/life_stealer_rage.webp', effect: 'На 30% здоровья впадает в ярость на 6 с (+300 скорости и усиленный Swipe).', counter: 'Переждите 6 секунд на расстоянии или используйте защитные предметы.' },
      { name: 'Infest', cooldown: '18 с', img: './assets/boss-abil/life_stealer_infest.webp', effect: 'Залезает внутрь героя или напарника и вырывается со взрывом в радиусе 450.', counter: 'Если босс в союзнике — разойдитесь в стороны, чтобы не получить взрыв всей пати.' },
      { name: 'Swipe', cooldown: '2 с', img: './assets/boss-abil/life_stealer_feast.webp', effect: 'Быстрый удар когтями в ближнем бою с лечением.', counter: 'Держите дистанцию стрелками и не танчите обоих боссов лицом одновременно.' },
      { name: 'Open Wounds', cooldown: '10 с', img: './assets/boss-abil/life_stealer_open_wounds.webp', effect: 'Сильное замедление цели и лечение боссов при ударах по ней.', counter: 'Снимайте дебафф диспелом (Press the Attack, Guardian Greaves) или отходите.' },
    ],
  },
  {
    id: 'lich',
    nameRu: 'Колодезный конструкт',
    nameEn: 'Construct of Ethreain',
    baseHero: 'Lich-автоматон',
    round: 'Раунд 9 (Этап 2)',
    room: 'Rimes with Death',
    hpRange: '35 000 – 43 000',
    armorRange: '11 – 15',
    magicResRange: '30% – 42%',
    img: './assets/boss/lich.webp',
    mainThreat: 'Ледяные шпили (отскоки Chain Frost), сосульки и Hypothermia',
    howToCounter: [
      'Сразу сносите ледяные шпили (4 удара) — через них по команде отскакивает шар Chain Frost.',
      'Не стойте вплотную к боссу без необходимости: Frost Shield наносит урон всем в радиусе 400.',
      'Hypothermia замораживает всю арену и замедляет команду на 10 секунд — заранее готовьте лечение и защитные предметы.',
      'Аура True Sight 3500 (патч 17 дек., сборка 7041): невидимость НЕ скрывает от босса. Прирост HP автоматона за уровень сложности снижен: +5–6% вместо +10%.',
    ],
    abilities: [
      { name: 'Ice Spire', cooldown: '12 с', img: './assets/boss-abil/lich_ice_spire.webp', effect: 'Ставит ледяной шпиль (4 удара), служащий точкой отскока для Chain Frost.', counter: 'Приоритет №1: сносите шпиль за секунду, как только он появился.' },
      { name: 'Chain Frost', cooldown: '18 с', img: './assets/boss-abil/lich_chain_frost.webp', effect: 'Ледяной шар, прыгающий между союзниками и ледяными шпилями.', counter: 'Разбегайтесь друг от друга, если шар полетел в вашу сторону.' },
      { name: 'Frost Shield', cooldown: '12–30 с', img: './assets/boss-abil/lich_frost_shield.webp', effect: 'Снижает входящий урон и бьёт всех в радиусе 400 вокруг босса.', counter: 'Отойдите чуть дальше или держите активный вампиризм / барьер.' },
      { name: 'Sinister Gaze', cooldown: '24 с', img: './assets/boss-abil/lich_sinister_gaze.webp', effect: 'Притягивает героя к боссу, лишая управления.', counter: 'Сбивайте каст оглушением или спасайте союзника диспелом / Force Staff.' },
      { name: 'Hypothermia / Icicle Bomb', cooldown: 'фаза', img: './assets/boss-abil/ancient_apparition_ice_vortex.webp', effect: 'Замораживает всю арену, бросает сосульки и замедляет команду на 10 с.', counter: 'Включайте Pipe of Insight, Guardian Greaves, Black King Bar и уходите из ледяных кругов.' },
    ],
  },
  {
    id: 'sven',
    nameRu: 'Бот-бунтарь',
    nameEn: 'Rogue Replica',
    baseHero: 'Sven-автоматон',
    round: 'Раунд 9 (Этап 2)',
    room: 'Clockwork Cleaver',
    hpRange: '33 000 – 41 000',
    armorRange: '11 – 15',
    magicResRange: '30% – 42%',
    img: './assets/boss/sven.webp',
    mainThreat: "Мощные удары по конусу (Cleaving Strike) во время God's Strength",
    howToCounter: [
      "God's Strength длится 12 секунд — в это время держитесь вне конуса удара, босс бьёт вдвое сильнее каждые 0,75 секунды.",
      'Молот Storm Hammer не летит ближе дистанции 500: рядом с боссом он не оглушает, но опасен сам удар мечом.',
      'Волна Cleave Wave летит по прямой полосе шириной 150 — просто смещайтесь в сторону.',
      'Аура True Sight 3500 (патч 17 дек., сборка 7041): невидимость НЕ скрывает от босса. Прирост HP автоматона за уровень сложности снижен: +5–6% вместо +10%.',
    ],
    abilities: [
      { name: "God's Strength", cooldown: '30 с', img: './assets/boss-abil/sven_gods_strength.webp', effect: 'На 12 секунд удваивает урон и ускоряет удары до 1 раза в 0,75 с.', counter: 'Кайте босса 12 секунд и ни в коем случае не стойте перед его лицом.' },
      { name: 'Cleaving Strike', cooldown: '4 с', img: './assets/boss-abil/sven_great_cleave.webp', effect: 'Сокрушительный удар мечом по широкому конусу перед собой.', counter: 'Заходите боссу за спину — там конус не достаёт.' },
      { name: 'Storm Hammer', cooldown: '9 с', img: './assets/boss-abil/sven_storm_bolt.webp', effect: 'Летит в цель на дистанции от 500 и выше (780–1090 урона + оглушение).', counter: 'Не стойте кучей на дальней дистанции, чтобы молот не оглушил всю команду.' },
      { name: 'Cleave Wave', cooldown: '6 с', img: './assets/boss-abil/sven_wrath_of_god.webp', effect: 'Ударная волна по прямой линии шириной 150.', counter: 'Просто сделайте шаг перпендикулярно линии волны.' },
      { name: 'Warcry', cooldown: '25 с', img: './assets/boss-abil/sven_warcry.webp', effect: 'Увеличивает броню и скорость передвижения босса.', counter: 'Помогают предметы на снижение брони (Assault Cuirass, Desolator).' },
    ],
  },
  {
    id: 'morphling',
    nameRu: 'Плавучий подражатель',
    nameEn: 'Elemental Mimictron',
    baseHero: 'Morphling-автоматон',
    round: 'Раунд 9 (Этап 2)',
    room: 'Liquid Metal',
    hpRange: '30 000 – 37 200',
    armorRange: '11 – 15',
    magicResRange: '30% – 42%',
    img: './assets/boss/morphling.webp',
    mainThreat: 'Смена формы (сила/ловкость) и копии заклинаний обычных героев Dota 2',
    howToCounter: [
      'В форме силы у босса 50% сопротивления магии — бейте физическим уроном; в форме ловкости (25% сопр. магии) лучше работают заклинания.',
      'Adaptive Strike срабатывает через 1,4 секунды — выходите из круга сразу после появления метки.',
      'Копии способностей (Freezing Field, Chaos Meteor и другие) работают так же, как в обычной Dota 2 — уворачивайтесь привычным способом.',
      'Аура True Sight 3500 (патч 17 дек., сборка 7041): невидимость НЕ скрывает от босса. Прирост HP автоматона за уровень сложности снижен: +5–6% вместо +10%.',
    ],
    abilities: [
      { name: 'Attribute Shift', cooldown: 'фаза', img: './assets/boss-abil/dark_carnival_morphling_automaton_modes.webp', effect: 'Меняет форму: Сила (50% сопр. магии) / Ловкость (10 брони, 25% сопр. магии).', counter: 'Подстраивайте фокус: физ-керри бьют форму силы, маги — форму ловкости.' },
      { name: 'Adaptive Strike', cooldown: '1,8 с', img: './assets/boss-abil/dark_carnival_morphling_automaton_agi_adaptive_strike.webp', effect: 'Удар по кругу с задержкой 1,4 с.', counter: 'Двигайтесь сразу при появлении индикатора — времени достаточно.' },
      { name: 'Waveform', cooldown: 'рывок', img: './assets/boss-abil/dark_carnival_morphling_automaton_agi_waveform.webp', effect: 'Перекатывается волной через арену и применяет копии способностей героев.', counter: 'Не стойте на линии переката и следите за анимацией скопированных ультимейтов.' },
    ],
  },
  {
    id: 'cogliacci',
    nameRu: 'Король кукол (Кольяччи)',
    nameEn: 'Cogliacci, The Puppet King',
    baseHero: 'Финальный босс режима',
    round: 'Раунды 14–15 (Финал)',
    room: 'The Puppet King',
    hpRange: '150 000 – 262 500',
    armorRange: '65 – 75',
    magicResRange: '35% – 65%',
    img: './assets/boss/cogliacci.webp',
    mainThreat: 'Прожектор (Spotlight), тьма за кругом света, волны моноколёс и кинжалов',
    howToCounter: [
      'Во время способности Spotlight обязательно держитесь внутри круга света — за его пределами тьма наносит урон каждую секунду.',
      'Колёса и кинжалы летят волнами: ищите свободный просвет между снарядами, а не прижимайтесь к краю арены.',
      'Сопротивление эффектам у босса доходит до 70% — на высоких сложностях контроль почти не работает, делайте ставку на урон и выживаемость.',
      'Докупайте дополнительные жизни в последней лавке после 13-го раунда — между 14-м и 15-м раундом кулис и магазина уже нет!',
      'Патч 17 дек. (сборка 7041): аура True Sight 3500 раскрывает любую невидимость; баг с невидимыми крюками Кольяччи исправлен.',
    ],
    abilities: [
      { name: 'Spotlight', cooldown: '10 с', img: './assets/boss-abil/ringmaster_spotlight.webp', effect: 'Включает прожектор; вся остальная арена погружается во тьму, сжигающую здоровье каждую секунду.', counter: 'Бросайте погоню за боссом и сразу забегайте в световой круг!' },
      { name: 'Unicycle', cooldown: '3 с', img: './assets/boss-abil/ringmaster_summon_unicycle.webp', effect: 'Запускает волны моноколёс через всю арену.', counter: 'Держитесь ближе к центру и проходите в зазоры между колёсами.' },
      { name: 'Impalement Arts', cooldown: '10 с', img: './assets/boss-abil/ringmaster_impalement.webp', effect: 'Бросает веер кинжалов с высоким уроном и кровотечением.', counter: 'Двигайтесь по дуге вокруг босса или переживайте залп в Wind Waker.' },
      { name: 'Wheel of Wonder', cooldown: '10 с', img: './assets/boss-abil/ringmaster_wheel.webp', effect: 'Ставит гипнотизирующее колесо, притягивающее взгляды героев.', counter: 'Отворачивайтесь от колеса и быстро выходите из его радиуса.' },
      { name: 'Whip (Tame the Beasts)', cooldown: '3,5 с', img: './assets/boss-abil/ringmaster_tame_the_beasts.webp', effect: 'Щелчок кнутом по зоне со страхом и уроном.', counter: 'Выходите из зоны замаха или нажимайте Black King Bar.' },
      { name: 'Escape Act', cooldown: '10 с', img: './assets/boss-abil/ringmaster_the_box.webp', effect: 'Скрывается в ящике, меняя позицию на арене.', counter: 'Не тратьте главные способности в момент закрытия ящика.' },
    ],
  },
];

export interface DifficultyLevelInfo {
  level: string;
  nameRu: string;
  nameEn: string;
  lifePrice: number;
  lifeDiscountPrice: number;
  carryOver: string;
}

export const DIFFICULTY_LEVELS: DifficultyLevelInfo[] = [
  { level: '0', nameRu: 'Клоун', nameEn: 'Clown', lifePrice: 500, lifeDiscountPrice: 400, carryOver: '100%' },
  { level: '1', nameRu: 'Остряк', nameEn: 'Joker', lifePrice: 600, lifeDiscountPrice: 480, carryOver: '95%' },
  { level: '2', nameRu: 'Шут', nameEn: 'Jester', lifePrice: 700, lifeDiscountPrice: 560, carryOver: '90%' },
  { level: '3', nameRu: 'Арлекин', nameEn: 'Harlequin', lifePrice: 800, lifeDiscountPrice: 640, carryOver: '85%' },
  { level: '4', nameRu: 'Король кукол', nameEn: 'Puppet King', lifePrice: 800, lifeDiscountPrice: 640, carryOver: '80%' },
  { level: '5+', nameRu: 'Безумие', nameEn: 'Insanity', lifePrice: 800, lifeDiscountPrice: 640, carryOver: '75%' },
];

export const PATCH_1217_HIGHLIGHTS: Array<{ label: string; detail: string }> = [
  {
    label: 'Автоматоны: HP +5–6%',
    detail: 'Прирост здоровья боссов-автоматонов за уровень сложности снижен с +10% до +5–6%.',
  },
  {
    label: 'Крюки Кольяччи',
    detail: 'Исправлен баг с невидимыми крюками финального босса (патч 17 декабря).',
  },
  {
    label: 'Скрытый раунд: Рубик 100%',
    detail: 'На сложности 5+ («Безумие») шанс скрытого раунда 25%, а появление Рубика гарантировано (25% → 100%).',
  },
  {
    label: 'Largo и Arcanist\'s Armor',
    detail: 'Largo: Voodoo Staff недоступен. Исправлена некорректная работа барьера Arcanist\'s Armor.',
  },
];

export const ROUND_STAGES: RoundStageInfo[] = [
  {
    stage: 'Этап 1',
    rounds: 'Раунды 1–5',
    shopCap: 'Потолок лавки: 1000 (R1) → 2000 (R2) → 3000 (R3) → 4000 (R5)',
    summary: 'R1–R3 — боевые раунды, R4 — первый босс (Pugna / Tidehunter / Lifestealer-автоматон), R5 — мини-игра (Сайдшоу 1).',
    details: [
      'Забег засчитывается для прогресса достижений только после победы над боссом 4-го раунда.',
      'Сразу покупайте дешёвые базовые компоненты будущего ядра (Broadsword, Gloves of Haste, Staff of Wizardry, Mithril Hammer): вес улучшений уже купленных предметов в лавке в 12 раз выше!',
      'Победа в первом сайдшоу даёт +200 бонусного золота. Прирост HP боссов-автоматонов за уровень сложности снижен до +5–6% (вместо +10%, патч 17 дек.).',
    ],
  },
  {
    stage: 'Этап 2',
    rounds: 'Раунды 6–10',
    shopCap: 'Потолок лавки: 4000 → 6000 → 10 000 после R7',
    summary: 'R6–R8 — усиленные боевые раунды (2000–2500 золота), R9 — второй босс (Lich / Sven / Morphling-автоматон), R10 — Сайдшоу 2 (+400 золота).',
    details: [
      'К 9-му раунду у героя уже должно быть собрано первое ключевое ядро. Потолок лавки: R5 → 4000, R6 → 6000, с R7 и до R13 → 10 000 золота.',
      'Используйте визиты к Помятышу после R4 и R9, чтобы добрать нужный сувенир или усилить главный сувенир редкими примочками.',
      'Патч 17 дек.: у боссов-автоматонов прирост HP за сложность снижен с +10% до +5–6%, а аура True Sight 3500 раскрывает любую невидимость.',
    ],
  },
  {
    stage: 'Этап 3',
    rounds: 'Раунды 11–13',
    shopCap: 'Потолок лавки: 10 000 золота (R7–R13)',
    summary: 'R11–R12 — финальные боевые раунды (3000–4000 золота), R13 — оборона перед Кольяччи и последняя лавка.',
    details: [
      'После 13-го раунда — ПОСЛЕДНЯЯ лавка в забеге! Потратьте всё золото, докупите жизни (500–800 з., не дорожают) и проверьте барьер Arcanist\'s Armor (исправлен 17 дек.).',
      'На высоких сложностях («Арлекин»+) снимайте мешающие «жуткие» примочки Очистителем (625 з., со скидкой −20% — 500 з.).',
      'Скрытый раунд (патч 17 дек.): на сложности 5+ («Безумие») шанс 25%, Рубик появляется гарантированно (25% → 100%). Надзиратель (R12): урон −125, дальность удара 450 → 310.',
    ],
  },
  {
    stage: 'Финал шоу',
    rounds: 'Раунды 14–15',
    shopCap: 'Лавки между раундами нет',
    summary: 'Двухфазная финальная битва с Королём кукол — Кольяччи (R14 Финал шоу + R15 Выход на бис).',
    details: [
      'Победа на сложности «Король кукол» и выше на всех 31 героях открывает курьера Cosmic Chaos Baby Roshan.',
      'У Кольяччи и всех боссов действует аура True Sight 3500 (невидимость не скрывает). Баг с невидимыми крюками исправлен в патче 17 дек. (сборка 7041).',
      'В дереве постоянных улучшений (Странный обмен) за шестерёнки первым делом прокачивайте ветку «Ресурсы» — дополнительная жизнь окупается быстрее всего.',
    ],
  },
];
