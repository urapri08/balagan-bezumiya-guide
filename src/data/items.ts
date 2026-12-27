import type { ItemEntry } from '../types/game';

/**
 * Проверенные предметы и ВСЕ 25/25 реликвий лавки «Балагана безумия» (сборка 7041, патч 17 декабря 2026).
 * Все цены, рецепты, poolHeroIds и recommendedFor синхронизированы с audit/truth_7041.json.
 * Реликвии без файла иконки на диске (Devil's Will, Book of the Dead) имеют img: '' для безопасного фолбэка UI.
 */
export const ITEMS: Record<string, ItemEntry> = {
  "power-treads": {
    "id": "power-treads",
    "name": "Power Treads",
    "cost": 1400,
    "category": "Обувь",
    "stats": [
      "+45 скорость передвижения",
      "+25 скорость атаки",
      "+10 к выбранному атрибуту"
    ],
    "components": "Boots of Speed + Gloves of Haste + Belt of Strength",
    "recipeParts": [
      {
        "name": "Boots of Speed",
        "img": "./assets/items/boots.webp",
        "cost": 500
      },
      {
        "name": "Gloves of Haste",
        "img": "./assets/items/gloves.webp",
        "cost": 450
      },
      {
        "name": "Belt of Strength",
        "img": "./assets/items/belt-of-strength.webp",
        "cost": 450
      }
    ],
    "effect": "Универсальная ранняя обувь: можно переключать атрибут (сила/ловкость/интеллект), основа для Treads of Ermacor.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "ursa",
      "mirana",
      "invoker",
      "dark_seer",
      "bex_bogg",
      "arc_warden"
    ],
    "img": "./assets/items/power-treads.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "ursa",
      "mirana",
      "invoker",
      "dark_seer",
      "bex_bogg",
      "arc_warden"
    ],
    "isRelic": false
  },
  "berserkers-sabatons": {
    "id": "berserkers-sabatons",
    "name": "Sabatons of Mordiggian",
    "cost": 5950,
    "category": "Обувь",
    "stats": [
      "+55 / +45 скорость передвижения",
      "+40 урон",
      "+30 скорость атаки",
      "+10 броня",
      "+5 реген HP"
    ],
    "components": "Phase Boots (1450) + Armlet of Mordiggian (2500) + Рецепт (2000)",
    "recipeParts": [
      {
        "name": "Phase Boots",
        "img": "./assets/items/phase-boots.webp",
        "cost": 1450
      },
      {
        "name": "Armlet of Mordiggian",
        "img": "./assets/items/armlet.webp",
        "cost": 2500
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 2000
      }
    ],
    "effect": "Активное Mordiggian's Oath (−45 HP/с): даёт ещё +40 к урону, +30 к силе, +5 к броне, прохождение сквозь юнитов и до +20% скорости.",
    "recommendedFor": [
      "legion_commander",
      "troll_warlord"
    ],
    "img": "./assets/items/berserkers-sabatons.webp",
    "poolHeroIds": [
      "legion_commander",
      "sniper",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "gyrocopter",
      "dawnbreaker",
      "ursa",
      "spirit_breaker"
    ],
    "isRelic": false
  },
  "guardian-greaves": {
    "id": "guardian-greaves",
    "name": "Guardian Greaves",
    "cost": 4350,
    "category": "Обувь",
    "stats": [
      "+50 скорость передвижения",
      "+250 мана",
      "+4 броня",
      "Аура: +3 броня, +2,5 реген HP, +1,5 реген маны"
    ],
    "components": "Arcane Boots (1400) + Mekansm (1775) + Buckler (425) + Рецепт (750)",
    "recipeParts": [
      {
        "name": "Arcane Boots",
        "img": "./assets/items/arcane-boots.webp",
        "cost": 1400
      },
      {
        "name": "Mekansm",
        "img": "./assets/items/mekansm.webp",
        "cost": 1775
      },
      {
        "name": "Buckler",
        "img": "./assets/items/buckler.webp",
        "cost": 425
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 750
      }
    ],
    "effect": "Активно восстанавливает команде 325 здоровья и 200 маны, снимает отрицательные эффекты с владельца.",
    "recommendedFor": [
      "largo"
    ],
    "img": "./assets/items/guardian-greaves.webp",
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "boots-of-bearing": {
    "id": "boots-of-bearing",
    "name": "Boots of Bearing",
    "cost": 4225,
    "category": "Обувь",
    "stats": [
      "+65 скорость передвижения",
      "+8 сила",
      "+8 интеллект",
      "+15 реген HP",
      "Аура: +20 скорость передвижения"
    ],
    "components": "Tranquil Boots (925) + Drum of Endurance (1650) + Рецепт (1650)",
    "recipeParts": [
      {
        "name": "Tranquil Boots",
        "img": "./assets/items/tranquil-boots.webp",
        "cost": 925
      },
      {
        "name": "Drum of Endurance",
        "img": "./assets/items/ancient-janggo.webp",
        "cost": 1650
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1650
      }
    ],
    "effect": "Активно даёт команде +50 к скорости атаки, +15% к скорости передвижения и защиту от замедлений в бою с боссами.",
    "recommendedFor": [
      "largo"
    ],
    "img": "./assets/items/boots-of-bearing.webp",
    "poolHeroIds": [
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "bfury": {
    "id": "bfury",
    "name": "Battle Fury",
    "cost": 3900,
    "category": "Урон",
    "stats": [
      "+50 урон",
      "+7,5 реген HP",
      "+2,75 реген маны",
      "Прорубание 40% (ближний бой)"
    ],
    "components": "Broadsword (1000) + Perseverance (1400) + Claymore (1350) + Quelling Blade / Рецепт (150)",
    "recipeParts": [
      {
        "name": "Broadsword",
        "img": "./assets/items/broadsword.webp",
        "cost": 1000
      },
      {
        "name": "Perseverance",
        "img": "./assets/items/perseverance.webp",
        "cost": 1400
      },
      {
        "name": "Claymore",
        "img": "./assets/items/claymore.webp",
        "cost": 1350
      },
      {
        "name": "Quelling Blade / Рецепт",
        "img": "./assets/items/quelling-blade.webp",
        "cost": 150
      }
    ],
    "effect": "Прорубающий удар наносит 40% урона всем врагам в конусе перед целью. Закрывает проблему зачистки больших волн.",
    "recommendedFor": [
      "legion_commander",
      "troll_warlord"
    ],
    "img": "./assets/items/bfury.webp",
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "troll_warlord",
      "kez",
      "ursa"
    ],
    "isRelic": false
  },
  "greater-crit": {
    "id": "greater-crit",
    "name": "Daedalus",
    "cost": 5200,
    "category": "Урон",
    "stats": [
      "+88 урон",
      "30% шанс крита (225% урона)"
    ],
    "components": "Crystalys (2000) + Demon Edge (2200) + Рецепт (1000)",
    "recipeParts": [
      {
        "name": "Crystalys",
        "img": "./assets/items/crystalys.webp",
        "cost": 2000
      },
      {
        "name": "Demon Edge",
        "img": "./assets/items/demon-edge.webp",
        "cost": 2200
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1000
      }
    ],
    "effect": "Главный множитель физического урона по капитанам и боссам.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "muerta",
      "troll_warlord"
    ],
    "img": "./assets/items/greater-crit.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "ursa",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false
  },
  "mjollnir": {
    "id": "mjollnir",
    "name": "Mjollnir",
    "cost": 5500,
    "category": "Урон",
    "stats": [
      "+90 скорость атаки",
      "+24 урон",
      "Цепная молния (12 целей)"
    ],
    "components": "Maelstrom (2950) + Hyperstone (2000) + Рецепт (550)",
    "recipeParts": [
      {
        "name": "Maelstrom",
        "img": "./assets/items/maelstrom.webp",
        "cost": 2950
      },
      {
        "name": "Hyperstone",
        "img": "./assets/items/hyperstone.webp",
        "cost": 2000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 550
      }
    ],
    "effect": "Атаки с шансом 30% выпускают цепную молнию (180 маг. урона по 12 целям); активный щит бьёт атакующих врагов.",
    "recommendedFor": [
      "snapfire",
      "muerta",
      "troll_warlord"
    ],
    "img": "./assets/items/mjollnir.webp",
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "ursa",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false
  },
  "hydras-breath": {
    "id": "hydras-breath",
    "name": "Hydra's Breath",
    "cost": 5900,
    "category": "Урон",
    "stats": [
      "+15 сила",
      "+30 ловкость",
      "+25 урон",
      "+150 дальность атаки"
    ],
    "components": "Dragon Lance (2000) + компоненты улучшения",
    "recipeParts": [
      {
        "name": "Dragon Lance",
        "img": "./assets/items/dragon-lance.webp",
        "cost": 2000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp"
      }
    ],
    "effect": "Шанс 30% выпустить 3 доп. снаряда по врагам рядом (75% урона) + яд Miasma на 2,5% от макс. HP цели в секунду на 3 с.",
    "recommendedFor": [
      "snapfire",
      "muerta",
      "troll_warlord"
    ],
    "img": "./assets/items/hydras-breath.webp",
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "lina",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "venomancer",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false
  },
  "devastator": {
    "id": "devastator",
    "name": "Parasma",
    "cost": 5975,
    "category": "Урон",
    "stats": [
      "+40 интеллект",
      "+40 скорость атаки",
      "+8 броня",
      "+1,5 реген маны",
      "−15% сопр. магии цели"
    ],
    "components": "Witch Blade (2775) + Mystic Staff (2800) + Рецепт (400)",
    "recipeParts": [
      {
        "name": "Witch Blade",
        "img": "./assets/items/witch-blade.webp",
        "cost": 2775
      },
      {
        "name": "Mystic Staff",
        "img": "./assets/items/mystic-staff.webp",
        "cost": 2800
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 400
      }
    ],
    "effect": "Атаки снижают сопротивление магии цели на 15% и раз в 6 с отравляют врага на урон от интеллекта. Ключевой предмет на Muerta.",
    "recommendedFor": [
      "muerta"
    ],
    "img": "./assets/items/devastator.webp",
    "poolHeroIds": [
      "lina",
      "muerta",
      "void_spirit",
      "venomancer"
    ],
    "isRelic": false
  },
  "radiance": {
    "id": "radiance",
    "name": "Radiance",
    "cost": 4700,
    "category": "Урон",
    "stats": [
      "+55 урон",
      "+20% уклонение",
      "Аура: 60 маг. урона/с (радиус 650)"
    ],
    "components": "Sacred Relic (3400) + Talisman of Evasion (1300)",
    "recipeParts": [
      {
        "name": "Sacred Relic",
        "img": "./assets/items/sacred-relic.webp",
        "cost": 3400
      },
      {
        "name": "Talisman of Evasion",
        "img": "./assets/items/talisman-of-evasion.webp",
        "cost": 1300
      }
    ],
    "effect": "Непрерывно жжёт всех врагов вокруг и даёт 15% промаха по союзникам в ауре (также компонент Vermillion Robe).",
    "recommendedFor": [
      "legion_commander"
    ],
    "img": "./assets/items/radiance.webp",
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "marci",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "venomancer",
      "spirit_breaker",
      "bex_bogg",
      "largo"
    ],
    "isRelic": false
  },
  "butterfly": {
    "id": "butterfly",
    "name": "Butterfly",
    "cost": 5000,
    "category": "Урон",
    "stats": [
      "+35 ловкость",
      "+25 урон",
      "+20% базовой скорости атаки",
      "+35% уклонение"
    ],
    "components": "Eaglesong (2800) + Talisman of Evasion (1300) + Quarterstaff (900)",
    "recipeParts": [
      {
        "name": "Eaglesong",
        "img": "./assets/items/eagle.webp",
        "cost": 2800
      },
      {
        "name": "Talisman of Evasion",
        "img": "./assets/items/talisman-of-evasion.webp",
        "cost": 1300
      },
      {
        "name": "Quarterstaff",
        "img": "./assets/items/quarterstaff.webp",
        "cost": 900
      }
    ],
    "effect": "Мощный разгон урона, скорости атаки и брони/уклонения против физических боссов.",
    "recommendedFor": [
      "troll_warlord",
      "legion_commander"
    ],
    "img": "./assets/items/butterfly.webp",
    "poolHeroIds": [
      "legion_commander",
      "sniper",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "ursa",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false
  },
  "moon-shard": {
    "id": "moon-shard",
    "name": "Moon Shard",
    "cost": 4000,
    "category": "Урон",
    "stats": [
      "+140 скорость атаки (+60 при поглощении)",
      "+400 обзор ночью"
    ],
    "components": "Hyperstone (2000) + Hyperstone (2000)",
    "recipeParts": [
      {
        "name": "Hyperstone",
        "img": "./assets/items/hyperstone.webp",
        "cost": 2000
      },
      {
        "name": "Hyperstone",
        "img": "./assets/items/hyperstone.webp",
        "cost": 2000
      }
    ],
    "effect": "Максимальный разгон скорости атаки; в поздней игре можно поглотить, освободив слот.",
    "recommendedFor": [
      "troll_warlord"
    ],
    "img": "./assets/items/moon-shard.webp",
    "poolHeroIds": [
      "sniper",
      "windranger",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "gyrocopter",
      "void_spirit",
      "ursa",
      "mirana"
    ],
    "isRelic": false
  },
  "falcon-blade": {
    "id": "falcon-blade",
    "name": "Falcon Blade",
    "cost": 1125,
    "category": "Урон",
    "stats": [
      "+200 здоровье",
      "+14 урон",
      "+1,8 реген маны"
    ],
    "components": "Fluffy Hat (250) + Sage's Mask (175) + Blades of Attack (450) + Рецепт (250)",
    "recipeParts": [
      {
        "name": "Fluffy Hat",
        "img": "./assets/items/fluffy-hat.webp",
        "cost": 250
      },
      {
        "name": "Sage's Mask",
        "img": "./assets/items/sobi-mask.webp",
        "cost": 175
      },
      {
        "name": "Blades of Attack",
        "img": "./assets/items/blades-of-attack.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 250
      }
    ],
    "effect": "Дешёвый стартовый слот (доступен уже со 2-й лавки), закрывает раннее здоровье, урон и ману.",
    "recommendedFor": [
      "troll_warlord"
    ],
    "img": "./assets/items/falcon-blade.webp",
    "poolHeroIds": [
      "windranger",
      "troll_warlord",
      "kez",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "arc_warden"
    ],
    "isRelic": false
  },
  "sange-and-yasha": {
    "id": "sange-and-yasha",
    "name": "Sange and Yasha",
    "cost": 4000,
    "category": "Урон",
    "stats": [
      "+16 сила",
      "+16 ловкость",
      "+20 скорость атаки",
      "+10% скорость передвижения",
      "+25% сопротивление замедлению",
      "+20% усиление регена/вампиризма"
    ],
    "components": "Sange (2000) + Yasha (2000)",
    "recipeParts": [
      {
        "name": "Sange",
        "img": "./assets/items/sange.webp",
        "cost": 2000
      },
      {
        "name": "Yasha",
        "img": "./assets/items/yasha.webp",
        "cost": 2000
      }
    ],
    "effect": "Усиливает вампиризм, скорость атаки, передвижение и живучесть в плотном бою.",
    "recommendedFor": [
      "troll_warlord",
      "legion_commander"
    ],
    "img": "./assets/items/sange-and-yasha.webp",
    "poolHeroIds": [
      "legion_commander",
      "windranger",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies"
    ],
    "isRelic": false
  },
  "desolator": {
    "id": "desolator",
    "name": "Desolator",
    "cost": 3500,
    "category": "Урон",
    "stats": [
      "+50 урон",
      "−6 броня цели на 7 с",
      "До +30 бонусного урона за убийства"
    ],
    "components": "Mithril Hammer (1600) + Mithril Hammer (1600) + Blight Stone (300)",
    "recipeParts": [
      {
        "name": "Mithril Hammer",
        "img": "./assets/items/mithril-hammer.webp",
        "cost": 1600
      },
      {
        "name": "Mithril Hammer",
        "img": "./assets/items/mithril-hammer.webp",
        "cost": 1600
      },
      {
        "name": "Blight Stone",
        "img": "./assets/items/blight-stone.webp",
        "cost": 300
      }
    ],
    "effect": "Снижает броню боссов, усиливая урон всей команды (также компонент для Watcher's Gaze).",
    "recommendedFor": [
      "snapfire",
      "troll_warlord"
    ],
    "img": "./assets/items/desolator.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "troll_warlord",
      "kez",
      "gyrocopter",
      "hoodwink",
      "dawnbreaker",
      "dazzle",
      "ursa",
      "arc_warden"
    ],
    "isRelic": false
  },
  "octarine-core": {
    "id": "octarine-core",
    "name": "Octarine Core",
    "cost": 5100,
    "category": "Магия и КД",
    "stats": [
      "−20% перезарядки всего",
      "+450 здоровье",
      "+450 мана",
      "+6 реген маны"
    ],
    "components": "Tiara of Selemene (1700) + Soul Booster (3000) + Рецепт (400)",
    "recipeParts": [
      {
        "name": "Tiara of Selemene",
        "img": "./assets/items/tiara-of-selemene.webp",
        "cost": 1700
      },
      {
        "name": "Soul Booster",
        "img": "./assets/items/soul-booster.webp",
        "cost": 3000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 400
      }
    ],
    "effect": "Сокращает перезарядку всех способностей и предметов на 20%. Складывается со Spell Prism. Недоступен 8 героям (включая Legion Commander и Troll Warlord).",
    "recommendedFor": [
      "snapfire",
      "windranger",
      "kunkka",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "img": "./assets/items/octarine-core.webp",
    "poolHeroIds": [
      "snapfire",
      "windranger",
      "kunkka",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "aghanims-shard": {
    "id": "aghanims-shard",
    "name": "Aghanim's Shard",
    "cost": 1400,
    "category": "Магия и КД",
    "stats": [
      "Не занимает слот инвентаря",
      "Уникальное улучшение героя"
    ],
    "components": "Покупается напрямую за 1400 золота",
    "effect": "У Legion Commander даёт барьер от Overwhelming Odds за каждого задетого врага; у Muerta открывает Spectral Blast с +20% маг. урона по цели.",
    "recommendedFor": [
      "legion_commander",
      "muerta",
      "snapfire",
      "largo"
    ],
    "img": "./assets/items/aghanims-shard.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "ultimate-scepter": {
    "id": "ultimate-scepter",
    "name": "Aghanim's Scepter",
    "cost": 4200,
    "category": "Магия и КД",
    "stats": [
      "+10 ко всем атрибутам",
      "+175 здоровье",
      "+175 мана"
    ],
    "components": "Point Booster (1200) + Staff of Wizardry (1000) + Ogre Axe (1000) + Blade of Alacrity (1000)",
    "recipeParts": [
      {
        "name": "Point Booster",
        "img": "./assets/items/point-booster.webp",
        "cost": 1200
      },
      {
        "name": "Staff of Wizardry",
        "img": "./assets/items/staff-of-wizardry.webp",
        "cost": 1000
      },
      {
        "name": "Ogre Axe",
        "img": "./assets/items/ogre-axe.webp",
        "cost": 1000
      },
      {
        "name": "Blade of Alacrity",
        "img": "./assets/items/blade-of-alacrity.webp",
        "cost": 1000
      }
    ],
    "effect": "Усиливает ключевую способность или ультимейт героя (патч 17 декабря: −50% КД топоров у Troll Warlord).",
    "recommendedFor": [
      "largo",
      "legion_commander",
      "snapfire",
      "troll_warlord"
    ],
    "img": "./assets/items/ultimate-scepter.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "kaya-and-sange": {
    "id": "kaya-and-sange",
    "name": "Kaya and Sange",
    "cost": 4000,
    "category": "Магия и КД",
    "stats": [
      "+16 сила",
      "+16 интеллект",
      "+10% урон заклинаний",
      "−25% расход маны",
      "+25% сопротивление замедлению",
      "+20% усиление регена"
    ],
    "components": "Kaya (2000) + Sange (2000)",
    "recipeParts": [
      {
        "name": "Kaya",
        "img": "./assets/items/kaya.webp",
        "cost": 2000
      },
      {
        "name": "Sange",
        "img": "./assets/items/sange.webp",
        "cost": 2000
      }
    ],
    "effect": "Идеальный баланс силы, урона заклинаний и экономии маны для кастеров (Largo, Snapfire).",
    "recommendedFor": [
      "largo",
      "snapfire"
    ],
    "img": "./assets/items/kaya-and-sange.webp",
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "kez",
      "timbersaw",
      "gyrocopter",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "yasha-and-kaya": {
    "id": "yasha-and-kaya",
    "name": "Yasha and Kaya",
    "cost": 4000,
    "category": "Магия и КД",
    "stats": [
      "+16 интеллект",
      "+16 ловкость",
      "+20 скорость атаки",
      "+10% скорость передвижения",
      "+10% урон заклинаний",
      "+25% скорость применения"
    ],
    "components": "Kaya (2000) + Yasha (2000)",
    "recipeParts": [
      {
        "name": "Kaya",
        "img": "./assets/items/kaya.webp",
        "cost": 2000
      },
      {
        "name": "Yasha",
        "img": "./assets/items/yasha.webp",
        "cost": 2000
      }
    ],
    "effect": "Ускоряет атаки, передвижение и усиливает магический урон — отлично для Muerta.",
    "recommendedFor": [
      "muerta"
    ],
    "img": "./assets/items/yasha-and-kaya.webp",
    "poolHeroIds": [
      "windranger",
      "kez",
      "lina",
      "muerta",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies"
    ],
    "isRelic": false
  },
  "gungir": {
    "id": "gungir",
    "name": "Gleipnir",
    "cost": 4650,
    "category": "Магия и КД",
    "stats": [
      "+20 интеллект",
      "+10 сила",
      "+10 ловкость",
      "+350 здоровье",
      "+60 радиус заклинаний"
    ],
    "components": "Rod of Atos (2250) + Point Booster (1200) + Рецепт (1200)",
    "recipeParts": [
      {
        "name": "Rod of Atos",
        "img": "./assets/items/rod-of-atos.webp",
        "cost": 2250
      },
      {
        "name": "Point Booster",
        "img": "./assets/items/point-booster.webp",
        "cost": 1200
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1200
      }
    ],
    "effect": "Увеличивает радиус способностей на +60 и массово связывает врагов в области.",
    "recommendedFor": [
      "snapfire"
    ],
    "img": "./assets/items/gungir.webp",
    "poolHeroIds": [
      "snapfire",
      "lina",
      "hoodwink",
      "void_spirit",
      "venomancer",
      "crystal_maiden",
      "invoker",
      "keeper_of_the_light",
      "arc_warden",
      "techies"
    ],
    "isRelic": false
  },
  "caduceus": {
    "id": "caduceus",
    "name": "Caduceus",
    "cost": 5400,
    "category": "Магия и КД",
    "stats": [
      "+20 интеллект",
      "+8 сила",
      "+8 ловкость",
      "+175 здоровье",
      "+6 реген HP",
      "+3 реген маны"
    ],
    "components": "Force Staff (2200) + Phylactery (2600) + Рецепт (600)",
    "recipeParts": [
      {
        "name": "Force Staff",
        "img": "./assets/items/force-staff.webp",
        "cost": 2200
      },
      {
        "name": "Phylactery",
        "img": "./assets/items/phylactery.webp",
        "cost": 2600
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 600
      }
    ],
    "effect": "Раз в 8 с направленное заклинание по врагу бьёт ещё на +175 урона (замедление 40%), а по союзнику — лечит на 200 (+20% скорости). Активно толкает цель на 600.",
    "recommendedFor": [
      "largo",
      "snapfire"
    ],
    "img": "./assets/items/caduceus.webp",
    "poolHeroIds": [
      "snapfire",
      "muerta",
      "hoodwink",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "satanic": {
    "id": "satanic",
    "name": "Satanic",
    "cost": 5050,
    "category": "Защита и лечение",
    "stats": [
      "+25 сила",
      "+25 урон",
      "+25% вампиризм (активно 200% на 6 с)"
    ],
    "components": "Morbid Mask (900) + Claymore (1350) + Reaver (2800)",
    "recipeParts": [
      {
        "name": "Morbid Mask",
        "img": "./assets/items/lifesteal.webp",
        "cost": 900
      },
      {
        "name": "Claymore",
        "img": "./assets/items/claymore.webp",
        "cost": 1350
      },
      {
        "name": "Reaver",
        "img": "./assets/items/reaver.webp",
        "cost": 2800
      }
    ],
    "effect": "Активно снимает базовые дебаффы и включает 200% вампиризма на 6 с — мгновенно отхиливает героя на боссах.",
    "recommendedFor": [
      "legion_commander",
      "troll_warlord",
      "snapfire"
    ],
    "img": "./assets/items/satanic.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "ursa",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false
  },
  "assault": {
    "id": "assault",
    "name": "Assault Cuirass",
    "cost": 5125,
    "category": "Аура и поддержка",
    "stats": [
      "+10 броня",
      "+30 скорость атаки",
      "Аура союзникам: +5 броня, +30 скор. атаки",
      "Аура врагам: −5 броня"
    ],
    "components": "Platemail (1400) + Hyperstone (2000) + Buckler (425) + Рецепт (1300)",
    "recipeParts": [
      {
        "name": "Platemail",
        "img": "./assets/items/platemail.webp",
        "cost": 1400
      },
      {
        "name": "Hyperstone",
        "img": "./assets/items/hyperstone.webp",
        "cost": 2000
      },
      {
        "name": "Buckler",
        "img": "./assets/items/buckler.webp",
        "cost": 425
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1300
      }
    ],
    "effect": "Даёт броню и скорость атаки всей команде, одновременно срезая 5 брони у боссов и капитанов рядом.",
    "recommendedFor": [
      "legion_commander",
      "largo"
    ],
    "img": "./assets/items/assault.webp",
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "spirit_breaker",
      "dark_seer",
      "bex_bogg",
      "largo"
    ],
    "isRelic": false
  },
  "wind-waker": {
    "id": "wind-waker",
    "name": "Wind Waker",
    "cost": 6800,
    "category": "Защита и лечение",
    "stats": [
      "+35 интеллект",
      "+30 скорость передвижения",
      "+6 реген маны"
    ],
    "components": "Eul's Scepter of Divinity (2625) + Mystic Staff (2800) + Рецепт (1375)",
    "recipeParts": [
      {
        "name": "Eul's Scepter of Divinity",
        "img": "./assets/items/cyclone.webp",
        "cost": 2625
      },
      {
        "name": "Mystic Staff",
        "img": "./assets/items/mystic-staff.webp",
        "cost": 2800
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1375
      }
    ],
    "effect": "Поднимает себя или союзника в неуязвимый подвижный вихрь на 2,5 с. Недоступен Legion Commander и Dawnbreaker.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "img": "./assets/items/wind-waker.webp",
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "shivas-guard": {
    "id": "shivas-guard",
    "name": "Shiva's Guard",
    "cost": 4500,
    "category": "Защита и лечение",
    "stats": [
      "+17 броня",
      "+5 ко всем атрибутам",
      "+5 реген HP",
      "+60 радиус заклинаний",
      "Аура: −45 скор. атаки врагов"
    ],
    "components": "Platemail (1400) + Veil of Discord (1725) + Рецепт (1375)",
    "recipeParts": [
      {
        "name": "Platemail",
        "img": "./assets/items/platemail.webp",
        "cost": 1400
      },
      {
        "name": "Veil of Discord",
        "img": "./assets/items/veil-of-discord.webp",
        "cost": 1725
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1375
      }
    ],
    "effect": "Волна холода замедляет врагов и увеличивает входящий по ним урон от заклинаний на 15%; +60 к радиусу расширяет Frogstomp у Largo.",
    "recommendedFor": [
      "largo"
    ],
    "img": "./assets/items/shivas-guard.webp",
    "poolHeroIds": [
      "kunkka",
      "mars",
      "timbersaw",
      "axe",
      "gyrocopter",
      "dawnbreaker",
      "venomancer",
      "spirit_breaker",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "bloodstone": {
    "id": "bloodstone",
    "name": "Bloodstone",
    "cost": 4700,
    "category": "Защита и лечение",
    "stats": [
      "+500 здоровье",
      "+500 мана",
      "+20% вампиризм заклинаниями"
    ],
    "components": "Voodoo Mask (700) + Soul Booster (3000) + Рецепт (1000)",
    "recipeParts": [
      {
        "name": "Voodoo Mask",
        "img": "./assets/items/voodoo-mask.webp",
        "cost": 700
      },
      {
        "name": "Soul Booster",
        "img": "./assets/items/soul-booster.webp",
        "cost": 3000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1000
      }
    ],
    "effect": "Активно резко усиливает вампиризм от заклинаний — позволяет танковать волны за счёт урона способностей.",
    "recommendedFor": [
      "largo",
      "snapfire"
    ],
    "img": "./assets/items/bloodstone.webp",
    "poolHeroIds": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "void_spirit",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "ristuls-devotion": {
    "id": "ristuls-devotion",
    "name": "Ristul's Devotion",
    "cost": 3800,
    "category": "Аура и поддержка",
    "stats": [
      "+8 броня",
      "+1 реген маны",
      "Аура: +18% урон, +2 броня, +20% вампиризм, +18% маг. вампиризм"
    ],
    "components": "Vladmir's Offering (2200) + улучшение",
    "recipeParts": [
      {
        "name": "Vladmir's Offering",
        "img": "./assets/items/vladmir.webp",
        "cost": 2200
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp"
      }
    ],
    "effect": "Мощнейшая командная аура (радиус 1200) на урон, физический и магический вампиризм для всех союзников.",
    "recommendedFor": [
      "legion_commander",
      "largo",
      "troll_warlord"
    ],
    "img": "./assets/items/ristuls-devotion.webp",
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "dawnbreaker",
      "ursa",
      "spirit_breaker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "largo"
    ],
    "isRelic": false
  },
  "black-king-bar": {
    "id": "black-king-bar",
    "name": "Black King Bar",
    "cost": 4050,
    "category": "Защита и лечение",
    "stats": [
      "+10 сила",
      "+24 урон",
      "Активно: +60% сопр. магии и защита от контроля"
    ],
    "components": "Ogre Axe (1000) + Mithril Hammer (1600) + Рецепт (1450)",
    "recipeParts": [
      {
        "name": "Ogre Axe",
        "img": "./assets/items/ogre-axe.webp",
        "cost": 1000
      },
      {
        "name": "Mithril Hammer",
        "img": "./assets/items/mithril-hammer.webp",
        "cost": 1600
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1450
      }
    ],
    "effect": "Даёт иммунитет к большинству оглушений, Fish Hex и Time Zone в критические моменты.",
    "recommendedFor": [
      "all"
    ],
    "img": "./assets/items/black-king-bar.webp",
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "hurricane-pike": {
    "id": "hurricane-pike",
    "name": "Hurricane Pike",
    "cost": 4550,
    "category": "Защита и лечение",
    "stats": [
      "+15 сила",
      "+20 ловкость",
      "+10 интеллект",
      "+150 дальность атаки",
      "+175 здоровье"
    ],
    "components": "Dragon Lance (2000) + Force Staff (2200) + Рецепт (350)",
    "recipeParts": [
      {
        "name": "Dragon Lance",
        "img": "./assets/items/dragon-lance.webp",
        "cost": 2000
      },
      {
        "name": "Force Staff",
        "img": "./assets/items/force-staff.webp",
        "cost": 2200
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 350
      }
    ],
    "effect": "Увеличивает дальность стрельбы и даёт активный рывок/отталкивание от опасных боссов и капитанов.",
    "recommendedFor": [
      "snapfire",
      "muerta"
    ],
    "img": "./assets/items/hurricane-pike.webp",
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "lina",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "dazzle",
      "mirana",
      "invoker",
      "arc_warden"
    ],
    "isRelic": false
  },
  "pipe": {
    "id": "pipe",
    "name": "Pipe of Insight",
    "cost": 3725,
    "category": "Аура и поддержка",
    "stats": [
      "+25% сопр. магии",
      "+8,5 реген HP",
      "Аура: +10% сопр. магии, +2,5 реген HP"
    ],
    "components": "Cloak (800) + Headdress (425) + Ring of Tarrasque (1800) + Рецепт (700)",
    "recipeParts": [
      {
        "name": "Cloak",
        "img": "./assets/items/cloak.webp",
        "cost": 800
      },
      {
        "name": "Headdress",
        "img": "./assets/items/headdress.webp",
        "cost": 425
      },
      {
        "name": "Ring of Tarrasque",
        "img": "./assets/items/ring-of-tarrasque.webp",
        "cost": 1800
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 700
      }
    ],
    "effect": "Активно накладывает на команду барьер на 425 маг. урона (также компонент для Arcanist's Armor).",
    "recommendedFor": [
      "largo"
    ],
    "img": "./assets/items/pipe.webp",
    "poolHeroIds": [
      "legion_commander",
      "mars",
      "marci",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "dazzle",
      "spirit_breaker",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false
  },
  "treads-of-ermacor": {
    "id": "treads-of-ermacor",
    "name": "Treads of Ermacor",
    "cost": 5400,
    "category": "Реликвия",
    "img": "./assets/items/treads-of-ermacor.webp",
    "stats": [
      "+70 скорость передвижения",
      "+30 скорость атаки",
      "+12 ко всем атрибутам",
      "+30 к выбранному атрибуту"
    ],
    "components": "Power Treads + Vambrace + Рецепт (2000)",
    "recipeParts": [
      {
        "name": "Power Treads",
        "img": "./assets/items/power-treads.webp",
        "cost": 1400
      },
      {
        "name": "Vambrace",
        "img": "./assets/items/vambrace.webp",
        "cost": 2000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 2000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Power Treads",
          "Vambrace"
        ],
        "needsRecipe": true,
        "text": "Power Treads + Vambrace + рецепт"
      }
    ],
    "poolHeroIds": [
      "dark_seer",
      "gyrocopter",
      "hoodwink",
      "kunkka",
      "legion_commander",
      "lina",
      "arc_warden",
      "axe",
      "dazzle",
      "invoker",
      "kez",
      "marci",
      "mars",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "troll_warlord",
      "ursa",
      "void_spirit",
      "windranger",
      "dawnbreaker",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Улучшенная реликвия-обувь с огромной прибавкой к выбранному атрибуту (+42 суммарно, +66 для универсалов), скорости атаки и передвижения.",
    "recommendedFor": [
      "snapfire",
      "muerta",
      "troll_warlord"
    ]
  },
  "spell-prism": {
    "id": "spell-prism",
    "name": "Spell Prism",
    "cost": 5400,
    "category": "Реликвия",
    "img": "./assets/items/spell-prism.webp",
    "stats": [
      "+15 ко всем атрибутам",
      "−20% перезарядки заклинаний и предметов",
      "+8 реген HP",
      "+4 реген маны"
    ],
    "components": "Quickening Charm + Ultimate Orb + Рецепт (600)",
    "recipeParts": [
      {
        "name": "Quickening Charm",
        "img": "./assets/items/quickening-charm.webp",
        "cost": 2000
      },
      {
        "name": "Ultimate Orb",
        "img": "./assets/items/ultimate-orb.webp",
        "cost": 2800
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 600
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Quickening Charm",
          "Ultimate Orb"
        ],
        "needsRecipe": true,
        "text": "Quickening Charm + Ultimate Orb + рецепт"
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": true,
    "effect": "Сокращает перезарядку всех способностей и предметов на 20% и складывается с Octarine Core. Доступна всем 31 герою.",
    "recommendedFor": [
      "all"
    ]
  },
  "watchers-gaze": {
    "id": "watchers-gaze",
    "name": "Watcher's Gaze",
    "cost": 5975,
    "category": "Реликвия",
    "img": "./assets/items/watchers-gaze.webp",
    "stats": [
      "+80 урон",
      "+8 броня",
      "+8 реген HP",
      "Активно: окаменение 4 с (+25% физ. урона)"
    ],
    "components": "Desolator + Helm of Iron Will + Рецепт (1500)",
    "recipeParts": [
      {
        "name": "Desolator",
        "img": "./assets/items/desolator.webp",
        "cost": 3500
      },
      {
        "name": "Helm of Iron Will",
        "img": "./assets/items/helm-of-iron-will.webp",
        "cost": 975
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1500
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Desolator",
          "Helm of Iron Will"
        ],
        "needsRecipe": true,
        "text": "Desolator + Helm of Iron Will + рецепт"
      }
    ],
    "poolHeroIds": [
      "arc_warden",
      "dawnbreaker",
      "dazzle",
      "gyrocopter",
      "hoodwink",
      "kez",
      "kunkka",
      "legion_commander",
      "snapfire",
      "sniper",
      "troll_warlord",
      "ursa",
      "windranger"
    ],
    "isRelic": true,
    "effect": "Активное Stone Gaze обращает врагов в конусе в камень на 4 с и увеличивает входящий по ним физический урон на 25%.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "troll_warlord"
    ]
  },
  "ballista": {
    "id": "ballista",
    "name": "Ballista",
    "cost": 6500,
    "category": "Реликвия",
    "img": "./assets/items/ballista.webp",
    "stats": [
      "+400 дальность атаки",
      "+15 урон",
      "+15 ловкость",
      "+10 сила",
      "+10 интеллект"
    ],
    "components": "Enchanted Quiver + Dragon Lance + Рецепт (1800)",
    "recipeParts": [
      {
        "name": "Enchanted Quiver",
        "img": "./assets/items/enchanted-quiver.webp",
        "cost": 2700
      },
      {
        "name": "Dragon Lance",
        "img": "./assets/items/dragon-lance.webp",
        "cost": 2000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1800
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Enchanted Quiver",
          "Dragon Lance"
        ],
        "needsRecipe": true,
        "text": "Enchanted Quiver + Dragon Lance + рецепт"
      }
    ],
    "poolHeroIds": [
      "gyrocopter",
      "hoodwink",
      "lina",
      "arc_warden",
      "invoker",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "troll_warlord",
      "venomancer",
      "windranger"
    ],
    "isRelic": true,
    "effect": "Отталкивает врагов при попадании и периодически бьёт на +250 маг. урона (Certain Strike). Лучшая реликвия для Snapfire и Muerta.",
    "recommendedFor": [
      "snapfire",
      "muerta"
    ]
  },
  "slippers-of-the-abyss": {
    "id": "slippers-of-the-abyss",
    "name": "Slippers of the Abyss",
    "cost": 5800,
    "category": "Реликвия",
    "img": "./assets/items/slippers-of-the-abyss.webp",
    "stats": [
      "+65 к скорости передвижения",
      "+50 к урону (ближний бой)",
      "+25 к урону (дальний бой)",
      "+6 к броне",
      "+25% к вампиризму",
      "+20% к уклонению"
    ],
    "components": "Phase Boots + Mask of Madness + Talisman of Evasion + Рецепт (1150)",
    "recipeParts": [
      {
        "name": "Phase Boots",
        "img": "./assets/items/phase-boots.webp",
        "cost": 1450
      },
      {
        "name": "Mask of Madness",
        "img": "./assets/items/mask-of-madness.webp"
      },
      {
        "name": "Talisman of Evasion",
        "img": "./assets/items/talisman-of-evasion.webp",
        "cost": 1300
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1150
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Phase Boots",
          "Mask of Madness",
          "Talisman of Evasion"
        ],
        "needsRecipe": true,
        "text": "Phase Boots + Mask of Madness + Talisman of Evasion + рецепт"
      }
    ],
    "poolHeroIds": [
      "gyrocopter",
      "kunkka",
      "legion_commander",
      "lina",
      "kez",
      "marci",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit"
    ],
    "isRelic": true,
    "effect": "Активное: Aqueous Rush На 4 сек. позволяет проходить сквозь существ и даёт +30% к скорости передвижения, +110 к скорости атаки и +30% к сопротивлению замедлениям. Герои дальнего боя вместо этого получают +15% к скорости передвижения и +15% к сопротивлению замедлениям.",
    "recommendedFor": [
      "gyrocopter",
      "kunkka",
      "legion_commander",
      "lina",
      "kez",
      "marci",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit"
    ]
  },
  "apex": {
    "id": "apex",
    "name": "Apex",
    "cost": 7800,
    "category": "Реликвия",
    "img": "./assets/items/apex.webp",
    "stats": [
      "+75 к основному атрибуту (+40 ко всем для универсалов)",
      "+15 к выбранному / +10 к двум другим"
    ],
    "components": "Vambrace + Reaver + Рецепт (3000)",
    "recipeParts": [
      {
        "name": "Vambrace",
        "img": "./assets/items/vambrace.webp",
        "cost": 2000
      },
      {
        "name": "Reaver",
        "img": "./assets/items/reaver.webp",
        "cost": 2800
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 3000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Vambrace",
          "Reaver"
        ],
        "needsRecipe": true,
        "text": "Vambrace + Reaver + рецепт"
      },
      {
        "components": [
          "Vambrace",
          "Mystic Staff"
        ],
        "needsRecipe": true,
        "text": "Vambrace + Mystic Staff + рецепт"
      },
      {
        "components": [
          "Vambrace",
          "Eaglesong"
        ],
        "needsRecipe": true,
        "text": "Vambrace + Eaglesong + рецепт"
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": true,
    "effect": "Переключаемый атрибут (Сила: +175 HP, +3 реген; Ловкость: +6 броня, +20 скор. атаки; Интеллект: +10% маны, +3 реген). Доступна всем 31 герою.",
    "recommendedFor": [
      "all"
    ]
  },
  "arcanists-armor": {
    "id": "arcanists-armor",
    "name": "Arcanist's Armor",
    "cost": 8250,
    "category": "Реликвия",
    "img": "./assets/items/arcanists-armor.webp",
    "stats": [
      "+250 здоровье",
      "+5 ко всем атрибутам",
      "+5 броня",
      "+15 реген HP",
      "+30% сопр. магии",
      "Аура: +5 броня, +10% сопр. магии"
    ],
    "components": "Consecrated Wraps + Pipe of Insight + Buckler + Рецепт (1500)",
    "recipeParts": [
      {
        "name": "Consecrated Wraps",
        "img": "./assets/items/consecrated-wraps.webp",
        "cost": 2600
      },
      {
        "name": "Pipe of Insight",
        "img": "./assets/items/pipe.webp",
        "cost": 3725
      },
      {
        "name": "Buckler",
        "img": "./assets/items/buckler.webp",
        "cost": 425
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1500
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Consecrated Wraps",
          "Pipe of Insight",
          "Buckler"
        ],
        "needsRecipe": true,
        "text": "Consecrated Wraps + Pipe of Insight + Buckler + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "legion_commander",
      "timbersaw",
      "axe",
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "marci",
      "mars",
      "oracle",
      "spirit_breaker",
      "techies",
      "dawnbreaker",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Активно даёт команде барьер на 425 чистого урона с возвратом 25% урона атакующему (8 с) + до 3 стаков личного барьера. (Патч 17 декабря: барьер исправлен.)",
    "recommendedFor": [
      "legion_commander",
      "largo"
    ]
  },
  "trident": {
    "id": "trident",
    "name": "Trident",
    "cost": 7000,
    "category": "Реликвия",
    "img": "./assets/items/trident.webp",
    "stats": [
      "+30 к силе",
      "+30 к ловкости",
      "+30 к интеллекту",
      "+30 к урону",
      "+30% к сопротивлению эффектам",
      "+30% к сопротивлению замедлениям",
      "+30% к пополнению здоровья",
      "+30 к скорости атаки",
      "+15% к скорости передвижения",
      "+15% к урону от заклинаний",
      "+30% к усилению восстановления маны",
      "+0% к уменьшению расхода и потери маны",
      "+30% к скорости применения заклинаний"
    ],
    "components": "Kaya + Sange + Yasha + Рецепт (1000)",
    "recipeParts": [
      {
        "name": "Kaya",
        "img": "./assets/items/kaya.webp",
        "cost": 2000
      },
      {
        "name": "Sange",
        "img": "./assets/items/sange.webp",
        "cost": 2000
      },
      {
        "name": "Yasha",
        "img": "./assets/items/yasha.webp",
        "cost": 2000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Kaya",
          "Sange",
          "Yasha"
        ],
        "needsRecipe": true,
        "text": "Kaya + Sange + Yasha + рецепт"
      },
      {
        "components": [
          "Kaya and Sange",
          "Yasha"
        ],
        "needsRecipe": true,
        "text": "Kaya and Sange + Yasha + рецепт"
      },
      {
        "components": [
          "Sange and Yasha",
          "Kaya"
        ],
        "needsRecipe": true,
        "text": "Sange and Yasha + Kaya + рецепт"
      },
      {
        "components": [
          "Yasha and Kaya",
          "Sange"
        ],
        "needsRecipe": true,
        "text": "Yasha and Kaya + Sange + рецепт"
      }
    ],
    "poolHeroIds": [
      "arc_warden",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "kez",
      "mirana",
      "oracle",
      "spirit_breaker",
      "techies",
      "venomancer",
      "void_spirit",
      "windranger",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Реликвия из пула 13/31 героев.",
    "recommendedFor": [
      "arc_warden",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "kez",
      "mirana",
      "oracle",
      "spirit_breaker",
      "techies",
      "venomancer",
      "void_spirit",
      "windranger",
      "bex_bogg"
    ]
  },
  "paladin-sword": {
    "id": "paladin-sword",
    "name": "Paladin Sword",
    "cost": 4950,
    "category": "Реликвия",
    "img": "./assets/items/paladin-sword.webp",
    "stats": [
      "+45 к урону",
      "+20 к силе",
      "+30% к сопротивлению замедлениям",
      "+15% к пополнению здоровья",
      "+20% к вампиризму",
      "+10% к вампиризму заклинаниями"
    ],
    "components": "Sange + Vampire Fangs + Рецепт (1000)",
    "recipeParts": [
      {
        "name": "Sange",
        "img": "./assets/items/sange.webp",
        "cost": 2000
      },
      {
        "name": "Vampire Fangs",
        "img": "./assets/items/vampire-fangs.webp",
        "cost": 1950
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Sange",
          "Vampire Fangs"
        ],
        "needsRecipe": true,
        "text": "Sange + Vampire Fangs + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "gyrocopter",
      "kunkka",
      "legion_commander",
      "lina",
      "timbersaw",
      "arc_warden",
      "axe",
      "invoker",
      "keeper_of_the_light",
      "kez",
      "largo",
      "marci",
      "mars",
      "mirana",
      "muerta",
      "oracle",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit",
      "windranger",
      "dawnbreaker",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Реликвия из пула 28/31 героев.",
    "recommendedFor": [
      "crystal_maiden",
      "dark_seer",
      "gyrocopter",
      "kunkka",
      "legion_commander",
      "lina",
      "timbersaw",
      "arc_warden",
      "axe",
      "invoker",
      "keeper_of_the_light",
      "kez",
      "largo",
      "marci",
      "mars",
      "mirana",
      "muerta",
      "oracle",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit",
      "windranger",
      "dawnbreaker",
      "bex_bogg"
    ]
  },
  "vindicators-axe": {
    "id": "vindicators-axe",
    "name": "Vindicator's Axe",
    "cost": 6250,
    "category": "Реликвия",
    "img": "./assets/items/vindicators-axe.webp",
    "stats": [
      "+60 урон",
      "+30 скорость атаки",
      "+22% вампиризм",
      "+20 ловкость",
      "+9% скорость передвижения"
    ],
    "components": "Mask of Madness + Demon Edge + Yasha + Рецепт (250)",
    "recipeParts": [
      {
        "name": "Mask of Madness",
        "img": "./assets/items/mask-of-madness.webp",
        "cost": 1800
      },
      {
        "name": "Demon Edge",
        "img": "./assets/items/demon-edge.webp",
        "cost": 2200
      },
      {
        "name": "Yasha",
        "img": "./assets/items/yasha.webp",
        "cost": 2000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 250
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Mask of Madness",
          "Demon Edge",
          "Yasha"
        ],
        "needsRecipe": true,
        "text": "Mask of Madness + Demon Edge + Yasha + рецепт"
      }
    ],
    "poolHeroIds": [
      "gyrocopter",
      "legion_commander",
      "lina",
      "kez",
      "marci",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit",
      "windranger",
      "dawnbreaker"
    ],
    "isRelic": true,
    "effect": "Активно даёт +100 к скорости атаки и до +30% к сопротивлению замедлению (6 с). Пассивно: +30 урона в безмолвии и +20 брони в оглушении.",
    "recommendedFor": [
      "muerta",
      "troll_warlord",
      "legion_commander"
    ]
  },
  "force-boots": {
    "id": "force-boots",
    "name": "Force Boots",
    "cost": 4800,
    "category": "Реликвия",
    "img": "./assets/items/force-boots.webp",
    "stats": [
      "+115 к скорости передвижения",
      "+30 к восстановлению здоровья",
      "+175 к здоровью",
      "+10 к интеллекту",
      "+300 к мане",
      "+2,5 к восстановлению маны"
    ],
    "components": "Boots of Speed + Force Staff + Aether Lens",
    "recipeParts": [
      {
        "name": "Boots of Speed",
        "img": "./assets/items/boots.webp",
        "cost": 500
      },
      {
        "name": "Force Staff",
        "img": "./assets/items/force-staff.webp",
        "cost": 2200
      },
      {
        "name": "Aether Lens",
        "img": "./assets/items/aether-lens.webp",
        "cost": 2100
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Boots of Speed",
          "Force Staff",
          "Aether Lens"
        ],
        "needsRecipe": false,
        "text": "Boots of Speed + Force Staff + Aether Lens"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "lina",
      "timbersaw",
      "arc_warden",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "mirana",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Активное: Force Толкает цель в направлении её взгляда на расстояние в 750 и развеивает с неё отрицательные эффекты, если это союзник. Пассивное: Aether Увеличивает дальность заклинаний владельца на 200.",
    "recommendedFor": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "lina",
      "timbersaw",
      "arc_warden",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "mirana",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "bex_bogg"
    ]
  },
  "vermillion-robe": {
    "id": "vermillion-robe",
    "name": "Vermillion Robe",
    "cost": 9425,
    "category": "Реликвия",
    "img": "./assets/items/vermillion-robe.webp",
    "stats": [
      "+300 здоровье",
      "+10 реген HP",
      "+6 броня",
      "+60 урон",
      "+25% уклонение"
    ],
    "components": "Radiance + Crimson Guard + Рецепт (1000)",
    "recipeParts": [
      {
        "name": "Radiance",
        "img": "./assets/items/radiance.webp",
        "cost": 4700
      },
      {
        "name": "Crimson Guard",
        "img": "./assets/items/crimson-guard.webp",
        "cost": 3725
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Radiance",
          "Crimson Guard"
        ],
        "needsRecipe": true,
        "text": "Radiance + Crimson Guard + рецепт"
      }
    ],
    "poolHeroIds": [
      "axe",
      "bex_bogg",
      "dawnbreaker",
      "kunkka",
      "largo",
      "legion_commander",
      "marci",
      "mars",
      "spirit_breaker",
      "timbersaw",
      "venomancer"
    ],
    "isRelic": true,
    "effect": "Сохраняет горение Radiance и блок Crimson Guard. Активно (7 с): блок 70 + 2% макс. HP команде и взрыв на 200 + 10% макс. HP по врагам вокруг.",
    "recommendedFor": [
      "largo",
      "legion_commander"
    ]
  },
  "timeless-relic": {
    "id": "timeless-relic",
    "name": "Timeless Relic",
    "cost": 4650,
    "category": "Реликвия",
    "img": "./assets/items/timeless-relic.webp",
    "stats": [
      "+225 здоровье",
      "+35 интеллект",
      "+15% урон заклинаний",
      "+15% длительность дебаффов",
      "−5% расход маны"
    ],
    "components": "Fairy's Trinket + Mystic Staff + Рецепт (1000)",
    "recipeParts": [
      {
        "name": "Fairy's Trinket",
        "img": "./assets/items/fairys-trinket.webp",
        "cost": 850
      },
      {
        "name": "Mystic Staff",
        "img": "./assets/items/mystic-staff.webp",
        "cost": 2800
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Fairy's Trinket",
          "Mystic Staff"
        ],
        "needsRecipe": true,
        "text": "Fairy's Trinket + Mystic Staff + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "gyrocopter",
      "hoodwink",
      "kunkka",
      "lina",
      "timbersaw",
      "arc_warden",
      "axe",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "mars",
      "mirana",
      "muerta",
      "oracle",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "techies",
      "venomancer",
      "void_spirit",
      "dawnbreaker",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Продлевает все ваши оглушения и замедления на 15% и заметно усиливает магический урон.",
    "recommendedFor": [
      "largo"
    ]
  },
  "trickster-cloak": {
    "id": "trickster-cloak",
    "name": "Trickster Cloak",
    "cost": 5925,
    "category": "Реликвия",
    "img": "./assets/items/trickster-cloak.webp",
    "stats": [
      "+10 к броне",
      "+35 к скорости передвижения",
      "+25% к сопротивлению магии",
      "+225 к здоровью",
      "+225 к мане"
    ],
    "components": "Solar Crest + Glimmer Cape + Рецепт (1200)",
    "recipeParts": [
      {
        "name": "Solar Crest",
        "img": "./assets/items/solar-crest.webp",
        "cost": 2575
      },
      {
        "name": "Glimmer Cape",
        "img": "./assets/items/glimmer-cape.webp",
        "cost": 2150
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1200
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Solar Crest",
          "Glimmer Cape"
        ],
        "needsRecipe": true,
        "text": "Solar Crest + Glimmer Cape + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "timbersaw",
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "mirana",
      "oracle",
      "snapfire",
      "spirit_breaker",
      "techies",
      "venomancer",
      "windranger",
      "bex_bogg"
    ],
    "isRelic": true,
    "invisWarning": "Осторожно: с патча 17 декабря все боссы имеют ауру True Sight радиусом 3500 — невидимость не спасает на боссах.",
    "effect": "Активное: Glimmering Crest Даёт выбранному союзнику и владельцу +5.5 к броне, +60 к скорости атаки, +25% к скорости передвижения и барьер, поглощающий до 550 урона любого типа. Длительность: 7 сек. После задержки в 0.5 сек. эффект также даёт невидимость, во время которой скорость передвижения увеличивается на 20. Не останавливает прерываемые заклинания. Осторожно: с патча 17 декабря все боссы имеют ауру True Sight радиусом 3500 — невидимость не спасает на боссах.",
    "recommendedFor": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "timbersaw",
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "mirana",
      "oracle",
      "snapfire",
      "spirit_breaker",
      "techies",
      "venomancer",
      "windranger",
      "bex_bogg"
    ]
  },
  "giants-ring": {
    "id": "giants-ring",
    "name": "Giant's Ring",
    "cost": 5700,
    "category": "Реликвия",
    "img": "./assets/items/giants-ring.webp",
    "stats": [
      "+40 к силе",
      "+5 к восстановлению здоровья"
    ],
    "components": "Ring of Health + Reaver + Ogre Axe + Рецепт (1200)",
    "recipeParts": [
      {
        "name": "Ring of Health",
        "img": "./assets/items/ring-of-health.webp",
        "cost": 700
      },
      {
        "name": "Reaver",
        "img": "./assets/items/reaver.webp",
        "cost": 2800
      },
      {
        "name": "Ogre Axe",
        "img": "./assets/items/ogre-axe.webp",
        "cost": 1000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1200
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Ring of Health",
          "Reaver",
          "Ogre Axe"
        ],
        "needsRecipe": true,
        "text": "Ring of Health + Reaver + Ogre Axe + рецепт"
      }
    ],
    "poolHeroIds": [
      "dark_seer",
      "kunkka",
      "legion_commander",
      "timbersaw",
      "axe",
      "largo",
      "marci",
      "mars",
      "snapfire",
      "spirit_breaker",
      "techies",
      "troll_warlord",
      "ursa",
      "venomancer",
      "dawnbreaker"
    ],
    "isRelic": true,
    "effect": "Пассивное: Giant's Foot Увеличивает владельца в размерах и позволяет ему ходить по врагам, каждую секунду нанося им магический урон в размере 100% от его силы.",
    "recommendedFor": [
      "dark_seer",
      "kunkka",
      "legion_commander",
      "timbersaw",
      "axe",
      "largo",
      "marci",
      "mars",
      "snapfire",
      "spirit_breaker",
      "techies",
      "troll_warlord",
      "ursa",
      "venomancer",
      "dawnbreaker"
    ]
  },
  "penta-edged-sword": {
    "id": "penta-edged-sword",
    "name": "Penta-Edged Sword",
    "cost": 6500,
    "category": "Реликвия",
    "img": "./assets/items/penta-edged-sword.webp",
    "stats": [
      "+87 к урону",
      "+7 к броне",
      "+100 к дальности атаки (в ближнем бою)"
    ],
    "components": "Broom Handle + Broadsword + Sacred Relic + Рецепт (1500)",
    "recipeParts": [
      {
        "name": "Broom Handle",
        "img": "./assets/items/broom-handle.webp",
        "cost": 600
      },
      {
        "name": "Broadsword",
        "img": "./assets/items/broadsword.webp",
        "cost": 1000
      },
      {
        "name": "Sacred Relic",
        "img": "./assets/items/sacred-relic.webp",
        "cost": 3400
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1500
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Broom Handle",
          "Broadsword",
          "Sacred Relic"
        ],
        "needsRecipe": true,
        "text": "Broom Handle + Broadsword + Sacred Relic + рецепт"
      }
    ],
    "poolHeroIds": [
      "kunkka",
      "legion_commander",
      "axe",
      "kez",
      "marci",
      "mars",
      "troll_warlord",
      "ursa",
      "dawnbreaker"
    ],
    "isRelic": true,
    "effect": "Пассивное: Maiming Strike Усиливает следующую атаку. Она нанесёт 185% критического урона, а также на 3 сек. замедлит передвижение жертвы на 40%, а её атаку — на 60.",
    "recommendedFor": [
      "kunkka",
      "legion_commander",
      "axe",
      "kez",
      "marci",
      "mars",
      "troll_warlord",
      "ursa",
      "dawnbreaker"
    ]
  },
  "wand-of-the-brine": {
    "id": "wand-of-the-brine",
    "name": "Wand of the Brine",
    "cost": 5500,
    "category": "Реликвия",
    "img": "./assets/items/wand-of-the-brine.webp",
    "stats": [
      "+50 к интеллекту",
      "+10% к урону от заклинаний",
      "+20% к усилению восстановления маны"
    ],
    "components": "Mystic Staff + Kaya + Рецепт (600)",
    "recipeParts": [
      {
        "name": "Mystic Staff",
        "img": "./assets/items/mystic-staff.webp",
        "cost": 2800
      },
      {
        "name": "Kaya",
        "img": "./assets/items/kaya.webp"
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 600
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Mystic Staff",
          "Kaya"
        ],
        "needsRecipe": true,
        "text": "Mystic Staff + Kaya + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "lina",
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "muerta",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "void_spirit",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Активное: Brinefoam Заключает союзное существо в защитный лечащий пузырь на 3 сек. Существо становится неуязвимым и восстанавливает 130 здоровья каждые 1 сек.",
    "recommendedFor": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "lina",
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "muerta",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "void_spirit",
      "bex_bogg"
    ]
  },
  "minotaur-horn": {
    "id": "minotaur-horn",
    "name": "Minotaur Horn",
    "cost": 3925,
    "category": "Реликвия",
    "img": "./assets/items/minotaur-horn.webp",
    "stats": [
      "+20 к силе",
      "+25% к сопротивлению замедлениям",
      "+350 к здоровью",
      "+6 к восстановлению здоровья",
      "+25 к скорости передвижения"
    ],
    "components": "Sange + Vanguard + Wind Lace",
    "recipeParts": [
      {
        "name": "Sange",
        "img": "./assets/items/sange.webp",
        "cost": 2000
      },
      {
        "name": "Vanguard",
        "img": "./assets/items/vanguard.webp",
        "cost": 1700
      },
      {
        "name": "Wind Lace",
        "img": "./assets/items/wind-lace.webp",
        "cost": 225
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Sange",
          "Vanguard",
          "Wind Lace"
        ],
        "needsRecipe": false,
        "text": "Sange + Vanguard + Wind Lace"
      }
    ],
    "poolHeroIds": [
      "dark_seer",
      "kunkka",
      "legion_commander",
      "timbersaw",
      "axe",
      "marci",
      "mars",
      "spirit_breaker",
      "dawnbreaker"
    ],
    "isRelic": true,
    "effect": "Активное: Stampede Владелец несётся к выбранному существу с увеличенной на 900 скоростью передвижения, оглушая цель на 1.5 сек. при столкновении. Во время разбега владелец невосприимчив к эффектам, расталкивает всех врагов на пути в стороны и наносит им магический урон, равный 25% от своей скорости передвижения. Невосприимчивость к эффектам длится ещё 3 сек. после окончания разбега.",
    "recommendedFor": [
      "dark_seer",
      "kunkka",
      "legion_commander",
      "timbersaw",
      "axe",
      "marci",
      "mars",
      "spirit_breaker",
      "dawnbreaker"
    ]
  },
  "havoc-hammer": {
    "id": "havoc-hammer",
    "name": "Havoc Hammer",
    "cost": 5300,
    "category": "Реликвия",
    "img": "./assets/items/havoc-hammer.webp",
    "stats": [
      "+35 к урону",
      "+35 к силе",
      "+60 к радиусу заклинаний"
    ],
    "components": "Reaver + Chasm Stone + Mithril Hammer",
    "recipeParts": [
      {
        "name": "Reaver",
        "img": "./assets/items/reaver.webp",
        "cost": 2800
      },
      {
        "name": "Chasm Stone",
        "img": "./assets/items/chasm-stone.webp",
        "cost": 900
      },
      {
        "name": "Mithril Hammer",
        "img": "./assets/items/mithril-hammer.webp",
        "cost": 1600
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Reaver",
          "Chasm Stone",
          "Mithril Hammer"
        ],
        "needsRecipe": false,
        "text": "Reaver + Chasm Stone + Mithril Hammer"
      }
    ],
    "poolHeroIds": [
      "dark_seer",
      "kunkka",
      "legion_commander",
      "timbersaw",
      "axe",
      "largo",
      "mars",
      "snapfire",
      "spirit_breaker",
      "techies",
      "dawnbreaker",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Активное: Havoc Притягивает врагов, находящихся на расстоянии 400 от владельца. Жертвы получают магический урон, равный 195 + силе владельца, помноженной на 1.65, и на 3 сек. замедляются на 55%.",
    "recommendedFor": [
      "dark_seer",
      "kunkka",
      "legion_commander",
      "timbersaw",
      "axe",
      "largo",
      "mars",
      "snapfire",
      "spirit_breaker",
      "techies",
      "dawnbreaker",
      "bex_bogg"
    ]
  },
  "princes-knife": {
    "id": "princes-knife",
    "name": "Prince's Knife",
    "cost": 4700,
    "category": "Реликвия",
    "img": "./assets/items/princes-knife.webp",
    "stats": [
      "+200 к здоровью",
      "+18% к сопротивлению магии",
      "+5,5 к восстановлению здоровья",
      "+4,3 к восстановлению маны",
      "+26 к урону"
    ],
    "components": "Falcon Blade + Mage Slayer + Рецепт (750)",
    "recipeParts": [
      {
        "name": "Falcon Blade",
        "img": "./assets/items/falcon-blade.webp",
        "cost": 1125
      },
      {
        "name": "Mage Slayer",
        "img": "./assets/items/mage-slayer.webp",
        "cost": 2825
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 750
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Falcon Blade",
          "Mage Slayer"
        ],
        "needsRecipe": true,
        "text": "Falcon Blade + Mage Slayer + рецепт"
      }
    ],
    "poolHeroIds": [
      "arc_warden",
      "gyrocopter",
      "hoodwink",
      "kez",
      "marci",
      "muerta",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit",
      "windranger"
    ],
    "isRelic": true,
    "effect": "Пассивное: Hex Следующая атака превратит жертву в безобидное существо на 1.5 сек. Если эта атака поражает сразу нескольких врагов — благодаря заклинанию или нескольким атакам, — превращены будут все. Враги, которых нельзя вывести из строя, вместо этого получают 200 магического урона. Пассивное: Mage Slayer Атаки поджигают врагов, нанося им 35 магического урона в секунду в течение 3 сек. Атаки также наносят 35 физического урона в секунду, а враги наносят на 40% меньше урона заклинаниями. Действует 3 сек.",
    "recommendedFor": [
      "arc_warden",
      "gyrocopter",
      "hoodwink",
      "kez",
      "marci",
      "muerta",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "venomancer",
      "void_spirit",
      "windranger"
    ]
  },
  "telescope": {
    "id": "telescope",
    "name": "Telescope",
    "cost": 5675,
    "category": "Реликвия",
    "img": "./assets/items/telescope.webp",
    "stats": [
      "+325 к мане",
      "+4 к восстановлению маны",
      "+20 к интеллекту",
      "+15 к ловкости",
      "+15 к силе",
      "+150 к дальности заклинаний",
      "доп. дальность атаки (в дальнем бою): 150",
      "доп. дальность заклинаний от ауры: 150"
    ],
    "components": "Keen Optic + Aether Lens + Ultimate Orb",
    "recipeParts": [
      {
        "name": "Keen Optic",
        "img": "./assets/items/keen-optic.webp",
        "cost": 775
      },
      {
        "name": "Aether Lens",
        "img": "./assets/items/aether-lens.webp",
        "cost": 2100
      },
      {
        "name": "Ultimate Orb",
        "img": "./assets/items/ultimate-orb.webp",
        "cost": 2800
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Keen Optic",
          "Aether Lens",
          "Ultimate Orb"
        ],
        "needsRecipe": false,
        "text": "Keen Optic + Aether Lens + Ultimate Orb"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "hoodwink",
      "lina",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "muerta",
      "oracle",
      "snapfire",
      "sniper",
      "techies",
      "venomancer"
    ],
    "isRelic": true,
    "effect": "Пассивное: Prescient Aura Увеличивает дальность атаки (только в дальнем бою) и заклинаний союзников в радиусе 1200.",
    "recommendedFor": [
      "crystal_maiden",
      "hoodwink",
      "lina",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "muerta",
      "oracle",
      "snapfire",
      "sniper",
      "techies",
      "venomancer"
    ]
  },
  "elven-tunic": {
    "id": "elven-tunic",
    "name": "Elven Tunic",
    "cost": 5500,
    "category": "Реликвия",
    "img": "./assets/items/elven-tunic.webp",
    "stats": [
      "+6 к броне",
      "+30 к скорости передвижения",
      "+30% к уклонению",
      "+60 к скорости атаки"
    ],
    "components": "Pelt of the Old Wolf + Hyperstone + Talisman of Evasion + Рецепт (500)",
    "recipeParts": [
      {
        "name": "Pelt of the Old Wolf",
        "img": "./assets/items/pelt-of-the-old-wolf.webp",
        "cost": 1700
      },
      {
        "name": "Hyperstone",
        "img": "./assets/items/hyperstone.webp",
        "cost": 2000
      },
      {
        "name": "Talisman of Evasion",
        "img": "./assets/items/talisman-of-evasion.webp",
        "cost": 1300
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 500
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Pelt of the Old Wolf",
          "Hyperstone",
          "Talisman of Evasion"
        ],
        "needsRecipe": true,
        "text": "Pelt of the Old Wolf + Hyperstone + Talisman of Evasion + рецепт"
      }
    ],
    "poolHeroIds": [
      "gyrocopter",
      "legion_commander",
      "lina",
      "axe",
      "kez",
      "marci",
      "mars",
      "mirana",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "void_spirit",
      "windranger",
      "dawnbreaker"
    ],
    "isRelic": true,
    "effect": "Реликвия из пула 15/31 героев.",
    "recommendedFor": [
      "gyrocopter",
      "legion_commander",
      "lina",
      "axe",
      "kez",
      "marci",
      "mars",
      "mirana",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa",
      "void_spirit",
      "windranger",
      "dawnbreaker"
    ]
  },
  "devils-will": {
    "id": "devils-will",
    "name": "Devil's Will",
    "cost": 8500,
    "category": "Реликвия",
    "img": "./assets/items/devils-will.webp",
    "stats": [
      "+11 ко всем атрибутам",
      "+250 к здоровью",
      "+475 к мане",
      "+210 к дальности заклинаний"
    ],
    "components": "Dagon + Рецепт (1100)",
    "recipeParts": [
      {
        "name": "Dagon",
        "img": "./assets/items/dagon-5.webp",
        "cost": 7400
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1100
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Dagon"
        ],
        "needsRecipe": true,
        "text": "Dagon + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "lina",
      "timbersaw",
      "invoker",
      "keeper_of_the_light",
      "oracle",
      "techies",
      "void_spirit",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Активное: Energy Burst Наносит выбранному вражескому существу мощный всплеск магического урона. Урон: 900 Пассивное: Profane Power Каждый капитан, погибший в течение 3 сек. после попадания Energy Burst, навсегда усиливает Devil's Will. Каждый уровень увеличивает урон на 100, а бонус к дальности заклинаний — на 30, но для каждого следующего уровня нужно убить больше капитанов, чем для предыдущего (на 1). Уровень: 1 До след. уровня осталось убить капитанов: 1",
    "recommendedFor": [
      "crystal_maiden",
      "lina",
      "timbersaw",
      "invoker",
      "keeper_of_the_light",
      "oracle",
      "techies",
      "void_spirit",
      "bex_bogg"
    ]
  },
  "book-of-the-dead": {
    "id": "book-of-the-dead",
    "name": "Book of the Dead",
    "cost": 6450,
    "category": "Реликвия",
    "img": "./assets/items/book-of-the-dead.webp",
    "stats": [
      "+35 к силе",
      "+45 к интеллекту"
    ],
    "components": "Necronomicon + Рецепт (1250)",
    "recipeParts": [
      {
        "name": "Necronomicon",
        "img": "./assets/items/necronomicon.webp",
        "cost": 5200
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1250
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Necronomicon"
        ],
        "needsRecipe": true,
        "text": "Necronomicon + рецепт"
      }
    ],
    "poolHeroIds": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "lina",
      "timbersaw",
      "arc_warden",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "muerta",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "void_spirit",
      "bex_bogg"
    ],
    "isRelic": true,
    "effect": "Активное: Greater Demonic Summoning Призывает 2 воинов и 2 лучников, которые сражаются за владельца 65 сек. Воин: Сжигает ману при каждой атаке и наносит магический урон тому, кто его убьёт. Здоровье: 1600 Урон: 134 Урон от сжигания маны: 50 Урон от Last Will: 800 Лучник: Обладает способностью с базовым развеиванием и замедлением, а также пассивной аурой скорости передвижения. Здоровье: 1300 Урон: 131 Скорость передвижения от ауры: 9 Радиус ауры: 1200",
    "recommendedFor": [
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "lina",
      "timbersaw",
      "arc_warden",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "muerta",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "void_spirit",
      "bex_bogg"
    ]
  },
  "khanda": {
    "id": "khanda",
    "name": "Khanda",
    "cost": 4600,
    "category": "Реликвия",
    "img": "./assets/items/khanda.webp",
    "stats": [
      "+6 ко всем атрибутам",
      "+5,5 к восстановлению здоровья",
      "+2,25 к восстановлению маны",
      "+32 к урону"
    ],
    "components": "Phylactery + Crystalys",
    "recipeParts": [
      {
        "name": "Phylactery",
        "img": "./assets/items/phylactery.webp",
        "cost": 2600
      },
      {
        "name": "Crystalys",
        "img": "./assets/items/crystalys.webp",
        "cost": 2000
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Phylactery",
          "Crystalys"
        ],
        "needsRecipe": false,
        "text": "Phylactery + Crystalys"
      }
    ],
    "poolHeroIds": [
      "hoodwink",
      "lina",
      "arc_warden",
      "largo",
      "oracle",
      "sniper"
    ],
    "isRelic": true,
    "effect": "Пассивное: Empower Spell Следующая способность, направленная на врага, отдельно нанесёт магический урон, равный 150 + 60% от атаки владельца. Доля от атаки может с шансом в 30% стать критической и нанести 200% урона.",
    "recommendedFor": [
      "hoodwink",
      "lina",
      "arc_warden",
      "largo",
      "oracle",
      "sniper"
    ]
  },
  "echo-sabre": {
    "id": "echo-sabre",
    "name": "Echo Sabre",
    "cost": 2700,
    "category": "Урон",
    "img": "./assets/items/echo-sabre.webp",
    "stats": [
      "+20 урон",
      "+15 сила",
      "+1,75 реген маны"
    ],
    "components": "Ogre Axe (1000) + Broadsword (1000) + Void Stone (700)",
    "recipeParts": [
      { "name": "Ogre Axe", "img": "./assets/items/ogre-axe.webp", "cost": 1000 },
      { "name": "Broadsword", "img": "./assets/items/broadsword.webp", "cost": 1000 },
      { "name": "Void Stone", "img": "./assets/items/void-stone.webp", "cost": 700 }
    ],
    "poolHeroIds": [
      "legion_commander", "kunkka", "mars", "troll_warlord", "kez", "marci", "axe", "dawnbreaker", "ursa"
    ],
    "isRelic": false,
    "effect": "Двойная атака в ближнем бою (перезарядка 5 с) с замедлением цели на 100% на 0,8 с; отличный ранний темповый слот и база под Harpoon.",
    "recommendedFor": [
      "kez", "marci", "kunkka", "axe", "dawnbreaker", "ursa"
    ]
  },
  "harpoon": {
    "id": "harpoon",
    "name": "Harpoon",
    "cost": 4700,
    "category": "Урон",
    "img": "./assets/items/harpoon.webp",
    "stats": [
      "+25 урон",
      "+30 сила",
      "+15 ловкость",
      "+25 дальность атаки (ближний бой)",
      "+2,5 реген маны"
    ],
    "components": "Echo Sabre (2700) + Dragon Lance (2000)",
    "recipeParts": [
      { "name": "Echo Sabre", "img": "./assets/items/echo-sabre.webp", "cost": 2700 },
      { "name": "Dragon Lance", "img": "./assets/items/dragon-lance.webp", "cost": 2000 }
    ],
    "poolHeroIds": [
      "legion_commander", "kunkka", "mars", "troll_warlord", "kez", "marci", "axe", "dawnbreaker", "ursa"
    ],
    "isRelic": false,
    "effect": "Улучшение Echo Sabre: двойной удар с замедлением + активный гарпун, притягивающий героя и врага навстречу друг другу.",
    "recommendedFor": [
      "kez", "marci", "kunkka", "axe", "dawnbreaker", "ursa"
    ]
  },
  "skadi": {
    "id": "skadi",
    "name": "Eye of Skadi",
    "cost": 5900,
    "category": "Защита и лечение",
    "img": "./assets/items/skadi.webp",
    "stats": [
      "+32 ко всем атрибутам"
    ],
    "components": "Ultimate Orb (2800) + Ultimate Orb (2800) + Orb of Frost (300)",
    "recipeParts": [
      { "name": "Ultimate Orb", "img": "./assets/items/ultimate-orb.webp", "cost": 2800 },
      { "name": "Ultimate Orb", "img": "./assets/items/ultimate-orb.webp", "cost": 2800 },
      { "name": "Orb of Frost", "img": "./assets/items/orb-of-frost.webp", "cost": 300 }
    ],
    "poolHeroIds": [
      "sniper", "windranger", "kunkka", "troll_warlord", "kez", "gyrocopter", "ursa", "arc_warden"
    ],
    "isRelic": false,
    "effect": "Атаки замедляют передвижение врагов на 20%/40%, скорость атаки на 25 и режут восстановление здоровья на 50% на 3 с.",
    "recommendedFor": [
      "kez", "sniper", "kunkka", "gyrocopter", "ursa", "arc_warden"
    ]
  },
  "cyclone": {
    "id": "cyclone",
    "name": "Eul's Scepter of Divinity",
    "cost": 2600,
    "category": "Магия и КД",
    "img": "./assets/items/cyclone.webp",
    "stats": [
      "+10 интеллект",
      "+2,5 реген маны",
      "+20 скорость передвижения"
    ],
    "components": "Staff of Wizardry (1000) + Void Stone (700) + Wind Lace (225) + Рецепт (675)",
    "recipeParts": [
      { "name": "Staff of Wizardry", "img": "./assets/items/staff-of-wizardry.webp", "cost": 1000 },
      { "name": "Void Stone", "img": "./assets/items/void-stone.webp", "cost": 700 },
      { "name": "Wind Lace", "img": "./assets/items/wind-lace.webp", "cost": 225 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 675 }
    ],
    "poolHeroIds": [
      "snapfire", "sniper", "windranger", "kunkka", "mars", "troll_warlord", "kez", "lina", "marci", "muerta", "timbersaw", "axe", "gyrocopter", "hoodwink", "void_spirit", "dazzle", "venomancer", "ursa", "spirit_breaker", "mirana", "crystal_maiden", "oracle", "invoker", "dark_seer", "keeper_of_the_light", "bex_bogg", "arc_warden", "techies", "largo"
    ],
    "isRelic": false,
    "effect": "Поднимает героя или врага в вихрь на 2,5 с (неуязвимость + базовое развеивание) и собирается дальше в Wind Waker.",
    "recommendedFor": [
      "kunkka", "dazzle", "crystal_maiden", "invoker", "oracle", "keeper_of_the_light"
    ]
  },
  "overwhelming-blink": {
    "id": "overwhelming-blink",
    "name": "Overwhelming Blink",
    "cost": 6800,
    "category": "Защита и лечение",
    "img": "./assets/items/overwhelming-blink.webp",
    "stats": [
      "+25 сила"
    ],
    "components": "Blink Dagger (2250) + Reaver (2800) + Рецепт (1750)",
    "recipeParts": [
      { "name": "Blink Dagger", "img": "./assets/items/blink.webp", "cost": 2250 },
      { "name": "Reaver", "img": "./assets/items/reaver.webp", "cost": 2800 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 1750 }
    ],
    "poolHeroIds": [
      "legion_commander", "kunkka", "mars", "marci", "timbersaw", "axe", "dawnbreaker", "spirit_breaker", "invoker", "dark_seer", "bex_bogg"
    ],
    "isRelic": false,
    "effect": "Телепортация на 1200: в радиусе 800 наносит 100 + 50% силы сразу и ещё 100% за 4,5 с, замедляя движение на 35% и атаки на 70.",
    "recommendedFor": [
      "axe", "marci", "kunkka", "timbersaw", "dark_seer", "mars", "dawnbreaker"
    ]
  },
  "swift-blink": {
    "id": "swift-blink",
    "name": "Swift Blink",
    "cost": 6800,
    "category": "Урон",
    "img": "./assets/items/swift-blink.webp",
    "stats": [
      "+25 ловкость"
    ],
    "components": "Blink Dagger (2250) + Eaglesong (2800) + Рецепт (1750)",
    "recipeParts": [
      { "name": "Blink Dagger", "img": "./assets/items/blink.webp", "cost": 2250 },
      { "name": "Eaglesong", "img": "./assets/items/eagle.webp", "cost": 2800 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 1750 }
    ],
    "poolHeroIds": [
      "sniper", "windranger", "troll_warlord", "kez", "muerta", "gyrocopter", "hoodwink", "ursa", "mirana", "arc_warden"
    ],
    "isRelic": false,
    "effect": "Телепортация на 1200 с бонусом +40% к скорости передвижения (сквозь юнитов) и +35 к ловкости на 6 с.",
    "recommendedFor": [
      "kez", "sniper", "mirana", "hoodwink", "gyrocopter", "ursa"
    ]
  },
  "arcane-blink": {
    "id": "arcane-blink",
    "name": "Arcane Blink",
    "cost": 6800,
    "category": "Магия и КД",
    "img": "./assets/items/arcane-blink.webp",
    "stats": [
      "+25 интеллект"
    ],
    "components": "Blink Dagger (2250) + Mystic Staff (2800) + Рецепт (1750)",
    "recipeParts": [
      { "name": "Blink Dagger", "img": "./assets/items/blink.webp", "cost": 2250 },
      { "name": "Mystic Staff", "img": "./assets/items/mystic-staff.webp", "cost": 2800 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 1750 }
    ],
    "poolHeroIds": [
      "lina", "timbersaw", "void_spirit", "dazzle", "crystal_maiden", "oracle", "invoker", "dark_seer", "keeper_of_the_light", "bex_bogg", "techies"
    ],
    "isRelic": false,
    "effect": "Телепортация на 1400 с мгновенным восстановлением 250 здоровья и 100 маны.",
    "recommendedFor": [
      "techies", "timbersaw", "void_spirit", "lina", "crystal_maiden", "dark_seer", "invoker"
    ]
  },
  "crimson-guard": {
    "id": "crimson-guard",
    "name": "Crimson Guard",
    "cost": 3725,
    "category": "Защита и лечение",
    "img": "./assets/items/crimson-guard.webp",
    "stats": [
      "+250 здоровье",
      "+9 реген здоровья",
      "+5 броня"
    ],
    "components": "Vanguard (1700) + Buckler (425) + Helm of Iron Will (975) + Рецепт (625)",
    "recipeParts": [
      { "name": "Vanguard", "img": "./assets/items/vanguard.webp", "cost": 1700 },
      { "name": "Buckler", "img": "./assets/items/buckler.webp", "cost": 425 },
      { "name": "Helm of Iron Will", "img": "./assets/items/helm-of-iron-will.webp", "cost": 975 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 625 }
    ],
    "poolHeroIds": [
      "legion_commander", "kunkka", "mars", "marci", "timbersaw", "axe", "dawnbreaker", "venomancer", "spirit_breaker", "bex_bogg", "largo"
    ],
    "isRelic": false,
    "effect": "Аура +2 брони и активный блок урона всей команде в радиусе 1200 на 7 с (70 + 2% макс. здоровья владельца с каждой атаки).",
    "recommendedFor": [
      "timbersaw", "axe", "kunkka", "mars", "dawnbreaker", "spirit_breaker"
    ]
  },
  "consecrated-wraps": {
    "id": "consecrated-wraps",
    "name": "Consecrated Wraps",
    "cost": 2600,
    "category": "Защита и лечение",
    "img": "./assets/items/consecrated-wraps.webp",
    "stats": [
      "+250 здоровье",
      "+12% сопр. магии",
      "+5 ко всем атрибутам"
    ],
    "components": "Vitality Booster (1000) + Shawl (450) + Crown (450) + Рецепт (700)",
    "recipeParts": [
      { "name": "Vitality Booster", "img": "./assets/items/vitality-booster.webp", "cost": 1000 },
      { "name": "Shawl", "img": "./assets/items/shawl.webp", "cost": 450 },
      { "name": "Crown", "img": "./assets/items/crown.webp", "cost": 450 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 700 }
    ],
    "poolHeroIds": [
      "legion_commander", "mars", "marci", "timbersaw", "axe", "dawnbreaker", "dazzle", "spirit_breaker", "crystal_maiden", "oracle", "dark_seer", "keeper_of_the_light", "bex_bogg", "techies", "largo"
    ],
    "isRelic": false,
    "effect": "Накапливает до 3 зарядов (раз в 4 с, +15% скорости передвижения) и при получении урона даёт барьер на 120 за заряд (до 360) на 5 с.",
    "recommendedFor": [
      "marci", "timbersaw", "axe", "crystal_maiden", "dark_seer", "techies"
    ]
  },
  "manta": {
    "id": "manta",
    "name": "Manta Style",
    "cost": 4550,
    "category": "Урон",
    "img": "./assets/items/manta.webp",
    "stats": [
      "+26 ловкость",
      "+10 сила",
      "+10 интеллект",
      "+15 скорость атаки",
      "+6% скорость передвижения"
    ],
    "components": "Yasha (2000) + Diadem (1000) + Рецепт (1550)",
    "recipeParts": [
      { "name": "Yasha", "img": "./assets/items/yasha.webp", "cost": 2000 },
      { "name": "Diadem", "img": "./assets/items/diadem.webp", "cost": 1000 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 1550 }
    ],
    "poolHeroIds": [
      "kez", "mirana", "arc_warden"
    ],
    "isRelic": false,
    "effect": "Снимает негативные эффекты (базовое развеивание) и создаёт 2 иллюзии на 18 с для дополнительного урона и сброса фокуса.",
    "recommendedFor": [
      "kez", "mirana", "arc_warden"
    ]
  },
  "monkey-king-bar": {
    "id": "monkey-king-bar",
    "name": "Monkey King Bar",
    "cost": 5000,
    "category": "Урон",
    "img": "./assets/items/monkey-king-bar.webp",
    "stats": [
      "+55 урон",
      "+50 скорость атаки"
    ],
    "components": "Demon Edge (2200) + Blitz Knuckles (1000) + Quarterstaff (900) + Рецепт (900)",
    "recipeParts": [
      { "name": "Demon Edge", "img": "./assets/items/demon-edge.webp", "cost": 2200 },
      { "name": "Blitz Knuckles", "img": "./assets/items/blitz-knuckles.webp", "cost": 1000 },
      { "name": "Quarterstaff", "img": "./assets/items/quarterstaff.webp", "cost": 900 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 900 }
    ],
    "poolHeroIds": [
      "sniper", "windranger"
    ],
    "isRelic": false,
    "effect": "Каждая атака с шансом 80% пробивает уклонение и наносит дополнительно 70 магического урона — отлично работает с быстрыми атаками.",
    "recommendedFor": [
      "sniper", "windranger"
    ]
  },
  "bloodthorn": {
    "id": "bloodthorn",
    "name": "Bloodthorn",
    "cost": 6250,
    "category": "Урон",
    "img": "./assets/items/bloodthorn.webp",
    "stats": [
      "+70 скорость атаки",
      "+25 интеллект",
      "+20 урон",
      "+4 реген маны"
    ],
    "components": "Orchid Malevolence (3275) + Oblivion Staff (1625) + Рецепт (1350)",
    "recipeParts": [
      { "name": "Orchid Malevolence", "img": "./assets/items/orchid.webp", "cost": 3275 },
      { "name": "Oblivion Staff", "img": "./assets/items/oblivion-staff.webp", "cost": 1625 },
      { "name": "Рецепт", "img": "./assets/items/enchantment-paper.webp", "cost": 1350 }
    ],
    "poolHeroIds": [
      "invoker"
    ],
    "isRelic": false,
    "effect": "Накладывает безмолвие на 5 с, даёт верный удар и +50 доп. урона с атак по цели; в конце наносит ещё 60% от всего полученного целью урона.",
    "recommendedFor": [
      "invoker"
    ]
  },
  "phase-boots": {
    "id": "phase-boots",
    "name": "Phase Boots",
    "cost": 1450,
    "category": "Обувь",
    "img": "./assets/items/phase-boots.webp",
    "stats": [
      "+55 / +45 скорость передвижения",
      "+15 урон",
      "+4 броня"
    ],
    "components": "Boots of Speed (500) + Chainmail (500) + Blades of Attack (450)",
    "recipeParts": [
      { "name": "Boots of Speed", "img": "./assets/items/boots.webp", "cost": 500 },
      { "name": "Chainmail", "img": "./assets/items/chainmail.webp", "cost": 500 },
      { "name": "Blades of Attack", "img": "./assets/items/blades-of-attack.webp", "cost": 450 }
    ],
    "poolHeroIds": [
      "legion_commander", "snapfire", "sniper", "kunkka", "mars", "troll_warlord", "kez", "lina", "marci", "muerta", "axe", "gyrocopter", "void_spirit", "dawnbreaker", "venomancer", "ursa", "spirit_breaker", "mirana"
    ],
    "isRelic": false,
    "effect": "Активное ускорение (+20% в ближнем бою / +10% в дальнем на 3 с) с прохождением сквозь юнитов — особенно сильно разгоняет урон Spirit Breaker.",
    "recommendedFor": [
      "spirit_breaker", "axe", "kunkka", "ursa"
    ]
  },
  "aether-lens": {
    "id": "aether-lens",
    "name": "Aether Lens",
    "cost": 2100,
    "category": "Магия и КД",
    "img": "./assets/items/aether-lens.webp",
    "stats": [
      "+300 мана",
      "+2,5 реген маны",
      "+225 дальность применения заклинаний"
    ],
    "components": "Energy Booster (800) + Void Stone (700) + Рецепт (600)",
    "recipeParts": [
      {
        "name": "Energy Booster",
        "img": "./assets/items/energy-booster.webp",
        "cost": 800
      },
      {
        "name": "Void Stone",
        "img": "./assets/items/void-stone.webp",
        "cost": 700
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 600
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Увеличивает дальность применения способностей и реген маны; используется в сборке Ethereal Blade и Telescope.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "arcane-boots": {
    "id": "arcane-boots",
    "name": "Arcane Boots",
    "cost": 1500,
    "category": "Обувь",
    "img": "./assets/items/arcane-boots.webp",
    "stats": [
      "+45 скорость передвижения",
      "Аура: +0,75 реген маны"
    ],
    "components": "Boots of Speed (500) + Ring of Basilius (425) + Wizard Hat (250) + Рецепт (325)",
    "recipeParts": [
      {
        "name": "Boots of Speed",
        "img": "./assets/items/boots.webp",
        "cost": 500
      },
      {
        "name": "Ring of Basilius",
        "img": "./assets/items/ring-of-basilius.webp",
        "cost": 425
      },
      {
        "name": "Wizard Hat",
        "img": "./assets/items/wizard-hat.webp",
        "cost": 250
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 325
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Активно восстанавливает ману себе и союзникам вокруг; основа для сборки Guardian Greaves.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "armlet": {
    "id": "armlet",
    "name": "Armlet of Mordiggian",
    "cost": 2500,
    "category": "Урон",
    "img": "./assets/items/armlet.webp",
    "stats": [
      "+15 урон",
      "+25 скорость атаки",
      "+6 броня",
      "+5 реген HP"
    ],
    "components": "Helm of Iron Will (975) + Gloves of Haste (450) + Blades of Attack (450) + Рецепт (625)",
    "recipeParts": [
      {
        "name": "Helm of Iron Will",
        "img": "./assets/items/helm-of-iron-will.webp",
        "cost": 975
      },
      {
        "name": "Gloves of Haste",
        "img": "./assets/items/gloves.webp",
        "cost": 450
      },
      {
        "name": "Blades of Attack",
        "img": "./assets/items/blades-of-attack.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 625
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "sniper",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "gyrocopter",
      "dawnbreaker",
      "ursa",
      "spirit_breaker"
    ],
    "isRelic": false,
    "effect": "Активно усиливает силу, урон и броню ценой потери HP; ключевой компонент Sabatons of Mordiggian.",
    "recommendedFor": [
      "legion_commander",
      "sniper",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "gyrocopter",
      "dawnbreaker",
      "ursa",
      "spirit_breaker"
    ]
  },
  "bracer": {
    "id": "bracer",
    "name": "Bracer",
    "cost": 505,
    "category": "Защита и лечение",
    "img": "./assets/items/bracer.webp",
    "stats": [
      "+5 сила",
      "+2 ловкость",
      "+2 интеллект",
      "+50 здоровье",
      "+3 урон"
    ],
    "components": "Circlet (155) + Gauntlets of Strength (140) + Рецепт (210)",
    "recipeParts": [
      {
        "name": "Circlet",
        "img": "./assets/items/circlet.webp",
        "cost": 155
      },
      {
        "name": "Gauntlets of Strength",
        "img": "./assets/items/gauntlets.webp",
        "cost": 140
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 210
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Доступный ранний слот на выживаемость; два Bracer собираются в Vambrace.",
    "recommendedFor": [
      "all"
    ]
  },
  "broom-handle": {
    "id": "broom-handle",
    "name": "Broom Handle",
    "cost": 600,
    "category": "Урон",
    "img": "./assets/items/broom-handle.webp",
    "stats": [
      "+8 урон",
      "+3 броня",
      "+50 дальность ближней атаки"
    ],
    "components": "Ring of Protection (175) + Quelling Blade (100) + Рецепт (325)",
    "recipeParts": [
      {
        "name": "Ring of Protection",
        "img": "./assets/items/ring-of-protection.webp",
        "cost": 175
      },
      {
        "name": "Quelling Blade",
        "img": "./assets/items/quelling-blade.webp",
        "cost": 100
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 325
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "dawnbreaker",
      "ursa"
    ],
    "isRelic": false,
    "effect": "Недорогой промежуточный предмет ближнего боя; используется в сборке Penta-Edged Sword.",
    "recommendedFor": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "dawnbreaker",
      "ursa"
    ]
  },
  "buckler": {
    "id": "buckler",
    "name": "Buckler",
    "cost": 425,
    "category": "Аура и поддержка",
    "img": "./assets/items/buckler.webp",
    "stats": [
      "+1 броня",
      "Аура: +2 броня союзникам"
    ],
    "components": "Ring of Protection (175) + Рецепт (250)",
    "recipeParts": [
      {
        "name": "Ring of Protection",
        "img": "./assets/items/ring-of-protection.webp",
        "cost": 175
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 250
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Дешёвая аура брони для команды; компонент для Vladmir's Offering, Crimson Guard и Guardian Greaves.",
    "recommendedFor": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "crellas-crozier": {
    "id": "crellas-crozier",
    "name": "Crella's Crozier",
    "cost": 4800,
    "category": "Магия и КД",
    "img": "./assets/items/crellas-crozier.webp",
    "stats": [
      "+450 здоровье",
      "+450 мана",
      "+5 ко всем атрибутам"
    ],
    "components": "Ghost Scepter (1500) + Soul Booster (3000) + Рецепт (300)",
    "recipeParts": [
      {
        "name": "Ghost Scepter",
        "img": "./assets/items/ghost.webp",
        "cost": 1500
      },
      {
        "name": "Soul Booster",
        "img": "./assets/items/soul-booster.webp",
        "cost": 3000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 300
      }
    ],
    "poolHeroIds": [
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ],
    "isRelic": false,
    "effect": "Сборный магический слот на основе Ghost Scepter и Soul Booster: даёт защиту от физического урона и большой запас ресурсов.",
    "recommendedFor": [
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ]
  },
  "lesser-crit": {
    "id": "lesser-crit",
    "name": "Crystalys",
    "cost": 2000,
    "category": "Урон",
    "img": "./assets/items/lesser-crit.webp",
    "stats": [
      "+32 урон",
      "30% шанс крита (160% урона)"
    ],
    "components": "Claymore (1350) + Blades of Attack (450) + Рецепт (200)",
    "recipeParts": [
      {
        "name": "Claymore",
        "img": "./assets/items/claymore.webp",
        "cost": 1350
      },
      {
        "name": "Blades of Attack",
        "img": "./assets/items/blades-of-attack.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 200
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "ursa",
      "mirana",
      "oracle",
      "arc_warden",
      "largo"
    ],
    "isRelic": false,
    "effect": "Промежуточный слот на критический урон; улучшается в Daedalus.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "ursa",
      "mirana",
      "oracle",
      "arc_warden",
      "largo"
    ]
  },
  "dagon": {
    "id": "dagon",
    "name": "Dagon",
    "cost": 3000,
    "category": "Магия и КД",
    "img": "./assets/items/dagon.webp",
    "stats": [
      "+12 ко всем атрибутам",
      "+175 здоровье",
      "+175 мана",
      "15% вампиризм заклинаниями"
    ],
    "components": "Point Booster (1200) + Crown (450) + Wizard Hat (250) + Рецепт (1100)",
    "recipeParts": [
      {
        "name": "Point Booster",
        "img": "./assets/items/point-booster.webp",
        "cost": 1200
      },
      {
        "name": "Crown",
        "img": "./assets/items/crown.webp",
        "cost": 450
      },
      {
        "name": "Wizard Hat",
        "img": "./assets/items/wizard-hat.webp",
        "cost": 250
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1100
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ],
    "isRelic": false,
    "effect": "Активно наносит мгновенный магический урон выбранной цели и лечит владельца; улучшается до Dagon 5.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ]
  },
  "dagon-2": {
    "id": "dagon-2",
    "name": "Dagon 2",
    "cost": 4100,
    "category": "Магия и КД",
    "img": "./assets/items/dagon-2.webp",
    "stats": [
      "+14 ко всем атрибутам",
      "+175 здоровье",
      "+175 мана",
      "16% вампиризм заклинаниями"
    ],
    "components": "Dagon (3000) + Рецепт (1100)",
    "recipeParts": [
      {
        "name": "Dagon",
        "img": "./assets/items/dagon.webp",
        "cost": 3000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1100
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ],
    "isRelic": false,
    "effect": "Усиленная ступень Dagon: больше взрывного магического урона и короче перезарядка.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ]
  },
  "dagon-3": {
    "id": "dagon-3",
    "name": "Dagon 3",
    "cost": 5200,
    "category": "Магия и КД",
    "img": "./assets/items/dagon-3.webp",
    "stats": [
      "+16 ко всем атрибутам",
      "+175 здоровье",
      "+175 мана",
      "17% вампиризм заклинаниями"
    ],
    "components": "Dagon 2 (4100) + Рецепт (1100)",
    "recipeParts": [
      {
        "name": "Dagon 2",
        "img": "./assets/items/dagon-2.webp",
        "cost": 4100
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1100
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ],
    "isRelic": false,
    "effect": "Третья ступень Dagon с повышенным магическим уроном и вампиризмом заклинаниями.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ]
  },
  "dagon-4": {
    "id": "dagon-4",
    "name": "Dagon 4",
    "cost": 6300,
    "category": "Магия и КД",
    "img": "./assets/items/dagon-4.webp",
    "stats": [
      "+18 ко всем атрибутам",
      "+175 здоровье",
      "+175 мана",
      "18% вампиризм заклинаниями"
    ],
    "components": "Dagon 3 (5200) + Рецепт (1100)",
    "recipeParts": [
      {
        "name": "Dagon 3",
        "img": "./assets/items/dagon-3.webp",
        "cost": 5200
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1100
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ],
    "isRelic": false,
    "effect": "Четвёртая ступень Dagon: высокий одиночный взрывной урон по капитанам.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ]
  },
  "dagon-5": {
    "id": "dagon-5",
    "name": "Dagon 5",
    "cost": 7400,
    "category": "Магия и КД",
    "img": "./assets/items/dagon-5.webp",
    "stats": [
      "+20 ко всем атрибутам",
      "+175 здоровье",
      "+175 мана",
      "19% вампиризм заклинаниями"
    ],
    "components": "Dagon 4 (6300) + Рецепт (1100)",
    "recipeParts": [
      {
        "name": "Dagon 4",
        "img": "./assets/items/dagon-4.webp",
        "cost": 6300
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1100
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ],
    "isRelic": false,
    "effect": "Максимальная ступень Dagon: мощный точечный магический урон с быстрой перезарядкой и отхилом.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "void_spirit",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "techies"
    ]
  },
  "dragon-lance": {
    "id": "dragon-lance",
    "name": "Dragon Lance",
    "cost": 2000,
    "category": "Урон",
    "img": "./assets/items/dragon-lance.webp",
    "stats": [
      "+15 ловкость",
      "+10 сила",
      "+150 дальность атаки (дальний бой)"
    ],
    "components": "Blade of Alacrity (1000) + Belt of Strength (450) + Рецепт (550)",
    "recipeParts": [
      {
        "name": "Blade of Alacrity",
        "img": "./assets/items/blade-of-alacrity.webp",
        "cost": 1000
      },
      {
        "name": "Belt of Strength",
        "img": "./assets/items/belt-of-strength.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 550
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "axe",
      "gyrocopter",
      "hoodwink",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "mirana",
      "invoker",
      "arc_warden"
    ],
    "isRelic": false,
    "effect": "Увеличивает дальность атаки и характеристики стрелков; основа для Hurricane Pike, Hydra's Breath и Ballista.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "axe",
      "gyrocopter",
      "hoodwink",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "mirana",
      "invoker",
      "arc_warden"
    ]
  },
  "ancient-janggo": {
    "id": "ancient-janggo",
    "name": "Drum of Endurance",
    "cost": 1625,
    "category": "Аура и поддержка",
    "img": "./assets/items/ancient-janggo.webp",
    "stats": [
      "+7 сила",
      "+7 интеллект",
      "Аура: +20 скорость передвижения"
    ],
    "components": "Headdress (425) + Belt of Strength (450) + Wind Lace (225) + Рецепт (525)",
    "recipeParts": [
      {
        "name": "Headdress",
        "img": "./assets/items/headdress.webp",
        "cost": 425
      },
      {
        "name": "Belt of Strength",
        "img": "./assets/items/belt-of-strength.webp",
        "cost": 450
      },
      {
        "name": "Wind Lace",
        "img": "./assets/items/wind-lace.webp",
        "cost": 225
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 525
      }
    ],
    "poolHeroIds": [
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Активно ускоряет атаку и передвижение всей команды; компонент для Boots of Bearing.",
    "recommendedFor": [
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "ethereal-blade": {
    "id": "ethereal-blade",
    "name": "Ethereal Blade",
    "cost": 5200,
    "category": "Магия и КД",
    "img": "./assets/items/ethereal-blade.webp",
    "stats": [
      "+15 ко всем атрибутам",
      "+15% усиление заклинаний (по цели в астрале)"
    ],
    "components": "Ultimate Orb (2800) + Ghost Scepter (1500) + Рецепт (900)",
    "recipeParts": [
      {
        "name": "Ultimate Orb",
        "img": "./assets/items/ultimate-orb.webp",
        "cost": 2800
      },
      {
        "name": "Ghost Scepter",
        "img": "./assets/items/ghost.webp",
        "cost": 1500
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 900
      }
    ],
    "poolHeroIds": [
      "oracle",
      "invoker"
    ],
    "isRelic": false,
    "effect": "Отправляет цель в астрал, защищая от физических атак и усиливая получаемый магический урон.",
    "recommendedFor": [
      "oracle",
      "invoker"
    ]
  },
  "force-staff": {
    "id": "force-staff",
    "name": "Force Staff",
    "cost": 2200,
    "category": "Аура и поддержка",
    "img": "./assets/items/force-staff.webp",
    "stats": [
      "+10 интеллект",
      "+175 здоровье"
    ],
    "components": "Staff of Wizardry (1000) + Fluffy Hat (250) + Рецепт (950)",
    "recipeParts": [
      {
        "name": "Staff of Wizardry",
        "img": "./assets/items/staff-of-wizardry.webp",
        "cost": 1000
      },
      {
        "name": "Fluffy Hat",
        "img": "./assets/items/fluffy-hat.webp",
        "cost": 250
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 950
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "lina",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Толкает выбранного героя вперёд на 600 — помогает выходить из опасных зон; компонент Hurricane Pike и Force Boots.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "windranger",
      "lina",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "glimmer-cape": {
    "id": "glimmer-cape",
    "name": "Glimmer Cape",
    "cost": 2150,
    "category": "Защита и лечение",
    "img": "./assets/items/glimmer-cape.webp",
    "stats": [
      "+25% сопр. магии",
      "Активно: магический барьер 300"
    ],
    "components": "Shadow Amulet (900) + Shawl (450) + Рецепт (800)",
    "recipeParts": [
      {
        "name": "Shadow Amulet",
        "img": "./assets/items/shadow-amulet.webp",
        "cost": 900
      },
      {
        "name": "Shawl",
        "img": "./assets/items/shawl.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 800
      }
    ],
    "invisWarning": "У боссов «Балагана безумия» постоянный True Sight в радиусе 3500 — невидимость против них не работает, ценность предмета в магическом барьере и +25% сопр. магии.",
    "poolHeroIds": [
      "snapfire",
      "windranger",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Накладывает на союзника щит от магии и ускорение; используется ради барьера и сопротивления магии.",
    "recommendedFor": [
      "snapfire",
      "windranger",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "headdress": {
    "id": "headdress",
    "name": "Headdress",
    "cost": 425,
    "category": "Аура и поддержка",
    "img": "./assets/items/headdress.webp",
    "stats": [
      "Аура: +2 реген HP союзникам"
    ],
    "components": "Ring of Regen (175) + Рецепт (250)",
    "recipeParts": [
      {
        "name": "Ring of Regen",
        "img": "./assets/items/ring-of-regen.webp",
        "cost": 175
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 250
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Дешёвая ранняя аура лечения; компонент для Mekansm, Pipe of Insight и Drum of Endurance.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "kaya": {
    "id": "kaya",
    "name": "Kaya",
    "cost": 2000,
    "category": "Магия и КД",
    "img": "./assets/items/kaya.webp",
    "stats": [
      "+16 интеллект",
      "+10% усиление заклинаний",
      "+50% реген маны"
    ],
    "components": "Staff of Wizardry (1000) + Robe of the Magi (450) + Рецепт (550)",
    "recipeParts": [
      {
        "name": "Staff of Wizardry",
        "img": "./assets/items/staff-of-wizardry.webp",
        "cost": 1000
      },
      {
        "name": "Robe of the Magi",
        "img": "./assets/items/robe.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 550
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "kez",
      "lina",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Усиливает урон способностей и восстановление маны; улучшается в Kaya and Sange, Yasha and Kaya, Trident и Wand of the Brine.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "windranger",
      "kez",
      "lina",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "maelstrom": {
    "id": "maelstrom",
    "name": "Maelstrom",
    "cost": 2950,
    "category": "Урон",
    "img": "./assets/items/maelstrom.webp",
    "stats": [
      "+24 урон",
      "30% шанс цепной молнии"
    ],
    "components": "Mithril Hammer (1600) + Gloves of Haste (450) + Рецепт (900)",
    "recipeParts": [
      {
        "name": "Mithril Hammer",
        "img": "./assets/items/mithril-hammer.webp",
        "cost": 1600
      },
      {
        "name": "Gloves of Haste",
        "img": "./assets/items/gloves.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 900
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "ursa",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false,
    "effect": "Ускоряет зачистку волн цепными молниями; основа для Mjollnir и Gleipnir.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "ursa",
      "mirana",
      "arc_warden"
    ]
  },
  "mage-slayer": {
    "id": "mage-slayer",
    "name": "Mage Slayer",
    "cost": 3100,
    "category": "Защита и лечение",
    "img": "./assets/items/mage-slayer.webp",
    "stats": [
      "+20% сопр. магии",
      "+45 скорость атаки",
      "+15 урон",
      "+2 реген маны"
    ],
    "components": "Perseverance (1400) + Cloak (900) + Blades of Attack (450) + Orb of Venom (350)",
    "recipeParts": [
      {
        "name": "Perseverance",
        "img": "./assets/items/pers.webp",
        "cost": 1400
      },
      {
        "name": "Cloak",
        "img": "./assets/items/cloak.webp",
        "cost": 900
      },
      {
        "name": "Blades of Attack",
        "img": "./assets/items/blades-of-attack.webp",
        "cost": 450
      },
      {
        "name": "Orb of Venom",
        "img": "./assets/items/orb-of-venom.webp",
        "cost": 350
      }
    ],
    "poolHeroIds": [
      "windranger",
      "troll_warlord",
      "kez",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "arc_warden"
    ],
    "isRelic": false,
    "effect": "Атаки ослабляют магический урон цели и наносят периодический урон; компонент для Prince's Knife.",
    "recommendedFor": [
      "windranger",
      "troll_warlord",
      "kez",
      "marci",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "arc_warden"
    ]
  },
  "mask-of-madness": {
    "id": "mask-of-madness",
    "name": "Mask of Madness",
    "cost": 1800,
    "category": "Урон",
    "img": "./assets/items/mask-of-madness.webp",
    "stats": [
      "+10 урон",
      "+15 скорость атаки",
      "+20% вампиризм"
    ],
    "components": "Morbid Mask (900) + Quarterstaff (900)",
    "recipeParts": [
      {
        "name": "Morbid Mask",
        "img": "./assets/items/lifesteal.webp",
        "cost": 900
      },
      {
        "name": "Quarterstaff",
        "img": "./assets/items/quarterstaff.webp",
        "cost": 900
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana"
    ],
    "isRelic": false,
    "effect": "Активно резко разгоняет скорость атаки и передвижения (ценой безмолвия и −8 брони); компонент Slippers of the Abyss.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana"
    ]
  },
  "mekansm": {
    "id": "mekansm",
    "name": "Mekansm",
    "cost": 1775,
    "category": "Аура и поддержка",
    "img": "./assets/items/mekansm.webp",
    "stats": [
      "+4 броня",
      "Аура: +2,5 реген HP"
    ],
    "components": "Headdress (425) + Chainmail (500) + Рецепт (850)",
    "recipeParts": [
      {
        "name": "Headdress",
        "img": "./assets/items/headdress.webp",
        "cost": 425
      },
      {
        "name": "Chainmail",
        "img": "./assets/items/chainmail.webp",
        "cost": 500
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 850
      }
    ],
    "poolHeroIds": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Активно лечит команду вокруг владельца; компонент для Guardian Greaves.",
    "recommendedFor": [
      "lina",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "necronomicon": {
    "id": "necronomicon",
    "name": "Necronomicon",
    "cost": 2700,
    "category": "Магия и КД",
    "img": "./assets/items/necronomicon.webp",
    "stats": [
      "+6 сила",
      "+10 интеллект",
      "+2 реген маны"
    ],
    "components": "Staff of Wizardry (1000) + Belt of Strength (450) + Рецепт (1250)",
    "recipeParts": [
      {
        "name": "Staff of Wizardry",
        "img": "./assets/items/staff-of-wizardry.webp",
        "cost": 1000
      },
      {
        "name": "Belt of Strength",
        "img": "./assets/items/belt-of-strength.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1250
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Призывает воина и лучника некрономикона для доп. урона и пуша волн; улучшается до Necronomicon 3 и Book of the Dead.",
    "recommendedFor": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "necronomicon-2": {
    "id": "necronomicon-2",
    "name": "Necronomicon 2",
    "cost": 3950,
    "category": "Магия и КД",
    "img": "./assets/items/necronomicon-2.webp",
    "stats": [
      "+12 сила",
      "+15 интеллект",
      "+2,5 реген маны"
    ],
    "components": "Necronomicon (2700) + Рецепт (1250)",
    "recipeParts": [
      {
        "name": "Necronomicon",
        "img": "./assets/items/necronomicon.webp",
        "cost": 2700
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1250
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Вторая ступень Necronomicon: более крепкие и сильные призывные юниты; шаг к Book of the Dead.",
    "recommendedFor": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "necronomicon-3": {
    "id": "necronomicon-3",
    "name": "Necronomicon 3",
    "cost": 5200,
    "category": "Магия и КД",
    "img": "./assets/items/necronomicon-3.webp",
    "stats": [
      "+18 сила",
      "+20 интеллект",
      "+3 реген маны"
    ],
    "components": "Necronomicon 2 (3950) + Рецепт (1250)",
    "recipeParts": [
      {
        "name": "Necronomicon 2",
        "img": "./assets/items/necronomicon-2.webp",
        "cost": 3950
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1250
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Третья ступень Necronomicon с усиленными воинами; напрямую улучшается в реликвию Book of the Dead.",
    "recommendedFor": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "null-talisman": {
    "id": "null-talisman",
    "name": "Null Talisman",
    "cost": 505,
    "category": "Магия и КД",
    "img": "./assets/items/null-talisman.webp",
    "stats": [
      "+5 интеллект",
      "+2 сила",
      "+2 ловкость",
      "+3% макс. мана",
      "+0,75 реген маны"
    ],
    "components": "Circlet (155) + Mantle of Intelligence (140) + Рецепт (210)",
    "recipeParts": [
      {
        "name": "Circlet",
        "img": "./assets/items/circlet.webp",
        "cost": 155
      },
      {
        "name": "Mantle of Intelligence",
        "img": "./assets/items/mantle.webp",
        "cost": 140
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 210
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Ранний слот на интеллект и ману; два Null Talisman собираются в Vambrace.",
    "recommendedFor": [
      "all"
    ]
  },
  "oblivion-staff": {
    "id": "oblivion-staff",
    "name": "Oblivion Staff",
    "cost": 1625,
    "category": "Урон",
    "img": "./assets/items/oblivion-staff.webp",
    "stats": [
      "+10 интеллект",
      "+35 скорость атаки",
      "+10 урон",
      "+1,25 реген маны"
    ],
    "components": "Blitz Knuckles (1000) + Robe of the Magi (450) + Sage's Mask (175)",
    "recipeParts": [
      {
        "name": "Blitz Knuckles",
        "img": "./assets/items/blitz-knuckles.webp",
        "cost": 1000
      },
      {
        "name": "Robe of the Magi",
        "img": "./assets/items/robe.webp",
        "cost": 450
      },
      {
        "name": "Sage's Mask",
        "img": "./assets/items/sobi-mask.webp",
        "cost": 175
      }
    ],
    "poolHeroIds": [
      "lina",
      "muerta",
      "void_spirit",
      "venomancer",
      "invoker"
    ],
    "isRelic": false,
    "effect": "Промежуточный гибридный предмет; основа для Orchid Malevolence, Bloodthorn и Witch Blade.",
    "recommendedFor": [
      "lina",
      "muerta",
      "void_spirit",
      "venomancer",
      "invoker"
    ]
  },
  "orchid": {
    "id": "orchid",
    "name": "Orchid Malevolence",
    "cost": 3275,
    "category": "Магия и КД",
    "img": "./assets/items/orchid.webp",
    "stats": [
      "+20 урон",
      "+40 скорость атаки",
      "+10 интеллект",
      "+3 реген маны"
    ],
    "components": "Oblivion Staff (1625) + Claymore (1350) + Рецепт (300)",
    "recipeParts": [
      {
        "name": "Oblivion Staff",
        "img": "./assets/items/oblivion-staff.webp",
        "cost": 1625
      },
      {
        "name": "Claymore",
        "img": "./assets/items/claymore.webp",
        "cost": 1350
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 300
      }
    ],
    "poolHeroIds": [
      "invoker"
    ],
    "isRelic": false,
    "effect": "Накладывает безмолвие на 5 с и добавляет 30% от полученного урона в конце действия; улучшается в Bloodthorn.",
    "recommendedFor": [
      "invoker"
    ]
  },
  "pavise": {
    "id": "pavise",
    "name": "Pavise",
    "cost": 1250,
    "category": "Защита и лечение",
    "img": "./assets/items/pavise.webp",
    "stats": [
      "+175 здоровье",
      "+150 мана",
      "+3 броня"
    ],
    "components": "Wizard Hat (250) + Fluffy Hat (250) + Ring of Protection (175) + Рецепт (575)",
    "recipeParts": [
      {
        "name": "Wizard Hat",
        "img": "./assets/items/wizard-hat.webp",
        "cost": 250
      },
      {
        "name": "Fluffy Hat",
        "img": "./assets/items/fluffy-hat.webp",
        "cost": 250
      },
      {
        "name": "Ring of Protection",
        "img": "./assets/items/ring-of-protection.webp",
        "cost": 175
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 575
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "windranger",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Активно накладывает физический барьер на союзника; основа для сборки Solar Crest.",
    "recommendedFor": [
      "snapfire",
      "windranger",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "pers": {
    "id": "pers",
    "name": "Perseverance",
    "cost": 1400,
    "category": "Защита и лечение",
    "img": "./assets/items/pers.webp",
    "stats": [
      "+6 реген HP",
      "+2 реген маны"
    ],
    "components": "Ring of Health (700) + Void Stone (700)",
    "recipeParts": [
      {
        "name": "Ring of Health",
        "img": "./assets/items/ring-of-health.webp",
        "cost": 700
      },
      {
        "name": "Void Stone",
        "img": "./assets/items/void-stone.webp",
        "cost": 700
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Закрывает ранний реген здоровья и маны; компонент для Battle Fury, Phylactery, Mage Slayer и Quickening Charm.",
    "recommendedFor": [
      "all"
    ]
  },
  "phylactery": {
    "id": "phylactery",
    "name": "Phylactery",
    "cost": 2600,
    "category": "Магия и КД",
    "img": "./assets/items/phylactery.webp",
    "stats": [
      "+7 ко всем атрибутам",
      "+6 реген HP",
      "+2 реген маны"
    ],
    "components": "Perseverance (1400) + Diadem (1000) + Рецепт (200)",
    "recipeParts": [
      {
        "name": "Perseverance",
        "img": "./assets/items/pers.webp",
        "cost": 1400
      },
      {
        "name": "Diadem",
        "img": "./assets/items/diadem.webp",
        "cost": 1000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 200
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "lina",
      "muerta",
      "hoodwink",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Добавляет бонусный урон и замедление к направленным способностям; основа для сборки Khanda.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "lina",
      "muerta",
      "hoodwink",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "refresher": {
    "id": "refresher",
    "name": "Refresher Orb",
    "cost": 5000,
    "category": "Магия и КД",
    "img": "./assets/items/refresher.webp",
    "stats": [
      "+12 реген HP",
      "+6 реген маны"
    ],
    "components": "Ring of Tarrasque (1700) + Tiara of Selemene (1700) + Рецепт (1600)",
    "recipeParts": [
      {
        "name": "Ring of Tarrasque",
        "img": "./assets/items/ring-of-tarrasque.webp",
        "cost": 1700
      },
      {
        "name": "Tiara of Selemene",
        "img": "./assets/items/tiara-of-selemene.webp",
        "cost": 1700
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 1600
      }
    ],
    "poolHeroIds": [
      "invoker"
    ],
    "isRelic": false,
    "effect": "Активно мгновенно сбрасывает перезарядку всех способностей и предметов — двойной ультимейт на боссах.",
    "recommendedFor": [
      "invoker"
    ]
  },
  "ring-of-basilius": {
    "id": "ring-of-basilius",
    "name": "Ring of Basilius",
    "cost": 425,
    "category": "Аура и поддержка",
    "img": "./assets/items/ring-of-basilius.webp",
    "stats": [
      "Аура: +1 реген маны союзникам"
    ],
    "components": "Sage's Mask (175) + Рецепт (250)",
    "recipeParts": [
      {
        "name": "Sage's Mask",
        "img": "./assets/items/sobi-mask.webp",
        "cost": 175
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 250
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "timbersaw",
      "axe",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Дешёвая командная аура маны; компонент для Arcane Boots и Vladmir's Offering.",
    "recommendedFor": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "timbersaw",
      "axe",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "rod-of-atos": {
    "id": "rod-of-atos",
    "name": "Rod of Atos",
    "cost": 2250,
    "category": "Магия и КД",
    "img": "./assets/items/rod-of-atos.webp",
    "stats": [
      "+15 интеллект",
      "+300 здоровье"
    ],
    "components": "Staff of Wizardry (1000) + Vitality Booster (1000) + Рецепт (250)",
    "recipeParts": [
      {
        "name": "Staff of Wizardry",
        "img": "./assets/items/staff-of-wizardry.webp",
        "cost": 1000
      },
      {
        "name": "Vitality Booster",
        "img": "./assets/items/vitality-booster.webp",
        "cost": 1000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 250
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "lina",
      "hoodwink",
      "void_spirit",
      "venomancer",
      "crystal_maiden",
      "invoker",
      "keeper_of_the_light",
      "arc_warden",
      "techies"
    ],
    "isRelic": false,
    "effect": "Опутывает цель на месте на 2 с; компонент для сборки Gleipnir.",
    "recommendedFor": [
      "snapfire",
      "lina",
      "hoodwink",
      "void_spirit",
      "venomancer",
      "crystal_maiden",
      "invoker",
      "keeper_of_the_light",
      "arc_warden",
      "techies"
    ]
  },
  "sange": {
    "id": "sange",
    "name": "Sange",
    "cost": 2000,
    "category": "Защита и лечение",
    "img": "./assets/items/sange.webp",
    "stats": [
      "+16 сила",
      "+20% усиление регена/вампиризма",
      "+20% сопр. замедлению"
    ],
    "components": "Ogre Axe (1000) + Belt of Strength (450) + Рецепт (550)",
    "recipeParts": [
      {
        "name": "Ogre Axe",
        "img": "./assets/items/ogre-axe.webp",
        "cost": 1000
      },
      {
        "name": "Belt of Strength",
        "img": "./assets/items/belt-of-strength.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 550
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Усиливает выживаемость и лечение; улучшается в Sange and Yasha, Kaya and Sange, Trident и Paladin Sword.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "solar-crest": {
    "id": "solar-crest",
    "name": "Solar Crest",
    "cost": 2575,
    "category": "Аура и поддержка",
    "img": "./assets/items/solar-crest.webp",
    "stats": [
      "+6 броня",
      "+200 здоровье",
      "+200 мана",
      "+20 скорость передвижения"
    ],
    "components": "Pavise (1250) + Chainmail (500) + Wind Lace (225) + Рецепт (600)",
    "recipeParts": [
      {
        "name": "Pavise",
        "img": "./assets/items/pavise.webp",
        "cost": 1250
      },
      {
        "name": "Chainmail",
        "img": "./assets/items/chainmail.webp",
        "cost": 500
      },
      {
        "name": "Wind Lace",
        "img": "./assets/items/wind-lace.webp",
        "cost": 225
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 600
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "windranger",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Активно вешает на союзника физический барьер, +7 броню и +70 к скорости атаки — мощный бафф керри на боссе.",
    "recommendedFor": [
      "snapfire",
      "windranger",
      "timbersaw",
      "hoodwink",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "soul-booster": {
    "id": "soul-booster",
    "name": "Soul Booster",
    "cost": 3000,
    "category": "Защита и лечение",
    "img": "./assets/items/soul-booster.webp",
    "stats": [
      "+425 здоровье",
      "+425 мана"
    ],
    "components": "Point Booster (1200) + Vitality Booster (1000) + Energy Booster (800)",
    "recipeParts": [
      {
        "name": "Point Booster",
        "img": "./assets/items/point-booster.webp",
        "cost": 1200
      },
      {
        "name": "Vitality Booster",
        "img": "./assets/items/vitality-booster.webp",
        "cost": 1000
      },
      {
        "name": "Energy Booster",
        "img": "./assets/items/energy-booster.webp",
        "cost": 800
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "windranger",
      "kunkka",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Большой запас здоровья и маны; ключевой компонент Octarine Core, Bloodstone и Crella's Crozier.",
    "recommendedFor": [
      "snapfire",
      "windranger",
      "kunkka",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "specialists-array": {
    "id": "specialists-array",
    "name": "Specialist's Array",
    "cost": 2550,
    "category": "Урон",
    "img": "./assets/items/specialists-array.webp",
    "stats": [
      "+15 ловкость",
      "+15 урон"
    ],
    "components": "Blade of Alacrity (1000) + Broadsword (1000) + Рецепт (550)",
    "recipeParts": [
      {
        "name": "Blade of Alacrity",
        "img": "./assets/items/blade-of-alacrity.webp",
        "cost": 1000
      },
      {
        "name": "Broadsword",
        "img": "./assets/items/broadsword.webp",
        "cost": 1000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 550
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "lina",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "venomancer",
      "mirana",
      "arc_warden"
    ],
    "isRelic": false,
    "effect": "Периодически выпускает дополнительные снаряды при атаке (дальний бой); компонент для Hydra's Breath.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "lina",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "venomancer",
      "mirana",
      "arc_warden"
    ]
  },
  "tranquil-boots": {
    "id": "tranquil-boots",
    "name": "Tranquil Boots",
    "cost": 900,
    "category": "Обувь",
    "img": "./assets/items/dc-tranquil-boots.webp",
    "stats": [
      "+65 скорость передвижения",
      "+14 реген HP (вне получения ударов)"
    ],
    "components": "Boots of Speed (500) + Wind Lace (225) + Ring of Regen (175)",
    "recipeParts": [
      {
        "name": "Boots of Speed",
        "img": "./assets/items/boots.webp",
        "cost": 500
      },
      {
        "name": "Wind Lace",
        "img": "./assets/items/wind-lace.webp",
        "cost": 225
      },
      {
        "name": "Ring of Regen",
        "img": "./assets/items/ring-of-regen.webp",
        "cost": 175
      }
    ],
    "poolHeroIds": [
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Быстрая и недорогая обувь с высоким регеном здоровья; основа для Boots of Bearing.",
    "recommendedFor": [
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "vampire-fangs": {
    "id": "vampire-fangs",
    "name": "Vampire Fangs",
    "cost": 1850,
    "category": "Защита и лечение",
    "img": "./assets/items/vampire-fangs.webp",
    "stats": [
      "+10% вампиризм атаками",
      "+10% вампиризм заклинаниями",
      "+250 обзор ночью"
    ],
    "components": "Morbid Mask (900) + Voodoo Mask (650) + Рецепт (300)",
    "recipeParts": [
      {
        "name": "Morbid Mask",
        "img": "./assets/items/lifesteal.webp",
        "cost": 900
      },
      {
        "name": "Voodoo Mask",
        "img": "./assets/items/voodoo-mask.webp",
        "cost": 650
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 300
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "largo"
    ],
    "isRelic": false,
    "effect": "Даёт одновременно физический и магический вампиризм; улучшается в реликвию Paladin Sword.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "largo"
    ]
  },
  "vanguard": {
    "id": "vanguard",
    "name": "Vanguard",
    "cost": 1700,
    "category": "Защита и лечение",
    "img": "./assets/items/vanguard.webp",
    "stats": [
      "+250 здоровье",
      "+5 реген HP",
      "Блок физического урона"
    ],
    "components": "Vitality Booster (1000) + Ring of Health (700)",
    "recipeParts": [
      {
        "name": "Vitality Booster",
        "img": "./assets/items/vitality-booster.webp",
        "cost": 1000
      },
      {
        "name": "Ring of Health",
        "img": "./assets/items/ring-of-health.webp",
        "cost": 700
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "marci",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "venomancer",
      "spirit_breaker",
      "dark_seer",
      "bex_bogg",
      "largo"
    ],
    "isRelic": false,
    "effect": "Снижает входящий физический урон от волн крипов; основа для сборки Crimson Guard.",
    "recommendedFor": [
      "legion_commander",
      "kunkka",
      "mars",
      "marci",
      "timbersaw",
      "axe",
      "dawnbreaker",
      "venomancer",
      "spirit_breaker",
      "dark_seer",
      "bex_bogg",
      "largo"
    ]
  },
  "veil-of-discord": {
    "id": "veil-of-discord",
    "name": "Veil of Discord",
    "cost": 1700,
    "category": "Магия и КД",
    "img": "./assets/items/veil-of-discord.webp",
    "stats": [
      "+12 интеллект",
      "+175 здоровье",
      "+10% вампиризм заклинаниями"
    ],
    "components": "Voodoo Mask (650) + Robe of the Magi (450) + Fluffy Hat (250) + Рецепт (350)",
    "recipeParts": [
      {
        "name": "Voodoo Mask",
        "img": "./assets/items/voodoo-mask.webp",
        "cost": 650
      },
      {
        "name": "Robe of the Magi",
        "img": "./assets/items/robe.webp",
        "cost": 450
      },
      {
        "name": "Fluffy Hat",
        "img": "./assets/items/fluffy-hat.webp",
        "cost": 250
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 350
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "void_spirit",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Активно усиливает магический урон по врагам вокруг; компонент для Shiva's Guard.",
    "recommendedFor": [
      "snapfire",
      "lina",
      "muerta",
      "timbersaw",
      "void_spirit",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "techies",
      "largo"
    ]
  },
  "vladmir": {
    "id": "vladmir",
    "name": "Vladmir's Offering",
    "cost": 2200,
    "category": "Аура и поддержка",
    "img": "./assets/items/vladmir.webp",
    "stats": [
      "Аура: +20% вампиризм",
      "Аура: +18% урон",
      "Аура: +4 броня",
      "Аура: +1,75 реген маны"
    ],
    "components": "Buckler (425) + Ring of Basilius (425) + Morbid Mask (900) + Blades of Attack (450)",
    "recipeParts": [
      {
        "name": "Buckler",
        "img": "./assets/items/buckler.webp",
        "cost": 425
      },
      {
        "name": "Ring of Basilius",
        "img": "./assets/items/ring-of-basilius.webp",
        "cost": 425
      },
      {
        "name": "Morbid Mask",
        "img": "./assets/items/lifesteal.webp",
        "cost": 900
      },
      {
        "name": "Blades of Attack",
        "img": "./assets/items/blades-of-attack.webp",
        "cost": 450
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "dawnbreaker",
      "ursa",
      "spirit_breaker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "largo"
    ],
    "isRelic": false,
    "effect": "Сильная командная аура урона, брони и вампиризма; основа для сборки Ristul's Devotion.",
    "recommendedFor": [
      "legion_commander",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "marci",
      "axe",
      "dawnbreaker",
      "ursa",
      "spirit_breaker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "largo"
    ]
  },
  "witch-blade": {
    "id": "witch-blade",
    "name": "Witch Blade",
    "cost": 2775,
    "category": "Магия и КД",
    "img": "./assets/items/witch-blade.webp",
    "stats": [
      "+14 интеллект",
      "+40 скорость атаки",
      "+6 броня",
      "+1,5 реген маны"
    ],
    "components": "Oblivion Staff (1625) + Chainmail (500) + Рецепт (650)",
    "recipeParts": [
      {
        "name": "Oblivion Staff",
        "img": "./assets/items/oblivion-staff.webp",
        "cost": 1625
      },
      {
        "name": "Chainmail",
        "img": "./assets/items/chainmail.webp",
        "cost": 500
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 650
      }
    ],
    "poolHeroIds": [
      "lina",
      "muerta",
      "void_spirit",
      "venomancer"
    ],
    "isRelic": false,
    "effect": "Периодически накладывает яд с уроном от интеллекта и замедлением; улучшается в Parasma.",
    "recommendedFor": [
      "lina",
      "muerta",
      "void_spirit",
      "venomancer"
    ]
  },
  "wraith-band": {
    "id": "wraith-band",
    "name": "Wraith Band",
    "cost": 505,
    "category": "Урон",
    "img": "./assets/items/wraith-band.webp",
    "stats": [
      "+5 ловкость",
      "+2 сила",
      "+2 интеллект",
      "+5 скорость атаки",
      "+2 броня"
    ],
    "components": "Circlet (155) + Slippers of Agility (140) + Рецепт (210)",
    "recipeParts": [
      {
        "name": "Circlet",
        "img": "./assets/items/circlet.webp",
        "cost": 155
      },
      {
        "name": "Slippers of Agility",
        "img": "./assets/items/slippers.webp",
        "cost": 140
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 210
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Ранний слот на ловкость и броню; два Wraith Band собираются в Vambrace.",
    "recommendedFor": [
      "all"
    ]
  },
  "yasha": {
    "id": "yasha",
    "name": "Yasha",
    "cost": 2000,
    "category": "Урон",
    "img": "./assets/items/yasha.webp",
    "stats": [
      "+16 ловкость",
      "+12 скорость атаки",
      "+8% скорость передвижения"
    ],
    "components": "Blade of Alacrity (1000) + Band of Elvenskin (450) + Рецепт (550)",
    "recipeParts": [
      {
        "name": "Blade of Alacrity",
        "img": "./assets/items/blade-of-alacrity.webp",
        "cost": 1000
      },
      {
        "name": "Band of Elvenskin",
        "img": "./assets/items/boots-of-elves.webp",
        "cost": 450
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 550
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies"
    ],
    "isRelic": false,
    "effect": "Ускоряет фарм и передвижение; улучшается в Manta Style, Sange and Yasha, Yasha and Kaya и Trident.",
    "recommendedFor": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies"
    ]
  },
  "enchanted-quiver": {
    "id": "enchanted-quiver",
    "name": "Enchanted Quiver",
    "cost": 2700,
    "category": "Урон",
    "img": "./assets/items/enchanted-quiver.webp",
    "stats": [
      "+15 урон",
      "+10 интеллект",
      "Пассивно: усиленная атака с доп. дальностью"
    ],
    "components": "Broadsword (1000) + Staff of Wizardry (1000) + Рецепт (700)",
    "recipeParts": [
      {
        "name": "Broadsword",
        "img": "./assets/items/broadsword.webp",
        "cost": 1000
      },
      {
        "name": "Staff of Wizardry",
        "img": "./assets/items/staff-of-wizardry.webp",
        "cost": 1000
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 700
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "lina",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "venomancer",
      "mirana",
      "invoker",
      "arc_warden"
    ],
    "isRelic": false,
    "effect": "Ступень сборки реликвии Ballista: периодически усиливает следующую атаку магическим уроном и дальностью без промахов.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "windranger",
      "troll_warlord",
      "lina",
      "muerta",
      "gyrocopter",
      "hoodwink",
      "venomancer",
      "mirana",
      "invoker",
      "arc_warden"
    ]
  },
  "fairys-trinket": {
    "id": "fairys-trinket",
    "name": "Fairy's Trinket",
    "cost": 850,
    "category": "Магия и КД",
    "img": "./assets/items/fairys-trinket.webp",
    "stats": [
      "+75 здоровье",
      "+5% усиление заклинаний",
      "−5% расход маны"
    ],
    "components": "Fluffy Hat (250) + Mantle of Intelligence (140) + Рецепт (460)",
    "recipeParts": [
      {
        "name": "Fluffy Hat",
        "img": "./assets/items/fluffy-hat.webp",
        "cost": 250
      },
      {
        "name": "Mantle of Intelligence",
        "img": "./assets/items/mantle.webp",
        "cost": 140
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 460
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "kunkka",
      "mars",
      "lina",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Ступень сборки реликвии Timeless Relic: даёт раннее усиление заклинаний и экономию маны.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "kunkka",
      "mars",
      "lina",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ]
  },
  "keen-optic": {
    "id": "keen-optic",
    "name": "Keen Optic",
    "cost": 600,
    "category": "Магия и КД",
    "img": "./assets/items/keen-optic.webp",
    "stats": [
      "+75 дальность применения заклинаний",
      "+1 реген маны"
    ],
    "components": "Sage's Mask (175) + Mantle of Intelligence (140) + Рецепт",
    "recipeParts": [
      {
        "name": "Sage's Mask",
        "img": "./assets/items/sobi-mask.webp",
        "cost": 175
      },
      {
        "name": "Mantle of Intelligence",
        "img": "./assets/items/mantle.webp",
        "cost": 140
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp"
      }
    ],
    "poolHeroIds": [
      "snapfire",
      "sniper",
      "lina",
      "muerta",
      "hoodwink",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Ступень сборки реликвии Telescope: недорого увеличивает дальность применения способностей.",
    "recommendedFor": [
      "snapfire",
      "sniper",
      "lina",
      "muerta",
      "hoodwink",
      "dazzle",
      "venomancer",
      "crystal_maiden",
      "oracle",
      "invoker",
      "keeper_of_the_light",
      "techies",
      "largo"
    ]
  },
  "pelt-of-the-old-wolf": {
    "id": "pelt-of-the-old-wolf",
    "name": "Pelt of the Old Wolf",
    "cost": 1700,
    "category": "Защита и лечение",
    "img": "./assets/items/pelt-of-the-old-wolf.webp",
    "stats": [
      "+15% уклонение",
      "+2 броня",
      "+20 скорость передвижения"
    ],
    "components": "Wind Lace (225) + Ring of Protection (175) + Talisman of Evasion (1300)",
    "recipeParts": [
      {
        "name": "Wind Lace",
        "img": "./assets/items/wind-lace.webp",
        "cost": 225
      },
      {
        "name": "Ring of Protection",
        "img": "./assets/items/ring-of-protection.webp",
        "cost": 175
      },
      {
        "name": "Talisman of Evasion",
        "img": "./assets/items/talisman-of-evasion.webp",
        "cost": 1300
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "sniper",
      "windranger",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "ursa",
      "spirit_breaker",
      "mirana"
    ],
    "isRelic": false,
    "effect": "Ступень сборки реликвии Elven Tunic: даёт скорость, броню и уклонение против физических волн.",
    "recommendedFor": [
      "legion_commander",
      "sniper",
      "windranger",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "axe",
      "gyrocopter",
      "void_spirit",
      "dawnbreaker",
      "ursa",
      "spirit_breaker",
      "mirana"
    ]
  },
  "quickening-charm": {
    "id": "quickening-charm",
    "name": "Quickening Charm",
    "cost": 2000,
    "category": "Магия и КД",
    "img": "./assets/items/quickening-charm.webp",
    "stats": [
      "−9% перезарядки способностей и предметов",
      "+6 реген HP",
      "+2 реген маны"
    ],
    "components": "Perseverance (1400) + Рецепт (600)",
    "recipeParts": [
      {
        "name": "Perseverance",
        "img": "./assets/items/pers.webp",
        "cost": 1400
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 600
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Ступень сборки реликвии Spell Prism: раннее снижение перезарядки, складывающееся с Octarine Core.",
    "recommendedFor": [
      "all"
    ]
  },
  "vambrace": {
    "id": "vambrace",
    "name": "Vambrace",
    "cost": 2000,
    "category": "Защита и лечение",
    "img": "./assets/items/vambrace.webp",
    "stats": [
      "+8 к основному атрибуту",
      "+2 к остальным",
      "Переключаемые бонусы (сила / ловкость / интеллект)"
    ],
    "components": "Bracer (505) + Bracer (505) + Рецепт (990)",
    "recipeParts": [
      {
        "name": "Bracer",
        "img": "./assets/items/bracer.webp",
        "cost": 505
      },
      {
        "name": "Bracer",
        "img": "./assets/items/bracer.webp",
        "cost": 505
      },
      {
        "name": "Рецепт",
        "img": "./assets/items/enchantment-paper.webp",
        "cost": 990
      }
    ],
    "recipeVariants": [
      {
        "components": [
          "Bracer",
          "Bracer"
        ],
        "needsRecipe": true,
        "text": "Bracer + Bracer + рецепт"
      },
      {
        "components": [
          "Null Talisman",
          "Null Talisman"
        ],
        "needsRecipe": true,
        "text": "Null Talisman + Null Talisman + рецепт"
      },
      {
        "components": [
          "Wraith Band",
          "Wraith Band"
        ],
        "needsRecipe": true,
        "text": "Wraith Band + Wraith Band + рецепт"
      }
    ],
    "poolHeroIds": [
      "legion_commander",
      "snapfire",
      "sniper",
      "windranger",
      "kunkka",
      "mars",
      "troll_warlord",
      "kez",
      "lina",
      "marci",
      "muerta",
      "timbersaw",
      "axe",
      "gyrocopter",
      "hoodwink",
      "void_spirit",
      "dawnbreaker",
      "dazzle",
      "venomancer",
      "ursa",
      "spirit_breaker",
      "mirana",
      "crystal_maiden",
      "oracle",
      "invoker",
      "dark_seer",
      "keeper_of_the_light",
      "bex_bogg",
      "arc_warden",
      "techies",
      "largo"
    ],
    "isRelic": false,
    "effect": "Ступень сборки реликвии Treads of Ermacor: собирается из 2× Bracer, 2× Null Talisman или 2× Wraith Band + рецепт.",
    "recommendedFor": [
      "all"
    ]
  },
};
