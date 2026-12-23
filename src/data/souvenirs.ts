import type { SouvenirEntry } from '../types/game';

/**
 * Полный каталог всех 184 активных сувениров сборки 7041 (патч 17 декабря 2026).
 * Источник правды: audit/truth_7041.json (0 глобально отключённых сувениров;
 * Voodoo Staff помечен disabledForHeroes: ['largo']).
 */
export const SOUVENIRS: Record<string, SouvenirEntry> = {
  "commanders-warhorn": {
    "id": "commanders-warhorn",
    "name": "Commander's Warhorn",
    "cost": 4000,
    "heroId": "legion_commander",
    "heroIds": [
      "legion_commander"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/commanders-warhorn.webp",
    "pickRate": "31%",
    "description": "Способность Gladiators, Unite! можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "sa_warhorn_troops",
        "stat": "пехотинцев",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Удваивает число неуязвимых воинов внутри арены Gladiators, Unite! — ускоряет убийство боссов и набор урона.",
        "stats": [
          {
            "name": "пехотинцев",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "stonehall-gauntlet": {
    "id": "stonehall-gauntlet",
    "name": "Stonehall Gauntlet",
    "cost": 4000,
    "heroId": "legion_commander",
    "heroIds": [
      "legion_commander"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/stonehall-gauntlet.webp",
    "pickRate": "30%",
    "description": "Атаки владельца с шансом 25% вызывают срабатывание Moment of Courage, не сбрасывая счётчик атак. Атаки союзных героев с вдвое меньшим шансом вызывают их собственную контратаку Moment of Courage.",
    "affixes": [
      {
        "id": "sa_gauntlet_chance",
        "stat": "шанс",
        "values": [
          "—",
          "—",
          "+9%",
          "+12%"
        ],
        "why": "Поднимает шанс контратаки Moment of Courage — почти непрерывные двойные удары и лечение.",
        "stats": [
          {
            "name": "шанс",
            "values": [
              "—",
              "—",
              "+9%",
              "+12%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bronze-legion-emblem": {
    "id": "bronze-legion-emblem",
    "name": "Bronze Legion Emblem",
    "cost": 4000,
    "heroId": "legion_commander",
    "heroIds": [
      "legion_commander"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bronze-legion-emblem.webp",
    "pickRate": "22%",
    "description": "Раз в 3 сек. применяет копию способности Overwhelming Odds на случайных врагов в радиусе её действия. Эта копия имеет 25% от обычного размера, бонуса к скорости атаки и здоровья барьера (с Aghanim's Shard).",
    "affixes": [
      {
        "id": "sa_emblem_cd",
        "stat": "бонусы Overwhelming Odds + перезарядка",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Ускоряет автоматическое срабатывание Bronze Legion Emblem — защитный барьер обновляется чаще.",
        "stats": [
          {
            "name": "бонусы Overwhelming Odds",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−10%",
              "−20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "pyrebrand": {
    "id": "pyrebrand",
    "name": "Pyrebrand",
    "cost": 4000,
    "heroId": "legion_commander",
    "heroIds": [
      "legion_commander"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/pyrebrand.webp",
    "pickRate": "14%",
    "description": "Press the Attack даёт 1% от максимума здоровья в виде восстановления здоровья и поджигает врагов в радиусе 600, каждую секунду нанося им магический урон, равный 100% от общего восстановления здоровья существа под действием способности.",
    "affixes": [
      {
        "id": "sa_pyre_dmg",
        "stat": "урон от восстановления + восстановление от макс. здоровья",
        "values": [
          "—",
          "—",
          "+50%",
          "+100%"
        ],
        "why": "Усиливает магический урон горения вокруг героя под Press the Attack (+50%/+100%) и дополнительное восстановление здоровья (+0,5/+1 без %).",
        "stats": [
          {
            "name": "урон от восстановления",
            "values": [
              "—",
              "—",
              "+50%",
              "+100%"
            ]
          },
          {
            "name": "восстановление от макс. здоровья",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "spread-shooter": {
    "id": "spread-shooter",
    "name": "Spread Shooter",
    "cost": 4000,
    "heroId": "snapfire",
    "heroIds": [
      "snapfire"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/spread-shooter.webp",
    "pickRate": "37%",
    "description": "Атаки Lil' Shredder также поражают дополнительных врагов (2).",
    "affixes": [
      {
        "id": "sa_spread_targets",
        "stat": "дополнительные цели",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Каждый выстрел Lil' Shredder задевает больше врагов рядом с основной целью.",
        "stats": [
          {
            "name": "дополнительные цели",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "dragon-shells": {
    "id": "dragon-shells",
    "name": "Dragon Shells",
    "cost": 4000,
    "heroId": "snapfire",
    "heroIds": [
      "snapfire"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/dragon-shells.webp",
    "pickRate": "14%",
    "description": "Способность Mortimer Kisses можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "sa_dragon_charges",
        "stat": "зарядов",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Добавляет заряды Scatterblast с отталкиванием (Mortimer Kisses доступен с 1-го уровня, но без +1 к макс. уровню).",
        "stats": [
          {
            "name": "зарядов",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "autocannon": {
    "id": "autocannon",
    "name": "Autocannon",
    "cost": 4000,
    "heroId": "snapfire",
    "heroIds": [
      "snapfire"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/autocannon.webp",
    "pickRate": "11%",
    "description": "Способность Mortimer Kisses можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "sa_auto_cd",
        "stat": "перезарядка",
        "values": [
          "—",
          "—",
          "−25%",
          "−40%"
        ],
        "why": "Ускоряет автоматические выстрелы Scatterblast во время Mortimer Kisses (ульт с 1-го уровня и +1 к макс. уровню).",
        "stats": [
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−25%",
              "−40%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sugarsnaps": {
    "id": "sugarsnaps",
    "name": "Sugarsnaps",
    "cost": 4000,
    "heroId": "snapfire",
    "heroIds": [
      "snapfire"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sugarsnaps.webp",
    "description": "Урон Firesnap Cookie при приземлении увеличивается на 50% от силы героя. Печенье восстанавливает цели здоровье в размере этого урона. После приземления цель получает 40% к скорости передвижения на 2 сек.",
    "affixes": [
      {
        "id": "sa_sugar_str",
        "stat": "скорость передвижения + длительность + урон от силы",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Значительно повышает лечение и урон при приземлении от Firesnap Cookie.",
        "stats": [
          {
            "name": "скорость передвижения",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          },
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+1",
              "+1,5"
            ]
          },
          {
            "name": "урон от силы",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "stomping-metronome": {
    "id": "stomping-metronome",
    "name": "Stomping Metronome",
    "cost": 4000,
    "heroId": "largo",
    "heroIds": [
      "largo"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/stomping-metronome.webp",
    "pickRate": "29%",
    "description": "Способность Amphibian Rhapsody можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "sa_metro_dmg",
        "stat": "урон Frogstomp",
        "values": [
          "—",
          "—",
          "+10%",
          "+20%"
        ],
        "why": "Поднимает урон каждой ритмичной волны Frogstomp во время Amphibian Rhapsody.",
        "stats": [
          {
            "name": "урон Frogstomp",
            "values": [
              "—",
              "—",
              "+10%",
              "+20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "frogling-flippers": {
    "id": "frogling-flippers",
    "name": "Frogling Flippers",
    "cost": 4000,
    "heroId": "largo",
    "heroIds": [
      "largo"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/frogling-flippers.webp",
    "pickRate": "20%",
    "description": "Frogstomp наносит на 1% больше урона за каждые 2 силы героя.",
    "affixes": [
      {
        "id": "S080",
        "stat": "урон за ступень",
        "values": [
          "—",
          "—",
          "+0,5%",
          "+1%"
        ],
        "why": "Усиливает параметр «урон за ступень» сувенира Frogling Flippers (данные сборки 7041).",
        "stats": [
          {
            "name": "урон за ступень",
            "values": [
              "—",
              "—",
              "+0,5%",
              "+1%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "swan-song-score": {
    "id": "swan-song-score",
    "name": "Swan Song Score",
    "cost": 4000,
    "heroId": "largo",
    "heroIds": [
      "largo"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/swan-song-score.webp",
    "pickRate": "20%",
    "description": "Враги, погибшие до того, как Croak of Genius нанёс им весь урон, взрываются и наносят 50% оставшегося урона врагам в радиусе 350.",
    "affixes": [
      {
        "id": "sa_swan_rem",
        "stat": "наносимый остаток урона",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Делает взрывы врагов от оставшегося урона Croak of Genius заметно мощнее.",
        "stats": [
          {
            "name": "наносимый остаток урона",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bottomless-gullet": {
    "id": "bottomless-gullet",
    "name": "Bottomless Gullet",
    "cost": 4000,
    "heroId": "largo",
    "heroIds": [
      "largo"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bottomless-gullet.webp",
    "pickRate": "20%",
    "description": "Когда Catchy Lick убивает основную цель, герой навсегда получает 0.7 к силе (в 4 раза больше за капитанов), а также барьер от урона всех типов на 10 сек. Прочность барьера равна силе героя, умноженной на 5.",
    "affixes": [
      {
        "id": "sa_gullet_str",
        "stat": "сила за убийство + множитель силы для барьера",
        "values": [
          "—",
          "—",
          "+0,25",
          "+0,5"
        ],
        "why": "Ускоряет накопление постоянной силы (и прочности барьера) от убийств Catchy Lick.",
        "stats": [
          {
            "name": "сила за убийство",
            "values": [
              "—",
              "—",
              "+0,25",
              "+0,5"
            ]
          },
          {
            "name": "множитель силы для барьера",
            "values": [
              "—",
              "—",
              "+2,5",
              "+5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "veilwalkers-shroud": {
    "id": "veilwalkers-shroud",
    "name": "Veilwalker's Shroud",
    "cost": 4000,
    "heroId": "muerta",
    "heroIds": [
      "muerta"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/veilwalkers-shroud.webp",
    "pickRate": "26%",
    "description": "Способность Pierce the Veil можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "sa_veil_cap",
        "stat": "продление за убийство капитана + продление за убийство",
        "values": [
          "—",
          "—",
          "+1,5",
          "+2"
        ],
        "why": "Даёт больше времени Pierce the Veil в комнатах с капитанами и боссами.",
        "stats": [
          {
            "name": "продление за убийство капитана",
            "values": [
              "—",
              "—",
              "+1,5",
              "+2"
            ]
          },
          {
            "name": "продление за убийство",
            "values": [
              "—",
              "—",
              "+0,05",
              "+0,1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "deadeye-flintlocks": {
    "id": "deadeye-flintlocks",
    "name": "Deadeye Flintlocks",
    "cost": 4000,
    "heroId": "muerta",
    "heroIds": [
      "muerta"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/deadeye-flintlocks.webp",
    "pickRate": "22%",
    "description": "Когда срабатывает Gunslinger, из каждой задетой цели вылетает Dead Shot, наносящий 50% от своего обычного урона.",
    "affixes": [
      {
        "id": "sa_flint_pow",
        "stat": "сила отскока",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Поднимает урон автоматических выстрелов Dead Shot при срабатывании Gunslinger.",
        "stats": [
          {
            "name": "сила отскока",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "restless-round": {
    "id": "restless-round",
    "name": "Restless Round",
    "cost": 4000,
    "heroId": "muerta",
    "heroIds": [
      "muerta"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/restless-round.webp",
    "pickRate": "11%",
    "description": "Когда Dead Shot попадает во врага, на месте попадания восстаёт призрак и кружит там до 5 сек. Он исчезает, сделав полный круг или когда число его ударов достигнет 2. Задетые призраком враги получают урон и безмолвие от The Calling. Каждый призрак может задеть одного и того же врага только один раз. При попадании в капитана восстают призраки в количестве 3. Требуется изученная способность The Calling.",
    "affixes": [
      {
        "id": "sa_rest_hits",
        "stat": "время жизни призрака + ударов призрака",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Каждый призванный призрак The Calling наносит больше ударов по волне.",
        "stats": [
          {
            "name": "время жизни призрака",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "ударов призрака",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "revenant-charm": {
    "id": "revenant-charm",
    "name": "Revenant Charm",
    "cost": 4000,
    "heroId": "muerta",
    "heroIds": [
      "muerta"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/revenant-charm.webp",
    "description": "The Calling больше не создаёт кольцо. Вместо этого ревенанты восстают в виде неуязвимых духов и охотятся на врагов поблизости, передвигаясь со скоростью, равной радиусу The Calling. Каждая атака ревенанта наносит урон The Calling и накладывает её безмолвие и замедление. Ревенанты существуют, пока действует The Calling, и атакуют каждые 1.75 сек.",
    "affixes": [
      {
        "id": "sa_rev_bat",
        "stat": "базовое время атаки призрака",
        "values": [
          "—",
          "—",
          "+5",
          "+10"
        ],
        "why": "Охотящиеся духи The Calling бьют ощутимо чаще.",
        "stats": [
          {
            "name": "базовое время атаки призрака",
            "values": [
              "—",
              "—",
              "+5",
              "+10"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rage-band": {
    "id": "rage-band",
    "name": "Rage Band",
    "cost": 4000,
    "heroId": "troll_warlord",
    "heroIds": [
      "troll_warlord"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/rage-band.webp",
    "pickRate": "16%",
    "description": "При смене цели Fervor сохраняет 50% своих стаков. Когда цель Fervor погибает, герой выпускает по дальней атаке за каждый стак Fervor — каждую в другого случайного врага в радиусе атаки. Такие атаки наносят 50% урона.",
    "affixes": [
      {
        "id": "sa_rage_dmg",
        "stat": "урон атак ярости",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Поднимает урон дополнительных дальних атак ярости после убийства цели.",
        "stats": [
          {
            "name": "урон атак ярости",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "hypnotic-salts": {
    "id": "hypnotic-salts",
    "name": "Hypnotic Salts",
    "cost": 4000,
    "heroId": "troll_warlord",
    "heroIds": [
      "troll_warlord"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/hypnotic-salts.webp",
    "pickRate": "15%",
    "description": "Способность Battle Trance можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "sa_salts_cap",
        "stat": "длительность за убийство + длительность за убийство капитана",
        "values": [
          "—",
          "—",
          "+0,05",
          "+0,1"
        ],
        "why": "Даёт больший запас длительности Battle Trance после убийства капитана или босса.",
        "stats": [
          {
            "name": "длительность за убийство",
            "values": [
              "—",
              "—",
              "+0,05",
              "+0,1"
            ]
          },
          {
            "name": "длительность за убийство капитана",
            "values": [
              "—",
              "—",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "berserkers-kit": {
    "id": "berserkers-kit",
    "name": "Berserker's Kit",
    "cost": 4000,
    "heroId": "troll_warlord",
    "heroIds": [
      "troll_warlord"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/berserkers-kit.webp",
    "pickRate": "12%",
    "description": "Whirling Axes вызывают мгновенную атаку по каждому задетому врагу с 50% от обычного урона. Кроме того, Whirling Axes всегда накладывают эффекты Berserker's Rage с 50% от обычного урона и длительности.",
    "affixes": [
      {
        "id": "sa_kit_pow",
        "stat": "сила атаки и увечья/опутывания",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Усиливает мгновенную атаку и эффекты Berserker's Rage от Whirling Axes.",
        "stats": [
          {
            "name": "сила атаки и увечья/опутывания",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "trick-hatchets": {
    "id": "trick-hatchets",
    "name": "Trick Hatchets",
    "cost": 4000,
    "heroId": "troll_warlord",
    "heroIds": [
      "troll_warlord"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/trick-hatchets.webp",
    "description": "После перехода в дальний бой первая атака героя также бросает по топору Whirling Axes (Ranged) в разных случайных врагов в радиусе 875 — до 2 топоров. После перехода в ближний бой его первая атака выпускает один топор Whirling Axes (Melee), который кружит вокруг героя.",
    "affixes": [
      {
        "id": "sa_trick_cd",
        "stat": "+орбита топора ближнего боя + топоров дальнего боя + перезарядка",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Позволяет чаще запускать бесплатные топоры при смене стойки.",
        "stats": [
          {
            "name": "+орбита топора ближнего боя",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          },
          {
            "name": "топоров дальнего боя",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−25%",
              "−50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "aggrons-lucky-tibia": {
    "id": "aggrons-lucky-tibia",
    "name": "Aggron's Lucky Tibia",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "invoker"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/aggrons-lucky-tibia.webp",
    "pickRate": "10%",
    "description": "Любая применённая способность может с шансом в 25% не уйти на перезарядку.",
    "affixes": [
      {
        "id": "sa_tibia_chance",
        "stat": "шанс обновления",
        "values": [
          "—",
          "—",
          "+7%",
          "+12%"
        ],
        "why": "Повышает шанс, что применённая способность не уйдёт на перезарядку.",
        "stats": [
          {
            "name": "шанс обновления",
            "values": [
              "—",
              "—",
              "+7%",
              "+12%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "tag-team": {
    "id": "tag-team",
    "name": "Snowball from Cobalt",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "troll_warlord"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/tag-team.webp",
    "pickRate": "15%",
    "description": "Враги в радиусе 350 замедляются на 10%, теряют 40 скорости атаки и получают на 10% больше физического урона.",
    "affixes": [
      {
        "id": "sa_tag_slow_ms",
        "stat": "замедление передвижения + критический урон Walrus Kick",
        "values": [
          "—",
          "—",
          "+10%",
          "+20%"
        ],
        "why": "Усиливает замедление передвижения врагов в ауре радиусом 350 от Snowball from Cobalt.",
        "stats": [
          {
            "name": "замедление передвижения",
            "values": [
              "—",
              "—",
              "+10%",
              "+20%"
            ]
          },
          {
            "name": "критический урон Walrus Kick",
            "values": [
              "—",
              "—",
              "+50",
              "+100"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_tag_phys",
        "stat": "получаемый физический урон + замедление атаки",
        "values": [
          "—",
          "—",
          "+10%",
          "+20%"
        ],
        "why": "Увеличивает входящий физический урон по врагам в ауре 350 и замедление их скорости атаки.",
        "stats": [
          {
            "name": "получаемый физический урон",
            "values": [
              "—",
              "—",
              "+10%",
              "+20%"
            ]
          },
          {
            "name": "замедление атаки",
            "values": [
              "—",
              "—",
              "+30",
              "+60"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "blade-dance": {
    "id": "blade-dance",
    "name": "Yurnero's Katana",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "hoodwink",
      "kez",
      "troll_warlord",
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/blade-dance.webp",
    "pickRate": "17%",
    "description": "Атаки владельца с шансом 15% становятся критическими. Критическая атака наносит 100% урона + 1% за каждую единицу ловкости.",
    "affixes": [
      {
        "id": "sa_blade_crit",
        "stat": "шанс критической атаки + критический урон за ед. ловкости",
        "values": [
          "—",
          "—",
          "+4%",
          "+5%"
        ],
        "why": "Повышает шанс критической атаки.",
        "stats": [
          {
            "name": "шанс критической атаки",
            "values": [
              "—",
              "—",
              "+4%",
              "+5%"
            ]
          },
          {
            "name": "критический урон за ед. ловкости",
            "values": [
              "—",
              "—",
              "+0,4%",
              "+0,5%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_blade_cd",
        "stat": "скорость атаки Swiftslash + перезарядка",
        "values": [
          "—",
          "—",
          "+25",
          "+35"
        ],
        "why": "Чаще срабатывает Swiftslash.",
        "stats": [
          {
            "name": "скорость атаки Swiftslash",
            "values": [
              "—",
              "—",
              "+25",
              "+35"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−14%",
              "−20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "jaw-of-the-vile": {
    "id": "jaw-of-the-vile",
    "name": "Jaw of the Vile",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "gyrocopter",
      "kez",
      "legion_commander",
      "marci",
      "sniper",
      "spirit_breaker",
      "troll_warlord",
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/jaw-of-the-vile.webp",
    "pickRate": "10%",
    "description": "Даёт 18% вампиризма. Владелец навсегда получает 1 к максимальному здоровью за каждые 10 убитых им крипов и 10 — за каждого убитого капитана.",
    "affixes": [
      {
        "id": "sa_jaw_ls",
        "stat": "вампиризм",
        "values": [
          "—",
          "—",
          "+7%",
          "+9%"
        ],
        "why": "Усиливает восстановление здоровья в бою.",
        "stats": [
          {
            "name": "вампиризм",
            "values": [
              "—",
              "—",
              "+7%",
              "+9%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_jaw_hp",
        "stat": "макс. здоровье за капитана + макс. здоровье за убийства крипов",
        "values": [
          "—",
          "—",
          "+4",
          "+5"
        ],
        "why": "Ускоряет рост максимального здоровья за убийства капитанов.",
        "stats": [
          {
            "name": "макс. здоровье за капитана",
            "values": [
              "—",
              "—",
              "+4",
              "+5"
            ]
          },
          {
            "name": "макс. здоровье за убийства крипов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "shopkeepers-favor": {
    "id": "shopkeepers-favor",
    "name": "Shopkeeper's Favor",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/shopkeepers-favor.webp",
    "description": "Несколько первых замен товаров в лавке в каждом раунде бесплатны и не повышают цену следующих замен. Бесплатных замен: 2.",
    "affixes": [
      {
        "id": "sa_shop_reroll",
        "stat": "бесплатных перебросов",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Добавляет бесплатные замены товаров в лавке в каждом раунде.",
        "stats": [
          {
            "name": "бесплатных перебросов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "goblins-greed": {
    "id": "goblins-greed",
    "name": "Razzil's Midas Tonic",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/goblins-greed.webp",
    "description": "Когда владелец убивает существо, из него выпадает мешочек, содержащий от 2 до 5 золота.",
    "affixes": [
      {
        "id": "sa_midas_gold",
        "stat": "мин. золота + макс. золота",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Увеличивает максимум золота, выпадающего с мешочков Razzil's Midas Tonic.",
        "stats": [
          {
            "name": "мин. золота",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "макс. золота",
            "values": [
              "—",
              "—",
              "+3",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "clasureme-cloak": {
    "id": "clasureme-cloak",
    "name": "Claszureme Cloak",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "bex_bogg",
      "crystal_maiden",
      "dazzle",
      "hoodwink",
      "invoker",
      "keeper_of_the_light",
      "kez",
      "kunkka",
      "largo",
      "lina",
      "mirana",
      "muerta",
      "oracle",
      "snapfire",
      "sniper",
      "spirit_breaker",
      "techies",
      "timbersaw",
      "troll_warlord",
      "venomancer",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/clasureme-cloak.webp",
    "description": "При получении урона с вероятностью 20% даёт на 1.5 сек. свободное перемещение сквозь существ, неуязвимость и 1000 к скорости передвижения. Срабатывает не чаще раза в 5 сек.",
    "affixes": [
      {
        "id": "sa_cloak_chance",
        "stat": "шанс + длительность + скорость передвижения",
        "values": [
          "—",
          "—",
          "+5%",
          "+10%"
        ],
        "why": "Чаще полностью отменяет входящий урон в опасных фазах.",
        "stats": [
          {
            "name": "шанс",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          },
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+0,25",
              "+0,5"
            ]
          },
          {
            "name": "скорость передвижения",
            "values": [
              "—",
              "—",
              "+300",
              "+400"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "supernova": {
    "id": "supernova",
    "name": "Phoenix Ash",
    "cost": 5200,
    "heroId": "shared",
    "heroIds": [
      "techies"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/supernova.webp",
    "description": "После смерти владелец превращается в пылающее солнце, которое каждую секунду наносит врагам поблизости магический урон, равный 40 + 100% от силы владельца. Через 6 сек. солнце взрывается, оглушая врагов поблизости на 1.5 сек., а владелец воскресает с полным здоровьем и маной и обновлёнными способностями. Сегменты здоровья солнца: 10. (Патч 17 декабря: 10 сегментов солнца, обновление способностей.)",
    "affixes": [
      {
        "id": "S136",
        "stat": "урон от горения в секунду",
        "values": [
          "—",
          "—",
          "+25",
          "+50"
        ],
        "why": "Усиливает параметр «урон от горения в секунду» сувенира Phoenix Ash (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от горения в секунду",
            "values": [
              "—",
              "—",
              "+25",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_nova_hits",
        "stat": "длительность оглушения + сегменты здоровья",
        "values": [
          "—",
          "—",
          "+1",
          "+1,5"
        ],
        "why": "Добавляет сегменты здоровья солнца (базовая версия с 17.12 имеет 10 сегментов, длится 6 с и обновляет способности).",
        "stats": [
          {
            "name": "длительность оглушения",
            "values": [
              "—",
              "—",
              "+1",
              "+1,5"
            ]
          },
          {
            "name": "сегменты здоровья",
            "values": [
              "—",
              "—",
              "+4",
              "+6"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "unicycle": {
    "id": "unicycle",
    "name": "Unicycle",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/unicycle.webp",
    "description": "Нажмите клавишу нейтрального предмета, чтобы сесть на моноцикл. Во время езды вы резко поворачиваете туда, куда нажали, можете атаковать и применять заклинания, а также проезжаете сквозь врагов, нанося 200 магического урона каждому, кого задели. Чтобы слезть, нажмите клавишу нейтрального предмета, «Остановиться» или «Удерживать позицию».",
    "affixes": [
      {
        "id": "sa_uni_dmg",
        "stat": "урон + макс. скорость",
        "values": [
          "—",
          "—",
          "+400",
          "+600"
        ],
        "why": "Усиливает магический урон при столкновении на моноколесе.",
        "stats": [
          {
            "name": "урон",
            "values": [
              "—",
              "—",
              "+400",
              "+600"
            ]
          },
          {
            "name": "макс. скорость",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "moon-glaive": {
    "id": "moon-glaive",
    "name": "Nightsilver Glaive",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "gyrocopter",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/moon-glaive.webp",
    "description": "Ваши атаки создают глефы, которые отскакивают 3 раз(а) между врагами на расстоянии до 500. Урон уменьшается на 50% с каждым отскоком.",
    "affixes": [
      {
        "id": "sa_glaive_bounces",
        "stat": "число отскоков",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Каждый выстрел Nightsilver Glaive задевает больше врагов подряд.",
        "stats": [
          {
            "name": "число отскоков",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_glaive_red",
        "stat": "снижение урона за отскок + радиус отскока",
        "values": [
          "—",
          "—",
          "+8%",
          "+10%"
        ],
        "why": "Вторичные цели Nightsilver Glaive получают больше урона (и увеличивается радиус отскока).",
        "stats": [
          {
            "name": "снижение урона за отскок",
            "values": [
              "—",
              "—",
              "+8%",
              "+10%"
            ]
          },
          {
            "name": "радиус отскока",
            "values": [
              "—",
              "—",
              "+75",
              "+100"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "side-gunner": {
    "id": "side-gunner",
    "name": "Side Gunner",
    "cost": 5200,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "hoodwink",
      "lina",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "venomancer",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/side-gunner.webp",
    "description": "Возле владельца летают автоматические турели, которые атакуют врагов раз в 1.5 сек. Число турелей: 1.",
    "affixes": [
      {
        "id": "sa_side_count",
        "stat": "число Side Gunner",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "why": "Легендарная примочка добавляет вторую автоматическую турель Side Gunner (5200 золота).",
        "stats": [
          {
            "name": "число Side Gunner",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_side_int",
        "stat": "интервал атак",
        "values": [
          "—",
          "—",
          "+15",
          "+20"
        ],
        "why": "Ускоряет стрельбу автоматических турелей Side Gunner.",
        "stats": [
          {
            "name": "интервал атак",
            "values": [
              "—",
              "—",
              "+15",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "gatling-core": {
    "id": "gatling-core",
    "name": "Gatling Core",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "mirana",
      "muerta",
      "sniper"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/gatling-core.webp",
    "pickRate": "14%",
    "description": "Каждая атака даёт стак, увеличивающий скорость атаки на 20 (максимум стаков: 10). Передвижение снимает все стаки.",
    "affixes": [
      {
        "id": "sa_gatling_as",
        "stat": "скорость атаки за эффект",
        "values": [
          "—",
          "—",
          "+15",
          "+20"
        ],
        "why": "Даёт больше скорости атаки за каждый стак (помните: передвижение снимает все стаки!).",
        "stats": [
          {
            "name": "скорость атаки за эффект",
            "values": [
              "—",
              "—",
              "+15",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S088",
        "stat": "макс. число эффектов",
        "values": [
          "—",
          "—",
          "+7",
          "+10"
        ],
        "why": "Усиливает параметр «макс. число эффектов» сувенира Gatling Core (данные сборки 7041).",
        "stats": [
          {
            "name": "макс. число эффектов",
            "values": [
              "—",
              "—",
              "+7",
              "+10"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "lightning-hands": {
    "id": "lightning-hands",
    "name": "Olympian Gauntlets",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "dark_seer",
      "gyrocopter",
      "invoker",
      "lina",
      "mirana",
      "muerta",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/lightning-hands.webp",
    "description": "Атаки владельца с шансом 50% выпускают Arc Lightning. Молния наносит магический урон, равный 10 + 50% от интеллекта владельца, и перескакивает между врагами в радиусе 450. Макс. целей: 6.",
    "affixes": [
      {
        "id": "sa_lh_int",
        "stat": "урон + урон от интеллекта + шанс срабатывания",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает магический урон Arc Lightning от Olympian Gauntlets (и шанс срабатывания).",
        "stats": [
          {
            "name": "урон",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          },
          {
            "name": "урон от интеллекта",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          },
          {
            "name": "шанс срабатывания",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_lh_bounces",
        "stat": "отскоков + радиус отскока",
        "values": [
          "—",
          "—",
          "+2",
          "+4"
        ],
        "why": "Увеличивает число целей и радиус отскока молний Olympian Gauntlets.",
        "stats": [
          {
            "name": "отскоков",
            "values": [
              "—",
              "—",
              "+2",
              "+4"
            ]
          },
          {
            "name": "радиус отскока",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "death-ward": {
    "id": "death-ward",
    "name": "Voodoo Staff",
    "cost": 4000,
    "heroId": "shared",
    "heroIds": [
      "bex_bogg",
      "crystal_maiden",
      "dazzle",
      "hoodwink",
      "sniper",
      "techies",
      "timbersaw"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "disabledForHeroes": [
      "largo"
    ],
    "img": "./assets/souvenirs/death-ward.webp",
    "pickRate": "11%",
    "description": "При применении ультимативной способности на вашем месте появляется тотем смерти на 7 сек. Тотем атакует ближайших врагов, нанося 75 чистого урона, а его атаки отскакивают до 6 раз между врагами в радиусе 575. Недоступен для Largo (патч 17 декабря).",
    "affixes": [
      {
        "id": "sa_dw_dmg",
        "stat": "урон за атаку + макс. отскоков",
        "values": [
          "—",
          "—",
          "+50",
          "+75"
        ],
        "why": "Усиливает чистый урон и отскоки тотема Voodoo Staff (4000 золота). Недоступен для Largo (патч 17.12).",
        "stats": [
          {
            "name": "урон за атаку",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          },
          {
            "name": "макс. отскоков",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_dw_life",
        "stat": "время жизни варда",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Продлевает время жизни тотема Voodoo Staff. Недоступен для Largo (патч 17.12).",
        "stats": [
          {
            "name": "время жизни варда",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "purification": {
    "id": "purification",
    "name": "Circlet of the Omniscience",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "legion_commander",
      "oracle",
      "venomancer"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/purification.webp",
    "description": "Исцеляя существо, владелец наносит врагам в радиусе 450 магический урон, равный 75% от лечения. Дополнительное восстановление здоровья тоже считается лечением.",
    "affixes": [
      {
        "id": "sa_puri_dmg",
        "stat": "урон от лечения",
        "values": [
          "—",
          "—",
          "+50%",
          "+75%"
        ],
        "why": "Увеличивает МАГИЧЕСКИЙ урон по врагам в радиусе 450 от любого лечения (сам сувенир не лечит).",
        "stats": [
          {
            "name": "урон от лечения",
            "values": [
              "—",
              "—",
              "+50%",
              "+75%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_puri_rad",
        "stat": "радиус",
        "values": [
          "—",
          "—",
          "+100",
          "+150"
        ],
        "why": "Расширяет радиус магического взрыва от лечения.",
        "stats": [
          {
            "name": "радиус",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "tether": {
    "id": "tether",
    "name": "Fundamental Threads",
    "cost": 5200,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "dawnbreaker",
      "dazzle",
      "keeper_of_the_light",
      "largo",
      "legion_commander",
      "marci",
      "mars",
      "oracle",
      "venomancer"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/tether.webp",
    "description": "Автоматически связывает вас с ближайшими союзными героями (до 1) в радиусе 600 и даёт обоим 8% доп. скорости передвижения. Когда вы восстанавливаете здоровье или ману, связанное существо получает 40% от этого количества.",
    "affixes": [
      {
        "id": "sa_tether_heal",
        "stat": "доп. скорость передвижения + общее восст. здоровья и маны + передаваемая мана",
        "values": [
          "—",
          "—",
          "+6%",
          "+8%"
        ],
        "why": "Усиливает долю передаваемого союзнику здоровья и маны по связи Fundamental Threads.",
        "stats": [
          {
            "name": "доп. скорость передвижения",
            "values": [
              "—",
              "—",
              "+6%",
              "+8%"
            ]
          },
          {
            "name": "общее восст. здоровья и маны",
            "values": [
              "—",
              "—",
              "+40%",
              "+60%"
            ]
          },
          {
            "name": "передаваемая мана",
            "values": [
              "—",
              "—",
              "+40",
              "+60"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_tether_max",
        "stat": "максимум связей + радиус связи + расстояние разрыва",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "why": "Легендарная примочка добавляет дополнительную связь с союзником.",
        "stats": [
          {
            "name": "максимум связей",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          },
          {
            "name": "радиус связи",
            "values": [
              "—",
              "—",
              "—",
              "+100"
            ]
          },
          {
            "name": "расстояние разрыва",
            "values": [
              "—",
              "—",
              "—",
              "+100"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "gummy-vitamin": {
    "id": "gummy-vitamin",
    "name": "Gummy Vitamin",
    "cost": 5200,
    "heroId": "shared",
    "heroIds": [
      "hoodwink",
      "kez",
      "lina",
      "marci",
      "muerta",
      "snapfire",
      "sniper",
      "venomancer"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/gummy-vitamin.webp",
    "description": "Каждая совершённая по врагу атака призывает 1 зомби. Зомби живут 4 сек. и наносят урон, равный 20 + 10% от силы владельца.",
    "affixes": [
      {
        "id": "sa_gummy_count",
        "stat": "зомби + время жизни зомби",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "why": "Призывает дополнительного зомби с каждой атаки и продлевает их время жизни (не даёт силу/HP владельцу).",
        "stats": [
          {
            "name": "зомби",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          },
          {
            "name": "время жизни зомби",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_gummy_str",
        "stat": "урон зомби + урон зомби от силы",
        "values": [
          "—",
          "—",
          "+15",
          "+20"
        ],
        "why": "Увеличивает урон призванных зомби от силы владельца (база: 20 + 10% силы, 4 с).",
        "stats": [
          {
            "name": "урон зомби",
            "values": [
              "—",
              "—",
              "+15",
              "+20"
            ]
          },
          {
            "name": "урон зомби от силы",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "dark-rift-scythe": {
    "id": "dark-rift-scythe",
    "name": "Aziyog Scythe",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "dawnbreaker",
      "legion_commander",
      "marci",
      "mars",
      "troll_warlord",
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/dark-rift-scythe.webp",
    "pickRate": "10%",
    "description": "Убийство врага даёт прорубающий урон, дальность которого растёт на 35 за каждое убийство (за капитанов — ×4). Каждая прибавка действует 8 сек. Атаки ближнего боя наносят 40% прорубающего урона.",
    "affixes": [
      {
        "id": "sa_scythe_cleave",
        "stat": "рост прорубания за убийство + длительность",
        "values": [
          "—",
          "—",
          "+25",
          "+35"
        ],
        "why": "Усиливает прорубающий урон Aziyog Scythe по скоплениям врагов.",
        "stats": [
          {
            "name": "рост прорубания за убийство",
            "values": [
              "—",
              "—",
              "+25",
              "+35"
            ]
          },
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S015",
        "stat": "прорубающий урон",
        "values": [
          "—",
          "—",
          "+30%",
          "+40%"
        ],
        "why": "Усиливает параметр «прорубающий урон» сувенира Aziyog Scythe (данные сборки 7041).",
        "stats": [
          {
            "name": "прорубающий урон",
            "values": [
              "—",
              "—",
              "+30%",
              "+40%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "berserkers-blood": {
    "id": "berserkers-blood",
    "name": "Nothl Spear",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "marci",
      "mars",
      "troll_warlord"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/berserkers-blood.webp",
    "description": "У владельца больше нет маны. Вместо неё способности расходуют здоровье: их стоимость в мане умножается на 1,5. Восстановление здоровья увеличивается на 4% от силы владельца. Атаки поджигают врагов на 8 сек., нанося 12 магического урона в секунду. Каждая атака добавляет эффект.",
    "affixes": [
      {
        "id": "sa_nothl_burn",
        "stat": "урон от горения за эффект",
        "values": [
          "—",
          "—",
          "+9",
          "+18"
        ],
        "why": "Усиливает периодический магический урон горения (8 с) от каждой атаки.",
        "stats": [
          {
            "name": "урон от горения за эффект",
            "values": [
              "—",
              "—",
              "+9",
              "+18"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "sa_nothl_regen",
        "stat": "восстановление здоровья от силы",
        "values": [
          "—",
          "—",
          "+3%",
          "+4%"
        ],
        "why": "Увеличивает восстановление здоровья от силы (Nothl Spear заменяет ману расходом 1,5× HP, бонуса к скорости атаки от низкого HP нет).",
        "stats": [
          {
            "name": "восстановление здоровья от силы",
            "values": [
              "—",
              "—",
              "+3%",
              "+4%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "kazurai-katana": {
    "id": "kazurai-katana",
    "name": "Flightless Tachi",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "marci",
      "sniper",
      "troll_warlord",
      "ursa",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/kazurai-katana.webp",
    "pickRate": "10%",
    "description": "Атаки накладывают на врагов суммирующееся кровотечение, которое в течение 7 сек. каждую секунду наносит физический урон в размере 4% от урона исходной атаки.",
    "affixes": [
      {
        "id": "sa_tachi_bleed",
        "stat": "урон от кровотечения в секунду",
        "values": [
          "—",
          "—",
          "+3%",
          "+4%"
        ],
        "why": "Усиливает накапливаемое кровотечение Flightless Tachi против боссов.",
        "stats": [
          {
            "name": "урон от кровотечения в секунду",
            "values": [
              "—",
              "—",
              "+3%",
              "+4%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "adepts-talon": {
    "id": "adepts-talon",
    "name": "Adept's Talon",
    "cost": 4000,
    "heroId": "kez",
    "heroIds": [
      "kez"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/adepts-talon.webp",
    "description": "Shodo Sai может парировать урон любого типа. Атаки, активирующие метку парирования, дают 50% вампиризма.",
    "affixes": [
      {
        "id": "S001",
        "stat": "вампиризм метки парирования",
        "values": [
          "—",
          "—",
          "+30%",
          "+45%"
        ],
        "why": "Усиливает параметр «вампиризм метки парирования» сувенира Adept's Talon (данные сборки 7041).",
        "stats": [
          {
            "name": "вампиризм метки парирования",
            "values": [
              "—",
              "—",
              "+30%",
              "+45%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "admirals-cutlass": {
    "id": "admirals-cutlass",
    "name": "Admiral's Cutlass",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "kez"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/admirals-cutlass.webp",
    "description": "Следующая атака наносит 35 + 150% от силы владельца в виде доп. урона и 150% прорубающего урона в области длиной 775 и шириной 550.",
    "affixes": [
      {
        "id": "S002",
        "stat": "дополнительный урон + прорубающий урон + перезарядка",
        "values": [
          "—",
          "—",
          "+35",
          "+70"
        ],
        "why": "Усиливает параметр «дополнительный урон + прорубающий урон + перезарядка» сувенира Admiral's Cutlass (данные сборки 7041).",
        "stats": [
          {
            "name": "дополнительный урон",
            "values": [
              "—",
              "—",
              "+35",
              "+70"
            ]
          },
          {
            "name": "прорубающий урон",
            "values": [
              "—",
              "—",
              "+75%",
              "+150%"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−10%",
              "−20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S003",
        "stat": "дальность прорубания + ширина прорубания",
        "values": [
          "—",
          "—",
          "+250",
          "+375"
        ],
        "why": "Усиливает параметр «дальность прорубания + ширина прорубания» сувенира Admiral's Cutlass (данные сборки 7041).",
        "stats": [
          {
            "name": "дальность прорубания",
            "values": [
              "—",
              "—",
              "+250",
              "+375"
            ]
          },
          {
            "name": "ширина прорубания",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "aether-echoes": {
    "id": "aether-echoes",
    "name": "Aether Echoes",
    "cost": 4000,
    "heroId": "void_spirit",
    "heroIds": [
      "void_spirit"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/aether-echoes.webp",
    "pickRate": "23%",
    "description": "Способность Astral Step можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "S004",
        "stat": "эффективность Aether Remnant",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «эффективность Aether Remnant» сувенира Aether Echoes (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность Aether Remnant",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "aiushthas-pendant": {
    "id": "aiushthas-pendant",
    "name": "Aiushtha's Pendant",
    "cost": 5200,
    "heroId": "shared",
    "heroIds": [
      "dark_seer",
      "dazzle"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/holy-persuasion.webp",
    "description": "При убийстве существа есть шанс в 25%, что оно на 10 сек. воскреснет и станет неуправляемым союзником, здоровье которого больше на 25%, а скорость передвижения — на 20.",
    "affixes": [
      {
        "id": "S006",
        "stat": "доп. здоровье",
        "values": [
          "—",
          "—",
          "+25%",
          "+35%"
        ],
        "why": "Усиливает параметр «доп. здоровье» сувенира Aiushtha's Pendant (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. здоровье",
            "values": [
              "—",
              "—",
              "+25%",
              "+35%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S007",
        "stat": "доп. скорость передвижения + длительность жизни",
        "values": [
          "—",
          "—",
          "+25",
          "+35"
        ],
        "why": "Усиливает параметр «доп. скорость передвижения + длительность жизни» сувенира Aiushtha's Pendant (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. скорость передвижения",
            "values": [
              "—",
              "—",
              "+25",
              "+35"
            ]
          },
          {
            "name": "длительность жизни",
            "values": [
              "—",
              "—",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "arctic-coat": {
    "id": "arctic-coat",
    "name": "Arctic Coat",
    "cost": 4000,
    "heroId": "crystal_maiden",
    "heroIds": [
      "crystal_maiden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/arctic-coat.webp",
    "pickRate": "24%",
    "description": "Способность Freezing Field можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S008",
        "stat": "дальность применения + скорость перемещения поля",
        "values": [
          "—",
          "—",
          "+400",
          "+600"
        ],
        "why": "Усиливает параметр «дальность применения + скорость перемещения поля» сувенира Arctic Coat (данные сборки 7041).",
        "stats": [
          {
            "name": "дальность применения",
            "values": [
              "—",
              "—",
              "+400",
              "+600"
            ]
          },
          {
            "name": "скорость перемещения поля",
            "values": [
              "—",
              "—",
              "+200",
              "+300"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "attunement-core": {
    "id": "attunement-core",
    "name": "Attunement Core",
    "cost": 4000,
    "heroId": "arc_warden",
    "heroIds": [
      "arc_warden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/attunement-core.webp",
    "pickRate": "25%",
    "description": "Способность Tempest Double можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S009",
        "stat": "доп. длительность",
        "values": [
          "—",
          "—",
          "+4",
          "+6"
        ],
        "why": "Усиливает параметр «доп. длительность» сувенира Attunement Core (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. длительность",
            "values": [
              "—",
              "—",
              "+4",
              "+6"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "aviators-radio": {
    "id": "aviators-radio",
    "name": "Aviator's Radio",
    "cost": 4000,
    "heroId": "gyrocopter",
    "heroIds": [
      "gyrocopter"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/aviators-radio.webp",
    "pickRate": "16%",
    "description": "Способность Call Down можно изучить на первом уровне.",
    "affixes": [
      {
        "id": "S011",
        "stat": "сила Call Down",
        "values": [
          "—",
          "—",
          "+30%",
          "+40%"
        ],
        "why": "Усиливает параметр «сила Call Down» сувенира Aviator's Radio (данные сборки 7041).",
        "stats": [
          {
            "name": "сила Call Down",
            "values": [
              "—",
              "—",
              "+30%",
              "+40%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "axe": {
    "id": "axe",
    "name": "Axe",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "dark_seer",
      "dawnbreaker",
      "kunkka",
      "largo",
      "legion_commander",
      "marci",
      "spirit_breaker",
      "timbersaw",
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/counter-helix.webp",
    "description": "Каждые 5 атак, совершённых или полученных владельцем, он раскручивается и наносит врагам в радиусе 275 чистый урон, равный 50% от своего урона от атак.",
    "affixes": [
      {
        "id": "S012",
        "stat": "урон вращения",
        "values": [
          "—",
          "—",
          "+40%",
          "+50%"
        ],
        "why": "Усиливает параметр «урон вращения» сувенира Axe (данные сборки 7041).",
        "stats": [
          {
            "name": "урон вращения",
            "values": [
              "—",
              "—",
              "+40%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S013",
        "stat": "радиус вращения",
        "values": [
          "—",
          "—",
          "+50",
          "+75"
        ],
        "why": "Усиливает параметр «радиус вращения» сувенира Axe (данные сборки 7041).",
        "stats": [
          {
            "name": "радиус вращения",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "azwraiths-spear": {
    "id": "azwraiths-spear",
    "name": "Azwraith's Spear",
    "cost": 4000,
    "heroId": "shared",
    "heroIds": [
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/juxtapose.webp",
    "pickRate": "12%",
    "description": "Ваши атаки с вероятностью 40% создают иллюзию, которая атакует вашу цель в течение 7 сек. Иллюзии наносят 40% урона и получают 300% урона. Иллюзии с вероятностью 9% создают собственные иллюзии с вдвое меньшей длительностью. Максимум иллюзий одновременно: 6.",
    "affixes": [
      {
        "id": "S016",
        "stat": "макс. иллюзий + шанс",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «макс. иллюзий + шанс» сувенира Azwraith's Spear (данные сборки 7041).",
        "stats": [
          {
            "name": "макс. иллюзий",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "шанс",
            "values": [
              "—",
              "—",
              "+7%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S017",
        "stat": "урон иллюзий + урон иллюзий",
        "values": [
          "—",
          "—",
          "+10",
          "+15"
        ],
        "why": "Усиливает параметр «урон иллюзий + урон иллюзий» сувенира Azwraith's Spear (данные сборки 7041).",
        "stats": [
          {
            "name": "урон иллюзий",
            "values": [
              "—",
              "—",
              "+10",
              "+15"
            ]
          },
          {
            "name": "урон иллюзий",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "ball-of-light": {
    "id": "ball-of-light",
    "name": "Ball of Light",
    "cost": 4000,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "bex_bogg",
      "crystal_maiden",
      "dark_seer",
      "hoodwink",
      "keeper_of_the_light",
      "largo",
      "snapfire",
      "timbersaw"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/wisp-spirits.webp",
    "description": "Каждые 2 сек. создаёт духа (максимум — 3). Духи взрываются при столкновении с капитаном и наносят урон, равный 125 + 20% от суммы ваших атрибутов. Сквозь обычных существ духи пролетают, нанося им 50% урона от взрыва.",
    "affixes": [
      {
        "id": "S018",
        "stat": "макс. духов",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «макс. духов» сувенира Ball of Light (данные сборки 7041).",
        "stats": [
          {
            "name": "макс. духов",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S019",
        "stat": "урон от взрыва + урон взрыва от атрибутов",
        "values": [
          "—",
          "—",
          "+120",
          "+150"
        ],
        "why": "Усиливает параметр «урон от взрыва + урон взрыва от атрибутов» сувенира Ball of Light (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от взрыва",
            "values": [
              "—",
              "—",
              "+120",
              "+150"
            ]
          },
          {
            "name": "урон взрыва от атрибутов",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bandits-net": {
    "id": "bandits-net",
    "name": "Bandit's Net",
    "cost": 4000,
    "heroId": "hoodwink",
    "heroIds": [
      "hoodwink"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bandits-net.webp",
    "pickRate": "19%",
    "description": "Там, где приземляется сеть от Bushwhack, вырастает дерево на 9 сек. Каждое посаженное владельцем дерево становится миной Bushwhack, которая срабатывает вокруг себя каждые 3 сек.",
    "affixes": [
      {
        "id": "S020",
        "stat": "время жизни дерева + интервал детонации",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «время жизни дерева + интервал детонации» сувенира Bandit's Net (данные сборки 7041).",
        "stats": [
          {
            "name": "время жизни дерева",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "интервал детонации",
            "values": [
              "—",
              "—",
              "+7",
              "+10"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "barbed-plate": {
    "id": "barbed-plate",
    "name": "Barbed Plate",
    "cost": 4000,
    "heroId": "timbersaw",
    "heroIds": [
      "timbersaw"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/barbed-plate.webp",
    "pickRate": "22%",
    "description": "Способность Chakram можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "S021",
        "stat": "урон Chakram при пролёте",
        "values": [
          "—",
          "—",
          "+40%",
          "+50%"
        ],
        "why": "Усиливает параметр «урон Chakram при пролёте» сувенира Barbed Plate (данные сборки 7041).",
        "stats": [
          {
            "name": "урон Chakram при пролёте",
            "values": [
              "—",
              "—",
              "+40%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bear-scouts-sash": {
    "id": "bear-scouts-sash",
    "name": "Bear Scout's Sash",
    "cost": 4000,
    "heroId": "ursa",
    "heroIds": [
      "ursa"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bear-scouts-sash.webp",
    "pickRate": "23%",
    "description": "Позволяет применять Fury Swipes: за 50 маны герой призывает неуязвимых медвежат (3) на 10 сек. Перезарядка — 20 сек. Медвежата атакуют врагов поблизости и накладывают Fury Swipes, нанося 35% от дополнительного урона Fury Swipes героя.",
    "affixes": [
      {
        "id": "S022",
        "stat": "урон Fury Swipes медвежат",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «урон Fury Swipes медвежат» сувенира Bear Scout's Sash (данные сборки 7041).",
        "stats": [
          {
            "name": "урон Fury Swipes медвежат",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "behemoths-sinew": {
    "id": "behemoths-sinew",
    "name": "Behemoth's Sinew",
    "cost": 4000,
    "heroId": "windranger",
    "heroIds": [
      "windranger"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/behemoths-sinew.webp",
    "pickRate": "13%",
    "description": "Если элитный враг, капитан или босс погибает в течение 3 сек. после попадания Powershot, урон Powershot навсегда увеличивается на 8.",
    "affixes": [
      {
        "id": "S023",
        "stat": "урон за убийство не крипа",
        "values": [
          "+3",
          "+5",
          "+7",
          "+9"
        ],
        "why": "Усиливает параметр «урон за убийство не крипа» сувенира Behemoth's Sinew (данные сборки 7041).",
        "stats": [
          {
            "name": "урон за убийство не крипа",
            "values": [
              "+3",
              "+5",
              "+7",
              "+9"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bladed-fletchettes": {
    "id": "bladed-fletchettes",
    "name": "Bladed Fletchettes",
    "cost": 4000,
    "heroId": "windranger",
    "heroIds": [
      "windranger"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bladed-fletchettes.webp",
    "pickRate": "28%",
    "description": "Windrun становится глобальной аурой, действующей на всех союзных героев.",
    "affixes": [
      {
        "id": "S025",
        "stat": "урон от атаки",
        "values": [
          "+15%",
          "+25%",
          "+35%",
          "+45%"
        ],
        "why": "Усиливает параметр «урон от атаки» сувенира Bladed Fletchettes (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от атаки",
            "values": [
              "+15%",
              "+25%",
              "+35%",
              "+45%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "blastfire-wraith": {
    "id": "blastfire-wraith",
    "name": "Blastfire Wraith",
    "cost": 4000,
    "heroId": "arc_warden",
    "heroIds": [
      "arc_warden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/blastfire-wraith.webp",
    "pickRate": "30%",
    "description": "Spark Wraith становится пассивной способностью. После каждой серии из 3 атак герой запускает Spark Wraith в ближайшего к цели врага, нанося 100% урона.",
    "affixes": [
      {
        "id": "S026",
        "stat": "урон Spark Wraith",
        "values": [
          "—",
          "+25",
          "+50",
          "+75"
        ],
        "why": "Усиливает параметр «урон Spark Wraith» сувенира Blastfire Wraith (данные сборки 7041).",
        "stats": [
          {
            "name": "урон Spark Wraith",
            "values": [
              "—",
              "+25",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bloated-bilesac": {
    "id": "bloated-bilesac",
    "name": "Bloated Bilesac",
    "cost": 4000,
    "heroId": "bex_bogg",
    "heroIds": [
      "bex_bogg"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bloated-bilesac.webp",
    "pickRate": "29%",
    "description": "Cosmic Horrors взрываются при гибели и наносят всем врагам в радиусе удара 100% от урона и безумия удара Cosmic Horrors. Задетые враги замедляются на 100% на 0.2 сек.",
    "affixes": [
      {
        "id": "S027",
        "stat": "урон и безумие при попадании + длительность замедления",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «урон и безумие при попадании + длительность замедления» сувенира Bloated Bilesac (данные сборки 7041).",
        "stats": [
          {
            "name": "урон и безумие при попадании",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          },
          {
            "name": "длительность замедления",
            "values": [
              "—",
              "—",
              "+0,1",
              "+0,2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bloody-banner": {
    "id": "bloody-banner",
    "name": "Bloody Banner",
    "cost": 4000,
    "heroId": "axe",
    "heroIds": [
      "axe"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/red-mist-war-drum.webp",
    "pickRate": "18%",
    "description": "Berserker's Call остаётся активным вокруг героя в течение 7 сек., провоцируя приближающихся врагов. Каждый новый спровоцированный враг продлевает действие на 0.1 сек. и даёт герою 0.5 доп. брони. Каждая атака спровоцированного врага засчитывается для Counter Helix как несколько атак (2). Доп. длительность — не больше 200% от базовой.",
    "affixes": [
      {
        "id": "S028",
        "stat": "длительность действия + броня за провокацию",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность действия + броня за провокацию» сувенира Bloody Banner (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность действия",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "броня за провокацию",
            "values": [
              "—",
              "—",
              "+0,4",
              "+0,5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bloody-stew": {
    "id": "bloody-stew",
    "name": "Bloody Stew",
    "cost": 4000,
    "heroId": "axe",
    "heroIds": [
      "axe"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bloody-stew.webp",
    "pickRate": "13%",
    "description": "Лечение и вампиризм от Battle Hunger также восстанавливают здоровье союзникам в радиусе 600 от существа под действием способности с эффективностью 50%.",
    "affixes": [
      {
        "id": "S029",
        "stat": "эффективность лечения союзников + радиус лечения союзников",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «эффективность лечения союзников + радиус лечения союзников» сувенира Bloody Stew (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность лечения союзников",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          },
          {
            "name": "радиус лечения союзников",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bombastic-ordnance": {
    "id": "bombastic-ordnance",
    "name": "Bombastic Ordnance",
    "cost": 4000,
    "heroId": "techies",
    "heroIds": [
      "techies"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/bombastic-ordnance.webp",
    "pickRate": "21%",
    "description": "Способность Proximity Mines можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S030",
        "stat": "область взрыва",
        "values": [
          "—",
          "—",
          "+40%",
          "+60%"
        ],
        "why": "Усиливает параметр «область взрыва» сувенира Bombastic Ordnance (данные сборки 7041).",
        "stats": [
          {
            "name": "область взрыва",
            "values": [
              "—",
              "—",
              "+40%",
              "+60%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "boomstick": {
    "id": "boomstick",
    "name": "Boomstick",
    "cost": 4000,
    "heroId": "mars",
    "heroIds": [
      "mars"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/boomstick.webp",
    "pickRate": "18%",
    "description": "В конце полёта Spear of Mars взрывается, нанося врагам в радиусе 600 урон, равный 150% от урона Spear of Mars, и отбрасывая их на 200 ед. Насаженные на копьё враги разлетаются в случайных направлениях. Если Spear of Mars уже насадил максимум капитанов, каждый следующий задетый капитан взрывается отдельно. Один враг получает урон только от одного взрыва за бросок.",
    "affixes": [
      {
        "id": "S031",
        "stat": "урон от взрыва (от урона копья)",
        "values": [
          "—",
          "—",
          "+75%",
          "+100%"
        ],
        "why": "Усиливает параметр «урон от взрыва (от урона копья)» сувенира Boomstick (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от взрыва (от урона копья)",
            "values": [
              "—",
              "—",
              "+75%",
              "+100%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "bright-feather": {
    "id": "bright-feather",
    "name": "Bright Feather",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "crystal_maiden"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sun-beam.webp",
    "description": "Применение способности на существо выпускает перед владельцем луч длиной 1000. Каждую секунду луч наносит врагам магический урон, равный 60 + 100% от силы владельца, и восстанавливает союзникам здоровье в размере 30 + 50% от силы владельца.",
    "affixes": [
      {
        "id": "S033",
        "stat": "длительность луча + урон в секунду + лечение в секунду",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность луча + урон в секунду + лечение в секунду» сувенира Bright Feather (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность луча",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "урон в секунду",
            "values": [
              "—",
              "—",
              "+40",
              "+60"
            ]
          },
          {
            "name": "лечение в секунду",
            "values": [
              "—",
              "—",
              "+20",
              "+30"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S034",
        "stat": "урон от силы + лечение от силы",
        "values": [
          "—",
          "—",
          "+40%",
          "+60%"
        ],
        "why": "Усиливает параметр «урон от силы + лечение от силы» сувенира Bright Feather (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от силы",
            "values": [
              "—",
              "—",
              "+40%",
              "+60%"
            ]
          },
          {
            "name": "лечение от силы",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "brightest-core": {
    "id": "brightest-core",
    "name": "Brightest Core",
    "cost": 4000,
    "heroId": "lina",
    "heroIds": [
      "lina"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/brightest-core.webp",
    "pickRate": "17%",
    "description": "Когда срабатывает Light Strike Array, к ближайшим врагам в пределах дальности атаки героини вылетают огненные шары. Каждый шар летит со скоростью её снарядов и атакует всех врагов на своём пути. Число шаров: 7.",
    "affixes": [
      {
        "id": "S035",
        "stat": "число огненных шаров",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «число огненных шаров» сувенира Brightest Core (данные сборки 7041).",
        "stats": [
          {
            "name": "число огненных шаров",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "buluphonts-aureal-halo": {
    "id": "buluphonts-aureal-halo",
    "name": "Buluphont's Aureal Halo",
    "cost": 4000,
    "heroId": "invoker",
    "heroIds": [
      "invoker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/resounding-gong.webp",
    "pickRate": "21%",
    "description": "Deafening Blast бьёт во все стороны. Вместо обезоруживания враги на 150% от его длительности теряют рассудок: становятся бойцами дальнего боя, получают 100 к скорости атаки и 25% доп. урона и атакуют ближайшего союзника, а если союзников нет — себя.",
    "affixes": [
      {
        "id": "S037",
        "stat": "скорость атаки в замешательстве + доп. урон в замешательстве + длительность замешательства",
        "values": [
          "—",
          "—",
          "+30",
          "+50"
        ],
        "why": "Усиливает параметр «скорость атаки в замешательстве + доп. урон в замешательстве + длительность замешательства» сувенира Buluphont's Aureal Halo (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость атаки в замешательстве",
            "values": [
              "—",
              "—",
              "+30",
              "+50"
            ]
          },
          {
            "name": "доп. урон в замешательстве",
            "values": [
              "—",
              "—",
              "+10",
              "+15"
            ]
          },
          {
            "name": "длительность замешательства",
            "values": [
              "—",
              "—",
              "+25",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "calming-mask": {
    "id": "calming-mask",
    "name": "Calming Mask",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "crystal_maiden",
      "mars",
      "sniper"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/healing-ward.webp",
    "description": "Если 0.5 сек. стоять на месте, не атакуя и не применяя способностей, вы превращаетесь в целительный тотем. В этом облике вы и союзники в радиусе 400 восстанавливаете 4% от максимального запаса здоровья в секунду.",
    "affixes": [
      {
        "id": "S038",
        "stat": "лечение от макс. здоровья в секунду",
        "values": [
          "—",
          "—",
          "+1,5%",
          "+2%"
        ],
        "why": "Усиливает параметр «лечение от макс. здоровья в секунду» сувенира Calming Mask (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение от макс. здоровья в секунду",
            "values": [
              "—",
              "—",
              "+1,5%",
              "+2%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S039",
        "stat": "радиус",
        "values": [
          "—",
          "—",
          "+100",
          "+150"
        ],
        "why": "Усиливает параметр «радиус» сувенира Calming Mask (данные сборки 7041).",
        "stats": [
          {
            "name": "радиус",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "captains-wheel": {
    "id": "captains-wheel",
    "name": "Captain's Wheel",
    "cost": 4000,
    "heroId": "kunkka",
    "heroIds": [
      "kunkka"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/captains-wheel.webp",
    "pickRate": "31%",
    "description": "Способность Ghostship можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S040",
        "stat": "длительность",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «длительность» сувенира Captain's Wheel (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "celestial-saddle": {
    "id": "celestial-saddle",
    "name": "Celestial Saddle",
    "cost": 4000,
    "heroId": "keeper_of_the_light",
    "heroIds": [
      "keeper_of_the_light"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/celestial-saddle.webp",
    "pickRate": "20%",
    "description": "Враги, задетые Illuminate, попадают под действие Solar Bind на 4 сек. Союзники, задетые Illuminate, получают 20% к скорости передвижения на 4 сек.",
    "affixes": [
      {
        "id": "S041",
        "stat": "длительность Solar Bind + длительность ускорения",
        "values": [
          "—",
          "—",
          "+1,5",
          "+2"
        ],
        "why": "Усиливает параметр «длительность Solar Bind + длительность ускорения» сувенира Celestial Saddle (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность Solar Bind",
            "values": [
              "—",
              "—",
              "+1,5",
              "+2"
            ]
          },
          {
            "name": "длительность ускорения",
            "values": [
              "—",
              "—",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "chaotic-sacrifice": {
    "id": "chaotic-sacrifice",
    "name": "Chaotic Sacrifice",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "bex_bogg",
      "crystal_maiden",
      "dark_seer",
      "dazzle",
      "gyrocopter",
      "invoker",
      "keeper_of_the_light",
      "lina",
      "muerta",
      "oracle",
      "sniper",
      "venomancer",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/chaotic-sacrifice.webp",
    "description": "В начале раунда, после смерти владельца или гибели союзного героя появляется управляемый голем, который существует 360 сек. У голема 500 макс. здоровья, 5 восстановления здоровья и 8 брони, а его атаки наносят 50 урона.",
    "affixes": [
      {
        "id": "S042",
        "stat": "здоровье голема + восстановление здоровья голема",
        "values": [
          "—",
          "—",
          "+1500",
          "+2250"
        ],
        "why": "Усиливает параметр «здоровье голема + восстановление здоровья голема» сувенира Chaotic Sacrifice (данные сборки 7041).",
        "stats": [
          {
            "name": "здоровье голема",
            "values": [
              "—",
              "—",
              "+1500",
              "+2250"
            ]
          },
          {
            "name": "восстановление здоровья голема",
            "values": [
              "—",
              "—",
              "+10",
              "+15"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S043",
        "stat": "урон от атаки голема + броня голема",
        "values": [
          "—",
          "—",
          "+150",
          "+200"
        ],
        "why": "Усиливает параметр «урон от атаки голема + броня голема» сувенира Chaotic Sacrifice (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от атаки голема",
            "values": [
              "—",
              "—",
              "+150",
              "+200"
            ]
          },
          {
            "name": "броня голема",
            "values": [
              "—",
              "—",
              "+4",
              "+6"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "chilling-cane": {
    "id": "chilling-cane",
    "name": "Chilling Cane",
    "cost": 4000,
    "heroId": "crystal_maiden",
    "heroIds": [
      "crystal_maiden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/chilling-cane.webp",
    "pickRate": "16%",
    "description": "После изучения Arcane Aura герой получает переключаемую способность. Пока она включена, заклинания героя стоят на 20% больше маны, но наносят на 20% больше урона.",
    "affixes": [
      {
        "id": "S044",
        "stat": "дополнительный урон + доп. расход маны",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Усиливает параметр «дополнительный урон + доп. расход маны» сувенира Chilling Cane (данные сборки 7041).",
        "stats": [
          {
            "name": "дополнительный урон",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          },
          {
            "name": "доп. расход маны",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "claddish-cutlass": {
    "id": "claddish-cutlass",
    "name": "Claddish Cutlass",
    "cost": 4000,
    "heroId": "kunkka",
    "heroIds": [
      "kunkka"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/claddish-cutlass.webp",
    "pickRate": "25%",
    "description": "Tidebringer получает заряды: 2. Каждый враг, задетый прорубающим ударом Tidebringer, на 5 сек. увеличивает скорость передвижения и урон владельца на 4%. Эффект суммируется до 10 раз.",
    "affixes": [
      {
        "id": "S047",
        "stat": "скорость и урон за эффект + макс. число эффектов + зарядов Tidebringer",
        "values": [
          "—",
          "—",
          "+2%",
          "+3%"
        ],
        "why": "Усиливает параметр «скорость и урон за эффект + макс. число эффектов + зарядов Tidebringer» сувенира Claddish Cutlass (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость и урон за эффект",
            "values": [
              "—",
              "—",
              "+2%",
              "+3%"
            ]
          },
          {
            "name": "макс. число эффектов",
            "values": [
              "—",
              "—",
              "+5",
              "+10"
            ]
          },
          {
            "name": "зарядов Tidebringer",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "cluster-charge": {
    "id": "cluster-charge",
    "name": "Cluster Charge",
    "cost": 4000,
    "heroId": "techies",
    "heroIds": [
      "techies"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/cluster-charge.webp",
    "pickRate": "25%",
    "description": "Взрываясь, бомба Sticky Bomb выпускает дополнительные бомбы в количестве 2. Каждая из них наносит на 50% меньше урона.",
    "affixes": [
      {
        "id": "S049",
        "stat": "доп. бомб",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. бомб» сувенира Cluster Charge (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. бомб",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "colosseum": {
    "id": "colosseum",
    "name": "Colosseum",
    "cost": 4000,
    "heroId": "mars",
    "heroIds": [
      "mars"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/colosseum.webp",
    "pickRate": "35%",
    "description": "Arena of Blood возводит концентрические стены (количество: 2). У каждой стены свои копья, а бонусы всех стен, внутри которых находится существо, суммируются.",
    "affixes": [
      {
        "id": "S050",
        "stat": "доп. длительность арены",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. длительность арены» сувенира Colosseum (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. длительность арены",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "conifer-caltrops": {
    "id": "conifer-caltrops",
    "name": "Conifer Caltrops",
    "cost": 4000,
    "heroId": "hoodwink",
    "heroIds": [
      "hoodwink"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/conifer-caltrops.webp",
    "pickRate": "30%",
    "description": "Во время действия Scurry владелец сразу сажает дерево, а затем ещё по одному за каждые 400 пройденного расстояния. Дерево тут же выпускает Acorn Shot во врага в радиусе 500 от себя. Число отскоков этого снаряда — 25% от обычного числа отскоков Acorn Shot.",
    "affixes": [
      {
        "id": "S052",
        "stat": "расстояние между деревьями + отскоков Acorn Shot",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «расстояние между деревьями + отскоков Acorn Shot» сувенира Conifer Caltrops (данные сборки 7041).",
        "stats": [
          {
            "name": "расстояние между деревьями",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          },
          {
            "name": "отскоков Acorn Shot",
            "values": [
              "—",
              "—",
              "+13%",
              "+25%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "curse-whistle": {
    "id": "curse-whistle",
    "name": "Curse Whistle",
    "cost": 4000,
    "heroId": "bex_bogg",
    "heroIds": [
      "bex_bogg"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/curse-whistle.webp",
    "pickRate": "23%",
    "description": "Союзники, задетые Shriek of Shuggoth, восстанавливают здоровье в размере его урона и на 3 сек. получают 40% физического и магического вампиризма. Сам герой получает этот вампиризм, пока действует Shriek of Shuggoth.",
    "affixes": [
      {
        "id": "S053",
        "stat": "физический и магический вампиризм",
        "values": [
          "—",
          "—",
          "+5",
          "+10"
        ],
        "why": "Усиливает параметр «физический и магический вампиризм» сувенира Curse Whistle (данные сборки 7041).",
        "stats": [
          {
            "name": "физический и магический вампиризм",
            "values": [
              "—",
              "—",
              "+5",
              "+10"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "damathryx-belt": {
    "id": "damathryx-belt",
    "name": "Damathryx' Belt",
    "cost": 4000,
    "heroId": "dark_seer",
    "heroIds": [
      "dark_seer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/damathryx-belt.webp",
    "pickRate": "12%",
    "description": "Существа под действием Surge восстанавливают 1 здоровья за каждые 10 пройденного расстояния.",
    "affixes": [
      {
        "id": "S054",
        "stat": "лечение",
        "values": [
          "—",
          "—",
          "+0,5",
          "+1"
        ],
        "why": "Усиливает параметр «лечение» сувенира Damathryx' Belt (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "dezun-charm": {
    "id": "dezun-charm",
    "name": "Dezun Charm",
    "cost": 4000,
    "heroId": "dazzle",
    "heroIds": [
      "dazzle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/dezun-charm.webp",
    "pickRate": "22%",
    "description": "Когда Shadow Wave лечит союзника, она также даёт ему барьер от физического урона на 6 сек. Прочность барьера — 10 за каждый стак Weave на союзнике.",
    "affixes": [
      {
        "id": "S056",
        "stat": "барьер за эффект Weave",
        "values": [
          "—",
          "—",
          "+6",
          "+8"
        ],
        "why": "Усиливает параметр «барьер за эффект Weave» сувенира Dezun Charm (данные сборки 7041).",
        "stats": [
          {
            "name": "барьер за эффект Weave",
            "values": [
              "—",
              "—",
              "+6",
              "+8"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "dimensional-blade": {
    "id": "dimensional-blade",
    "name": "Dimensional Blade",
    "cost": 4000,
    "heroId": "void_spirit",
    "heroIds": [
      "void_spirit"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/dimensional-blade.webp",
    "pickRate": "31%",
    "description": "Способность Astral Step можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S057",
        "stat": "дальность прорубания + конечная ширина прорубания + атак с прорубанием",
        "values": [
          "—",
          "—",
          "+200",
          "+300"
        ],
        "why": "Усиливает параметр «дальность прорубания + конечная ширина прорубания + атак с прорубанием» сувенира Dimensional Blade (данные сборки 7041).",
        "stats": [
          {
            "name": "дальность прорубания",
            "values": [
              "—",
              "—",
              "+200",
              "+300"
            ]
          },
          {
            "name": "конечная ширина прорубания",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          },
          {
            "name": "атак с прорубанием",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "dirty-claws": {
    "id": "dirty-claws",
    "name": "Dirty Claws",
    "cost": 4000,
    "heroId": "ursa",
    "heroIds": [
      "ursa"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/dirty-claws.webp",
    "pickRate": "19%",
    "description": "Earthshock накладывает Fury Swipes на каждого задетого врага (стаков: 2), после чего наносит ему дополнительный магический урон, равный бонусному урону от Fury Swipes по этой цели. Earthshock даёт 50% вампиризма заклинаниями.",
    "affixes": [
      {
        "id": "S058",
        "stat": "эффектов Fury Swipes + вампиризм заклинаниями Earthshock",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «эффектов Fury Swipes + вампиризм заклинаниями Earthshock» сувенира Dirty Claws (данные сборки 7041).",
        "stats": [
          {
            "name": "эффектов Fury Swipes",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "вампиризм заклинаниями Earthshock",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "double-bubble": {
    "id": "double-bubble",
    "name": "Double Bubble",
    "cost": 4000,
    "heroId": "arc_warden",
    "heroIds": [
      "arc_warden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/double-bubble.webp",
    "pickRate": "28%",
    "description": "Количество зарядов Magnetic Field: 2. Бонус к скорости атаки от Magnetic Field суммируется сам с собой, а каждое Magnetic Field ещё даёт складывающиеся +50 к урону от атак и +50 к дальности атаки.",
    "affixes": [
      {
        "id": "S059",
        "stat": "доп. урон от атак + доп. дальность атаки",
        "values": [
          "—",
          "+15",
          "+25",
          "+35"
        ],
        "why": "Усиливает параметр «доп. урон от атак + доп. дальность атаки» сувенира Double Bubble (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. урон от атак",
            "values": [
              "—",
              "+15",
              "+25",
              "+35"
            ]
          },
          {
            "name": "доп. дальность атаки",
            "values": [
              "—",
              "+15",
              "+25",
              "+35"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "dragon-wings": {
    "id": "dragon-wings",
    "name": "Dragon Wings",
    "cost": 4000,
    "heroId": "lina",
    "heroIds": [
      "lina"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/dancing-dragon.webp",
    "pickRate": "26%",
    "description": "Дальность применения Dragon Slave увеличивается на 100. Каждые 250 пути Dragon Slave вызывает Light Strike Array с 50% от обычного радиуса и урона.",
    "affixes": [
      {
        "id": "S061",
        "stat": "доп. дальность применения + сила Light Strike Array",
        "values": [
          "—",
          "—",
          "+250",
          "+500"
        ],
        "why": "Усиливает параметр «доп. дальность применения + сила Light Strike Array» сувенира Dragon Wings (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. дальность применения",
            "values": [
              "—",
              "—",
              "+250",
              "+500"
            ]
          },
          {
            "name": "сила Light Strike Array",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "drum-magazine": {
    "id": "drum-magazine",
    "name": "Drum Magazine",
    "cost": 4000,
    "heroId": "sniper",
    "heroIds": [
      "sniper"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/drum-magazine.webp",
    "pickRate": "21%",
    "description": "Пока действует Take Aim, каждая атака героя суммируемо увеличивает его скорость атаки на 50 до конца действия способности.",
    "affixes": [
      {
        "id": "S062",
        "stat": "скорость атаки за атаку",
        "values": [
          "—",
          "—",
          "+20",
          "+30"
        ],
        "why": "Усиливает параметр «скорость атаки за атаку» сувенира Drum Magazine (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость атаки за атаку",
            "values": [
              "—",
              "—",
              "+20",
              "+30"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "engorgers-orb": {
    "id": "engorgers-orb",
    "name": "Engorger's Orb",
    "cost": 4000,
    "heroId": "bex_bogg",
    "heroIds": [
      "bex_bogg"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/engorgers-orb.webp",
    "pickRate": "20%",
    "description": "Способность The Howling Mass можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S064",
        "stat": "доп. область за убийство",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. область за убийство» сувенира Engorger's Orb (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. область за убийство",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "executioners-whetstone": {
    "id": "executioners-whetstone",
    "name": "Executioner's Whetstone",
    "cost": 4000,
    "heroId": "axe",
    "heroIds": [
      "axe"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/executioners-whetstone.webp",
    "pickRate": "14%",
    "description": "Каждый крип, убитый героем с помощью Culling Blade, добавляет 25 чистого урона к следующему Culling Blade, применённому рядом с капитаном или боссом. Этот Culling Blade наносит дополнительный урон всем задетым врагам.",
    "affixes": [
      {
        "id": "S065",
        "stat": "урон за крипа",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «урон за крипа» сувенира Executioner's Whetstone (данные сборки 7041).",
        "stats": [
          {
            "name": "урон за крипа",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "explosive-boots": {
    "id": "explosive-boots",
    "name": "Explosive Boots",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "bex_bogg",
      "dark_seer",
      "gyrocopter",
      "hoodwink",
      "kunkka",
      "largo",
      "spirit_breaker",
      "timbersaw",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/proximity-mine.webp",
    "pickRate": "12%",
    "description": "За каждые 1000 пройденного расстояния владелец устанавливает неконтактную мину. Мины активируются через 1 сек. и взрываются, когда враг подходит ближе чем на 175, нанося 200 магического урона врагам в радиусе 300.",
    "affixes": [
      {
        "id": "S066",
        "stat": "урон мины + снижение сопротивления магии",
        "values": [
          "—",
          "—",
          "+150",
          "+200"
        ],
        "why": "Усиливает параметр «урон мины + снижение сопротивления магии» сувенира Explosive Boots (данные сборки 7041).",
        "stats": [
          {
            "name": "урон мины",
            "values": [
              "—",
              "—",
              "+150",
              "+200"
            ]
          },
          {
            "name": "снижение сопротивления магии",
            "values": [
              "—",
              "—",
              "+7%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S067",
        "stat": "расстояние на мину",
        "values": [
          "—",
          "—",
          "+20",
          "+40"
        ],
        "why": "Усиливает параметр «расстояние на мину» сувенира Explosive Boots (данные сборки 7041).",
        "stats": [
          {
            "name": "расстояние на мину",
            "values": [
              "—",
              "—",
              "+20",
              "+40"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "false-prophets-manuscripts": {
    "id": "false-prophets-manuscripts",
    "name": "False Prophet's Manuscripts",
    "cost": 4000,
    "heroId": "oracle",
    "heroIds": [
      "oracle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/false-prophets-manuscripts.webp",
    "pickRate": "28%",
    "description": "Способность False Promise можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "S068",
        "stat": "усиление урона за эффект",
        "values": [
          "—",
          "—",
          "+5%",
          "+10%"
        ],
        "why": "Усиливает параметр «усиление урона за эффект» сувенира False Prophet's Manuscripts (данные сборки 7041).",
        "stats": [
          {
            "name": "усиление урона за эффект",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "fatespinners-threads": {
    "id": "fatespinners-threads",
    "name": "Fatespinner's Threads",
    "cost": 4000,
    "heroId": "oracle",
    "heroIds": [
      "oracle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/fatespinners-threads.webp",
    "pickRate": "22%",
    "description": "300% урона, предотвращённого Fate's Edict, отражается в виде магического урона на всех врагов в радиусе 900 от союзника. Урон Purifying Flames отражается с учётом обычного снижения урона, а не в полном объёме.",
    "affixes": [
      {
        "id": "S069",
        "stat": "отражённый урон",
        "values": [
          "—",
          "+50%",
          "+100%",
          "+150%"
        ],
        "why": "Усиливает параметр «отражённый урон» сувенира Fatespinner's Threads (данные сборки 7041).",
        "stats": [
          {
            "name": "отражённый урон",
            "values": [
              "—",
              "+50%",
              "+100%",
              "+150%"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "fertile-wraps": {
    "id": "fertile-wraps",
    "name": "Fertile Wraps",
    "cost": 4000,
    "heroId": "bex_bogg",
    "heroIds": [
      "bex_bogg"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/fertile-wraps.webp",
    "pickRate": "19%",
    "description": "Враги, погибшие под действием Eldritch Grasp, с шансом 65% порождают Вселенский ужас. Нужна изученная способность Cosmic Horrors.",
    "affixes": [
      {
        "id": "S070",
        "stat": "шанс появления Cosmic Horror",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «шанс появления Cosmic Horror» сувенира Fertile Wraps (данные сборки 7041).",
        "stats": [
          {
            "name": "шанс появления Cosmic Horror",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "fishing-pole": {
    "id": "fishing-pole",
    "name": "Fishing Pole",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "kez",
      "kunkka",
      "mars",
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/kraken-shell.webp",
    "description": "Блокирует 20 физического урона от каждой атаки. Каждые 600 полученного урона применяют на владельца сильное развеивание.",
    "affixes": [
      {
        "id": "S071",
        "stat": "блок урона + урон на развеивание",
        "values": [
          "—",
          "—",
          "+15",
          "+20"
        ],
        "why": "Усиливает параметр «блок урона + урон на развеивание» сувенира Fishing Pole (данные сборки 7041).",
        "stats": [
          {
            "name": "блок урона",
            "values": [
              "—",
              "—",
              "+15",
              "+20"
            ]
          },
          {
            "name": "урон на развеивание",
            "values": [
              "—",
              "—",
              "+12",
              "+15"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S072",
        "stat": "блок урона за рыбу + дальность атаки за рыбу",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «блок урона за рыбу + дальность атаки за рыбу» сувенира Fishing Pole (данные сборки 7041).",
        "stats": [
          {
            "name": "блок урона за рыбу",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "дальность атаки за рыбу",
            "values": [
              "—",
              "—",
              "+3",
              "+5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "flak-bombs": {
    "id": "flak-bombs",
    "name": "Flak Bombs",
    "cost": 4000,
    "heroId": "sniper",
    "heroIds": [
      "sniper"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/flak-bombs.webp",
    "pickRate": "18%",
    "description": "Враги, убитые под действием Shrapnel, взрываются, нанося 50% урона, полученного от способности, всем врагам в радиусе 325, и оглушая их на 1 сек.",
    "affixes": [
      {
        "id": "S073",
        "stat": "урон Shrapnel + длительность оглушения",
        "values": [
          "—",
          "—",
          "+45%",
          "+65%"
        ],
        "why": "Усиливает параметр «урон Shrapnel + длительность оглушения» сувенира Flak Bombs (данные сборки 7041).",
        "stats": [
          {
            "name": "урон Shrapnel",
            "values": [
              "—",
              "—",
              "+45%",
              "+65%"
            ]
          },
          {
            "name": "длительность оглушения",
            "values": [
              "—",
              "—",
              "+1",
              "+1,25"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "flameweavers-spark": {
    "id": "flameweavers-spark",
    "name": "Flameweaver's Spark",
    "cost": 4000,
    "heroId": "oracle",
    "heroIds": [
      "oracle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/pyromancers-flint.webp",
    "pickRate": "24%",
    "description": "Каждый раз, когда герой применяет другую свою способность, он также применяет Purifying Flames с эффективностью 90%.",
    "affixes": [
      {
        "id": "S074",
        "stat": "эффективность Purifying Flames",
        "values": [
          "—",
          "+20%",
          "+30%",
          "+40%"
        ],
        "why": "Усиливает параметр «эффективность Purifying Flames» сувенира Flameweaver's Spark (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность Purifying Flames",
            "values": [
              "—",
              "+20%",
              "+30%",
              "+40%"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "flux-capacitor": {
    "id": "flux-capacitor",
    "name": "Flux Capacitor",
    "cost": 4000,
    "heroId": "arc_warden",
    "heroIds": [
      "arc_warden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/flux-repulsor.webp",
    "pickRate": "17%",
    "description": "Flux наносит урон, умноженный на 2, всем врагам в зоне отталкивания. Радиус отталкивания Flux увеличивается на 75.",
    "affixes": [
      {
        "id": "S076",
        "stat": "множитель урона + доп. радиус отталкивания",
        "values": [
          "—",
          "+0,5",
          "+1",
          "+1,5"
        ],
        "why": "Усиливает параметр «множитель урона + доп. радиус отталкивания» сувенира Flux Capacitor (данные сборки 7041).",
        "stats": [
          {
            "name": "множитель урона",
            "values": [
              "—",
              "+0,5",
              "+1",
              "+1,5"
            ]
          },
          {
            "name": "доп. радиус отталкивания",
            "values": [
              "—",
              "+40",
              "+80",
              "+120"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "frenzied-whistle": {
    "id": "frenzied-whistle",
    "name": "Frenzied Whistle",
    "cost": 4000,
    "heroId": "spirit_breaker",
    "heroIds": [
      "spirit_breaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/frenzied-whistle.webp",
    "pickRate": "34%",
    "description": "Достигнув цели, Charge of Darkness автоматически применяется повторно на случайного подходящего врага не ближе 2000 (или на самого дальнего, если таких нет), пока у героя хватает маны. Каждое повторное применение стоит столько же маны, сколько Charge of Darkness; максимум дополнительных рывков — 2. Каждый дополнительный рывок увеличивает скорость передвижения героя на 25 до конца цепочки.",
    "affixes": [
      {
        "id": "S077",
        "stat": "макс. доп. разбегов",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «макс. доп. разбегов» сувенира Frenzied Whistle (данные сборки 7041).",
        "stats": [
          {
            "name": "макс. доп. разбегов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "frogling-bell": {
    "id": "frogling-bell",
    "name": "Frogling Bell",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "crystal_maiden",
      "dazzle",
      "oracle",
      "techies",
      "venomancer"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/froglings.webp",
    "pickRate": "11%",
    "description": "Когда вы применяете заклинание или накладываете положительный эффект на союзника, на 10 сек. появляется лягушонок, который каждые 2 сек. исполняет песню. Каждый новый лягушонок исполняет следующую песню по очереди:",
    "affixes": [
      {
        "id": "S078",
        "stat": "урон Bullbelly Blitz",
        "values": [
          "—",
          "—",
          "+45",
          "+60"
        ],
        "why": "Усиливает параметр «урон Bullbelly Blitz» сувенира Frogling Bell (данные сборки 7041).",
        "stats": [
          {
            "name": "урон Bullbelly Blitz",
            "values": [
              "—",
              "—",
              "+45",
              "+60"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S079",
        "stat": "доп. скорость передвижения + лечение Island Elixir",
        "values": [
          "—",
          "—",
          "+6",
          "+8"
        ],
        "why": "Усиливает параметр «доп. скорость передвижения + лечение Island Elixir» сувенира Frogling Bell (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. скорость передвижения",
            "values": [
              "—",
              "—",
              "+6",
              "+8"
            ]
          },
          {
            "name": "лечение Island Elixir",
            "values": [
              "—",
              "—",
              "+30",
              "+40"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "frostburn-skull": {
    "id": "frostburn-skull",
    "name": "Frostburn Skull",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "bex_bogg",
      "crystal_maiden",
      "dark_seer",
      "invoker",
      "keeper_of_the_light",
      "lina",
      "mirana",
      "muerta",
      "oracle",
      "snapfire",
      "techies",
      "venomancer",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/frostbite-skull.webp",
    "description": "Нанося врагу магический или чистый урон, владелец накладывает на него эффект обморожения на 4 сек. Обморожение наносит 10 базового урона в секунду, а каждый эффект замедляет на 3% и наносит дополнительный магический урон в секунду, равный 10% от интеллекта владельца.",
    "affixes": [
      {
        "id": "S081",
        "stat": "замедление за эффект + длительность эффекта",
        "values": [
          "—",
          "—",
          "+2%",
          "+3%"
        ],
        "why": "Усиливает параметр «замедление за эффект + длительность эффекта» сувенира Frostburn Skull (данные сборки 7041).",
        "stats": [
          {
            "name": "замедление за эффект",
            "values": [
              "—",
              "—",
              "+2%",
              "+3%"
            ]
          },
          {
            "name": "длительность эффекта",
            "values": [
              "—",
              "—",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S082",
        "stat": "урон в секунду + урон от интеллекта",
        "values": [
          "—",
          "—",
          "+7",
          "+10"
        ],
        "why": "Усиливает параметр «урон в секунду + урон от интеллекта» сувенира Frostburn Skull (данные сборки 7041).",
        "stats": [
          {
            "name": "урон в секунду",
            "values": [
              "—",
              "—",
              "+7",
              "+10"
            ]
          },
          {
            "name": "урон от интеллекта",
            "values": [
              "—",
              "—",
              "+2,5%",
              "+5%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "frosty-locket": {
    "id": "frosty-locket",
    "name": "Frosty Locket",
    "cost": 4000,
    "heroId": "crystal_maiden",
    "heroIds": [
      "crystal_maiden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/frosty-locket.webp",
    "pickRate": "18%",
    "description": "Способность Crystal Nova можно применять в любой точке карты. Союзники в области действия получают барьер от Glacial Guard, увеличенный на 65% от урона Crystal Nova.",
    "affixes": [
      {
        "id": "S083",
        "stat": "барьер от урона",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Усиливает параметр «барьер от урона» сувенира Frosty Locket (данные сборки 7041).",
        "stats": [
          {
            "name": "барьер от урона",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "gasters-focusing-lens": {
    "id": "gasters-focusing-lens",
    "name": "Gaster's Focusing Lens",
    "cost": 4000,
    "heroId": "invoker",
    "heroIds": [
      "invoker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/emberfall-gauntlets.webp",
    "pickRate": "23%",
    "description": "Alacrity действует на 3 сек. дольше, а атаки под её действием становятся огненными шарами. Шар поражает цель и летит дальше на расстояние 700, нанося каждому врагу на своём пути 100% урона исходной атаки и поджигая его на 3 сек.: каждую секунду враг получает 20% от урона Sun Strike.",
    "affixes": [
      {
        "id": "S086",
        "stat": "урон от атаки + доп. длительность горения + доп. длительность Alacrity",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «урон от атаки + доп. длительность горения + доп. длительность Alacrity» сувенира Gaster's Focusing Lens (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от атаки",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          },
          {
            "name": "доп. длительность горения",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "доп. длительность Alacrity",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "gleaming-hammer": {
    "id": "gleaming-hammer",
    "name": "Gleaming Hammer",
    "cost": 4000,
    "heroId": "dawnbreaker",
    "heroIds": [
      "dawnbreaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/gleaming-hammer.webp",
    "pickRate": "18%",
    "description": "Способность Solar Guardian можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "S089",
        "stat": "эффективность Solar Guardian",
        "values": [
          "—",
          "—",
          "+20",
          "+40"
        ],
        "why": "Усиливает параметр «эффективность Solar Guardian» сувенира Gleaming Hammer (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность Solar Guardian",
            "values": [
              "—",
              "—",
              "+20",
              "+40"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "gorgons-gem": {
    "id": "gorgons-gem",
    "name": "Gorgon's Gem",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "crystal_maiden",
      "dazzle",
      "hoodwink",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "lina",
      "muerta",
      "oracle",
      "techies",
      "venomancer"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/gorgons-gem.webp",
    "pickRate": "10%",
    "description": "100% вашей базовой силы превращается в интеллект. Мана становится барьером от любого урона. Заклинания восстанавливают ману в размере 15% от нанесённого ими урона.",
    "affixes": [
      {
        "id": "S090",
        "stat": "похищение маны",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Усиливает параметр «похищение маны» сувенира Gorgon's Gem (данные сборки 7041).",
        "stats": [
          {
            "name": "похищение маны",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "grand-magus-staff": {
    "id": "grand-magus-staff",
    "name": "Grand Magus Staff",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "crystal_maiden",
      "invoker",
      "oracle",
      "snapfire"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/curiosity.webp",
    "description": "Каждый раз, когда владелец или союзное существо в радиусе 800 применяет способность, владелец получает 1 ед. любознательности на 10 сек. Убийство капитана способностью навсегда даёт 1 ед. любознательности.",
    "affixes": [
      {
        "id": "S091",
        "stat": "длительность положительных и негативных эффектов за любопытство + бонус к области действия за любопытство",
        "values": [
          "—",
          "—",
          "+0,4%",
          "+0,5%"
        ],
        "why": "Усиливает параметр «длительность положительных и негативных эффектов за любопытство + бонус к области действия за любопытство» сувенира Grand Magus Staff (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность положительных и негативных эффектов за любопытство",
            "values": [
              "—",
              "—",
              "+0,4%",
              "+0,5%"
            ]
          },
          {
            "name": "бонус к области действия за любопытство",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S092",
        "stat": "любопытство за применение + постоянное любопытство за убийство капитана",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "why": "Усиливает параметр «любопытство за применение + постоянное любопытство за убийство капитана» сувенира Grand Magus Staff (данные сборки 7041).",
        "stats": [
          {
            "name": "любопытство за применение",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          },
          {
            "name": "постоянное любопытство за убийство капитана",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "gravediggers-cloak": {
    "id": "gravediggers-cloak",
    "name": "Gravedigger's Cloak",
    "cost": 4000,
    "heroId": "dazzle",
    "heroIds": [
      "dazzle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/gravediggers-cloak.webp",
    "pickRate": "17%",
    "description": "Существо под действием Shallow Grave восстанавливает 1% от максимального запаса здоровья за каждого убитого им врага.",
    "affixes": [
      {
        "id": "S093",
        "stat": "лечение от макс. здоровья за убийство",
        "values": [
          "—",
          "—",
          "+0,5%",
          "+1%"
        ],
        "why": "Усиливает параметр «лечение от макс. здоровья за убийство» сувенира Gravedigger's Cloak (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение от макс. здоровья за убийство",
            "values": [
              "—",
              "—",
              "+0,5%",
              "+1%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "heavy-dice": {
    "id": "heavy-dice",
    "name": "Heavy Dice",
    "cost": 4000,
    "heroId": "spirit_breaker",
    "heroIds": [
      "spirit_breaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/heavy-dice.webp",
    "pickRate": "26%",
    "description": "Greater Bash лечит героя на 65% от нанесённого урона.",
    "affixes": [
      {
        "id": "S096",
        "stat": "шанс повторного оглушающего удара + вампиризм оглушающего удара",
        "values": [
          "—",
          "—",
          "+15%",
          "+20%"
        ],
        "why": "Усиливает параметр «шанс повторного оглушающего удара + вампиризм оглушающего удара» сувенира Heavy Dice (данные сборки 7041).",
        "stats": [
          {
            "name": "шанс повторного оглушающего удара",
            "values": [
              "—",
              "—",
              "+15%",
              "+20%"
            ]
          },
          {
            "name": "вампиризм оглушающего удара",
            "values": [
              "—",
              "—",
              "+10%",
              "+20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "hexbloom-orchid": {
    "id": "hexbloom-orchid",
    "name": "Hexbloom Orchid",
    "cost": 4000,
    "heroId": "dazzle",
    "heroIds": [
      "dazzle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/hexbloom-orchid.webp",
    "pickRate": "20%",
    "description": "Атаки по существу под действием Poison Touch с вероятностью 25% наносят ещё 100 физического урона, повторно накладывают на цель Weave и распространяют Poison Touch на всех врагов в радиусе 450.",
    "affixes": [
      {
        "id": "S097",
        "stat": "шанс срабатывания",
        "values": [
          "—",
          "—",
          "+20%",
          "+25%"
        ],
        "why": "Усиливает параметр «шанс срабатывания» сувенира Hexbloom Orchid (данные сборки 7041).",
        "stats": [
          {
            "name": "шанс срабатывания",
            "values": [
              "—",
              "—",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "imperators-regalia": {
    "id": "imperators-regalia",
    "name": "Imperator's Regalia",
    "cost": 4000,
    "heroId": "spirit_breaker",
    "heroIds": [
      "spirit_breaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/imperators-regalia.webp",
    "pickRate": "27%",
    "description": "Под действием Bulldoze герой оставляет за собой духовного клона на каждые 480 пройденного расстояния. Когда враг впервые подходит к клону ближе чем на 190, клон применяет Greater Bash с эффективностью 65% ко всем врагам в радиусе 500 и исчезает. Клоны существуют до 40 сек.",
    "affixes": [
      {
        "id": "S099",
        "stat": "эффективность оглушающего удара",
        "values": [
          "—",
          "—",
          "+18%",
          "+24%"
        ],
        "why": "Усиливает параметр «эффективность оглушающего удара» сувенира Imperator's Regalia (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность оглушающего удара",
            "values": [
              "—",
              "—",
              "+18%",
              "+24%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "ishkafels-kaleidoscope": {
    "id": "ishkafels-kaleidoscope",
    "name": "Ishkafel's Kaleidoscope",
    "cost": 4000,
    "heroId": "dark_seer",
    "heroIds": [
      "dark_seer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/ishkafels-kaleidoscope.webp",
    "pickRate": "18%",
    "description": "Ion Shell можно применять на землю: в указанном месте появляется Ion Shell, который действует 50% от обычной длительности. Применять способность на врагов больше нельзя. Враги внутри любого Ion Shell владельца замедляются на 20%.",
    "affixes": [
      {
        "id": "S100",
        "stat": "замедление передвижения",
        "values": [
          "—",
          "—",
          "+10%",
          "+20%"
        ],
        "why": "Усиливает параметр «замедление передвижения» сувенира Ishkafel's Kaleidoscope (данные сборки 7041).",
        "stats": [
          {
            "name": "замедление передвижения",
            "values": [
              "—",
              "—",
              "+10%",
              "+20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "keen-beacon": {
    "id": "keen-beacon",
    "name": "Keen Beacon",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "bex_bogg",
      "gyrocopter",
      "hoodwink",
      "keeper_of_the_light",
      "lina",
      "techies",
      "timbersaw",
      "venomancer"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/deploy-turrets.webp",
    "pickRate": "11%",
    "description": "Каждые 3 применённых заклинаний рядом с владельцем сбрасываются турели — по 2 за раз. Сброс наносит 50 магического урона врагам в радиусе 250 и отбрасывает их.",
    "affixes": [
      {
        "id": "S103",
        "stat": "турелей + время жизни турели",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «турелей + время жизни турели» сувенира Keen Beacon (данные сборки 7041).",
        "stats": [
          {
            "name": "турелей",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "время жизни турели",
            "values": [
              "—",
              "—",
              "+5",
              "+6"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S104",
        "stat": "урон от ракет + интервал ракет",
        "values": [
          "—",
          "—",
          "+45",
          "+60"
        ],
        "why": "Усиливает параметр «урон от ракет + интервал ракет» сувенира Keen Beacon (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от ракет",
            "values": [
              "—",
              "—",
              "+45",
              "+60"
            ]
          },
          {
            "name": "интервал ракет",
            "values": [
              "—",
              "—",
              "+12",
              "+15"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "kings-pincer": {
    "id": "kings-pincer",
    "name": "King's Pincer",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "mirana",
      "spirit_breaker",
      "void_spirit",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/caustic-finale.webp",
    "description": "Накладывая на врага отрицательный эффект, владелец впрыскивает ему яд на 6 сек. Отравленные враги взрываются после смерти, нанося врагам в радиусе 400 магический урон, равный 50 + 20% от суммы атрибутов владельца.",
    "affixes": [
      {
        "id": "S105",
        "stat": "урон от атрибутов",
        "values": [
          "—",
          "—",
          "+5%",
          "+10%"
        ],
        "why": "Усиливает параметр «урон от атрибутов» сувенира King's Pincer (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от атрибутов",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S106",
        "stat": "радиус взрыва",
        "values": [
          "—",
          "—",
          "+100",
          "+150"
        ],
        "why": "Усиливает параметр «радиус взрыва» сувенира King's Pincer (данные сборки 7041).",
        "stats": [
          {
            "name": "радиус взрыва",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "kraws-old-faithful": {
    "id": "kraws-old-faithful",
    "name": "Kraw's Old Faithful",
    "cost": 4000,
    "heroId": "kez",
    "heroIds": [
      "kez"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/kraws-old-faithful.webp",
    "pickRate": "14%",
    "description": "Способность Raptor Dance можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "S107",
        "stat": "вампиризм Grappling Claw + радиус Raptor Dance",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «вампиризм Grappling Claw + радиус Raptor Dance» сувенира Kraw's Old Faithful (данные сборки 7041).",
        "stats": [
          {
            "name": "вампиризм Grappling Claw",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          },
          {
            "name": "радиус Raptor Dance",
            "values": [
              "—",
              "—",
              "+25",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "legion-standard": {
    "id": "legion-standard",
    "name": "Legion Standard",
    "cost": 4000,
    "heroId": "mars",
    "heroIds": [
      "mars"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/legion-standard.webp",
    "pickRate": "21%",
    "description": "Пока Bulwark включён, неуязвимые солдаты передвигаются строем вместе с героем. Количество солдат: 4. При каждом включении Bulwark строй меняется по кругу: шеренга по бокам от героя, каре вокруг него и клин позади. Строй меняется и тогда, когда герой применяет Spear of Mars или God's Rebuke при включённом Bulwark. Раз в секунду каждый солдат атакует всех врагов перед собой атакой героя с +75 к урону, отбрасывая их на 325 ед. и замедляя на 30% на 1 сек. За одну атаку врага бьёт только один солдат. Атаки солдат не бывают критическими, не наносят прорубающего урона, не дают вампиризма и не вызывают эффектов при попадании.",
    "affixes": [
      {
        "id": "S108",
        "stat": "доп. урон солдата",
        "values": [
          "—",
          "—",
          "+75",
          "+100"
        ],
        "why": "Усиливает параметр «доп. урон солдата» сувенира Legion Standard (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. урон солдата",
            "values": [
              "—",
              "—",
              "+75",
              "+100"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "lifeline-chain": {
    "id": "lifeline-chain",
    "name": "Lifeline Chain",
    "cost": 4000,
    "heroId": "timbersaw",
    "heroIds": [
      "timbersaw"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/lifeline-chain.webp",
    "pickRate": "11%",
    "description": "Применение Timber Chain даёт герою барьер на 13 сек., который поглощает урон, равный 125% от урона Timber Chain. Кроме того, Timber Chain можно применять на союзных героев — они тоже получают этот барьер.",
    "affixes": [
      {
        "id": "S109",
        "stat": "сила барьера + длительность барьера",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Усиливает параметр «сила барьера + длительность барьера» сувенира Lifeline Chain (данные сборки 7041).",
        "stats": [
          {
            "name": "сила барьера",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          },
          {
            "name": "длительность барьера",
            "values": [
              "—",
              "—",
              "+3",
              "+5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "lightning-generals-hat": {
    "id": "lightning-generals-hat",
    "name": "Lightning General's Hat",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "dazzle",
      "gyrocopter",
      "invoker",
      "lina",
      "muerta",
      "void_spirit",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/overload.webp",
    "description": "После применения способности несколько следующих атак владельца наносят урон в радиусе 300, равный 10% от его максимального запаса маны. Число усиленных атак: 3.",
    "affixes": [
      {
        "id": "S110",
        "stat": "урон от макс. маны",
        "values": [
          "—",
          "—",
          "+8%",
          "+10%"
        ],
        "why": "Усиливает параметр «урон от макс. маны» сувенира Lightning General's Hat (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от макс. маны",
            "values": [
              "—",
              "—",
              "+8%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S111",
        "stat": "радиус + атак",
        "values": [
          "—",
          "—",
          "+70",
          "+100"
        ],
        "why": "Усиливает параметр «радиус + атак» сувенира Lightning General's Hat (данные сборки 7041).",
        "stats": [
          {
            "name": "радиус",
            "values": [
              "—",
              "—",
              "+70",
              "+100"
            ]
          },
          {
            "name": "атак",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "loomkeepers-chausses": {
    "id": "loomkeepers-chausses",
    "name": "Loomkeeper's Chausses",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/shukuchi.webp",
    "description": "Нажмите клавишу нейтрального предмета, чтобы получить максимальную скорость передвижения и стать невидимым на 4 сек. Проходя сквозь существ, вы наносите 150 магического урона каждому задетому врагу. Перезарядка: 9 сек.",
    "affixes": [
      {
        "id": "S112",
        "stat": "урон",
        "values": [
          "—",
          "—",
          "+150",
          "+300"
        ],
        "why": "Усиливает параметр «урон» сувенира Loomkeeper's Chausses (данные сборки 7041).",
        "stats": [
          {
            "name": "урон",
            "values": [
              "—",
              "—",
              "+150",
              "+300"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S113",
        "stat": "длительность",
        "values": [
          "—",
          "—",
          "+1,5",
          "+2"
        ],
        "why": "Усиливает параметр «длительность» сувенира Loomkeeper's Chausses (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "medic-spring": {
    "id": "medic-spring",
    "name": "Medic Spring",
    "cost": 4000,
    "heroId": "techies",
    "heroIds": [
      "techies"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/medic-spring.webp",
    "pickRate": "14%",
    "description": "Увеличивает дальность применения Blast Off! на 400 и даёт подспособность, позволяющую прыгнуть раньше.",
    "affixes": [
      {
        "id": "S114",
        "stat": "лечение + доп. дальность Blast Off!",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Усиливает параметр «лечение + доп. дальность Blast Off!» сувенира Medic Spring (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          },
          {
            "name": "доп. дальность Blast Off!",
            "values": [
              "—",
              "—",
              "+200",
              "+400"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "miasma-fang": {
    "id": "miasma-fang",
    "name": "Miasma Fang",
    "cost": 4000,
    "heroId": "venomancer",
    "heroIds": [
      "venomancer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/miasma-fang.webp",
    "pickRate": "22%",
    "description": "Раз в 5 сек., когда погибает враг под действием Venomous Gale, от места его смерти расходится кольцо Poison Nova радиусом 500. Задетые им враги каждую секунду получают магический урон, равный периодическому урону Venomous Gale, и теряют 15% сопротивления магии на 7 сек.",
    "affixes": [
      {
        "id": "S115",
        "stat": "снижение сопротивления магии + перезарядка",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Усиливает параметр «снижение сопротивления магии + перезарядка» сувенира Miasma Fang (данные сборки 7041).",
        "stats": [
          {
            "name": "снижение сопротивления магии",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−20%",
              "−30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "miniature-igloo": {
    "id": "miniature-igloo",
    "name": "Miniature Igloo",
    "cost": 4000,
    "heroId": "crystal_maiden",
    "heroIds": [
      "crystal_maiden"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/miniature-igloo.webp",
    "pickRate": "19%",
    "description": "Frostbite действует на 1 сек. дольше, и его можно применять на союзников. При применении на союзника Frostbite восстанавливает ему здоровье в размере 100% от своего урона. Враги, атакующие такую цель, сами попадают под действие Frostbite на 50% от его длительности.",
    "affixes": [
      {
        "id": "S116",
        "stat": "доп. длительность + лечение + длительность ответного Frostbite",
        "values": [
          "—",
          "—",
          "+0,5",
          "+1"
        ],
        "why": "Усиливает параметр «доп. длительность + лечение + длительность ответного Frostbite» сувенира Miniature Igloo (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. длительность",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          },
          {
            "name": "лечение",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          },
          {
            "name": "длительность ответного Frostbite",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "moonlit-fletching": {
    "id": "moonlit-fletching",
    "name": "Moonlit Fletching",
    "cost": 4000,
    "heroId": "mirana",
    "heroIds": [
      "mirana"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/moonlit-fletching.webp",
    "pickRate": "14%",
    "description": "Убийство капитана или босса с помощью Sacred Arrow навсегда увеличивает урон Sacred Arrow на 4%.",
    "affixes": [
      {
        "id": "S117",
        "stat": "доп. урон за убийство",
        "values": [
          "—",
          "—",
          "+2%",
          "+3%"
        ],
        "why": "Усиливает параметр «доп. урон за убийство» сувенира Moonlit Fletching (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. урон за убийство",
            "values": [
              "—",
              "—",
              "+2%",
              "+3%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "moonstrider-saddle": {
    "id": "moonstrider-saddle",
    "name": "Moonstrider Saddle",
    "cost": 4000,
    "heroId": "mirana",
    "heroIds": [
      "mirana"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/moonstrider-saddle.webp",
    "pickRate": "18%",
    "description": "Во время Leap героиня невосприимчива к отрицательным эффектам и урону. При приземлении союзники в радиусе 300 тоже получают бонусы Leap, а сама героиня и эти союзники на время действия бонусов Leap получают Moonlight Shadow и 20% к сопротивлению магии. Задержка перед невидимостью Moonlight Shadow — 1 сек.",
    "affixes": [
      {
        "id": "S118",
        "stat": "доп. сопротивление магии",
        "values": [
          "—",
          "—",
          "+8%",
          "+12%"
        ],
        "why": "Усиливает параметр «доп. сопротивление магии» сувенира Moonstrider Saddle (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. сопротивление магии",
            "values": [
              "—",
              "—",
              "+8%",
              "+12%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "napalm-array": {
    "id": "napalm-array",
    "name": "Napalm Array",
    "cost": 4000,
    "heroId": "gyrocopter",
    "heroIds": [
      "gyrocopter"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/napalm-array.webp",
    "pickRate": "21%",
    "description": "Каждый выстрел из первых атак Flak Cannon оставляет на своём пути огненный след на 4 сек. Каждые 0.5 сек. след наносит врагам в нём урон, равный 40% от урона от атак героя. Число напалмовых атак: 1.",
    "affixes": [
      {
        "id": "S119",
        "stat": "урон от горения + длительность следа + атак с напалмом",
        "values": [
          "—",
          "—",
          "+20%",
          "+40%"
        ],
        "why": "Усиливает параметр «урон от горения + длительность следа + атак с напалмом» сувенира Napalm Array (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от горения",
            "values": [
              "—",
              "—",
              "+20%",
              "+40%"
            ]
          },
          {
            "name": "длительность следа",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "атак с напалмом",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "nesting-urn": {
    "id": "nesting-urn",
    "name": "Nesting Urn",
    "cost": 4000,
    "heroId": "venomancer",
    "heroIds": [
      "venomancer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/nesting-urn.webp",
    "pickRate": "20%",
    "description": "При применении Plague Ward ваши другие чумные тотемы в радиусе 200 сливаются в один большой тотем с обновлённым временем жизни. Его максимальный запас здоровья составляет 85%, а урон — 85% от суммарных показателей поглощённых тотемов.",
    "affixes": [
      {
        "id": "S120",
        "stat": "суммарное здоровье + суммарный урон",
        "values": [
          "—",
          "—",
          "+2%",
          "+4%"
        ],
        "why": "Усиливает параметр «суммарное здоровье + суммарный урон» сувенира Nesting Urn (данные сборки 7041).",
        "stats": [
          {
            "name": "суммарное здоровье",
            "values": [
              "—",
              "—",
              "+2%",
              "+4%"
            ]
          },
          {
            "name": "суммарный урон",
            "values": [
              "—",
              "—",
              "+2%",
              "+4%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "nishai-totem": {
    "id": "nishai-totem",
    "name": "Nishai Totem",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "dawnbreaker",
      "timbersaw",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/nishai-totem.webp",
    "pickRate": "14%",
    "description": "Применение способности оглушает врагов в радиусе 350 на 1.1 сек. и наносит им 90 урона. Враги, убитые способностями владельца, отлетают прочь: их тела наносят всем врагам на своём пути магический урон, равный 100 + 50% от силы владельца, и оглушают их на 1.1 сек.",
    "affixes": [
      {
        "id": "S123",
        "stat": "длительность оглушения + урон при оглушении",
        "values": [
          "—",
          "—",
          "+0,2",
          "+0,3"
        ],
        "why": "Усиливает параметр «длительность оглушения + урон при оглушении» сувенира Nishai Totem (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность оглушения",
            "values": [
              "—",
              "—",
              "+0,2",
              "+0,3"
            ]
          },
          {
            "name": "урон при оглушении",
            "values": [
              "—",
              "—",
              "+70",
              "+90"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S124",
        "stat": "урон отбрасывания + урон отбрасывания от силы",
        "values": [
          "—",
          "—",
          "+75",
          "+100"
        ],
        "why": "Усиливает параметр «урон отбрасывания + урон отбрасывания от силы» сувенира Nishai Totem (данные сборки 7041).",
        "stats": [
          {
            "name": "урон отбрасывания",
            "values": [
              "—",
              "—",
              "+75",
              "+100"
            ]
          },
          {
            "name": "урон отбрасывания от силы",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "nothl-sigil": {
    "id": "nothl-sigil",
    "name": "Nothl Sigil",
    "cost": 4000,
    "heroId": "dazzle",
    "heroIds": [
      "dazzle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/nothl-sigil.webp",
    "pickRate": "14%",
    "description": "Способность Nothl Projection можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S125",
        "stat": "скорость атаки души + вампиризм души",
        "values": [
          "—",
          "—",
          "+25",
          "+30"
        ],
        "why": "Усиливает параметр «скорость атаки души + вампиризм души» сувенира Nothl Sigil (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость атаки души",
            "values": [
              "—",
              "—",
              "+25",
              "+30"
            ]
          },
          {
            "name": "вампиризм души",
            "values": [
              "—",
              "—",
              "+9%",
              "+12%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "old-pebble": {
    "id": "old-pebble",
    "name": "Old Pebble",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "axe",
      "dawnbreaker",
      "gyrocopter",
      "hoodwink",
      "kez",
      "kunkka",
      "legion_commander",
      "marci",
      "mars",
      "mirana",
      "spirit_breaker",
      "timbersaw",
      "troll_warlord",
      "ursa",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/old-pebble.webp",
    "description": "При получении сувенира и после каждого пройденного боевого раунда владелец увеличивается в размерах на 7% и навсегда получает 1 к броне, 20 к базовому урону от атак и 4 к скорости передвижения, но теряет 5% скорости атаки.",
    "affixes": [
      {
        "id": "S128",
        "stat": "броня за рост + скорость передвижения за рост",
        "values": [
          "—",
          "—",
          "+0,75",
          "+1"
        ],
        "why": "Усиливает параметр «броня за рост + скорость передвижения за рост» сувенира Old Pebble (данные сборки 7041).",
        "stats": [
          {
            "name": "броня за рост",
            "values": [
              "—",
              "—",
              "+0,75",
              "+1"
            ]
          },
          {
            "name": "скорость передвижения за рост",
            "values": [
              "—",
              "—",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S129",
        "stat": "базовый урон за рост",
        "values": [
          "—",
          "—",
          "+15",
          "+20"
        ],
        "why": "Усиливает параметр «базовый урон за рост» сувенира Old Pebble (данные сборки 7041).",
        "stats": [
          {
            "name": "базовый урон за рост",
            "values": [
              "—",
              "—",
              "+15",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "oyo-malt-draught": {
    "id": "oyo-malt-draught",
    "name": "Oyo Malt Draught",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "bex_bogg",
      "dark_seer",
      "dawnbreaker",
      "kez",
      "kunkka",
      "largo",
      "legion_commander",
      "marci",
      "mars",
      "snapfire",
      "spirit_breaker",
      "timbersaw",
      "troll_warlord",
      "ursa",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/oyo-malt-draught.webp",
    "description": "+20% к сопротивлению эффектам.",
    "affixes": [
      {
        "id": "S132",
        "stat": "порог здоровья + доп. сопротивление эффектам",
        "values": [
          "—",
          "—",
          "+8%",
          "+10%"
        ],
        "why": "Усиливает параметр «порог здоровья + доп. сопротивление эффектам» сувенира Oyo Malt Draught (данные сборки 7041).",
        "stats": [
          {
            "name": "порог здоровья",
            "values": [
              "—",
              "—",
              "+8%",
              "+10%"
            ]
          },
          {
            "name": "доп. сопротивление эффектам",
            "values": [
              "—",
              "—",
              "+15%",
              "+20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S133",
        "stat": "восстановление от макс. здоровья + скорость передвижения",
        "values": [
          "—",
          "—",
          "+1,5%",
          "+2%"
        ],
        "why": "Усиливает параметр «восстановление от макс. здоровья + скорость передвижения» сувенира Oyo Malt Draught (данные сборки 7041).",
        "stats": [
          {
            "name": "восстановление от макс. здоровья",
            "values": [
              "—",
              "—",
              "+1,5%",
              "+2%"
            ]
          },
          {
            "name": "скорость передвижения",
            "values": [
              "—",
              "—",
              "+15%",
              "+20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "paragons-hammer": {
    "id": "paragons-hammer",
    "name": "Paragon's Hammer",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "dazzle",
      "mirana",
      "troll_warlord"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/healing-hammer.webp",
    "description": "Ваши атаки по врагам наносят 20% от вашего урона атаки в виде доп. чистого урона и дают стак рвения. Пока у вас есть рвение, можно атаковать союзников, чтобы потратить стак и вылечить их на 75% от вашего урона атаки.",
    "affixes": [
      {
        "id": "S134",
        "stat": "лечение от урона атаки",
        "values": [
          "—",
          "—",
          "+50%",
          "+75%"
        ],
        "why": "Усиливает параметр «лечение от урона атаки» сувенира Paragon's Hammer (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение от урона атаки",
            "values": [
              "—",
              "—",
              "+50%",
              "+75%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S135",
        "stat": "чистый урон от урона атаки",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Усиливает параметр «чистый урон от урона атаки» сувенира Paragon's Hammer (данные сборки 7041).",
        "stats": [
          {
            "name": "чистый урон от урона атаки",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "planeshifting-gauntlets": {
    "id": "planeshifting-gauntlets",
    "name": "Planeshifting Gauntlets",
    "cost": 4000,
    "heroId": "spirit_breaker",
    "heroIds": [
      "spirit_breaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/planeshifting-gauntlets.webp",
    "pickRate": "18%",
    "description": "Способность Nether Strike можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S138",
        "stat": "длительность бесплотности + скорость атаки + скорость передвижения",
        "values": [
          "—",
          "—",
          "+0,5",
          "+1"
        ],
        "why": "Усиливает параметр «длительность бесплотности + скорость атаки + скорость передвижения» сувенира Planeshifting Gauntlets (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность бесплотности",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          },
          {
            "name": "скорость атаки",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          },
          {
            "name": "скорость передвижения",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "pocket-mirror": {
    "id": "pocket-mirror",
    "name": "Pocket Mirror",
    "cost": 4000,
    "heroId": "dark_seer",
    "heroIds": [
      "dark_seer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/pocket-mirror.webp",
    "pickRate": "25%",
    "description": "Способность Wall of Replica можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S139",
        "stat": "время жизни иллюзии",
        "values": [
          "—",
          "—",
          "+4",
          "+6"
        ],
        "why": "Усиливает параметр «время жизни иллюзии» сувенира Pocket Mirror (данные сборки 7041).",
        "stats": [
          {
            "name": "время жизни иллюзии",
            "values": [
              "—",
              "—",
              "+4",
              "+6"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "porters-gauntlets": {
    "id": "porters-gauntlets",
    "name": "Porter's Gauntlets",
    "cost": 4000,
    "heroId": "marci",
    "heroIds": [
      "marci"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/porters-gauntlets.webp",
    "description": "Dispose хватает всех существ в радиусе 250 от цели и держит их над головой до 4 сек. Пока герой их держит, Dispose заменяется способностью Throw, которая швыряет всех удерживаемых существ в точку на расстоянии броска Dispose плюс 600. Враги в зоне приземления получают урон Dispose плюс 20 за каждого брошенного врага, а также замедление Dispose.",
    "affixes": [
      {
        "id": "S140",
        "stat": "радиус захвата + доп. дальность броска + урон за брошенного врага",
        "values": [
          "—",
          "—",
          "+100",
          "+150"
        ],
        "why": "Усиливает параметр «радиус захвата + доп. дальность броска + урон за брошенного врага» сувенира Porter's Gauntlets (данные сборки 7041).",
        "stats": [
          {
            "name": "радиус захвата",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          },
          {
            "name": "доп. дальность броска",
            "values": [
              "—",
              "—",
              "+200",
              "+300"
            ]
          },
          {
            "name": "урон за брошенного врага",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "prayer-beads": {
    "id": "prayer-beads",
    "name": "Prayer Beads",
    "cost": 4000,
    "heroId": "keeper_of_the_light",
    "heroIds": [
      "keeper_of_the_light"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/prayer-beads.webp",
    "pickRate": "25%",
    "description": "Chakra Magic действует на дополнительных героев (1).",
    "affixes": [
      {
        "id": "S141",
        "stat": "доп. героев",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. героев» сувенира Prayer Beads (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. героев",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "pulsar-explosion": {
    "id": "pulsar-explosion",
    "name": "Pulsar Explosion",
    "cost": 4000,
    "heroId": "dawnbreaker",
    "heroIds": [
      "dawnbreaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/pulsar-explosion.webp",
    "pickRate": "20%",
    "description": "Способность Solar Guardian можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S142",
        "stat": "молотов + время удержания Break of Dawn",
        "values": [
          "—",
          "—",
          "+2",
          "+4"
        ],
        "why": "Усиливает параметр «молотов + время удержания Break of Dawn» сувенира Pulsar Explosion (данные сборки 7041).",
        "stats": [
          {
            "name": "молотов",
            "values": [
              "—",
              "—",
              "+2",
              "+4"
            ]
          },
          {
            "name": "время удержания Break of Dawn",
            "values": [
              "—",
              "—",
              "+4",
              "+6"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "quantum-knuckles": {
    "id": "quantum-knuckles",
    "name": "Quantum Knuckles",
    "cost": 4000,
    "heroId": "dark_seer",
    "heroIds": [
      "dark_seer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/quantum-knuckles.webp",
    "pickRate": "16%",
    "description": "Каждый враг, притянутый Vacuum, даёт владельцу 4 к интеллекту на 15 сек. Пока эффект действует, атаки владельца наносят 40% прорубающего урона в области размером 125% от радиуса Vacuum.",
    "affixes": [
      {
        "id": "S144",
        "stat": "интеллект за врага + прорубающий урон",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «интеллект за врага + прорубающий урон» сувенира Quantum Knuckles (данные сборки 7041).",
        "stats": [
          {
            "name": "интеллект за врага",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "прорубающий урон",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "raging-rotor": {
    "id": "raging-rotor",
    "name": "Raging Rotor",
    "cost": 4000,
    "heroId": "axe",
    "heroIds": [
      "axe"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/raging-rotor.webp",
    "pickRate": "33%",
    "description": "Counter Helix можно активировать за 60 маны. Если активировать её нужное число раз (5) за 2 сек., герой впадает в неистовство: он взлетает и в течение 3 сек. автоматически применяет Counter Helix каждые 0.25 сек.",
    "affixes": [
      {
        "id": "S146",
        "stat": "длительность неистовства",
        "values": [
          "—",
          "—",
          "+1",
          "+1,5"
        ],
        "why": "Усиливает параметр «длительность неистовства» сувенира Raging Rotor (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность неистовства",
            "values": [
              "—",
              "—",
              "+1",
              "+1,5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rampage-paws": {
    "id": "rampage-paws",
    "name": "Rampage Paws",
    "cost": 4000,
    "heroId": "ursa",
    "heroIds": [
      "ursa"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/rampage-paws.webp",
    "pickRate": "22%",
    "description": "Способность Enrage можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S147",
        "stat": "перезарядка",
        "values": [
          "—",
          "—",
          "−16%",
          "−24%"
        ],
        "why": "Усиливает параметр «перезарядка» сувенира Rampage Paws (данные сборки 7041).",
        "stats": [
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−16%",
              "−24%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "resonant-uchigatana": {
    "id": "resonant-uchigatana",
    "name": "Resonant Uchigatana",
    "cost": 4000,
    "heroId": "kez",
    "heroIds": [
      "kez"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/resonant-uchigatana.webp",
    "pickRate": "17%",
    "description": "Ширина Echo Slash увеличивается на 10. Через половину интервала после каждого удара Echo Slash следует эхо-удар в обратном направлении из начальной точки героя.",
    "affixes": [
      {
        "id": "S149",
        "stat": "доп. ширина",
        "values": [
          "—",
          "—",
          "+5",
          "+10"
        ],
        "why": "Усиливает параметр «доп. ширина» сувенира Resonant Uchigatana (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. ширина",
            "values": [
              "—",
              "—",
              "+5",
              "+10"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "reverberating-gloves": {
    "id": "reverberating-gloves",
    "name": "Reverberating Gloves",
    "cost": 4000,
    "heroId": "void_spirit",
    "heroIds": [
      "void_spirit"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/reverberating-gloves.webp",
    "pickRate": "22%",
    "description": "Пока действует барьер Resonant Pulse, скорость атаки героя увеличивается на величину, равную 50% от полной прочности барьера, даже если барьер получает урон.",
    "affixes": [
      {
        "id": "S152",
        "stat": "скорость атаки от барьера",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Усиливает параметр «скорость атаки от барьера» сувенира Reverberating Gloves (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость атаки от барьера",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rift-aid-kit": {
    "id": "rift-aid-kit",
    "name": "Rift Aid Kit",
    "cost": 4000,
    "heroId": "void_spirit",
    "heroIds": [
      "void_spirit"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/rift-aid-kit.webp",
    "pickRate": "11%",
    "description": "Увеличивает длительность фазы Dissimilate до 1.5 сек.",
    "affixes": [
      {
        "id": "S153",
        "stat": "лечение от урона Dissimilate",
        "values": [
          "—",
          "—",
          "+40%",
          "+60%"
        ],
        "why": "Усиливает параметр «лечение от урона Dissimilate» сувенира Rift Aid Kit (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение от урона Dissimilate",
            "values": [
              "—",
              "—",
              "+40%",
              "+60%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rigwarls-backplate": {
    "id": "rigwarls-backplate",
    "name": "Rigwarl's Backplate",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "dawnbreaker",
      "kunkka",
      "legion_commander",
      "mars",
      "spirit_breaker"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bristleback.webp",
    "description": "Владелец получает на 10% меньше урона с боков и на 25% меньше урона со спины.",
    "affixes": [
      {
        "id": "S154",
        "stat": "снижение урона сбоку + снижение урона сзади",
        "values": [
          "—",
          "—",
          "+3%",
          "+5%"
        ],
        "why": "Усиливает параметр «снижение урона сбоку + снижение урона сзади» сувенира Rigwarl's Backplate (данные сборки 7041).",
        "stats": [
          {
            "name": "снижение урона сбоку",
            "values": [
              "—",
              "—",
              "+3%",
              "+5%"
            ]
          },
          {
            "name": "снижение урона сзади",
            "values": [
              "—",
              "—",
              "+5%",
              "+10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S155",
        "stat": "урон игл + урон игл за эффект",
        "values": [
          "—",
          "—",
          "+30",
          "+40"
        ],
        "why": "Усиливает параметр «урон игл + урон игл за эффект» сувенира Rigwarl's Backplate (данные сборки 7041).",
        "stats": [
          {
            "name": "урон игл",
            "values": [
              "—",
              "—",
              "+30",
              "+40"
            ]
          },
          {
            "name": "урон игл за эффект",
            "values": [
              "—",
              "—",
              "+12",
              "+15"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rizzraks-saw": {
    "id": "rizzraks-saw",
    "name": "Rizzrak's Saw",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "snapfire"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/whirling-death.webp",
    "description": "При применении способности вокруг вас вращаются острейшие лезвия, которые наносят врагам в радиусе 325 чистый урон, равный 100 + броня владельца, умноженная на 10, и срубают деревья. За каждое срубленное дерево урон увеличивается на 16.",
    "affixes": [
      {
        "id": "S156",
        "stat": "урон + доп. урон за дерево",
        "values": [
          "—",
          "—",
          "+75",
          "+150"
        ],
        "why": "Усиливает параметр «урон + доп. урон за дерево» сувенира Rizzrak's Saw (данные сборки 7041).",
        "stats": [
          {
            "name": "урон",
            "values": [
              "—",
              "—",
              "+75",
              "+150"
            ]
          },
          {
            "name": "доп. урон за дерево",
            "values": [
              "—",
              "—",
              "+8",
              "+12"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S157",
        "stat": "броня за эффект + восстановление здоровья за эффект",
        "values": [
          "—",
          "—",
          "+0,5",
          "+1"
        ],
        "why": "Усиливает параметр «броня за эффект + восстановление здоровья за эффект» сувенира Rizzrak's Saw (данные сборки 7041).",
        "stats": [
          {
            "name": "броня за эффект",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          },
          {
            "name": "восстановление здоровья за эффект",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rocket-rig": {
    "id": "rocket-rig",
    "name": "Rocket Rig",
    "cost": 4000,
    "heroId": "gyrocopter",
    "heroIds": [
      "gyrocopter"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/rocket-rig.webp",
    "pickRate": "16%",
    "description": "Rocket Barrage действует на 1.5 сек. дольше.",
    "affixes": [
      {
        "id": "S158",
        "stat": "доп. длительность",
        "values": [
          "—",
          "—",
          "+0,5",
          "+1"
        ],
        "why": "Усиливает параметр «доп. длительность» сувенира Rocket Rig (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. длительность",
            "values": [
              "—",
              "—",
              "+0,5",
              "+1"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "royal-escort-sash": {
    "id": "royal-escort-sash",
    "name": "Royal Escort Sash",
    "cost": 4000,
    "heroId": "marci",
    "heroIds": [
      "marci"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/royal-escort-sash.webp",
    "pickRate": "27%",
    "description": "Делает способность Bodyguard пассивной аурой, которая действует на всех союзников в радиусе 400 от владельца. Барьер полностью делится между всеми, на кого действует аура, и имеет 175% от своих обычных значений. Союзники тоже могут восполнять здоровье барьера, когда наносят урон капитанам.",
    "affixes": [
      {
        "id": "S159",
        "stat": "множитель барьера",
        "values": [
          "—",
          "—",
          "+25%",
          "+50%"
        ],
        "why": "Усиливает параметр «множитель барьера» сувенира Royal Escort Sash (данные сборки 7041).",
        "stats": [
          {
            "name": "множитель барьера",
            "values": [
              "—",
              "—",
              "+25%",
              "+50%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "rune-cache": {
    "id": "rune-cache",
    "name": "Rune Cache",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/runic-infusion.webp",
    "description": "В начале каждого раунда и каждые 50 сек. владелец получает эффект случайной руны усиления с эффективностью 100%.",
    "affixes": [
      {
        "id": "S160",
        "stat": "перезарядка",
        "values": [
          "—",
          "—",
          "−14%",
          "−20%"
        ],
        "why": "Усиливает параметр «перезарядка» сувенира Rune Cache (данные сборки 7041).",
        "stats": [
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−14%",
              "−20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S161",
        "stat": "эффективность руны",
        "values": [
          "—",
          "—",
          "+25%",
          "+35%"
        ],
        "why": "Усиливает параметр «эффективность руны» сувенира Rune Cache (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность руны",
            "values": [
              "—",
              "—",
              "+25%",
              "+35%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sadrons-fourfold-splinter": {
    "id": "sadrons-fourfold-splinter",
    "name": "Sadron's Fourfold Splinter",
    "cost": 4000,
    "heroId": "invoker",
    "heroIds": [
      "invoker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/frostbound-compass.webp",
    "pickRate": "16%",
    "description": "Из цели Cold Snap разлетаются сосульки. Они наносят врагам на своём пути 125% от урона заморозки и 65% от урона и замедления Ice Wall. Если цель умирает, Cold Snap перескакивает на ближайшего врага в радиусе 625.",
    "affixes": [
      {
        "id": "S162",
        "stat": "урон от заморозки за сосульку + дальность сосулек + урон Ice Wall",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «урон от заморозки за сосульку + дальность сосулек + урон Ice Wall» сувенира Sadron's Fourfold Splinter (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от заморозки за сосульку",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          },
          {
            "name": "дальность сосулек",
            "values": [
              "—",
              "—",
              "+200",
              "+300"
            ]
          },
          {
            "name": "урон Ice Wall",
            "values": [
              "—",
              "—",
              "+20",
              "+30"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sanctified-shroud": {
    "id": "sanctified-shroud",
    "name": "Sanctified Shroud",
    "cost": 4000,
    "heroId": "keeper_of_the_light",
    "heroIds": [
      "keeper_of_the_light"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sanctified-shroud.webp",
    "pickRate": "18%",
    "description": "Blinding Light даёт союзникам в области действия барьер, поглощающий урон всех типов в размере 75% от урона Blinding Light. Барьер держится 150% от длительности отрицательного эффекта Blinding Light.",
    "affixes": [
      {
        "id": "S163",
        "stat": "барьер от урона",
        "values": [
          "—",
          "—",
          "+15",
          "+20"
        ],
        "why": "Усиливает параметр «барьер от урона» сувенира Sanctified Shroud (данные сборки 7041).",
        "stats": [
          {
            "name": "барьер от урона",
            "values": [
              "—",
              "—",
              "+15",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sawed-off-barrel": {
    "id": "sawed-off-barrel",
    "name": "Sawed-off Barrel",
    "cost": 4000,
    "heroId": "sniper",
    "heroIds": [
      "sniper"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sawed-off-barrel.webp",
    "pickRate": "14%",
    "description": "Headshot можно применить, чтобы атаковать каждого врага в конусе перед героем дальностью 750. Каждый задетый враг гарантированно получает Headshot с уроном, умноженным на 2.5, замедлением, усиленным в 13 раз, и отталкиванием, множитель которого равен 65% от множителя замедления.",
    "affixes": [
      {
        "id": "S164",
        "stat": "множитель замедления + множитель урона + дальность",
        "values": [
          "—",
          "—",
          "+5",
          "+8"
        ],
        "why": "Усиливает параметр «множитель замедления + множитель урона + дальность» сувенира Sawed-off Barrel (данные сборки 7041).",
        "stats": [
          {
            "name": "множитель замедления",
            "values": [
              "—",
              "—",
              "+5",
              "+8"
            ]
          },
          {
            "name": "множитель урона",
            "values": [
              "—",
              "—",
              "+0,35",
              "+0,65"
            ]
          },
          {
            "name": "дальность",
            "values": [
              "—",
              "—",
              "+190",
              "+285"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "scattering-prism": {
    "id": "scattering-prism",
    "name": "Scattering Prism",
    "cost": 4000,
    "heroId": "windranger",
    "heroIds": [
      "windranger"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/scattering-prism.webp",
    "pickRate": "31%",
    "description": "Если применить Focus Fire на себя, героиня применит Whirlwind и будет стрелять не в одну цель, а в случайных врагов в пределах дальности атаки + 150. Whirlwind совершает фиксированное число атак в секунду, может поразить одного и того же врага не чаще чем раз в 4 выстрела и в первую очередь целится в героев.",
    "affixes": [
      {
        "id": "S165",
        "stat": "стрел в секунду",
        "values": [
          "—",
          "—",
          "+3",
          "+4"
        ],
        "why": "Усиливает параметр «стрел в секунду» сувенира Scattering Prism (данные сборки 7041).",
        "stats": [
          {
            "name": "стрел в секунду",
            "values": [
              "—",
              "—",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sea-legs": {
    "id": "sea-legs",
    "name": "Sea Legs",
    "cost": 4000,
    "heroId": "kunkka",
    "heroIds": [
      "kunkka"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sea-legs.webp",
    "pickRate": "14%",
    "description": "Под действием X Marks the Spot за каждые 300 пройденного расстояния под владельцем возникает Torrent, наносящий 75% от обычного урона.",
    "affixes": [
      {
        "id": "S166",
        "stat": "урон Torrent",
        "values": [
          "—",
          "—",
          "+40%",
          "+60%"
        ],
        "why": "Усиливает параметр «урон Torrent» сувенира Sea Legs (данные сборки 7041).",
        "stats": [
          {
            "name": "урон Torrent",
            "values": [
              "—",
              "—",
              "+40%",
              "+60%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "seed-repeater": {
    "id": "seed-repeater",
    "name": "Seed Repeater",
    "cost": 4000,
    "heroId": "hoodwink",
    "heroIds": [
      "hoodwink"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/seed-repeater.webp",
    "pickRate": "34%",
    "description": "Атаки владельца с шансом 24% выпускают в цель Acorn Shot.",
    "affixes": [
      {
        "id": "S167",
        "stat": "шанс Acorn Shot",
        "values": [
          "—",
          "—",
          "+9%",
          "+12%"
        ],
        "why": "Усиливает параметр «шанс Acorn Shot» сувенира Seed Repeater (данные сборки 7041).",
        "stats": [
          {
            "name": "шанс Acorn Shot",
            "values": [
              "—",
              "—",
              "+9%",
              "+12%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "serpent-locket": {
    "id": "serpent-locket",
    "name": "Serpent Locket",
    "cost": 4000,
    "heroId": "venomancer",
    "heroIds": [
      "venomancer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/serpent-locket.webp",
    "pickRate": "22%",
    "description": "Атаки союзников под действием Snakekiss мгновенно наносят 40% оставшегося урона Poison Sting на цели, снимая этот эффект. Если на цели нет Poison Sting, атака накладывает его.",
    "affixes": [
      {
        "id": "S168",
        "stat": "моментальный урон + развеиваемых негативных эффектов",
        "values": [
          "—",
          "—",
          "+15%",
          "+30%"
        ],
        "why": "Усиливает параметр «моментальный урон + развеиваемых негативных эффектов» сувенира Serpent Locket (данные сборки 7041).",
        "stats": [
          {
            "name": "моментальный урон",
            "values": [
              "—",
              "—",
              "+15%",
              "+30%"
            ]
          },
          {
            "name": "развеиваемых негативных эффектов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "shadow-priests-chasuble": {
    "id": "shadow-priests-chasuble",
    "name": "Shadow Priest's Chasuble",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "bex_bogg",
      "dawnbreaker",
      "keeper_of_the_light",
      "largo",
      "legion_commander",
      "mars",
      "oracle"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/shadow-wave.webp",
    "description": "Когда вы или союзник в радиусе 700 получаете больше 200 урона за раз, к пострадавшему устремляется Shadow Wave, которая отскакивает до 5 раз. Задетые союзники восстанавливают 125 здоровья, а задетые враги получают 125 физического урона. На 5 сек. задетые союзники получают 4 брони, а враги теряют 4 брони.",
    "affixes": [
      {
        "id": "S169",
        "stat": "лечение/урон",
        "values": [
          "—",
          "—",
          "+100",
          "+125"
        ],
        "why": "Усиливает параметр «лечение/урон» сувенира Shadow Priest's Chasuble (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение/урон",
            "values": [
              "—",
              "—",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S170",
        "stat": "изменение брони + макс. целей",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «изменение брони + макс. целей» сувенира Shadow Priest's Chasuble (данные сборки 7041).",
        "stats": [
          {
            "name": "изменение брони",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "макс. целей",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "shadowhawks-charm": {
    "id": "shadowhawks-charm",
    "name": "Shadowhawk's Charm",
    "cost": 4000,
    "heroId": "kez",
    "heroIds": [
      "kez"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/shadowhawks-charm.webp",
    "description": "Способность Raven's Veil можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S171",
        "stat": "уменьшение перезарядок + длительность невидимости",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «уменьшение перезарядок + длительность невидимости» сувенира Shadowhawk's Charm (данные сборки 7041).",
        "stats": [
          {
            "name": "уменьшение перезарядок",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "длительность невидимости",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sharp-shredders": {
    "id": "sharp-shredders",
    "name": "Sharp Shredders",
    "cost": 4000,
    "heroId": "ursa",
    "heroIds": [
      "ursa"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sharp-shredders.webp",
    "pickRate": "21%",
    "description": "Пока действует Overpower, каждое убийство врага обновляет его длительность и даёт дополнительные атаки Overpower (1).",
    "affixes": [
      {
        "id": "S172",
        "stat": "доп. атак",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. атак» сувенира Sharp Shredders (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. атак",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "shodo-tanto": {
    "id": "shodo-tanto",
    "name": "Shodo Tanto",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/mark.webp",
    "description": "Враг с наибольшим запасом здоровья в радиусе 700 получает метку на 10 сек. Атака по помеченной цели наносит 175% критического урона ей и всем врагам в радиусе 250 и оглушает их на 0.6 сек.",
    "affixes": [
      {
        "id": "S173",
        "stat": "критический урон",
        "values": [
          "—",
          "—",
          "+125%",
          "+175%"
        ],
        "why": "Усиливает параметр «критический урон» сувенира Shodo Tanto (данные сборки 7041).",
        "stats": [
          {
            "name": "критический урон",
            "values": [
              "—",
              "—",
              "+125%",
              "+175%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S174",
        "stat": "длительность оглушения + радиус",
        "values": [
          "—",
          "—",
          "+0,4",
          "+0,6"
        ],
        "why": "Усиливает параметр «длительность оглушения + радиус» сувенира Shodo Tanto (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность оглушения",
            "values": [
              "—",
              "—",
              "+0,4",
              "+0,6"
            ]
          },
          {
            "name": "радиус",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "skeletal-grimoire": {
    "id": "skeletal-grimoire",
    "name": "Skeletal Grimoire",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/bone-guard.webp",
    "description": "Каждое убийство поднимает скелета-воина или скелета-лучника на 10 сек. Скелеты сражаются сами по себе, и ими нельзя управлять.",
    "affixes": [
      {
        "id": "S178",
        "stat": "здоровье воина + урон воина",
        "values": [
          "—",
          "—",
          "+300",
          "+450"
        ],
        "why": "Усиливает параметр «здоровье воина + урон воина» сувенира Skeletal Grimoire (данные сборки 7041).",
        "stats": [
          {
            "name": "здоровье воина",
            "values": [
              "—",
              "—",
              "+300",
              "+450"
            ]
          },
          {
            "name": "урон воина",
            "values": [
              "—",
              "—",
              "+45",
              "+60"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S179",
        "stat": "здоровье лучника + урон лучника",
        "values": [
          "—",
          "—",
          "+200",
          "+300"
        ],
        "why": "Усиливает параметр «здоровье лучника + урон лучника» сувенира Skeletal Grimoire (данные сборки 7041).",
        "stats": [
          {
            "name": "здоровье лучника",
            "values": [
              "—",
              "—",
              "+200",
              "+300"
            ]
          },
          {
            "name": "урон лучника",
            "values": [
              "—",
              "—",
              "+35",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "slom-whistle": {
    "id": "slom-whistle",
    "name": "Slom Whistle",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "dawnbreaker",
      "kez",
      "kunkka",
      "largo",
      "legion_commander",
      "marci",
      "mars",
      "snapfire",
      "spirit_breaker",
      "techies",
      "timbersaw",
      "troll_warlord"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/wild-raptors.webp",
    "description": "Вокруг владельца кружат две хищные птицы. Каждые 3 сек. они пикируют на врагов поблизости, нанося урон, равный 5 + 75% от силы владельца, и накладывая оцепенение на 0.8 сек.",
    "affixes": [
      {
        "id": "S180",
        "stat": "рапторов",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «рапторов» сувенира Slom Whistle (данные сборки 7041).",
        "stats": [
          {
            "name": "рапторов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S181",
        "stat": "урон пикирования + урон пикирования от силы",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «урон пикирования + урон пикирования от силы» сувенира Slom Whistle (данные сборки 7041).",
        "stats": [
          {
            "name": "урон пикирования",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          },
          {
            "name": "урон пикирования от силы",
            "values": [
              "—",
              "—",
              "+50%",
              "+75%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "slyraks-heart": {
    "id": "slyraks-heart",
    "name": "Slyrak's Heart",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "gyrocopter",
      "kunkka",
      "lina",
      "mirana",
      "muerta",
      "snapfire",
      "sniper",
      "troll_warlord",
      "ursa",
      "void_spirit",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/eldwurms-heart.webp",
    "description": "Убив определённое число врагов, владелец превращается в дракона дальнего боя на 15 сек. Число врагов: 20.",
    "affixes": [
      {
        "id": "S182",
        "stat": "длительность",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность» сувенира Slyrak's Heart (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S183",
        "stat": "радиус урона по области + урон по области",
        "values": [
          "—",
          "—",
          "+50",
          "+75"
        ],
        "why": "Усиливает параметр «радиус урона по области + урон по области» сувенира Slyrak's Heart (данные сборки 7041).",
        "stats": [
          {
            "name": "радиус урона по области",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          },
          {
            "name": "урон по области",
            "values": [
              "—",
              "—",
              "+25%",
              "+35%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "smoldering-soul": {
    "id": "smoldering-soul",
    "name": "Smoldering Soul",
    "cost": 4000,
    "heroId": "lina",
    "heroIds": [
      "lina"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/smoldering-soul.webp",
    "pickRate": "21%",
    "description": "Атаки героини накладывают Slow Burn в зависимости от нанесённого урона с силой 3% за каждый эффект Fiery Soul.",
    "affixes": [
      {
        "id": "S184",
        "stat": "сила горения за эффект",
        "values": [
          "—",
          "—",
          "+2%",
          "+3%"
        ],
        "why": "Усиливает параметр «сила горения за эффект» сувенира Smoldering Soul (данные сборки 7041).",
        "stats": [
          {
            "name": "сила горения за эффект",
            "values": [
              "—",
              "—",
              "+2%",
              "+3%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sol-apex-mirror": {
    "id": "sol-apex-mirror",
    "name": "Sol Apex Mirror",
    "cost": 4000,
    "heroId": "invoker",
    "heroIds": [
      "invoker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/solar-mirror.webp",
    "pickRate": "20%",
    "description": "Sun Strike получает 2 заряда, +200 к радиусу и срабатывает через 0.5 сек. При применении Sun Strike второй удар обрушивается на позицию героя. При приземлении все существа в области каждого удара телепортируются в область другого. Все задетые враги получают 75% от урона Chaos Meteor и горят 3 сек.",
    "affixes": [
      {
        "id": "S187",
        "stat": "урон от горения метеора + радиус Sun Strike",
        "values": [
          "—",
          "—",
          "+20",
          "+30"
        ],
        "why": "Усиливает параметр «урон от горения метеора + радиус Sun Strike» сувенира Sol Apex Mirror (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от горения метеора",
            "values": [
              "—",
              "—",
              "+20",
              "+30"
            ]
          },
          {
            "name": "радиус Sun Strike",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "solar-battery": {
    "id": "solar-battery",
    "name": "Solar Battery",
    "cost": 4000,
    "heroId": "dawnbreaker",
    "heroIds": [
      "dawnbreaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/solar-battery.webp",
    "pickRate": "31%",
    "description": "Luminosity можно применить за 75 маны с перезарядкой 15 сек. На 5 сек. героиня получает 100 к скорости атаки, и каждая её атака становится заряженной атакой Luminosity.",
    "affixes": [
      {
        "id": "S188",
        "stat": "доп. скорость атаки + длительность",
        "values": [
          "—",
          "—",
          "+40",
          "+60"
        ],
        "why": "Усиливает параметр «доп. скорость атаки + длительность» сувенира Solar Battery (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. скорость атаки",
            "values": [
              "—",
              "—",
              "+40",
              "+60"
            ]
          },
          {
            "name": "длительность",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "spare-coil": {
    "id": "spare-coil",
    "name": "Spare Coil",
    "cost": 4000,
    "heroId": "techies",
    "heroIds": [
      "techies"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/spare-coil.webp",
    "pickRate": "21%",
    "description": "Радиус взрыва Reactive Tazer увеличивается на 200, а сама способность каждые 1 сек. бьёт током ближайших врагов в радиусе своего взрыва.",
    "affixes": [
      {
        "id": "S189",
        "stat": "интервал атак",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «интервал атак» сувенира Spare Coil (данные сборки 7041).",
        "stats": [
          {
            "name": "интервал атак",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "spectral-prowlers": {
    "id": "spectral-prowlers",
    "name": "Spectral Prowlers",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": true,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/spectral-prowlers.webp",
    "description": "Вы навсегда получаете свободное перемещение сквозь существ и 20% к скорости передвижения.",
    "affixes": [
      {
        "id": "S190",
        "stat": "скорость передвижения",
        "values": [
          "—",
          "—",
          "+10%",
          "+12%"
        ],
        "why": "Усиливает параметр «скорость передвижения» сувенира Spectral Prowlers (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость передвижения",
            "values": [
              "—",
              "—",
              "+10%",
              "+12%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S191",
        "stat": "урон в секунду + урон от ловкости",
        "values": [
          "—",
          "—",
          "+16",
          "+20"
        ],
        "why": "Усиливает параметр «урон в секунду + урон от ловкости» сувенира Spectral Prowlers (данные сборки 7041).",
        "stats": [
          {
            "name": "урон в секунду",
            "values": [
              "—",
              "—",
              "+16",
              "+20"
            ]
          },
          {
            "name": "урон от ловкости",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "spiteblood-gland": {
    "id": "spiteblood-gland",
    "name": "Spiteblood Gland",
    "cost": 4000,
    "heroId": "venomancer",
    "heroIds": [
      "venomancer"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/spiteblood-gland.webp",
    "pickRate": "26%",
    "description": "Способность Noxious Plague можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S192",
        "stat": "урон чумы",
        "values": [
          "—",
          "—",
          "+4%",
          "+6%"
        ],
        "why": "Усиливает параметр «урон чумы» сувенира Spiteblood Gland (данные сборки 7041).",
        "stats": [
          {
            "name": "урон чумы",
            "values": [
              "—",
              "—",
              "+4%",
              "+6%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S193",
        "stat": "порог потери здоровья",
        "values": [
          "—",
          "—",
          "−2%",
          "−4%"
        ],
        "why": "Усиливает параметр «порог потери здоровья» сувенира Spiteblood Gland (данные сборки 7041).",
        "stats": [
          {
            "name": "порог потери здоровья",
            "values": [
              "—",
              "—",
              "−2%",
              "−4%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "splintered-bolt": {
    "id": "splintered-bolt",
    "name": "Splintered Bolt",
    "cost": 4000,
    "heroId": "lina",
    "heroIds": [
      "lina"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/splintered-bolt.webp",
    "pickRate": "23%",
    "description": "Способность Laguna Blade можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S194",
        "stat": "доп. молний",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. молний» сувенира Splintered Bolt (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. молний",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "springstep-boots": {
    "id": "springstep-boots",
    "name": "Springstep Boots",
    "cost": 4000,
    "heroId": "marci",
    "heroIds": [
      "marci"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/springstep-boots.webp",
    "pickRate": "23%",
    "description": "Способность Unleash можно изучить на первом уровне.",
    "affixes": [
      {
        "id": "S196",
        "stat": "эффективность комбинации ярости + продление Unleash",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «эффективность комбинации ярости + продление Unleash» сувенира Springstep Boots (данные сборки 7041).",
        "stats": [
          {
            "name": "эффективность комбинации ярости",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          },
          {
            "name": "продление Unleash",
            "values": [
              "—",
              "—",
              "+1",
              "+1,5"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "squirrel-scope": {
    "id": "squirrel-scope",
    "name": "Squirrel Scope",
    "cost": 4000,
    "heroId": "hoodwink",
    "heroIds": [
      "hoodwink"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/squirrel-scope.webp",
    "description": "Способность Sharpshooter можно изучить на первом уровне героя, её максимальный уровень повышается на 1, а расход маны снижается на 50%.",
    "affixes": [
      {
        "id": "S197",
        "stat": "усиление заклинаний за капитана",
        "values": [
          "—",
          "—",
          "+1%",
          "+2%"
        ],
        "why": "Усиливает параметр «усиление заклинаний за капитана» сувенира Squirrel Scope (данные сборки 7041).",
        "stats": [
          {
            "name": "усиление заклинаний за капитана",
            "values": [
              "—",
              "—",
              "+1%",
              "+2%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "staff-of-the-scion": {
    "id": "staff-of-the-scion",
    "name": "Staff of the Scion",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "bex_bogg",
      "crystal_maiden",
      "dark_seer",
      "gyrocopter",
      "hoodwink",
      "invoker",
      "keeper_of_the_light",
      "largo",
      "lina",
      "muerta",
      "oracle",
      "techies",
      "venomancer",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/arcane-bolt.webp",
    "description": "Каждые 1.2 сек. выпускает Arcane Bolt в ближайшего врага в радиусе 1200. Снаряд наносит магический урон, равный 25 + 150% от интеллекта владельца.",
    "affixes": [
      {
        "id": "S198",
        "stat": "урон + урон от интеллекта",
        "values": [
          "—",
          "—",
          "+20",
          "+25"
        ],
        "why": "Усиливает параметр «урон + урон от интеллекта» сувенира Staff of the Scion (данные сборки 7041).",
        "stats": [
          {
            "name": "урон",
            "values": [
              "—",
              "—",
              "+20",
              "+25"
            ]
          },
          {
            "name": "урон от интеллекта",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S199",
        "stat": "перезарядка",
        "values": [
          "—",
          "—",
          "−14%",
          "−20%"
        ],
        "why": "Усиливает параметр «перезарядка» сувенира Staff of the Scion (данные сборки 7041).",
        "stats": [
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−14%",
              "−20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "starcallers-sight": {
    "id": "starcallers-sight",
    "name": "Starcaller's Sight",
    "cost": 4000,
    "heroId": "mirana",
    "heroIds": [
      "mirana"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/starcallers-sight.webp",
    "pickRate": "18%",
    "description": "Starstorm становится поддерживаемой способностью, которую можно применить на область на расстоянии до 800. Пока героиня поддерживает её (до 4 сек.), каждые 0.25 сек. метеор падает на случайного врага в области. Каждая дополнительная цель Starstorm добавляет ещё один метеор к каждому удару.",
    "affixes": [
      {
        "id": "S200",
        "stat": "дальность применения + макс. время поддержания",
        "values": [
          "—",
          "—",
          "+100",
          "+150"
        ],
        "why": "Усиливает параметр «дальность применения + макс. время поддержания» сувенира Starcaller's Sight (данные сборки 7041).",
        "stats": [
          {
            "name": "дальность применения",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          },
          {
            "name": "макс. время поддержания",
            "values": [
              "—",
              "—",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "stormcrafters-armor": {
    "id": "stormcrafters-armor",
    "name": "Stormcrafter's Armor",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "bex_bogg",
      "crystal_maiden",
      "dark_seer",
      "dazzle",
      "invoker",
      "keeper_of_the_light",
      "lina",
      "oracle"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/stormcrafters-armor.webp",
    "description": "Получив за раз урон больше 15% от максимума здоровья, вы отталкиваете врагов в радиусе 400 на 50 за его пределы и наносите им магический урон в размере 100% от полученного урона плюс 300% от вашего интеллекта. На 0.4 сек. вы становитесь неуязвимы.",
    "affixes": [
      {
        "id": "S203",
        "stat": "длительность неуязвимости + расстояние отталкивания",
        "values": [
          "—",
          "—",
          "—",
          "+0,3"
        ],
        "why": "Усиливает параметр «длительность неуязвимости + расстояние отталкивания» сувенира Stormcrafter's Armor (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность неуязвимости",
            "values": [
              "—",
              "—",
              "—",
              "+0,3"
            ]
          },
          {
            "name": "расстояние отталкивания",
            "values": [
              "—",
              "—",
              "—",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S204",
        "stat": "урон + урон от интеллекта",
        "values": [
          "—",
          "—",
          "+75%",
          "+100%"
        ],
        "why": "Усиливает параметр «урон + урон от интеллекта» сувенира Stormcrafter's Armor (данные сборки 7041).",
        "stats": [
          {
            "name": "урон",
            "values": [
              "—",
              "—",
              "+75%",
              "+100%"
            ]
          },
          {
            "name": "урон от интеллекта",
            "values": [
              "—",
              "—",
              "+100%",
              "+150%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "strygwyrs-tooth": {
    "id": "strygwyrs-tooth",
    "name": "Strygwyr's Tooth",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "gyrocopter",
      "kez",
      "kunkka",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/strygwyrs-tooth.webp",
    "description": "Каждое убийство восстанавливает владельцу 1% от максимального здоровья.",
    "affixes": [
      {
        "id": "S205",
        "stat": "лечение за убийство",
        "values": [
          "—",
          "—",
          "+1%",
          "+1,25%"
        ],
        "why": "Усиливает параметр «лечение за убийство» сувенира Strygwyr's Tooth (данные сборки 7041).",
        "stats": [
          {
            "name": "лечение за убийство",
            "values": [
              "—",
              "—",
              "+1%",
              "+1,25%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S206",
        "stat": "базовый урон круга + перезарядка",
        "values": [
          "—",
          "—",
          "+90",
          "+125"
        ],
        "why": "Усиливает параметр «базовый урон круга + перезарядка» сувенира Strygwyr's Tooth (данные сборки 7041).",
        "stats": [
          {
            "name": "базовый урон круга",
            "values": [
              "—",
              "—",
              "+90",
              "+125"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−18%",
              "−25%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sunbreeze-twine": {
    "id": "sunbreeze-twine",
    "name": "Sunbreeze Twine",
    "cost": 4000,
    "heroId": "windranger",
    "heroIds": [
      "windranger"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sunbreeze-twine.webp",
    "pickRate": "11%",
    "description": "За каждую цель, задетую Shackleshot (включая основную), героиня получает 20% к усилению урона на 8 сек. Крипы и деревья дают 10% от этого бонуса.",
    "affixes": [
      {
        "id": "S208",
        "stat": "длительность эффекта",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность эффекта» сувенира Sunbreeze Twine (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность эффекта",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sunburst-quiver": {
    "id": "sunburst-quiver",
    "name": "Sunburst Quiver",
    "cost": 4000,
    "heroId": "mirana",
    "heroIds": [
      "mirana"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/sunburst-quiver.webp",
    "pickRate": "30%",
    "description": "Способность Solar Flare можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S209",
        "stat": "бонус Celestial Quiver",
        "values": [
          "—",
          "—",
          "+20%",
          "+30%"
        ],
        "why": "Усиливает параметр «бонус Celestial Quiver» сувенира Sunburst Quiver (данные сборки 7041).",
        "stats": [
          {
            "name": "бонус Celestial Quiver",
            "values": [
              "—",
              "—",
              "+20%",
              "+30%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "sunward-armor": {
    "id": "sunward-armor",
    "name": "Sunward Armor",
    "cost": 4000,
    "heroId": "dawnbreaker",
    "heroIds": [
      "dawnbreaker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/sunward-armor.webp",
    "pickRate": "30%",
    "description": "Когда героиню атакуют или она получает больше 100 урона от заклинаний, она с шансом 17% контратакует взмахом Starbreaker. Заряженная атака Luminosity становится сокрушительным ударом Starbreaker.",
    "affixes": [
      {
        "id": "S210",
        "stat": "шанс контратаки",
        "values": [
          "—",
          "—",
          "+10",
          "+20"
        ],
        "why": "Усиливает параметр «шанс контратаки» сувенира Sunward Armor (данные сборки 7041).",
        "stats": [
          {
            "name": "шанс контратаки",
            "values": [
              "—",
              "—",
              "+10",
              "+20"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "taraks-triune-orb": {
    "id": "taraks-triune-orb",
    "name": "Tarak's Triune Orb",
    "cost": 4000,
    "heroId": "invoker",
    "heroIds": [
      "invoker"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/meteoric-lodestone.webp",
    "pickRate": "21%",
    "description": "Вместе с первым метеором Chaos Meteor обрушивает дополнительные. Дополнительных метеоров: 2.",
    "affixes": [
      {
        "id": "S212",
        "stat": "доп. метеоров",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «доп. метеоров» сувенира Tarak's Triune Orb (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. метеоров",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "tempest-wraps": {
    "id": "tempest-wraps",
    "name": "Tempest Wraps",
    "cost": 4000,
    "heroId": "marci",
    "heroIds": [
      "marci"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/tempest-wraps.webp",
    "pickRate": "32%",
    "description": "Способность Unleash можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S213",
        "stat": "уменьшение перезарядок от пульсации",
        "values": [
          "—",
          "—",
          "+0,5",
          "+0,75"
        ],
        "why": "Усиливает параметр «уменьшение перезарядок от пульсации» сувенира Tempest Wraps (данные сборки 7041).",
        "stats": [
          {
            "name": "уменьшение перезарядок от пульсации",
            "values": [
              "—",
              "—",
              "+0,5",
              "+0,75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "tiny-boat": {
    "id": "tiny-boat",
    "name": "Tiny Boat",
    "cost": 4000,
    "heroId": "kunkka",
    "heroIds": [
      "kunkka"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": false,
    "img": "./assets/souvenirs/tiny-boat.webp",
    "pickRate": "20%",
    "description": "Способность Ghostship можно изучить на первом уровне героя.",
    "affixes": [
      {
        "id": "S214",
        "stat": "коэффициент лодки",
        "values": [
          "—",
          "—",
          "+10%",
          "+15%"
        ],
        "why": "Усиливает параметр «коэффициент лодки» сувенира Tiny Boat (данные сборки 7041).",
        "stats": [
          {
            "name": "коэффициент лодки",
            "values": [
              "—",
              "—",
              "+10%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "total-rebuke": {
    "id": "total-rebuke",
    "name": "Total Rebuke",
    "cost": 4000,
    "heroId": "mars",
    "heroIds": [
      "mars"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/total-rebuke.webp",
    "pickRate": "16%",
    "description": "Герой мгновенно перемещается в точку применения God's Rebuke и наносит удар God's Rebuke как перед собой, так и за спиной.",
    "affixes": [
      {
        "id": "S215",
        "stat": "доп. расстояние",
        "values": [
          "—",
          "—",
          "+95",
          "+125"
        ],
        "why": "Усиливает параметр «доп. расстояние» сувенира Total Rebuke (данные сборки 7041).",
        "stats": [
          {
            "name": "доп. расстояние",
            "values": [
              "—",
              "—",
              "+95",
              "+125"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "training-scope": {
    "id": "training-scope",
    "name": "Training Scope",
    "cost": 4000,
    "heroId": "sniper",
    "heroIds": [
      "sniper"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/training-scope.webp",
    "pickRate": "25%",
    "description": "Способность Assassinate можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S216",
        "stat": "ловкость за убийство капитана + урон в конусе + урон Assassinate за убийство капитана + сокращение времени применения за убийство капитана",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «ловкость за убийство капитана + урон в конусе + урон Assassinate за убийство капитана + сокращение времени применения за убийство капитана» сувенира Training Scope (данные сборки 7041).",
        "stats": [
          {
            "name": "ловкость за убийство капитана",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          },
          {
            "name": "урон в конусе",
            "values": [
              "—",
              "—",
              "+25%",
              "+33%"
            ]
          },
          {
            "name": "урон Assassinate за убийство капитана",
            "values": [
              "—",
              "—",
              "+20",
              "+30"
            ]
          },
          {
            "name": "сокращение времени применения за убийство капитана",
            "values": [
              "—",
              "—",
              "+2,5%",
              "+5%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "trample-claws": {
    "id": "trample-claws",
    "name": "Trample Claws",
    "cost": 4400,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "dark_seer",
      "dawnbreaker",
      "hoodwink",
      "kunkka",
      "legion_commander",
      "mars",
      "snapfire",
      "spirit_breaker",
      "techies",
      "timbersaw",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/trample-hooves.webp",
    "description": "Каждые 350 пройденного расстояния вы наносите врагам в радиусе 300 урон в размере 60% от вашего урона атаки.",
    "affixes": [
      {
        "id": "S217",
        "stat": "доля урона от атаки + радиус",
        "values": [
          "—",
          "—",
          "+45%",
          "+60%"
        ],
        "why": "Усиливает параметр «доля урона от атаки + радиус» сувенира Trample Claws (данные сборки 7041).",
        "stats": [
          {
            "name": "доля урона от атаки",
            "values": [
              "—",
              "—",
              "+45%",
              "+60%"
            ]
          },
          {
            "name": "радиус",
            "values": [
              "—",
              "—",
              "+50",
              "+75"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S218",
        "stat": "расстояние на притоп",
        "values": [
          "—",
          "—",
          "+12",
          "+18"
        ],
        "why": "Усиливает параметр «расстояние на притоп» сувенира Trample Claws (данные сборки 7041).",
        "stats": [
          {
            "name": "расстояние на притоп",
            "values": [
              "—",
              "—",
              "+12",
              "+18"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "ultimyr-hellchains": {
    "id": "ultimyr-hellchains",
    "name": "Ultimyr Hellchains",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "arc_warden",
      "invoker",
      "venomancer",
      "windranger"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/fatal-bonds.webp",
    "pickRate": "11%",
    "description": "Наложение отрицательного эффекта на врага связывает его роковыми узами на 8 сек. Когда вы наносите урон врагу под действием роковых уз, все остальные связанные вами враги получают 15% этого урона.",
    "affixes": [
      {
        "id": "S220",
        "stat": "передаваемый урон",
        "values": [
          "—",
          "—",
          "+11%",
          "+15%"
        ],
        "why": "Усиливает параметр «передаваемый урон» сувенира Ultimyr Hellchains (данные сборки 7041).",
        "stats": [
          {
            "name": "передаваемый урон",
            "values": [
              "—",
              "—",
              "+11%",
              "+15%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S221",
        "stat": "длительность связи",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность связи» сувенира Ultimyr Hellchains (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность связи",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "veil-of-avernus": {
    "id": "veil-of-avernus",
    "name": "Veil of Avernus",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "axe",
      "bex_bogg",
      "dark_seer",
      "dawnbreaker",
      "keeper_of_the_light",
      "kunkka",
      "largo",
      "legion_commander",
      "marci",
      "mars",
      "oracle",
      "spirit_breaker",
      "techies",
      "timbersaw",
      "ursa",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/veil-of-avernus.webp",
    "description": "20% от максимального здоровья владельца становятся барьером от всех типов урона, который каждые 22 сек. обновляется, применяя сильное развеивание.",
    "affixes": [
      {
        "id": "S223",
        "stat": "барьер от макс. здоровья + перезарядка",
        "values": [
          "—",
          "—",
          "+15%",
          "+20%"
        ],
        "why": "Усиливает параметр «барьер от макс. здоровья + перезарядка» сувенира Veil of Avernus (данные сборки 7041).",
        "stats": [
          {
            "name": "барьер от макс. здоровья",
            "values": [
              "—",
              "—",
              "+15%",
              "+20%"
            ]
          },
          {
            "name": "перезарядка",
            "values": [
              "—",
              "—",
              "−14%",
              "−20%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S224",
        "stat": "урон от барьера + радиус взрыва",
        "values": [
          "—",
          "—",
          "+30%",
          "+40%"
        ],
        "why": "Усиливает параметр «урон от барьера + радиус взрыва» сувенира Veil of Avernus (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от барьера",
            "values": [
              "—",
              "—",
              "+30%",
              "+40%"
            ]
          },
          {
            "name": "радиус взрыва",
            "values": [
              "—",
              "—",
              "+100",
              "+150"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "warped-saw": {
    "id": "warped-saw",
    "name": "Warped Saw",
    "cost": 4000,
    "heroId": "timbersaw",
    "heroIds": [
      "timbersaw"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/warped-saw.webp",
    "pickRate": "23%",
    "description": "Способность Chakram можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S228",
        "stat": "(только прочерки на ур. 1–4)",
        "values": [
          "—",
          "—",
          "—",
          "—"
        ],
        "why": "Усиливает параметр «(только прочерки на ур. 1–4)» сувенира Warped Saw (данные сборки 7041).",
        "stats": [
          {
            "name": "(только прочерки на ур. 1–4)",
            "values": [
              "—",
              "—",
              "—",
              "—"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "wheel-of-fortune": {
    "id": "wheel-of-fortune",
    "name": "Wheel of Fortune",
    "cost": 4000,
    "heroId": "oracle",
    "heroIds": [
      "oracle"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/wheel-of-fortune.webp",
    "pickRate": "19%",
    "description": "Fortune's End с вероятностью 35% наносит всем задетым врагам критический урон в размере 400%.",
    "affixes": [
      {
        "id": "S229",
        "stat": "критический урон",
        "values": [
          "—",
          "+100%",
          "+150%",
          "+200%"
        ],
        "why": "Усиливает параметр «критический урон» сувенира Wheel of Fortune (данные сборки 7041).",
        "stats": [
          {
            "name": "критический урон",
            "values": [
              "—",
              "+100%",
              "+150%",
              "+200%"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "whirlwind-rig": {
    "id": "whirlwind-rig",
    "name": "Whirlwind Rig",
    "cost": 4000,
    "heroId": "timbersaw",
    "heroIds": [
      "timbersaw"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/whirlwind-rig.webp",
    "pickRate": "14%",
    "description": "Timber Chain вызывает Whirling Death с силой 65%, когда цепь цепляется, и ещё раз, когда герой достигает цели.",
    "affixes": [
      {
        "id": "S230",
        "stat": "сила Whirling Death",
        "values": [
          "—",
          "—",
          "+20%",
          "+40%"
        ],
        "why": "Усиливает параметр «сила Whirling Death» сувенира Whirlwind Rig (данные сборки 7041).",
        "stats": [
          {
            "name": "сила Whirling Death",
            "values": [
              "—",
              "—",
              "+20%",
              "+40%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "wingmans-badge": {
    "id": "wingmans-badge",
    "name": "Wingman's Badge",
    "cost": 4000,
    "heroId": "gyrocopter",
    "heroIds": [
      "gyrocopter"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/wingmans-badge.webp",
    "pickRate": "24%",
    "description": "Способность Call Down можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S231",
        "stat": "ведомых",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "why": "Усиливает параметр «ведомых» сувенира Wingman's Badge (данные сборки 7041).",
        "stats": [
          {
            "name": "ведомых",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "wizards-staff": {
    "id": "wizards-staff",
    "name": "Wizard's Staff",
    "cost": 4000,
    "heroId": "keeper_of_the_light",
    "heroIds": [
      "keeper_of_the_light"
    ],
    "inSharedPool": false,
    "isHeroOnly": true,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "grantsUltAtLv1": true,
    "grantsUltMaxLvPlus1": true,
    "img": "./assets/souvenirs/wizards-staff.webp",
    "pickRate": "30%",
    "description": "Способность Spirit Form можно изучить на первом уровне героя, а её максимальный уровень повышается на 1.",
    "affixes": [
      {
        "id": "S232",
        "stat": "(только прочерки на ур. 1–4)",
        "values": [
          "—",
          "—",
          "—",
          "—"
        ],
        "why": "Усиливает параметр «(только прочерки на ур. 1–4)» сувенира Wizard's Staff (данные сборки 7041).",
        "stats": [
          {
            "name": "(только прочерки на ур. 1–4)",
            "values": [
              "—",
              "—",
              "—",
              "—"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S233",
        "stat": "длительность усиления",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность усиления» сувенира Wizard's Staff (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность усиления",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S234",
        "stat": "урон и радиус за применение",
        "values": [
          "—",
          "—",
          "+40",
          "+50"
        ],
        "why": "Усиливает параметр «урон и радиус за применение» сувенира Wizard's Staff (данные сборки 7041).",
        "stats": [
          {
            "name": "урон и радиус за применение",
            "values": [
              "—",
              "—",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "xins-flame": {
    "id": "xins-flame",
    "name": "Xin's Flame",
    "cost": 4000,
    "heroId": "shared",
    "heroIds": [
      "dawnbreaker",
      "kez",
      "mirana",
      "techies",
      "void_spirit"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/fire-remnant.webp",
    "description": "Враги в радиусе 300 от вас каждую секунду получают магический урон, равный 50% от вашего основного атрибута.",
    "affixes": [
      {
        "id": "S235",
        "stat": "урон рывка от основного атрибута",
        "values": [
          "—",
          "—",
          "+400",
          "+500"
        ],
        "why": "Усиливает параметр «урон рывка от основного атрибута» сувенира Xin's Flame (данные сборки 7041).",
        "stats": [
          {
            "name": "урон рывка от основного атрибута",
            "values": [
              "—",
              "—",
              "+400",
              "+500"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S236",
        "stat": "урон от основного атрибута",
        "values": [
          "—",
          "—",
          "+40",
          "+50"
        ],
        "why": "Усиливает параметр «урон от основного атрибута» сувенира Xin's Flame (данные сборки 7041).",
        "stats": [
          {
            "name": "урон от основного атрибута",
            "values": [
              "—",
              "—",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
  "zarukina-cape": {
    "id": "zarukina-cape",
    "name": "Zaru'Kina Cape",
    "cost": 3600,
    "heroId": "shared",
    "heroIds": [
      "dazzle",
      "gyrocopter",
      "kez",
      "marci",
      "mirana",
      "sniper",
      "spirit_breaker",
      "ursa"
    ],
    "inSharedPool": true,
    "isHeroOnly": false,
    "isSharedOnly": false,
    "disabledGlobally": false,
    "img": "./assets/souvenirs/tailwind.webp",
    "description": "Каждая атака даёт эффект, который на 6 сек. увеличивает скорость передвижения на 6% и уклонение на 3%. Скорость передвижения владельца не ограничена.",
    "affixes": [
      {
        "id": "S239",
        "stat": "скорость передвижения за эффект + уклонение за эффект",
        "values": [
          "—",
          "—",
          "+5%",
          "+6%"
        ],
        "why": "Усиливает параметр «скорость передвижения за эффект + уклонение за эффект» сувенира Zaru'Kina Cape (данные сборки 7041).",
        "stats": [
          {
            "name": "скорость передвижения за эффект",
            "values": [
              "—",
              "—",
              "+5%",
              "+6%"
            ]
          },
          {
            "name": "уклонение за эффект",
            "values": [
              "—",
              "—",
              "+1%",
              "+1,5%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      },
      {
        "id": "S240",
        "stat": "длительность эффекта",
        "values": [
          "—",
          "—",
          "+2",
          "+3"
        ],
        "why": "Усиливает параметр «длительность эффекта» сувенира Zaru'Kina Cape (данные сборки 7041).",
        "stats": [
          {
            "name": "длительность эффекта",
            "values": [
              "—",
              "—",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "tags": {
          "shard": false,
          "scepter": false,
          "innate": false,
          "level4Cap": false
        }
      }
    ]
  },
};
