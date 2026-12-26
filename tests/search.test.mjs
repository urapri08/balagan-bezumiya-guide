import test from 'node:test';
import assert from 'node:assert/strict';
import { convertKeyboardLayout, matchDotaQuery } from '../src/utils/search.ts';

test('convertKeyboardLayout converts RU ЙЦУКЕН -> EN QWERTY', () => {
  assert.equal(convertKeyboardLayout('или'), 'bkb');
  assert.equal(convertKeyboardLayout('ащксу'), 'force');
  assert.equal(convertKeyboardLayout('ьощддтшк'), 'mjollnir');
  assert.equal(convertKeyboardLayout('сфккн'), 'carry');
  assert.equal(convertKeyboardLayout('ьфтеф'), 'manta');
  assert.equal(convertKeyboardLayout('ИЛИ'), 'BKB');
  assert.equal(convertKeyboardLayout(''), '');
});

test('convertKeyboardLayout converts EN QWERTY -> RU ЙЦУКЕН', () => {
  assert.equal(convertKeyboardLayout('dhrf'), 'врка');
  assert.equal(convertKeyboardLayout('ghbdtn'), 'привет');
  assert.equal(convertKeyboardLayout(',r,'), 'бкб');
  assert.equal(convertKeyboardLayout('rjnk'), 'котл');
});

test('matchDotaQuery handles empty/whitespace queries and nullable fields', () => {
  assert.equal(matchDotaQuery('', 'Black King Bar'), true);
  assert.equal(matchDotaQuery('   ', 'Windranger'), true);
  assert.equal(matchDotaQuery('bkb', null, undefined, ''), false);
  assert.equal(matchDotaQuery('bkb', undefined, 'Black King Bar', null), true);
});

test('matchDotaQuery matches RU slang for items', () => {
  assert.equal(matchDotaQuery('бкб', 'Black King Bar'), true);
  assert.equal(matchDotaQuery('пт', 'Power Treads'), true);
  assert.equal(matchDotaQuery('криты', 'Daedalus'), true);
  assert.equal(matchDotaQuery('буриза', 'Daedalus'), true);
  assert.equal(matchDotaQuery('сильвер', 'Silver Edge'), true);
  assert.equal(matchDotaQuery('лотар', 'Shadow Blade'), true);
  assert.equal(matchDotaQuery('аганим', "Aghanim's Scepter"), true);
  assert.equal(matchDotaQuery('шард', "Aghanim's Shard"), true);
  assert.equal(matchDotaQuery('мьелнир', 'Mjollnir'), true);
  assert.equal(matchDotaQuery('мьёльнир', 'Mjollnir'), true);
  assert.equal(matchDotaQuery('молнии', 'Maelstrom'), true);
  assert.equal(matchDotaQuery('тараска', 'Heart of Tarrasque'), true);
  assert.equal(matchDotaQuery('хекс', 'Scythe of Vyse'), true);
  assert.equal(matchDotaQuery('дагер', 'Blink Dagger'), true);
  assert.equal(matchDotaQuery('блинк', 'Overwhelming Blink'), true);
  assert.equal(matchDotaQuery('форсик', 'Force Staff'), true);
  assert.equal(matchDotaQuery('ветра', "Eul's Scepter of Divinity"), true);
  assert.equal(matchDotaQuery('гидра', "Hydra's Breath"), true);
  assert.equal(matchDotaQuery('эрмакор', 'Treads of Ermacor'), true);
  assert.equal(matchDotaQuery('ермакор', 'Treads of Ermacor'), true);
  assert.equal(matchDotaQuery('винд вейкер', 'Wind Waker'), true);
});

