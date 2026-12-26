/**
 * Dota 2 RU/EN slang & keyboard layout (ЙЦУКЕН ↔ QWERTY) search utility.
 */

const EN_TO_RU_MAP: Record<string, string> = {
  q: 'й', w: 'ц', e: 'у', r: 'к', t: 'е', y: 'н', u: 'г', i: 'ш', o: 'щ', p: 'з', '[': 'х', ']': 'ъ',
  a: 'ф', s: 'ы', d: 'в', f: 'а', g: 'п', h: 'р', j: 'о', k: 'л', l: 'д', ';': 'ж', "'": 'э',
  z: 'я', x: 'ч', c: 'с', v: 'м', b: 'и', n: 'т', m: 'ь', ',': 'б', '.': 'ю', '`': 'ё',
  Q: 'Й', W: 'Ц', E: 'У', R: 'К', T: 'Е', Y: 'Н', U: 'Г', I: 'Ш', O: 'Щ', P: 'З', '{': 'Х', '}': 'Ъ',
  A: 'Ф', S: 'Ы', D: 'В', F: 'А', G: 'П', H: 'Р', J: 'О', K: 'Л', L: 'Д', ':': 'Ж', '"': 'Э',
  Z: 'Я', X: 'Ч', C: 'С', V: 'М', B: 'И', N: 'Т', M: 'Ь', '<': 'Б', '>': 'Ю', '~': 'Ё',
};

const RU_TO_EN_MAP: Record<string, string> = {
  й: 'q', ц: 'w', у: 'e', к: 'r', е: 't', н: 'y', г: 'u', ш: 'i', щ: 'o', з: 'p', х: '[', ъ: ']',
  ф: 'a', ы: 's', в: 'd', а: 'f', п: 'g', р: 'h', о: 'j', л: 'k', д: 'l', ж: ';', э: "'",
  я: 'z', ч: 'x', с: 'c', м: 'v', и: 'b', т: 'n', ь: 'm', б: ',', ю: '.', ё: '`',
  Й: 'Q', Ц: 'W', У: 'E', К: 'R', Е: 'T', Н: 'Y', Г: 'U', Ш: 'I', Щ: 'O', З: 'P', Х: '{', Ъ: '}',
  Ф: 'A', Ы: 'S', В: 'D', А: 'F', П: 'G', Р: 'H', О: 'J', Л: 'K', Д: 'L', Ж: ':', Э: '"',
  Я: 'Z', Ч: 'X', С: 'C', М: 'V', И: 'B', Т: 'N', Ь: 'M', Б: '<', Ю: '>', Ё: '~',
};

const CYRILLIC_RE = /[а-яёА-ЯЁ]/;
const LATIN_RE = /[a-zA-Z]/;

/**
 * Converts text between RU ЙЦУКЕН and EN QWERTY keyboard layouts.
 * Automatically detects the dominant script direction (RU→EN or EN→RU).
 */
export function convertKeyboardLayout(input: string): string {
  if (!input) return '';

  let ruCount = 0;
  let enCount = 0;
  for (const ch of input) {
    if (CYRILLIC_RE.test(ch)) ruCount++;
    else if (LATIN_RE.test(ch)) enCount++;
  }

  let out = '';
  if (ruCount > enCount) {
    for (const ch of input) {
      out += RU_TO_EN_MAP[ch] ?? ch;
    }
  } else if (enCount > ruCount) {
    for (const ch of input) {
      out += EN_TO_RU_MAP[ch] ?? ch;
    }
  } else {
    for (const ch of input) {
      out += RU_TO_EN_MAP[ch] ?? EN_TO_RU_MAP[ch] ?? ch;
    }
  }
  return out;
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/ё/g, 'е').trim();
}

/**
 * Curated Dota 2 RU/EN slang dictionary (items, 31+ heroes, roles & modes).
 * All keys and values must be lowercase with `ё` normalized to `е`.
 */
const DOTA_ALIASES: Record<string, readonly string[]> = {
  // === ITEMS ===
  bkb: ['black king bar'],
  бкб: ['black king bar'],
  пт: ['power treads'],
  pt: ['power treads'],
  криты: ['daedalus'],
  крит: ['daedalus'],
  даедалус: ['daedalus'],
  буриза: ['daedalus'],
  сильвер: ['silver edge'],
  silver: ['silver edge'],
  лотар: ['shadow blade'],
  шб: ['shadow blade'],
  sb: ['shadow blade'],
  аганим: ["aghanim's scepter"],
  скипетр: ["aghanim's scepter"],
  aghs: ["aghanim's scepter"],
  шард: ["aghanim's shard"],
  мьелнир: ['mjollnir', 'maelstrom'],
  мьельнир: ['mjollnir', 'maelstrom'],
  молнии: ['mjollnir', 'maelstrom'],
  маел: ['maelstrom', 'mjollnir'],
  маелшторм: ['maelstrom', 'mjollnir'],
  mjol: ['mjollnir', 'maelstrom'],
  сатаник: ['satanic'],
  октарин: ['octarine'],
  кираса: ['assault cuirass'],
  ас: ['assault cuirass'],
  ac: ['assault cuirass'],
  шива: ["shiva's guard"],
  тараска: ['heart of tarrasque'],
  сердце: ['heart of tarrasque'],
  скади: ['eye of skadi'],
  бабочка: ['butterfly'],
  баттерфляй: ['butterfly'],
  мкб: ['monkey king bar'],
  mkb: ['monkey king bar'],
  манта: ['manta style'],
  хекс: ['scythe of vyse'],
  hex: ['scythe of vyse'],
  орчид: ['orchid'],
  бладторн: ['bloodthorn'],
  рефрешер: ['refresher'],
  дагер: ['blink'],
  даггер: ['blink'],
  блинк: ['blink'],
  форс: ['force staff'],
  форсик: ['force staff'],
  еул: ['eul'],
  ветра: ['eul'],
  глиммер: ['glimmer cape'],
  пайп: ['pipe of insight'],
  кримсон: ['crimson guard'],
  гривсы: ['guardian greaves'],
  владмир: ['vladmir'],
  владимир: ['vladmir'],
  дезоль: ['desolator'],
  диффуз: ['diffusal'],
  дифуз: ['diffusal'],
  радик: ['radiance'],
  радианс: ['radiance'],
  кайя: ['kaya'],
  кая: ['kaya'],
  саша: ['sange'],
  яша: ['yasha'],
  сия: ['sange and yasha'],
  sny: ['sange and yasha'],
  кнс: ['kaya and sange'],
  кня: ['yasha and kaya'],
  линза: ['aether lens'],
  линка: ['linken'],
  лотус: ['lotus orb'],
  эзериал: ['ethereal blade'],
  еблейд: ['ethereal blade'],
  дагон: ['dagon'],
  бм: ['blade mail'],
  bm: ['blade mail'],
  рапира: ['divine rapier'],
  башер: ['skull basher', 'abyssal blade'],
  абиссал: ['abyssal blade', 'skull basher'],
  тревела: ['boots of travel'],
  боты: ['boots of travel'],
  арканы: ['arcane boots'],
  фейзы: ['phase boots'],
  транквилы: ['tranquil boots'],
  мидас: ['hand of midas'],
  баллиста: ['ballista'],
  гидра: ["hydra's breath"],
  ермакор: ['treads of ermacor'],
  эрмакор: ['treads of ermacor'],
  глейпнир: ['gleipnir'],
  винд: ['wind waker', 'windranger'],
  вейкер: ['wind waker'],
  'винд вейкер': ['wind waker'],
  бф: ['battle fury'],
  bf: ['battle fury'],
  фури: ['battle fury'],
  пика: ['hurricane pike'],
  муншард: ['moon shard'],
  бладстоун: ['bloodstone'],
  шифт: ['blink'],
  вессель: ['spirit vessel'],
  урна: ['urn of shadows', 'spirit vessel'],
  мека: ['mekansm', 'guardian greaves'],
  алебарда: ['heaven\'s halberd'],
  тараск: ['heart of tarrasque'],

  // === HEROES (31 in mode + popular Dota 2 slang) ===
  врка: ['windranger'],
  вр: ['windranger'],
  wr: ['windranger'],
  виндрейнджер: ['windranger'],
  котл: ['keeper of the light'],
  kotl: ['keeper of the light'],
  лц: ['legion commander'],
  лс: ['legion commander'],
  легионка: ['legion commander'],
  легион: ['legion commander'],
  lc: ['legion commander'],
  снепка: ['snapfire'],
  снапфаер: ['snapfire'],
  снапа: ['snapfire'],
  бабка: ['snapfire'],
  бабушка: ['snapfire'],
  троль: ['troll warlord'],
  тролль: ['troll warlord'],
  сб: ['spirit breaker'],
  бара: ['spirit breaker'],
  bara: ['spirit breaker'],
  марс: ['mars'],
  марси: ['marci'],
  дб: ['dawnbreaker'],
  даунбрейкер: ['dawnbreaker'],
  инвокер: ['invoker'],
  инвок: ['invoker'],
  voker: ['invoker'],
  дазл: ['dazzle'],
  даззл: ['dazzle'],
  оракл: ['oracle'],
  кез: ['kez'],
  акс: ['axe'],
  цмка: ['crystal maiden'],
  цм: ['crystal maiden'],
  cm: ['crystal maiden'],
  джага: ['juggernaut'],
  джагер: ['juggernaut'],
  па: ['phantom assassin'],
  морта: ['phantom assassin'],
  pa: ['phantom assassin'],
  сф: ['shadow fiend'],
  sf: ['shadow fiend'],
  лина: ['lina'],
  лион: ['lion'],
  зевс: ['zeus'],
  тини: ['tiny'],
  вк: ['wraith king'],
  wk: ['wraith king'],
  сларк: ['slark'],
  снайпер: ['sniper'],
  вайпер: ['viper'],
  дровка: ['drow ranger'],
  дров: ['drow ranger'],
  drow: ['drow ranger'],
  луна: ['luna'],
  медуза: ['medusa'],
  дуза: ['medusa'],
  бруда: ['broodmother'],
  бх: ['bounty hunter'],
  bh: ['bounty hunter'],
  бекс: ['bex'],
  богг: ['bex'],
  bex: ['bex'],
  кунка: ['kunkka'],
  кункка: ['kunkka'],
  тимбер: ['timbersaw'],
  мирана: ['mirana'],
  потма: ['mirana'],
  арк: ['arc warden'],
  варден: ['arc warden'],
  aw: ['arc warden'],
  муэрта: ['muerta'],
  муерта: ['muerta'],
  белка: ['hoodwink'],
  худвинк: ['hoodwink'],
  вс: ['void spirit'],
  веник: ['venomancer'],
  вено: ['venomancer'],
  веномансер: ['venomancer'],
  урса: ['ursa'],
  ларго: ['largo'],
  гиро: ['gyrocopter'],
  гирокоптер: ['gyrocopter'],
  вертолет: ['gyrocopter'],
  дс: ['dark seer'],
  ds: ['dark seer'],
  дарксир: ['dark seer'],
  течис: ['techies'],
  минер: ['techies'],

  // === MODES / ROLES ===
  керри: ['керри', 'carry', 'урон'],
  carry: ['carry', 'керри', 'урон'],
  саппорт: ['саппорт', 'support', 'поддержка', 'лечение'],
  сап: ['саппорт', 'support', 'поддержка', 'лечение'],
  support: ['support', 'саппорт', 'поддержка', 'лечение'],
  танк: ['танк', 'tank'],
  tank: ['tank', 'танк'],
  маг: ['маг', 'mage', 'магия'],
  mage: ['mage', 'маг', 'магия'],
  релик: ['реликвия', 'relic'],
  реликвия: ['реликвия', 'relic'],
};