test('matchDotaQuery matches EN slang for items', () => {
  assert.equal(matchDotaQuery('bkb', 'Black King Bar'), true);
  assert.equal(matchDotaQuery('pt', 'Power Treads'), true);
  assert.equal(matchDotaQuery('sb', 'Shadow Blade'), true);
  assert.equal(matchDotaQuery('aghs', "Aghanim's Scepter"), true);
  assert.equal(matchDotaQuery('ac', 'Assault Cuirass'), true);
  assert.equal(matchDotaQuery('mkb', 'Monkey King Bar'), true);
  assert.equal(matchDotaQuery('hex', 'Scythe of Vyse'), true);
  assert.equal(matchDotaQuery('bm', 'Blade Mail'), true);
  assert.equal(matchDotaQuery('mjol', 'Mjollnir'), true);
});

test('matchDotaQuery matches RU and EN slang for heroes', () => {
  assert.equal(matchDotaQuery('врка', 'Windranger'), true);
  assert.equal(matchDotaQuery('вр', 'Windranger'), true);
  assert.equal(matchDotaQuery('wr', 'Windranger'), true);
  assert.equal(matchDotaQuery('котл', 'Keeper of the Light'), true);
  assert.equal(matchDotaQuery('kotl', 'Keeper of the Light'), true);
  assert.equal(matchDotaQuery('лц', 'Legion Commander'), true);
  assert.equal(matchDotaQuery('легионка', 'Legion Commander'), true);
  assert.equal(matchDotaQuery('lc', 'Legion Commander'), true);
  assert.equal(matchDotaQuery('снепка', 'Snapfire'), true);
  assert.equal(matchDotaQuery('бабка', 'Snapfire'), true);
  assert.equal(matchDotaQuery('троль', 'Troll Warlord'), true);
  assert.equal(matchDotaQuery('бара', 'Spirit Breaker'), true);
  assert.equal(matchDotaQuery('дб', 'Dawnbreaker'), true);
  assert.equal(matchDotaQuery('цмка', 'Crystal Maiden'), true);
  assert.equal(matchDotaQuery('бекс', 'Bex & Bogg'), true);
  assert.equal(matchDotaQuery('богг', 'Bex & Bogg'), true);
  assert.equal(matchDotaQuery('минёр', 'Techies'), true);
  assert.equal(matchDotaQuery('вертолёт', 'Gyrocopter'), true);
});

test('matchDotaQuery matches wrong keyboard layout queries', () => {
  assert.equal(matchDotaQuery('или', 'Black King Bar'), true);
  assert.equal(matchDotaQuery('ащксу', 'Force Staff'), true);
  assert.equal(matchDotaQuery('ьощддтшк', 'Mjollnir'), true);
  assert.equal(matchDotaQuery('ьфтеф', 'Manta Style'), true);
  assert.equal(matchDotaQuery('сфккн', 'Windranger', 'Керри / Урон'), true);
  assert.equal(matchDotaQuery('dhrf', 'Windranger'), true);
  assert.equal(matchDotaQuery(',r,', 'Black King Bar'), true);
  assert.equal(matchDotaQuery('rjnk', 'Keeper of the Light'), true);
});

test('matchDotaQuery matches roles/modes and multi-token AND queries', () => {
  assert.equal(matchDotaQuery('релик', 'Hydra\'s Breath', 'Реликвия'), true);
  assert.equal(matchDotaQuery('сап', 'Oracle', 'Поддержка / Лечение'), true);
  assert.equal(matchDotaQuery('керри вр', 'Windranger', 'Керри / Урон'), true);
  assert.equal(matchDotaQuery('танк лц', 'Legion Commander', 'Танк'), true);
  assert.equal(matchDotaQuery('ащксу staff', 'Force Staff'), true);
  // One token fails -> whole query fails (AND semantics)
  assert.equal(matchDotaQuery('танк вр', 'Windranger', 'Керри / Урон'), false);
  assert.equal(matchDotaQuery('bkb сила', 'Black King Bar', 'Ловкость'), false);
});

test('matchDotaQuery returns false on non-matches', () => {
  assert.equal(matchDotaQuery('или', 'Force Staff'), false);
  assert.equal(matchDotaQuery('врка', 'Legion Commander'), false);
  assert.equal(matchDotaQuery('бкб', 'Butterfly'), false);
  assert.equal(matchDotaQuery('несуществующийпредмет', 'Daedalus', 'Урон'), false);
});