function matchesAnyAlias(key: string, haystack: string): boolean {
  const aliases = DOTA_ALIASES[key];
  if (!aliases) return false;
  for (const target of aliases) {
    if (haystack.includes(target)) return true;
  }
  return false;
}

function matchToken(token: string, haystack: string): boolean {
  if (haystack.includes(token)) return true;
  if (matchesAnyAlias(token, haystack)) return true;

  const converted = normalizeText(convertKeyboardLayout(token));
  if (converted && converted !== token) {
    if (haystack.includes(converted)) return true;
    if (matchesAnyAlias(converted, haystack)) return true;
  }

  return false;
}

/**
 * Matches a user search query against one or more text fields using:
 * - case-insensitive and `ё`→`е` normalization
 * - multi-token AND semantics
 * - automatic RU ЙЦУКЕН ↔ EN QWERTY keyboard layout conversion
 * - Dota 2 RU/EN slang alias expansion (including layout-converted slang, e.g. `или` → `bkb` → `black king bar`)
 */
export function matchDotaQuery(
  query: string,
  ...fields: Array<string | undefined | null>
): boolean {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return true;

  const haystack = normalizeText(
    fields.filter((f): f is string => typeof f === 'string' && f.length > 0).join(' ')
  );
  if (!haystack) return false;

  // Fast-path for full-phrase aliases (e.g. "винд вейкер" → "wind waker")
  if (matchesAnyAlias(normalizedQuery, haystack)) return true;
  const convertedFull = normalizeText(convertKeyboardLayout(normalizedQuery));
  if (convertedFull && convertedFull !== normalizedQuery && matchesAnyAlias(convertedFull, haystack)) {
    return true;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  for (const token of tokens) {
    if (!matchToken(token, haystack)) return false;
  }
  return true;
}
