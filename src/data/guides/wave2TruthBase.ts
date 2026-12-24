import type { BranchLadderStat, HeroAffix } from '../../types/game';

export type TruthAffixStub = Omit<HeroAffix, 'why' | 'tags'>;

export interface Wave2TruthHeroBase {
  personalSouvenirIds: string[];
  ultLv1SouvenirIds: string[];
  ultMaxLvPlus1SouvenirIds: string[];
  cogLadder: BranchLadderStat[];
  affixes: TruthAffixStub[];
}

export function buildHeroAffixes(
  base: TruthAffixStub[],
  overrides: Record<string, { why: string; tags: string[] }> = {},
  defaultTags: string[] = ['planb']
): HeroAffix[] {
  return base.map((a) => {
    const ov = overrides[a.id];
    const autoWhy = a.requiresShard
      ? `Усиливает ${a.abilityName} (${a.stat}) при купленном Aghanim's Shard.`
      : a.requiresScepter
        ? `Усиливает ${a.abilityName} (${a.stat}) при купленном Aghanim's Scepter.`
        : `Усиливает ${a.abilityName}: ${a.stat.toLowerCase()} (${a.values.filter((v) => v !== '—').join(' / ')}).`;
    return {
      ...a,
      why: ov?.why ?? autoWhy,
      tags: ov?.tags ?? defaultTags,
    };
  });
}

export const WAVE2_TRUTH_BASE: Record<string, Wave2TruthHeroBase> = {
  "windranger": {
    "personalSouvenirIds": [
      "scattering-prism",
      "bladed-fletchettes",
      "behemoths-sinew",
      "sunbreeze-twine",
      "chaotic-sacrifice",
      "explosive-boots",
      "kazurai-katana",
      "kings-pincer",
      "lightning-generals-hat",
      "moon-glaive",
      "lightning-hands",
      "shodo-tanto",
      "side-gunner",
      "slyraks-heart",
      "strygwyrs-tooth",
      "ultimyr-hellchains"
    ],
    "ultLv1SouvenirIds": [],
    "ultMaxLvPlus1SouvenirIds": [],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.96,
          0.95,
          0.93,
          0.88,
          0.86,
          0.84,
          0.79
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 93,
        "to4Pct": 88,
        "segments": [
          0.93,
          0.92,
          0.91,
          0.88,
          0.76,
          0.72,
          0.7,
          0.48
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 89,
        "to4Pct": 81,
        "segments": [
          0.89,
          0.87,
          0.85,
          0.81,
          0.74,
          0.72,
          0.68,
          0.6
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 85,
        "to4Pct": 71,
        "segments": [
          0.85,
          0.81,
          0.78,
          0.71,
          0.6,
          0.56,
          0.53,
          0.41
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 62,
        "to4Pct": 45,
        "segments": [
          0.62,
          0.57,
          0.51,
          0.45,
          0.35,
          0.3,
          0.27,
          0.2
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 55,
        "to4Pct": 41,
        "segments": [
          0.54,
          0.49,
          0.45,
          0.41,
          0.15,
          0.11,
          0.1,
          0.08
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 34,
        "to4Pct": 8,
        "segments": [
          0.34,
          0.26,
          0.15,
          0.08,
          0.05,
          0.03,
          0.03,
          0.02
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 28,
        "to4Pct": 19,
        "segments": [
          0.28,
          0.24,
          0.21,
          0.19,
          0.05,
          0.03,
          0.02,
          0.01
        ]
      }
    ],
    "affixes": [
      {
        "id": "wr_a054",
        "abilityName": "Shackleshot",
        "abilityImg": "./assets/spells/windrunner_shackleshot.webp",
        "stat": "Длительность сковывания",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность сковывания",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a055",
        "abilityName": "Shackleshot",
        "abilityImg": "./assets/spells/windrunner_shackleshot.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a056",
        "abilityName": "Shackleshot",
        "abilityImg": "./assets/spells/windrunner_shackleshot.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a057",
        "abilityName": "Shackleshot",
        "abilityImg": "./assets/spells/windrunner_shackleshot.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a058",
        "abilityName": "Powershot",
        "abilityImg": "./assets/spells/windrunner_powershot.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a059",
        "abilityName": "Powershot",
        "abilityImg": "./assets/spells/windrunner_powershot.webp",
        "stat": "Ширина стрелы + Замедление + Длительность замедления",
        "values": [
          "+13",
          "+26",
          "+39",
          "+52"
        ],
        "stats": [
          {
            "name": "Ширина стрелы",
            "values": [
              "+13",
              "+26",
              "+39",
              "+52"
            ]
          },
          {
            "name": "Замедление",
            "values": [
              "+13%",
              "+20%",
              "+27%",
              "+34%"
            ]
          },
          {
            "name": "Длительность замедления",
            "values": [
              "+1,25",
              "+2",
              "+2,75",
              "+3,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a060",
        "abilityName": "Powershot",
        "abilityImg": "./assets/spells/windrunner_powershot.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a061",
        "abilityName": "Powershot",
        "abilityImg": "./assets/spells/windrunner_powershot.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a062",
        "abilityName": "Windrun",
        "abilityImg": "./assets/spells/windrunner_windrun.webp",
        "stat": "Доп. скорость передвижения",
        "values": [
          "+10%",
          "+15%",
          "+20%",
          "+25%"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a063",
        "abilityName": "Windrun",
        "abilityImg": "./assets/spells/windrunner_windrun.webp",
        "stat": "Длительность",
        "values": [
          "+0,75",
          "+1",
          "+1,25",
          "+1,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+0,75",
              "+1",
              "+1,25",
              "+1,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a064",
        "abilityName": "Windrun",
        "abilityImg": "./assets/spells/windrunner_windrun.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a065",
        "abilityName": "Windrun",
        "abilityImg": "./assets/spells/windrunner_windrun.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a066",
        "abilityName": "Focus Fire",
        "abilityImg": "./assets/spells/windrunner_focusfire.webp",
        "stat": "Снижение урона",
        "values": [
          "+3%",
          "+6%",
          "+9%",
          "+12%"
        ],
        "stats": [
          {
            "name": "Снижение урона",
            "values": [
              "+3%",
              "+6%",
              "+9%",
              "+12%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a067",
        "abilityName": "Focus Fire",
        "abilityImg": "./assets/spells/windrunner_focusfire.webp",
        "stat": "Длительность",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a068",
        "abilityName": "Focus Fire",
        "abilityImg": "./assets/spells/windrunner_focusfire.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a069",
        "abilityName": "Focus Fire",
        "abilityImg": "./assets/spells/windrunner_focusfire.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "wr_a070",
        "abilityName": "Tailwind",
        "abilityImg": "./assets/spells/windrunner_tailwind.webp",
        "stat": "Длительность",
        "values": [
          "+0,5",
          "+0,75",
          "+1",
          "+1,25"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+0,5",
              "+0,75",
              "+1",
              "+1,25"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "wr_a071",
        "abilityName": "Tailwind",
        "abilityImg": "./assets/spells/windrunner_tailwind.webp",
        "stat": "Доп. скорость передвижения за эффект + Макс. скорость передвижения",
        "values": [
          "+4%",
          "+6%",
          "+8%",
          "+10%"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения за эффект",
            "values": [
              "+4%",
              "+6%",
              "+8%",
              "+10%"
            ]
          },
          {
            "name": "Макс. скорость передвижения",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      }
    ]
  },
  "kez": {
    "personalSouvenirIds": [
      "resonant-uchigatana",
      "kraws-old-faithful",
      "adepts-talon",
      "shadowhawks-charm",
      "admirals-cutlass",
      "clasureme-cloak",
      "fishing-pole",
      "gummy-vitamin",
      "jaw-of-the-vile",
      "old-pebble",
      "oyo-malt-draught",
      "slom-whistle",
      "strygwyrs-tooth",
      "xins-flame",
      "blade-dance",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "kraws-old-faithful",
      "shadowhawks-charm"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "shadowhawks-charm"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 99,
        "to4Pct": 97,
        "segments": [
          0.99,
          0.98,
          0.98,
          0.97,
          0.94,
          0.92,
          0.92,
          0.89
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 95,
        "to4Pct": 92,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.92,
          0.81,
          0.77,
          0.75,
          0.45
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 94,
        "to4Pct": 88,
        "segments": [
          0.94,
          0.93,
          0.91,
          0.88,
          0.83,
          0.81,
          0.77,
          0.67
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 90,
        "to4Pct": 82,
        "segments": [
          0.9,
          0.89,
          0.86,
          0.82,
          0.72,
          0.67,
          0.65,
          0.5
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 69,
        "to4Pct": 53,
        "segments": [
          0.69,
          0.66,
          0.59,
          0.53,
          0.46,
          0.39,
          0.38,
          0.28
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 61,
        "to4Pct": 47,
        "segments": [
          0.61,
          0.56,
          0.51,
          0.47,
          0.17,
          0.1,
          0.09,
          0.07
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 39,
        "to4Pct": 10,
        "segments": [
          0.39,
          0.33,
          0.18,
          0.1,
          0.07,
          0.04,
          0.04,
          0.02
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 23,
        "to4Pct": 15,
        "segments": [
          0.23,
          0.2,
          0.17,
          0.15,
          0.04,
          0.02,
          0.01,
          0.01
        ]
      }
    ],
    "affixes": [
      {
        "id": "kz_a131",
        "abilityName": "Echo Slash",
        "abilityImg": "./assets/spells/kez_echo_slash.webp",
        "stat": "Урон от атаки",
        "values": [
          "+10%",
          "+15%",
          "+20%",
          "+25%"
        ],
        "stats": [
          {
            "name": "Урон от атаки",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a132",
        "abilityName": "Echo Slash",
        "abilityImg": "./assets/spells/kez_echo_slash.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a133",
        "abilityName": "Echo Slash",
        "abilityImg": "./assets/spells/kez_echo_slash.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a134",
        "abilityName": "Grappling Claw",
        "abilityImg": "./assets/spells/kez_grappling_claw.webp",
        "stat": "Дальность применения + Скорость притягивания",
        "values": [
          "+100",
          "+200",
          "+300",
          "+400"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+100",
              "+200",
              "+300",
              "+400"
            ]
          },
          {
            "name": "Скорость притягивания",
            "values": [
              "+400",
              "+800",
              "+1200",
              "+1600"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a135",
        "abilityName": "Grappling Claw",
        "abilityImg": "./assets/spells/kez_grappling_claw.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a136",
        "abilityName": "Grappling Claw",
        "abilityImg": "./assets/spells/kez_grappling_claw.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a137",
        "abilityName": "Kazurai Katana",
        "abilityImg": "./assets/spells/kez_kazurai_katana.webp",
        "stat": "Урон в секунду",
        "values": [
          "+3%",
          "+4%",
          "+5%",
          "+6%"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+3%",
              "+4%",
              "+5%",
              "+6%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a138",
        "abilityName": "Kazurai Katana",
        "abilityImg": "./assets/spells/kez_kazurai_katana.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a139",
        "abilityName": "Kazurai Katana",
        "abilityImg": "./assets/spells/kez_kazurai_katana.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a140",
        "abilityName": "Raptor Dance",
        "abilityImg": "./assets/spells/kez_raptor_dance.webp",
        "stat": "Число ударов",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Число ударов",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a141",
        "abilityName": "Raptor Dance",
        "abilityImg": "./assets/spells/kez_raptor_dance.webp",
        "stat": "Радиус ударов",
        "values": [
          "+50",
          "+100",
          "+150",
          "+200"
        ],
        "stats": [
          {
            "name": "Радиус ударов",
            "values": [
              "+50",
              "+100",
              "+150",
              "+200"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a142",
        "abilityName": "Raptor Dance",
        "abilityImg": "./assets/spells/kez_raptor_dance.webp",
        "stat": "Базовый урон",
        "values": [
          "+60",
          "+80",
          "+100",
          "+120"
        ],
        "stats": [
          {
            "name": "Базовый урон",
            "values": [
              "+60",
              "+80",
              "+100",
              "+120"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a143",
        "abilityName": "Raptor Dance",
        "abilityImg": "./assets/spells/kez_raptor_dance.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a144",
        "abilityName": "Raptor Dance",
        "abilityImg": "./assets/spells/kez_raptor_dance.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a145",
        "abilityName": "Falcon Rush",
        "abilityImg": "./assets/spells/kez_falcon_rush.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a146",
        "abilityName": "Falcon Rush",
        "abilityImg": "./assets/spells/kez_falcon_rush.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a147",
        "abilityName": "Falcon Rush",
        "abilityImg": "./assets/spells/kez_falcon_rush.webp",
        "stat": "Длительность",
        "values": [
          "+0,75",
          "+1,25",
          "+1,5",
          "+1,75"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+0,75",
              "+1,25",
              "+1,5",
              "+1,75"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a148",
        "abilityName": "Falcon Rush",
        "abilityImg": "./assets/spells/kez_falcon_rush.webp",
        "stat": "Урон повторных атак",
        "values": [
          "+6%",
          "+9%",
          "+12%",
          "+15%"
        ],
        "stats": [
          {
            "name": "Урон повторных атак",
            "values": [
              "+6%",
              "+9%",
              "+12%",
              "+15%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a149",
        "abilityName": "Talon Toss",
        "abilityImg": "./assets/spells/kez_talon_toss.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a150",
        "abilityName": "Talon Toss",
        "abilityImg": "./assets/spells/kez_talon_toss.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a151",
        "abilityName": "Talon Toss",
        "abilityImg": "./assets/spells/kez_talon_toss.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a152",
        "abilityName": "Talon Toss",
        "abilityImg": "./assets/spells/kez_talon_toss.webp",
        "stat": "Число отскоков",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Число отскоков",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a153",
        "abilityName": "Shodo Sai",
        "abilityImg": "./assets/spells/kez_shodo_sai.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a154",
        "abilityName": "Shodo Sai",
        "abilityImg": "./assets/spells/kez_shodo_sai.webp",
        "stat": "Критический урон",
        "values": [
          "+20%",
          "+25%",
          "+30%",
          "+35%"
        ],
        "stats": [
          {
            "name": "Критический урон",
            "values": [
              "+20%",
              "+25%",
              "+30%",
              "+35%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a155",
        "abilityName": "Shodo Sai",
        "abilityImg": "./assets/spells/kez_shodo_sai.webp",
        "stat": "Шанс критической атаки",
        "values": [
          "+3%",
          "+5%",
          "+7%",
          "+9%"
        ],
        "stats": [
          {
            "name": "Шанс критической атаки",
            "values": [
              "+3%",
              "+5%",
              "+7%",
              "+9%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a156",
        "abilityName": "Shodo Sai",
        "abilityImg": "./assets/spells/kez_shodo_sai.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a157",
        "abilityName": "Raven's Veil",
        "abilityImg": "./assets/spells/kez_ravens_veil.webp",
        "stat": "Длит. невидимости + Доп. скорость передвижения",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Длит. невидимости",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          },
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a158",
        "abilityName": "Raven's Veil",
        "abilityImg": "./assets/spells/kez_ravens_veil.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kz_a159",
        "abilityName": "Raven's Veil",
        "abilityImg": "./assets/spells/kez_ravens_veil.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "marci": {
    "personalSouvenirIds": [
      "tempest-wraps",
      "royal-escort-sash",
      "springstep-boots",
      "porters-gauntlets",
      "axe",
      "dark-rift-scythe",
      "kazurai-katana",
      "tether",
      "gummy-vitamin",
      "jaw-of-the-vile",
      "berserkers-blood",
      "old-pebble",
      "oyo-malt-draught",
      "slom-whistle",
      "veil-of-avernus",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "springstep-boots",
      "tempest-wraps"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "tempest-wraps"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 97,
        "to4Pct": 96,
        "segments": [
          0.97,
          0.97,
          0.97,
          0.96,
          0.91,
          0.89,
          0.88,
          0.84
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.95,
          0.95,
          0.93,
          0.82,
          0.79,
          0.77,
          0.51
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 92,
        "to4Pct": 85,
        "segments": [
          0.92,
          0.9,
          0.89,
          0.85,
          0.79,
          0.77,
          0.72,
          0.64
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 87,
        "to4Pct": 76,
        "segments": [
          0.87,
          0.84,
          0.82,
          0.76,
          0.66,
          0.61,
          0.58,
          0.45
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 59,
        "to4Pct": 46,
        "segments": [
          0.59,
          0.54,
          0.49,
          0.46,
          0.17,
          0.1,
          0.1,
          0.08
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 54,
        "to4Pct": 35,
        "segments": [
          0.54,
          0.48,
          0.42,
          0.35,
          0.27,
          0.23,
          0.22,
          0.15
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 39,
        "to4Pct": 10,
        "segments": [
          0.39,
          0.31,
          0.19,
          0.1,
          0.07,
          0.05,
          0.04,
          0.02
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 28,
        "to4Pct": 20,
        "segments": [
          0.28,
          0.25,
          0.22,
          0.2,
          0.05,
          0.03,
          0.02,
          0.01
        ]
      }
    ],
    "affixes": [
      {
        "id": "mc_a177",
        "abilityName": "Dispose",
        "abilityImg": "./assets/spells/marci_grapple.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a178",
        "abilityName": "Dispose",
        "abilityImg": "./assets/spells/marci_grapple.webp",
        "stat": "Длительность замедления + Замедление передвижения + Радиус",
        "values": [
          "+0,7",
          "+1",
          "+1,3",
          "+1,6"
        ],
        "stats": [
          {
            "name": "Длительность замедления",
            "values": [
              "+0,7",
              "+1",
              "+1,3",
              "+1,6"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+20%",
              "+26%",
              "+32%",
              "+38%"
            ]
          },
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a179",
        "abilityName": "Dispose",
        "abilityImg": "./assets/spells/marci_grapple.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a180",
        "abilityName": "Dispose",
        "abilityImg": "./assets/spells/marci_grapple.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a181",
        "abilityName": "Rebound",
        "abilityImg": "./assets/spells/marci_companion_run.webp",
        "stat": "Урон по области + Длительность оглушения",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон по области",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          },
          {
            "name": "Длительность оглушения",
            "values": [
              "+0,7",
              "+1",
              "+1,3",
              "+1,6"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a182",
        "abilityName": "Rebound",
        "abilityImg": "./assets/spells/marci_companion_run.webp",
        "stat": "Дальность применения + Дальность скачка и применения",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          },
          {
            "name": "Дальность скачка и применения",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a183",
        "abilityName": "Rebound",
        "abilityImg": "./assets/spells/marci_companion_run.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a184",
        "abilityName": "Rebound",
        "abilityImg": "./assets/spells/marci_companion_run.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a185",
        "abilityName": "Bodyguard",
        "abilityImg": "./assets/spells/marci_bodyguard.webp",
        "stat": "Вампиризм",
        "values": [
          "+9%",
          "+12%",
          "+15%",
          "+18%"
        ],
        "stats": [
          {
            "name": "Вампиризм",
            "values": [
              "+9%",
              "+12%",
              "+15%",
              "+18%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a186",
        "abilityName": "Bodyguard",
        "abilityImg": "./assets/spells/marci_bodyguard.webp",
        "stat": "Доп. урон атак от базового",
        "values": [
          "+9%",
          "+12%",
          "+15%",
          "+18%"
        ],
        "stats": [
          {
            "name": "Доп. урон атак от базового",
            "values": [
              "+9%",
              "+12%",
              "+15%",
              "+18%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a187",
        "abilityName": "Bodyguard",
        "abilityImg": "./assets/spells/marci_bodyguard.webp",
        "stat": "Здоровье общего барьера + Длительность",
        "values": [
          "+60",
          "+90",
          "+120",
          "+180"
        ],
        "stats": [
          {
            "name": "Здоровье общего барьера",
            "values": [
              "+60",
              "+90",
              "+120",
              "+180"
            ]
          },
          {
            "name": "Длительность",
            "values": [
              "+1,5",
              "+2",
              "+2,5",
              "+3"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a188",
        "abilityName": "Bodyguard",
        "abilityImg": "./assets/spells/marci_bodyguard.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a189",
        "abilityName": "Special Delivery",
        "abilityImg": "./assets/spells/marci_special_delivery.webp",
        "stat": "Радиус + Урон",
        "values": [
          "+20",
          "+40",
          "+60",
          "+80"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+20",
              "+40",
              "+60",
              "+80"
            ]
          },
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "mc_a190",
        "abilityName": "Unleash",
        "abilityImg": "./assets/spells/marci_unleash.webp",
        "stat": "Длительность + Ударов в комбинации ярости",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          },
          {
            "name": "Ударов в комбинации ярости",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a191",
        "abilityName": "Unleash",
        "abilityImg": "./assets/spells/marci_unleash.webp",
        "stat": "Радиус пульсации + Урон от пульсации",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус пульсации",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Урон от пульсации",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a192",
        "abilityName": "Unleash",
        "abilityImg": "./assets/spells/marci_unleash.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mc_a193",
        "abilityName": "Unleash",
        "abilityImg": "./assets/spells/marci_unleash.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "sniper": {
    "personalSouvenirIds": [
      "training-scope",
      "drum-magazine",
      "flak-bombs",
      "sawed-off-barrel",
      "calming-mask",
      "chaotic-sacrifice",
      "clasureme-cloak",
      "kazurai-katana",
      "gatling-core",
      "gummy-vitamin",
      "jaw-of-the-vile",
      "moon-glaive",
      "side-gunner",
      "slyraks-heart",
      "death-ward",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "training-scope"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "training-scope"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.92,
          0.91,
          0.89,
          0.82,
          0.79,
          0.77,
          0.71
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 85,
        "segments": [
          0.92,
          0.9,
          0.88,
          0.85,
          0.71,
          0.67,
          0.64,
          0.45
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 87,
        "to4Pct": 78,
        "segments": [
          0.87,
          0.85,
          0.82,
          0.78,
          0.71,
          0.69,
          0.65,
          0.58
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 80,
        "to4Pct": 62,
        "segments": [
          0.79,
          0.75,
          0.72,
          0.62,
          0.51,
          0.47,
          0.44,
          0.33
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 68,
        "to4Pct": 52,
        "segments": [
          0.68,
          0.63,
          0.58,
          0.52,
          0.44,
          0.39,
          0.37,
          0.27
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 50,
        "to4Pct": 37,
        "segments": [
          0.5,
          0.44,
          0.4,
          0.37,
          0.13,
          0.1,
          0.09,
          0.08
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 37,
        "to4Pct": 11,
        "segments": [
          0.37,
          0.3,
          0.19,
          0.11,
          0.08,
          0.06,
          0.05,
          0.04
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 17,
        "to4Pct": 9,
        "segments": [
          0.17,
          0.14,
          0.12,
          0.09,
          0.03,
          0.02,
          0.01,
          0.01
        ]
      }
    ],
    "affixes": [
      {
        "id": "sn_a038",
        "abilityName": "Shrapnel",
        "abilityImg": "./assets/spells/sniper_shrapnel.webp",
        "stat": "Урон",
        "values": [
          "+25",
          "+45",
          "+65",
          "+85"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+25",
              "+45",
              "+65",
              "+85"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a039",
        "abilityName": "Shrapnel",
        "abilityImg": "./assets/spells/sniper_shrapnel.webp",
        "stat": "Радиус",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a040",
        "abilityName": "Shrapnel",
        "abilityImg": "./assets/spells/sniper_shrapnel.webp",
        "stat": "Время восстановления заряда + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Время восстановления заряда",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a041",
        "abilityName": "Shrapnel",
        "abilityImg": "./assets/spells/sniper_shrapnel.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a042",
        "abilityName": "Headshot",
        "abilityImg": "./assets/spells/sniper_headshot.webp",
        "stat": "Урон + Макс. дальность отталкивания",
        "values": [
          "+30",
          "+45",
          "+60",
          "+75"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+30",
              "+45",
              "+60",
              "+75"
            ]
          },
          {
            "name": "Макс. дальность отталкивания",
            "values": [
              "+15",
              "+20",
              "+25",
              "+30"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a043",
        "abilityName": "Headshot",
        "abilityImg": "./assets/spells/sniper_headshot.webp",
        "stat": "Шанс",
        "values": [
          "+4%",
          "+6%",
          "+8%",
          "+10%"
        ],
        "stats": [
          {
            "name": "Шанс",
            "values": [
              "+4%",
              "+6%",
              "+8%",
              "+10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a044",
        "abilityName": "Headshot",
        "abilityImg": "./assets/spells/sniper_headshot.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a045",
        "abilityName": "Take Aim",
        "abilityImg": "./assets/spells/sniper_take_aim.webp",
        "stat": "Доп. дальность атаки при активации + Доп. дальность атаки пассивно",
        "values": [
          "+75",
          "+100",
          "+125",
          "+150"
        ],
        "stats": [
          {
            "name": "Доп. дальность атаки при активации",
            "values": [
              "+75",
              "+100",
              "+125",
              "+150"
            ]
          },
          {
            "name": "Доп. дальность атаки пассивно",
            "values": [
              "+30",
              "+40",
              "+50",
              "+60"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a046",
        "abilityName": "Take Aim",
        "abilityImg": "./assets/spells/sniper_take_aim.webp",
        "stat": "Длительность",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a047",
        "abilityName": "Take Aim",
        "abilityImg": "./assets/spells/sniper_take_aim.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a048",
        "abilityName": "Concussive Grenade",
        "abilityImg": "./assets/spells/sniper_concussive_grenade.webp",
        "stat": "Урон + Дальность толчка",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Дальность толчка",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a049",
        "abilityName": "Concussive Grenade",
        "abilityImg": "./assets/spells/sniper_concussive_grenade.webp",
        "stat": "Радиус + Замедление передвижения + Длительность замедления",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          },
          {
            "name": "Длительность замедления",
            "values": [
              "+1,25",
              "+1,5",
              "+1,75",
              "+2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a050",
        "abilityName": "Keen Scope",
        "abilityImg": "./assets/spells/sniper_keen_scope.webp",
        "stat": "Дополнительный урон",
        "values": [
          "+0,25%",
          "+0,5%",
          "+0,75%",
          "+1%"
        ],
        "stats": [
          {
            "name": "Дополнительный урон",
            "values": [
              "+0,25%",
              "+0,5%",
              "+0,75%",
              "+1%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "sn_a051",
        "abilityName": "Assassinate",
        "abilityImg": "./assets/spells/sniper_assassinate.webp",
        "stat": "Урон",
        "values": [
          "+175",
          "+250",
          "+325",
          "+400"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+175",
              "+250",
              "+325",
              "+400"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a052",
        "abilityName": "Assassinate",
        "abilityImg": "./assets/spells/sniper_assassinate.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sn_a053",
        "abilityName": "Assassinate",
        "abilityImg": "./assets/spells/sniper_assassinate.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "ursa": {
    "personalSouvenirIds": [
      "bear-scouts-sash",
      "rampage-paws",
      "sharp-shredders",
      "dirty-claws",
      "axe",
      "dark-rift-scythe",
      "azwraiths-spear",
      "fishing-pole",
      "kazurai-katana",
      "jaw-of-the-vile",
      "old-pebble",
      "oyo-malt-draught",
      "slyraks-heart",
      "veil-of-avernus",
      "blade-dance",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "rampage-paws"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "rampage-paws"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 95,
        "to4Pct": 91,
        "segments": [
          0.95,
          0.94,
          0.94,
          0.91,
          0.85,
          0.82,
          0.8,
          0.75
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 93,
        "to4Pct": 87,
        "segments": [
          0.93,
          0.91,
          0.9,
          0.87,
          0.74,
          0.7,
          0.67,
          0.48
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 88,
        "to4Pct": 78,
        "segments": [
          0.88,
          0.85,
          0.83,
          0.78,
          0.71,
          0.69,
          0.64,
          0.56
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 82,
        "to4Pct": 69,
        "segments": [
          0.82,
          0.79,
          0.76,
          0.69,
          0.58,
          0.55,
          0.52,
          0.39
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 56,
        "to4Pct": 38,
        "segments": [
          0.56,
          0.51,
          0.46,
          0.38,
          0.32,
          0.28,
          0.26,
          0.2
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 55,
        "to4Pct": 40,
        "segments": [
          0.55,
          0.48,
          0.44,
          0.4,
          0.15,
          0.11,
          0.1,
          0.08
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 37,
        "to4Pct": 11,
        "segments": [
          0.37,
          0.29,
          0.2,
          0.11,
          0.07,
          0.05,
          0.03,
          0.03
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 24,
        "to4Pct": 17,
        "segments": [
          0.24,
          0.21,
          0.19,
          0.16,
          0.05,
          0.03,
          0.02,
          0.01
        ]
      }
    ],
    "affixes": [
      {
        "id": "ur_a355",
        "abilityName": "Earthshock",
        "abilityImg": "./assets/spells/ursa_earthshock.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a356",
        "abilityName": "Earthshock",
        "abilityImg": "./assets/spells/ursa_earthshock.webp",
        "stat": "Радиус + Дальность прыжка + Замедление передвижения",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          },
          {
            "name": "Дальность прыжка",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+5%",
              "+8%",
              "+11%",
              "+14%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a357",
        "abilityName": "Earthshock",
        "abilityImg": "./assets/spells/ursa_earthshock.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a358",
        "abilityName": "Overpower",
        "abilityImg": "./assets/spells/ursa_overpower.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a359",
        "abilityName": "Overpower",
        "abilityImg": "./assets/spells/ursa_overpower.webp",
        "stat": "Атак",
        "values": [
          "—",
          "+1",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Атак",
            "values": [
              "—",
              "+1",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a360",
        "abilityName": "Overpower",
        "abilityImg": "./assets/spells/ursa_overpower.webp",
        "stat": "Доп. скорость атаки",
        "values": [
          "+40",
          "+60",
          "+80",
          "+100"
        ],
        "stats": [
          {
            "name": "Доп. скорость атаки",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a361",
        "abilityName": "Fury Swipes",
        "abilityImg": "./assets/spells/ursa_fury_swipes.webp",
        "stat": "Урон за атаку",
        "values": [
          "+8",
          "+10",
          "+12",
          "+14"
        ],
        "stats": [
          {
            "name": "Урон за атаку",
            "values": [
              "+8",
              "+10",
              "+12",
              "+14"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a362",
        "abilityName": "Fury Swipes",
        "abilityImg": "./assets/spells/ursa_fury_swipes.webp",
        "stat": "Макс. число эффектов + Время сброса + Время сброса (боссы)",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Макс. число эффектов",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          },
          {
            "name": "Время сброса",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          },
          {
            "name": "Время сброса (боссы)",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a363",
        "abilityName": "Maul",
        "abilityImg": "./assets/spells/ursa_maul.webp",
        "stat": "Урон от здоровья",
        "values": [
          "+0,2%",
          "+0,3%",
          "+0,4%",
          "+0,5%"
        ],
        "stats": [
          {
            "name": "Урон от здоровья",
            "values": [
              "+0,2%",
              "+0,3%",
              "+0,4%",
              "+0,5%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "ur_a364",
        "abilityName": "Enrage",
        "abilityImg": "./assets/spells/ursa_enrage.webp",
        "stat": "Перезарядка",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a365",
        "abilityName": "Enrage",
        "abilityImg": "./assets/spells/ursa_enrage.webp",
        "stat": "Снижение урона",
        "values": [
          "+2%",
          "+3%",
          "+4%",
          "+5%"
        ],
        "stats": [
          {
            "name": "Снижение урона",
            "values": [
              "+2%",
              "+3%",
              "+4%",
              "+5%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ur_a366",
        "abilityName": "Enrage",
        "abilityImg": "./assets/spells/ursa_enrage.webp",
        "stat": "Длительность",
        "values": [
          "+0,6",
          "+0,9",
          "+1,2",
          "+1,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+0,6",
              "+0,9",
              "+1,2",
              "+1,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "kunkka": {
    "personalSouvenirIds": [
      "captains-wheel",
      "claddish-cutlass",
      "tiny-boat",
      "sea-legs",
      "axe",
      "clasureme-cloak",
      "explosive-boots",
      "fishing-pole",
      "old-pebble",
      "oyo-malt-draught",
      "rigwarls-backplate",
      "slom-whistle",
      "slyraks-heart",
      "strygwyrs-tooth",
      "trample-claws",
      "veil-of-avernus"
    ],
    "ultLv1SouvenirIds": [
      "captains-wheel",
      "tiny-boat"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "captains-wheel"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 97,
        "to4Pct": 94,
        "segments": [
          0.97,
          0.96,
          0.95,
          0.94,
          0.9,
          0.88,
          0.87,
          0.83
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 95,
        "to4Pct": 91,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.91,
          0.81,
          0.78,
          0.75,
          0.55
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 86,
        "to4Pct": 79,
        "segments": [
          0.86,
          0.84,
          0.82,
          0.79,
          0.72,
          0.7,
          0.65,
          0.59
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 86,
        "to4Pct": 75,
        "segments": [
          0.86,
          0.83,
          0.81,
          0.75,
          0.64,
          0.6,
          0.57,
          0.43
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 55,
        "to4Pct": 43,
        "segments": [
          0.55,
          0.5,
          0.46,
          0.43,
          0.16,
          0.11,
          0.1,
          0.08
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 45,
        "to4Pct": 35,
        "segments": [
          0.45,
          0.42,
          0.39,
          0.35,
          0.15,
          0.11,
          0.08,
          0.05
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 39,
        "to4Pct": 11,
        "segments": [
          0.39,
          0.32,
          0.19,
          0.11,
          0.07,
          0.05,
          0.04,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 34,
        "to4Pct": 17,
        "segments": [
          0.34,
          0.28,
          0.23,
          0.17,
          0.12,
          0.1,
          0.09,
          0.06
        ]
      }
    ],
    "affixes": [
      {
        "id": "kk_a072",
        "abilityName": "Torrent",
        "abilityImg": "./assets/spells/kunkka_torrent.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a073",
        "abilityName": "Torrent",
        "abilityImg": "./assets/spells/kunkka_torrent.webp",
        "stat": "Радиус + Замедление передвижения",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a074",
        "abilityName": "Torrent",
        "abilityImg": "./assets/spells/kunkka_torrent.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a075",
        "abilityName": "Torrent",
        "abilityImg": "./assets/spells/kunkka_torrent.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a076",
        "abilityName": "Tidebringer",
        "abilityImg": "./assets/spells/kunkka_tidebringer.webp",
        "stat": "Дополнительный урон + Прорубающий урон",
        "values": [
          "+40",
          "+70",
          "+100",
          "+130"
        ],
        "stats": [
          {
            "name": "Дополнительный урон",
            "values": [
              "+40",
              "+70",
              "+100",
              "+130"
            ]
          },
          {
            "name": "Прорубающий урон",
            "values": [
              "+25%",
              "+30%",
              "+35%",
              "+40%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a077",
        "abilityName": "Tidebringer",
        "abilityImg": "./assets/spells/kunkka_tidebringer.webp",
        "stat": "Дальность прорубания",
        "values": [
          "+125",
          "+150",
          "+175",
          "+200"
        ],
        "stats": [
          {
            "name": "Дальность прорубания",
            "values": [
              "+125",
              "+150",
              "+175",
              "+200"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a078",
        "abilityName": "Tidebringer",
        "abilityImg": "./assets/spells/kunkka_tidebringer.webp",
        "stat": "Перезарядка",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a079",
        "abilityName": "Tidebringer",
        "abilityImg": "./assets/spells/kunkka_tidebringer.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a080",
        "abilityName": "X Marks the Spot",
        "abilityImg": "./assets/spells/kunkka_x_marks_the_spot.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a081",
        "abilityName": "X Marks the Spot",
        "abilityImg": "./assets/spells/kunkka_x_marks_the_spot.webp",
        "stat": "Урон от возвращения",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон от возвращения",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a082",
        "abilityName": "X Marks the Spot",
        "abilityImg": "./assets/spells/kunkka_x_marks_the_spot.webp",
        "stat": "Доп. скорость передвижения + Доп. броня",
        "values": [
          "+8%",
          "+12%",
          "+16%",
          "+20%"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+8%",
              "+12%",
              "+16%",
              "+20%"
            ]
          },
          {
            "name": "Доп. броня",
            "values": [
              "+5",
              "+6",
              "+7",
              "+8"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a083",
        "abilityName": "Admiral's Rum",
        "abilityImg": "./assets/spells/kunkka_admirals_rum.webp",
        "stat": "Откладываемый урон + Перезарядка",
        "values": [
          "+3%",
          "+5%",
          "+7%",
          "+9%"
        ],
        "stats": [
          {
            "name": "Откладываемый урон",
            "values": [
              "+3%",
              "+5%",
              "+7%",
              "+9%"
            ]
          },
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "kk_a084",
        "abilityName": "Tidal Wave",
        "abilityImg": "./assets/spells/kunkka_tidal_wave.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a085",
        "abilityName": "Tidal Wave",
        "abilityImg": "./assets/spells/kunkka_tidal_wave.webp",
        "stat": "Радиус + Длительность толчка",
        "values": [
          "+75",
          "+100",
          "+125",
          "+150"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+75",
              "+100",
              "+125",
              "+150"
            ]
          },
          {
            "name": "Длительность толчка",
            "values": [
              "+0,25",
              "+0,5",
              "+0,75",
              "+1"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a086",
        "abilityName": "Ghostship",
        "abilityImg": "./assets/spells/kunkka_ghostship.webp",
        "stat": "Урон",
        "values": [
          "+160",
          "+240",
          "+320",
          "+400"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+160",
              "+240",
              "+320",
              "+400"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a087",
        "abilityName": "Ghostship",
        "abilityImg": "./assets/spells/kunkka_ghostship.webp",
        "stat": "Ширина + Длительность оглушения",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Ширина",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Длительность оглушения",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a088",
        "abilityName": "Ghostship",
        "abilityImg": "./assets/spells/kunkka_ghostship.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a089",
        "abilityName": "Ghostship",
        "abilityImg": "./assets/spells/kunkka_ghostship.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kk_a090",
        "abilityName": "Ghostship",
        "abilityImg": "./assets/spells/kunkka_ghostship.webp",
        "stat": "Число доп. кораблей",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Число доп. кораблей",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "kk_a091",
        "abilityName": "Ghostship",
        "abilityImg": "./assets/spells/kunkka_ghostship.webp",
        "stat": "Урон ядер + Число залпов",
        "values": [
          "+10%",
          "+15%",
          "+20%",
          "+25%"
        ],
        "stats": [
          {
            "name": "Урон ядер",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          },
          {
            "name": "Число залпов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      }
    ]
  },
  "mars": {
    "personalSouvenirIds": [
      "colosseum",
      "legion-standard",
      "boomstick",
      "total-rebuke",
      "dark-rift-scythe",
      "calming-mask",
      "fishing-pole",
      "tether",
      "berserkers-blood",
      "old-pebble",
      "oyo-malt-draught",
      "rigwarls-backplate",
      "shadow-priests-chasuble",
      "slom-whistle",
      "trample-claws",
      "veil-of-avernus"
    ],
    "ultLv1SouvenirIds": [],
    "ultMaxLvPlus1SouvenirIds": [],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.95,
          0.95,
          0.93,
          0.88,
          0.86,
          0.84,
          0.8
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 95,
        "to4Pct": 90,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.9,
          0.79,
          0.76,
          0.73,
          0.52
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 85,
        "to4Pct": 76,
        "segments": [
          0.85,
          0.82,
          0.81,
          0.76,
          0.69,
          0.66,
          0.61,
          0.54
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 85,
        "to4Pct": 72,
        "segments": [
          0.85,
          0.81,
          0.79,
          0.72,
          0.61,
          0.57,
          0.54,
          0.41
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 58,
        "to4Pct": 45,
        "segments": [
          0.58,
          0.53,
          0.49,
          0.44,
          0.18,
          0.13,
          0.12,
          0.1
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 42,
        "to4Pct": 32,
        "segments": [
          0.42,
          0.38,
          0.35,
          0.32,
          0.13,
          0.1,
          0.06,
          0.04
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 42,
        "to4Pct": 14,
        "segments": [
          0.42,
          0.33,
          0.23,
          0.14,
          0.09,
          0.07,
          0.05,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 29,
        "to4Pct": 14,
        "segments": [
          0.29,
          0.23,
          0.19,
          0.13,
          0.09,
          0.08,
          0.07,
          0.05
        ]
      }
    ],
    "affixes": [
      {
        "id": "ms_a092",
        "abilityName": "Spear of Mars",
        "abilityImg": "./assets/spells/mars_spear.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a093",
        "abilityName": "Spear of Mars",
        "abilityImg": "./assets/spells/mars_spear.webp",
        "stat": "Длительность оглушения + Ширина копья",
        "values": [
          "+0,4",
          "+0,6",
          "+0,8",
          "+1"
        ],
        "stats": [
          {
            "name": "Длительность оглушения",
            "values": [
              "+0,4",
              "+0,6",
              "+0,8",
              "+1"
            ]
          },
          {
            "name": "Ширина копья",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a094",
        "abilityName": "Spear of Mars",
        "abilityImg": "./assets/spells/mars_spear.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a095",
        "abilityName": "Spear of Mars",
        "abilityImg": "./assets/spells/mars_spear.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a096",
        "abilityName": "Spear of Mars",
        "abilityImg": "./assets/spells/mars_spear.webp",
        "stat": "Макс. пронзённых капитанов + Урон копья в секунду",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Макс. пронзённых капитанов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "Урон копья в секунду",
            "values": [
              "+6",
              "+9",
              "+12",
              "+15"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a097",
        "abilityName": "God's Rebuke",
        "abilityImg": "./assets/spells/mars_gods_rebuke.webp",
        "stat": "Критический урон",
        "values": [
          "+50%",
          "+75%",
          "+100%",
          "+125%"
        ],
        "stats": [
          {
            "name": "Критический урон",
            "values": [
              "+50%",
              "+75%",
              "+100%",
              "+125%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a098",
        "abilityName": "God's Rebuke",
        "abilityImg": "./assets/spells/mars_gods_rebuke.webp",
        "stat": "Доп. урон по капитанам и боссам",
        "values": [
          "+35",
          "+65",
          "+95",
          "+125"
        ],
        "stats": [
          {
            "name": "Доп. урон по капитанам и боссам",
            "values": [
              "+35",
              "+65",
              "+95",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a099",
        "abilityName": "God's Rebuke",
        "abilityImg": "./assets/spells/mars_gods_rebuke.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a100",
        "abilityName": "God's Rebuke",
        "abilityImg": "./assets/spells/mars_gods_rebuke.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a101",
        "abilityName": "Bulwark",
        "abilityImg": "./assets/spells/mars_bulwark.webp",
        "stat": "Снижение урона спереди + Снижение урона сбоку",
        "values": [
          "+2%",
          "+3%",
          "+4%",
          "+5%"
        ],
        "stats": [
          {
            "name": "Снижение урона спереди",
            "values": [
              "+2%",
              "+3%",
              "+4%",
              "+5%"
            ]
          },
          {
            "name": "Снижение урона сбоку",
            "values": [
              "+1%",
              "+2%",
              "+3%",
              "+4%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a102",
        "abilityName": "Bulwark",
        "abilityImg": "./assets/spells/mars_bulwark.webp",
        "stat": "Штраф к скорости при активации + Доп. броня",
        "values": [
          "−4%",
          "−8%",
          "−12%",
          "−16%"
        ],
        "stats": [
          {
            "name": "Штраф к скорости при активации",
            "values": [
              "−4%",
              "−8%",
              "−12%",
              "−16%"
            ]
          },
          {
            "name": "Доп. броня",
            "values": [
              "+3",
              "+5",
              "+7",
              "+9"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a103",
        "abilityName": "Bulwark",
        "abilityImg": "./assets/spells/mars_bulwark.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a104",
        "abilityName": "Dauntless",
        "abilityImg": "./assets/spells/mars_spear.webp",
        "stat": "Восстановление здоровья за существо + Восстановление % здоровья за капитана + Восстановление % здоровья за босса",
        "values": [
          "+0,5",
          "+1",
          "+1,5",
          "+2"
        ],
        "stats": [
          {
            "name": "Восстановление здоровья за существо",
            "values": [
              "+0,5",
              "+1",
              "+1,5",
              "+2"
            ]
          },
          {
            "name": "Восстановление % здоровья за капитана",
            "values": [
              "+2,5",
              "+5",
              "+7,5",
              "+10"
            ]
          },
          {
            "name": "Восстановление % здоровья за босса",
            "values": [
              "+5",
              "+10",
              "+15",
              "+20"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "ms_a105",
        "abilityName": "Arena Of Blood",
        "abilityImg": "./assets/spells/mars_arena_of_blood.webp",
        "stat": "Урон копья",
        "values": [
          "+80",
          "+120",
          "+160",
          "+200"
        ],
        "stats": [
          {
            "name": "Урон копья",
            "values": [
              "+80",
              "+120",
              "+160",
              "+200"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a106",
        "abilityName": "Arena Of Blood",
        "abilityImg": "./assets/spells/mars_arena_of_blood.webp",
        "stat": "Восстановление здоровья союзников",
        "values": [
          "+40",
          "+60",
          "+80",
          "+100"
        ],
        "stats": [
          {
            "name": "Восстановление здоровья союзников",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a107",
        "abilityName": "Arena Of Blood",
        "abilityImg": "./assets/spells/mars_arena_of_blood.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a108",
        "abilityName": "Arena Of Blood",
        "abilityImg": "./assets/spells/mars_arena_of_blood.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ms_a109",
        "abilityName": "Arena Of Blood",
        "abilityImg": "./assets/spells/mars_arena_of_blood.webp",
        "stat": "Урон усиления за убийство + Лечение и мана за убийство",
        "values": [
          "+10%",
          "+15%",
          "+20%",
          "+25%"
        ],
        "stats": [
          {
            "name": "Урон усиления за убийство",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          },
          {
            "name": "Лечение и мана за убийство",
            "values": [
              "+5%",
              "+10%",
              "+15%",
              "+20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      }
    ]
  },
  "timbersaw": {
    "personalSouvenirIds": [
      "warped-saw",
      "barbed-plate",
      "whirlwind-rig",
      "lifeline-chain",
      "axe",
      "ball-of-light",
      "clasureme-cloak",
      "explosive-boots",
      "keen-beacon",
      "nishai-totem",
      "old-pebble",
      "oyo-malt-draught",
      "slom-whistle",
      "trample-claws",
      "veil-of-avernus",
      "death-ward"
    ],
    "ultLv1SouvenirIds": [
      "barbed-plate",
      "warped-saw"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "warped-saw"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 95,
        "to4Pct": 92,
        "segments": [
          0.95,
          0.94,
          0.94,
          0.92,
          0.86,
          0.83,
          0.81,
          0.76
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 93,
        "to4Pct": 88,
        "segments": [
          0.93,
          0.92,
          0.91,
          0.88,
          0.77,
          0.73,
          0.71,
          0.52
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 82,
        "to4Pct": 67,
        "segments": [
          0.81,
          0.78,
          0.75,
          0.67,
          0.55,
          0.52,
          0.48,
          0.37
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 81,
        "to4Pct": 71,
        "segments": [
          0.81,
          0.78,
          0.77,
          0.71,
          0.63,
          0.61,
          0.56,
          0.49
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 56,
        "to4Pct": 42,
        "segments": [
          0.56,
          0.5,
          0.46,
          0.42,
          0.18,
          0.14,
          0.13,
          0.1
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 54,
        "to4Pct": 42,
        "segments": [
          0.54,
          0.51,
          0.46,
          0.42,
          0.32,
          0.25,
          0.22,
          0.14
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 41,
        "to4Pct": 13,
        "segments": [
          0.41,
          0.31,
          0.24,
          0.13,
          0.08,
          0.07,
          0.05,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 14,
        "to4Pct": 6,
        "segments": [
          0.14,
          0.1,
          0.08,
          0.06,
          0.03,
          0.03,
          0.02,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "tb_a214",
        "abilityName": "Whirling Death",
        "abilityImg": "./assets/spells/shredder_whirling_death.webp",
        "stat": "Радиус + Доп. атрибуты за существо",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          },
          {
            "name": "Доп. атрибуты за существо",
            "values": [
              "+0,35",
              "+0,65",
              "+0,95",
              "+1,25"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a215",
        "abilityName": "Whirling Death",
        "abilityImg": "./assets/spells/shredder_whirling_death.webp",
        "stat": "Урон + Доп. урон за дерево",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Доп. урон за дерево",
            "values": [
              "+8",
              "+11",
              "+14",
              "+17"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a216",
        "abilityName": "Whirling Death",
        "abilityImg": "./assets/spells/shredder_whirling_death.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a217",
        "abilityName": "Whirling Death",
        "abilityImg": "./assets/spells/shredder_whirling_death.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a218",
        "abilityName": "Timber Chain",
        "abilityImg": "./assets/spells/shredder_timber_chain.webp",
        "stat": "Дальность применения + Скорость",
        "values": [
          "+190",
          "+285",
          "+380",
          "+475"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+190",
              "+285",
              "+380",
              "+475"
            ]
          },
          {
            "name": "Скорость",
            "values": [
              "+375",
              "+565",
              "+755",
              "+945"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a219",
        "abilityName": "Timber Chain",
        "abilityImg": "./assets/spells/shredder_timber_chain.webp",
        "stat": "Радиус + Урон",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a220",
        "abilityName": "Timber Chain",
        "abilityImg": "./assets/spells/shredder_timber_chain.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a221",
        "abilityName": "Timber Chain",
        "abilityImg": "./assets/spells/shredder_timber_chain.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a222",
        "abilityName": "Reactive Armor",
        "abilityImg": "./assets/spells/shredder_reactive_armor.webp",
        "stat": "Доп. броня + Доп. восстановление здоровья",
        "values": [
          "+0,15",
          "+0,25",
          "+0,35",
          "+0,45"
        ],
        "stats": [
          {
            "name": "Доп. броня",
            "values": [
              "+0,15",
              "+0,25",
              "+0,35",
              "+0,45"
            ]
          },
          {
            "name": "Доп. восстановление здоровья",
            "values": [
              "+0,15",
              "+0,25",
              "+0,35",
              "+0,45"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a223",
        "abilityName": "Reactive Armor",
        "abilityImg": "./assets/spells/shredder_reactive_armor.webp",
        "stat": "Максимум эффектов",
        "values": [
          "+5",
          "+8",
          "+11",
          "+14"
        ],
        "stats": [
          {
            "name": "Максимум эффектов",
            "values": [
              "+5",
              "+8",
              "+11",
              "+14"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a224",
        "abilityName": "Reactive Armor",
        "abilityImg": "./assets/spells/shredder_reactive_armor.webp",
        "stat": "Длительность эффекта",
        "values": [
          "+1,75",
          "+2",
          "+2,25",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность эффекта",
            "values": [
              "+1,75",
              "+2",
              "+2,25",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a225",
        "abilityName": "Reactive Armor",
        "abilityImg": "./assets/spells/shredder_reactive_armor.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a226",
        "abilityName": "Flamethrower",
        "abilityImg": "./assets/spells/shredder_flamethrower.webp",
        "stat": "Урон в секунду + Ширина + Дальность",
        "values": [
          "+24",
          "+36",
          "+48",
          "+60"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+24",
              "+36",
              "+48",
              "+60"
            ]
          },
          {
            "name": "Ширина",
            "values": [
              "+30",
              "+45",
              "+60",
              "+75"
            ]
          },
          {
            "name": "Дальность",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a227",
        "abilityName": "Flamethrower",
        "abilityImg": "./assets/spells/shredder_flamethrower.webp",
        "stat": "Длительность",
        "values": [
          "+1,5",
          "+2",
          "+2,5",
          "+3"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1,5",
              "+2",
              "+2,5",
              "+3"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a228",
        "abilityName": "Chakram",
        "abilityImg": "./assets/spells/shredder_chakram.webp",
        "stat": "Радиус",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a229",
        "abilityName": "Chakram",
        "abilityImg": "./assets/spells/shredder_chakram.webp",
        "stat": "Моментальный урон + Урон в секунду",
        "values": [
          "+80",
          "+120",
          "+160",
          "+200"
        ],
        "stats": [
          {
            "name": "Моментальный урон",
            "values": [
              "+80",
              "+120",
              "+160",
              "+200"
            ]
          },
          {
            "name": "Урон в секунду",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a230",
        "abilityName": "Chakram",
        "abilityImg": "./assets/spells/shredder_chakram.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tb_a231",
        "abilityName": "Exposure Therapy",
        "abilityImg": "./assets/spells/shredder_exposure_therapy.webp",
        "stat": "Восстановление маны",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Восстановление маны",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      }
    ]
  },
  "axe": {
    "personalSouvenirIds": [
      "raging-rotor",
      "bloody-banner",
      "executioners-whetstone",
      "bloody-stew",
      "dark-rift-scythe",
      "calming-mask",
      "fishing-pole",
      "tether",
      "berserkers-blood",
      "old-pebble",
      "oyo-malt-draught",
      "rigwarls-backplate",
      "shadow-priests-chasuble",
      "slom-whistle",
      "trample-claws",
      "veil-of-avernus"
    ],
    "ultLv1SouvenirIds": [],
    "ultMaxLvPlus1SouvenirIds": [],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.92,
          0.92,
          0.89,
          0.83,
          0.8,
          0.78,
          0.72
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 91,
        "to4Pct": 85,
        "segments": [
          0.91,
          0.89,
          0.88,
          0.85,
          0.73,
          0.69,
          0.66,
          0.49
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 83,
        "to4Pct": 73,
        "segments": [
          0.83,
          0.8,
          0.78,
          0.73,
          0.65,
          0.63,
          0.58,
          0.5
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 79,
        "to4Pct": 64,
        "segments": [
          0.79,
          0.75,
          0.72,
          0.64,
          0.52,
          0.48,
          0.45,
          0.34
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 56,
        "to4Pct": 41,
        "segments": [
          0.56,
          0.5,
          0.46,
          0.41,
          0.19,
          0.15,
          0.14,
          0.11
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 48,
        "to4Pct": 19,
        "segments": [
          0.48,
          0.39,
          0.31,
          0.19,
          0.14,
          0.12,
          0.09,
          0.06
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 33,
        "to4Pct": 22,
        "segments": [
          0.33,
          0.29,
          0.25,
          0.22,
          0.14,
          0.11,
          0.09,
          0.07
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 23,
        "to4Pct": 11,
        "segments": [
          0.23,
          0.18,
          0.15,
          0.11,
          0.08,
          0.07,
          0.06,
          0.04
        ]
      }
    ],
    "affixes": [
      {
        "id": "ax_a232",
        "abilityName": "Berserker's Call",
        "abilityImg": "./assets/spells/axe_berserkers_call.webp",
        "stat": "Доп. броня + Доп. скорость атаки",
        "values": [
          "+8",
          "+12",
          "+16",
          "+20"
        ],
        "stats": [
          {
            "name": "Доп. броня",
            "values": [
              "+8",
              "+12",
              "+16",
              "+20"
            ]
          },
          {
            "name": "Доп. скорость атаки",
            "values": [
              "+20",
              "+40",
              "+60",
              "+80"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a233",
        "abilityName": "Berserker's Call",
        "abilityImg": "./assets/spells/axe_berserkers_call.webp",
        "stat": "Радиус + Длительность",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          },
          {
            "name": "Длительность",
            "values": [
              "+0,7",
              "+1",
              "+1,3",
              "+1,6"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a234",
        "abilityName": "Berserker's Call",
        "abilityImg": "./assets/spells/axe_berserkers_call.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a235",
        "abilityName": "Berserker's Call",
        "abilityImg": "./assets/spells/axe_berserkers_call.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a236",
        "abilityName": "Battle Hunger",
        "abilityImg": "./assets/spells/axe_battle_hunger.webp",
        "stat": "Длительность",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a237",
        "abilityName": "Battle Hunger",
        "abilityImg": "./assets/spells/axe_battle_hunger.webp",
        "stat": "Вампиризм + Лечение в секунду",
        "values": [
          "+3%",
          "+5%",
          "+7%",
          "+9%"
        ],
        "stats": [
          {
            "name": "Вампиризм",
            "values": [
              "+3%",
              "+5%",
              "+7%",
              "+9%"
            ]
          },
          {
            "name": "Лечение в секунду",
            "values": [
              "+6",
              "+9",
              "+12",
              "+15"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a238",
        "abilityName": "Battle Hunger",
        "abilityImg": "./assets/spells/axe_battle_hunger.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a239",
        "abilityName": "Battle Hunger",
        "abilityImg": "./assets/spells/axe_battle_hunger.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a240",
        "abilityName": "Counter Helix",
        "abilityImg": "./assets/spells/axe_counter_helix.webp",
        "stat": "Урон",
        "values": [
          "+40",
          "+70",
          "+100",
          "+130"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+40",
              "+70",
              "+100",
              "+130"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a241",
        "abilityName": "Counter Helix",
        "abilityImg": "./assets/spells/axe_counter_helix.webp",
        "stat": "Радиус",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a242",
        "abilityName": "Counter Helix",
        "abilityImg": "./assets/spells/axe_counter_helix.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a243",
        "abilityName": "Counter Helix",
        "abilityImg": "./assets/spells/axe_counter_helix.webp",
        "stat": "Уменьшение урона от атак",
        "values": [
          "+3",
          "+5",
          "+7",
          "+9"
        ],
        "stats": [
          {
            "name": "Уменьшение урона от атак",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "ax_a244",
        "abilityName": "Culling Blade",
        "abilityImg": "./assets/spells/axe_culling_blade.webp",
        "stat": "Дальность прыжка + Дальность применения",
        "values": [
          "+125",
          "+220",
          "+315",
          "+410"
        ],
        "stats": [
          {
            "name": "Дальность прыжка",
            "values": [
              "+125",
              "+220",
              "+315",
              "+410"
            ]
          },
          {
            "name": "Дальность применения",
            "values": [
              "+125",
              "+220",
              "+315",
              "+410"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a245",
        "abilityName": "Culling Blade",
        "abilityImg": "./assets/spells/axe_culling_blade.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a246",
        "abilityName": "Culling Blade",
        "abilityImg": "./assets/spells/axe_culling_blade.webp",
        "stat": "Доп. скорость + Длительность ускорения",
        "values": [
          "+12%",
          "+16%",
          "+20%",
          "+24%"
        ],
        "stats": [
          {
            "name": "Доп. скорость",
            "values": [
              "+12%",
              "+16%",
              "+20%",
              "+24%"
            ]
          },
          {
            "name": "Длительность ускорения",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a247",
        "abilityName": "Culling Blade",
        "abilityImg": "./assets/spells/axe_culling_blade.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ax_a248",
        "abilityName": "One Man Army",
        "abilityImg": "./assets/spells/axe_one_man_army.webp",
        "stat": "Сила за ед. брони",
        "values": [
          "+20%",
          "+30%",
          "+40%",
          "+50%"
        ],
        "stats": [
          {
            "name": "Сила за ед. брони",
            "values": [
              "+20%",
              "+30%",
              "+40%",
              "+50%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      }
    ]
  },
  "dawnbreaker": {
    "personalSouvenirIds": [
      "solar-battery",
      "sunward-armor",
      "pulsar-explosion",
      "gleaming-hammer",
      "axe",
      "dark-rift-scythe",
      "tether",
      "nishai-totem",
      "old-pebble",
      "oyo-malt-draught",
      "rigwarls-backplate",
      "shadow-priests-chasuble",
      "slom-whistle",
      "trample-claws",
      "veil-of-avernus",
      "xins-flame"
    ],
    "ultLv1SouvenirIds": [
      "gleaming-hammer",
      "pulsar-explosion"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "pulsar-explosion"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.95,
          0.95,
          0.93,
          0.88,
          0.86,
          0.85,
          0.8
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.92,
          0.91,
          0.89,
          0.76,
          0.72,
          0.69,
          0.48
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 87,
        "to4Pct": 78,
        "segments": [
          0.87,
          0.85,
          0.83,
          0.78,
          0.7,
          0.68,
          0.64,
          0.56
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 83,
        "to4Pct": 71,
        "segments": [
          0.83,
          0.8,
          0.78,
          0.71,
          0.59,
          0.55,
          0.52,
          0.4
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 56,
        "to4Pct": 42,
        "segments": [
          0.56,
          0.5,
          0.46,
          0.42,
          0.15,
          0.11,
          0.1,
          0.09
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 49,
        "to4Pct": 32,
        "segments": [
          0.49,
          0.44,
          0.38,
          0.31,
          0.25,
          0.22,
          0.21,
          0.15
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 41,
        "to4Pct": 13,
        "segments": [
          0.41,
          0.33,
          0.22,
          0.13,
          0.09,
          0.06,
          0.05,
          0.03
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 30,
        "to4Pct": 19,
        "segments": [
          0.3,
          0.26,
          0.23,
          0.19,
          0.08,
          0.05,
          0.04,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "db_a305",
        "abilityName": "Starbreaker",
        "abilityImg": "./assets/spells/dawnbreaker_fire_wreath.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a306",
        "abilityName": "Starbreaker",
        "abilityImg": "./assets/spells/dawnbreaker_fire_wreath.webp",
        "stat": "Урон от удара + Доп. урон от взмахов и удара",
        "values": [
          "+40",
          "+60",
          "+80",
          "+100"
        ],
        "stats": [
          {
            "name": "Урон от удара",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          },
          {
            "name": "Доп. урон от взмахов и удара",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a307",
        "abilityName": "Starbreaker",
        "abilityImg": "./assets/spells/dawnbreaker_fire_wreath.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a308",
        "abilityName": "Starbreaker",
        "abilityImg": "./assets/spells/dawnbreaker_fire_wreath.webp",
        "stat": "Радиус удара + Длительность оглушения + Радиус взмахов и удара",
        "values": [
          "+40",
          "+60",
          "+80",
          "+100"
        ],
        "stats": [
          {
            "name": "Радиус удара",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          },
          {
            "name": "Длительность оглушения",
            "values": [
              "+0,2",
              "+0,3",
              "+0,4",
              "+0,5"
            ]
          },
          {
            "name": "Радиус взмахов и удара",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a309",
        "abilityName": "Celestial Hammer",
        "abilityImg": "./assets/spells/dawnbreaker_celestial_hammer.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a310",
        "abilityName": "Celestial Hammer",
        "abilityImg": "./assets/spells/dawnbreaker_celestial_hammer.webp",
        "stat": "Урон в секунду от огненного следа + Длительность огненного следа + Урон молота",
        "values": [
          "+20",
          "+30",
          "+40",
          "+50"
        ],
        "stats": [
          {
            "name": "Урон в секунду от огненного следа",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          },
          {
            "name": "Длительность огненного следа",
            "values": [
              "+0,7",
              "+1",
              "+1,3",
              "+1,6"
            ]
          },
          {
            "name": "Урон молота",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a311",
        "abilityName": "Celestial Hammer",
        "abilityImg": "./assets/spells/dawnbreaker_celestial_hammer.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a312",
        "abilityName": "Celestial Hammer",
        "abilityImg": "./assets/spells/dawnbreaker_celestial_hammer.webp",
        "stat": "Радиус огненного следа + Дальность применения",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус огненного следа",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Дальность применения",
            "values": [
              "+190",
              "+285",
              "+380",
              "+475"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a313",
        "abilityName": "Luminosity",
        "abilityImg": "./assets/spells/dawnbreaker_luminosity.webp",
        "stat": "Критический урон",
        "values": [
          "+20%",
          "+30%",
          "+40%",
          "+50%"
        ],
        "stats": [
          {
            "name": "Критический урон",
            "values": [
              "+20%",
              "+30%",
              "+40%",
              "+50%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a314",
        "abilityName": "Luminosity",
        "abilityImg": "./assets/spells/dawnbreaker_luminosity.webp",
        "stat": "Лечение от капитанов + Лечение от существ + Радиус лечения",
        "values": [
          "+4%",
          "+8%",
          "+12%",
          "+16%"
        ],
        "stats": [
          {
            "name": "Лечение от капитанов",
            "values": [
              "+4%",
              "+8%",
              "+12%",
              "+16%"
            ]
          },
          {
            "name": "Лечение от существ",
            "values": [
              "+2%",
              "+4%",
              "+6%",
              "+8%"
            ]
          },
          {
            "name": "Радиус лечения",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a315",
        "abilityName": "Luminosity",
        "abilityImg": "./assets/spells/dawnbreaker_luminosity.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a316",
        "abilityName": "Break of Dawn",
        "abilityImg": "./assets/spells/dawnbreaker_break_of_dawn.webp",
        "stat": "Урон за эффект",
        "values": [
          "+0,1%",
          "+0,2%",
          "+0,3%",
          "+0,4%"
        ],
        "stats": [
          {
            "name": "Урон за эффект",
            "values": [
              "+0,1%",
              "+0,2%",
              "+0,3%",
              "+0,4%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a317",
        "abilityName": "Solar Guardian",
        "abilityImg": "./assets/spells/dawnbreaker_solar_guardian.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a318",
        "abilityName": "Solar Guardian",
        "abilityImg": "./assets/spells/dawnbreaker_solar_guardian.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a319",
        "abilityName": "Solar Guardian",
        "abilityImg": "./assets/spells/dawnbreaker_solar_guardian.webp",
        "stat": "Урон за пульсацию + Лечение за пульсацию",
        "values": [
          "+30",
          "+40",
          "+50",
          "+60"
        ],
        "stats": [
          {
            "name": "Урон за пульсацию",
            "values": [
              "+30",
              "+40",
              "+50",
              "+60"
            ]
          },
          {
            "name": "Лечение за пульсацию",
            "values": [
              "+45",
              "+50",
              "+65",
              "+80"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a320",
        "abilityName": "Solar Guardian",
        "abilityImg": "./assets/spells/dawnbreaker_solar_guardian.webp",
        "stat": "Урон от приземления + Длительность оглушения + Радиус приземления",
        "values": [
          "+40",
          "+60",
          "+80",
          "+100"
        ],
        "stats": [
          {
            "name": "Урон от приземления",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          },
          {
            "name": "Длительность оглушения",
            "values": [
              "+0,2",
              "+0,3",
              "+0,4",
              "+0,5"
            ]
          },
          {
            "name": "Радиус приземления",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "db_a321",
        "abilityName": "Solar Guardian",
        "abilityImg": "./assets/spells/dawnbreaker_solar_guardian.webp",
        "stat": "Длительность ауры со скипетром",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность ауры со скипетром",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      }
    ]
  },
  "mirana": {
    "personalSouvenirIds": [
      "sunburst-quiver",
      "moonstrider-saddle",
      "starcallers-sight",
      "moonlit-fletching",
      "clasureme-cloak",
      "frostburn-skull",
      "gatling-core",
      "kings-pincer",
      "moon-glaive",
      "old-pebble",
      "lightning-hands",
      "paragons-hammer",
      "side-gunner",
      "slyraks-heart",
      "xins-flame",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "sunburst-quiver"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "sunburst-quiver"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.95,
          0.95,
          0.93,
          0.87,
          0.84,
          0.82,
          0.77
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.93,
          0.92,
          0.91,
          0.89,
          0.76,
          0.72,
          0.69,
          0.5
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 86,
        "to4Pct": 77,
        "segments": [
          0.86,
          0.84,
          0.82,
          0.77,
          0.7,
          0.68,
          0.63,
          0.56
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 85,
        "to4Pct": 70,
        "segments": [
          0.84,
          0.81,
          0.79,
          0.7,
          0.59,
          0.55,
          0.51,
          0.39
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 53,
        "to4Pct": 38,
        "segments": [
          0.53,
          0.47,
          0.43,
          0.38,
          0.15,
          0.1,
          0.1,
          0.08
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 51,
        "to4Pct": 35,
        "segments": [
          0.51,
          0.45,
          0.41,
          0.35,
          0.27,
          0.23,
          0.21,
          0.15
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 34,
        "to4Pct": 23,
        "segments": [
          0.34,
          0.3,
          0.27,
          0.23,
          0.09,
          0.06,
          0.05,
          0.03
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 33,
        "to4Pct": 9,
        "segments": [
          0.33,
          0.25,
          0.17,
          0.09,
          0.05,
          0.04,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "mr_a384",
        "abilityName": "Starstorm",
        "abilityImg": "./assets/spells/mirana_starfall.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a385",
        "abilityName": "Starstorm",
        "abilityImg": "./assets/spells/mirana_starfall.webp",
        "stat": "Радиус + Радиус второй звезды",
        "values": [
          "+100",
          "+130",
          "+160",
          "+190"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+100",
              "+130",
              "+160",
              "+190"
            ]
          },
          {
            "name": "Радиус второй звезды",
            "values": [
              "+100",
              "+130",
              "+160",
              "+190"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a386",
        "abilityName": "Starstorm",
        "abilityImg": "./assets/spells/mirana_starfall.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a387",
        "abilityName": "Starstorm",
        "abilityImg": "./assets/spells/mirana_starfall.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a388",
        "abilityName": "Sacred Arrow",
        "abilityImg": "./assets/spells/mirana_arrow.webp",
        "stat": "Макс. дополнительный урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Макс. дополнительный урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a389",
        "abilityName": "Sacred Arrow",
        "abilityImg": "./assets/spells/mirana_arrow.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a390",
        "abilityName": "Sacred Arrow",
        "abilityImg": "./assets/spells/mirana_arrow.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a391",
        "abilityName": "Leap",
        "abilityImg": "./assets/spells/mirana_leap.webp",
        "stat": "Зарядов",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Зарядов",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a392",
        "abilityName": "Leap",
        "abilityImg": "./assets/spells/mirana_leap.webp",
        "stat": "Доп. скорость + Бонус к скорости атаки",
        "values": [
          "+6%",
          "+8%",
          "+10%",
          "+12%"
        ],
        "stats": [
          {
            "name": "Доп. скорость",
            "values": [
              "+6%",
              "+8%",
              "+10%",
              "+12%"
            ]
          },
          {
            "name": "Бонус к скорости атаки",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a393",
        "abilityName": "Leap",
        "abilityImg": "./assets/spells/mirana_leap.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a394",
        "abilityName": "Celestial Quiver",
        "abilityImg": "./assets/spells/mirana_celestial_quiver.webp",
        "stat": "Перезарядка + Доп. урон",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Доп. урон",
            "values": [
              "+12",
              "+18",
              "+24",
              "+30"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "mr_a395",
        "abilityName": "Solar Flare",
        "abilityImg": "./assets/spells/mirana_solar_flare.webp",
        "stat": "Макс. скорость атаки + Макс. урон",
        "values": [
          "+20",
          "+30",
          "+40",
          "+50"
        ],
        "stats": [
          {
            "name": "Макс. скорость атаки",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          },
          {
            "name": "Макс. урон",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a396",
        "abilityName": "Solar Flare",
        "abilityImg": "./assets/spells/mirana_solar_flare.webp",
        "stat": "Длительность",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a397",
        "abilityName": "Solar Flare",
        "abilityImg": "./assets/spells/mirana_solar_flare.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "mr_a398",
        "abilityName": "Solar Flare",
        "abilityImg": "./assets/spells/mirana_solar_flare.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "arc_warden": {
    "personalSouvenirIds": [
      "blastfire-wraith",
      "double-bubble",
      "attunement-core",
      "flux-capacitor",
      "ball-of-light",
      "kazurai-katana",
      "frostburn-skull",
      "gatling-core",
      "keen-beacon",
      "kings-pincer",
      "lightning-generals-hat",
      "old-pebble",
      "shodo-tanto",
      "side-gunner",
      "slyraks-heart",
      "ultimyr-hellchains"
    ],
    "ultLv1SouvenirIds": [
      "attunement-core"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "attunement-core"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 97,
        "to4Pct": 95,
        "segments": [
          0.97,
          0.96,
          0.96,
          0.95,
          0.9,
          0.87,
          0.86,
          0.82
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 90,
        "segments": [
          0.94,
          0.93,
          0.92,
          0.9,
          0.78,
          0.75,
          0.72,
          0.5
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 88,
        "to4Pct": 78,
        "segments": [
          0.88,
          0.85,
          0.84,
          0.78,
          0.71,
          0.69,
          0.65,
          0.56
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 85,
        "to4Pct": 71,
        "segments": [
          0.85,
          0.81,
          0.79,
          0.71,
          0.6,
          0.56,
          0.53,
          0.42
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 51,
        "to4Pct": 36,
        "segments": [
          0.51,
          0.46,
          0.42,
          0.36,
          0.27,
          0.24,
          0.23,
          0.16
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 50,
        "to4Pct": 36,
        "segments": [
          0.5,
          0.45,
          0.4,
          0.36,
          0.14,
          0.09,
          0.08,
          0.07
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 32,
        "to4Pct": 21,
        "segments": [
          0.32,
          0.28,
          0.24,
          0.21,
          0.1,
          0.07,
          0.06,
          0.04
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 31,
        "to4Pct": 8,
        "segments": [
          0.31,
          0.24,
          0.15,
          0.08,
          0.05,
          0.04,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "aw_a519",
        "abilityName": "Flux",
        "abilityImg": "./assets/spells/arc_warden_flux.webp",
        "stat": "Длительность",
        "values": [
          "+1,5",
          "+3",
          "+4,5",
          "+6"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1,5",
              "+3",
              "+4,5",
              "+6"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a520",
        "abilityName": "Flux",
        "abilityImg": "./assets/spells/arc_warden_flux.webp",
        "stat": "Урон/лечение в секунду",
        "values": [
          "+20",
          "+30",
          "+40",
          "+50"
        ],
        "stats": [
          {
            "name": "Урон/лечение в секунду",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a521",
        "abilityName": "Flux",
        "abilityImg": "./assets/spells/arc_warden_flux.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a522",
        "abilityName": "Flux",
        "abilityImg": "./assets/spells/arc_warden_flux.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a523",
        "abilityName": "Magnetic Field",
        "abilityImg": "./assets/spells/arc_warden_magnetic_field.webp",
        "stat": "Бонус к скорости атаки",
        "values": [
          "+20",
          "+40",
          "+60",
          "+80"
        ],
        "stats": [
          {
            "name": "Бонус к скорости атаки",
            "values": [
              "+20",
              "+40",
              "+60",
              "+80"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a524",
        "abilityName": "Magnetic Field",
        "abilityImg": "./assets/spells/arc_warden_magnetic_field.webp",
        "stat": "Радиус + Длительность",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Длительность",
            "values": [
              "+0,5",
              "+1",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a525",
        "abilityName": "Magnetic Field",
        "abilityImg": "./assets/spells/arc_warden_magnetic_field.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a526",
        "abilityName": "Magnetic Field",
        "abilityImg": "./assets/spells/arc_warden_magnetic_field.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a527",
        "abilityName": "Spark Wraith",
        "abilityImg": "./assets/spells/arc_warden_spark_wraith.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a528",
        "abilityName": "Spark Wraith",
        "abilityImg": "./assets/spells/arc_warden_spark_wraith.webp",
        "stat": "Радиус попадания духа + Радиус поиска",
        "values": [
          "+75",
          "+125",
          "+175",
          "+225"
        ],
        "stats": [
          {
            "name": "Радиус попадания духа",
            "values": [
              "+75",
              "+125",
              "+175",
              "+225"
            ]
          },
          {
            "name": "Радиус поиска",
            "values": [
              "+75",
              "+125",
              "+175",
              "+225"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a529",
        "abilityName": "Spark Wraith",
        "abilityImg": "./assets/spells/arc_warden_spark_wraith.webp",
        "stat": "Перезарядка + Расход маны + Длительность замедления",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          },
          {
            "name": "Длительность замедления",
            "values": [
              "+0,2",
              "+0,3",
              "+0,4",
              "+0,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a530",
        "abilityName": "Spark Wraith",
        "abilityImg": "./assets/spells/arc_warden_spark_wraith.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a531",
        "abilityName": "Spark Wraith",
        "abilityImg": "./assets/spells/arc_warden_spark_wraith.webp",
        "stat": "Всего духов",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Всего духов",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "aw_a532",
        "abilityName": "Runic Infusion",
        "abilityImg": "./assets/spells/arc_warden_runic_infusion.webp",
        "stat": "Длительность эффекта руны",
        "values": [
          "+1,5",
          "+3",
          "+4,5",
          "+6"
        ],
        "stats": [
          {
            "name": "Длительность эффекта руны",
            "values": [
              "+1,5",
              "+3",
              "+4,5",
              "+6"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "aw_a533",
        "abilityName": "Runic Infusion",
        "abilityImg": "./assets/spells/arc_warden_runic_infusion.webp",
        "stat": "Число рун",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Число рун",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "aw_a534",
        "abilityName": "Tempest Double",
        "abilityImg": "./assets/spells/arc_warden_tempest_double.webp",
        "stat": "Длительность",
        "values": [
          "—",
          "+3",
          "+5",
          "+7"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "—",
              "+3",
              "+5",
              "+7"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "aw_a535",
        "abilityName": "Tempest Double",
        "abilityImg": "./assets/spells/arc_warden_tempest_double.webp",
        "stat": "Перезарядка + Дальность применения",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Дальность применения",
            "values": [
              "+75",
              "+150",
              "+225",
              "+300"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "gyrocopter": {
    "personalSouvenirIds": [
      "wingmans-badge",
      "napalm-array",
      "aviators-radio",
      "rocket-rig",
      "chaotic-sacrifice",
      "explosive-boots",
      "jaw-of-the-vile",
      "keen-beacon",
      "lightning-generals-hat",
      "moon-glaive",
      "old-pebble",
      "lightning-hands",
      "slyraks-heart",
      "staff-of-the-scion",
      "strygwyrs-tooth",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "aviators-radio",
      "wingmans-badge"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "wingmans-badge"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 93,
        "to4Pct": 88,
        "segments": [
          0.93,
          0.92,
          0.91,
          0.88,
          0.81,
          0.77,
          0.75,
          0.7
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 84,
        "segments": [
          0.92,
          0.9,
          0.88,
          0.84,
          0.71,
          0.67,
          0.64,
          0.46
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 82,
        "to4Pct": 71,
        "segments": [
          0.82,
          0.78,
          0.76,
          0.71,
          0.62,
          0.61,
          0.56,
          0.48
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 79,
        "to4Pct": 61,
        "segments": [
          0.79,
          0.74,
          0.7,
          0.61,
          0.49,
          0.45,
          0.42,
          0.31
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 50,
        "to4Pct": 35,
        "segments": [
          0.5,
          0.43,
          0.4,
          0.35,
          0.13,
          0.1,
          0.09,
          0.08
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 49,
        "to4Pct": 34,
        "segments": [
          0.49,
          0.44,
          0.4,
          0.34,
          0.27,
          0.24,
          0.22,
          0.16
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 33,
        "to4Pct": 8,
        "segments": [
          0.33,
          0.25,
          0.17,
          0.08,
          0.05,
          0.03,
          0.03,
          0.02
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 32,
        "to4Pct": 20,
        "segments": [
          0.32,
          0.28,
          0.25,
          0.2,
          0.12,
          0.08,
          0.07,
          0.05
        ]
      }
    ],
    "affixes": [
      {
        "id": "gy_a249",
        "abilityName": "Rocket Barrage",
        "abilityImg": "./assets/spells/gyrocopter_rocket_barrage.webp",
        "stat": "Радиус",
        "values": [
          "+75",
          "+100",
          "+125",
          "+150"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+75",
              "+100",
              "+125",
              "+150"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a250",
        "abilityName": "Rocket Barrage",
        "abilityImg": "./assets/spells/gyrocopter_rocket_barrage.webp",
        "stat": "Ракет в секунду",
        "values": [
          "+4",
          "+5",
          "+6",
          "+7"
        ],
        "stats": [
          {
            "name": "Ракет в секунду",
            "values": [
              "+4",
              "+5",
              "+6",
              "+7"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a251",
        "abilityName": "Rocket Barrage",
        "abilityImg": "./assets/spells/gyrocopter_rocket_barrage.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a252",
        "abilityName": "Rocket Barrage",
        "abilityImg": "./assets/spells/gyrocopter_rocket_barrage.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a253",
        "abilityName": "Homing Missile",
        "abilityImg": "./assets/spells/gyrocopter_homing_missile.webp",
        "stat": "Увеличение урона + Длительность увеличения урона",
        "values": [
          "+3%",
          "+4%",
          "+5%",
          "+6%"
        ],
        "stats": [
          {
            "name": "Увеличение урона",
            "values": [
              "+3%",
              "+4%",
              "+5%",
              "+6%"
            ]
          },
          {
            "name": "Длительность увеличения урона",
            "values": [
              "+1,5",
              "+2",
              "+2,5",
              "+3"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a254",
        "abilityName": "Homing Missile",
        "abilityImg": "./assets/spells/gyrocopter_homing_missile.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a255",
        "abilityName": "Homing Missile",
        "abilityImg": "./assets/spells/gyrocopter_homing_missile.webp",
        "stat": "Время восстановления заряда + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Время восстановления заряда",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a256",
        "abilityName": "Homing Missile",
        "abilityImg": "./assets/spells/gyrocopter_homing_missile.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a257",
        "abilityName": "Flak Cannon",
        "abilityImg": "./assets/spells/gyrocopter_flak_cannon.webp",
        "stat": "Число залпов",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Число залпов",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a258",
        "abilityName": "Flak Cannon",
        "abilityImg": "./assets/spells/gyrocopter_flak_cannon.webp",
        "stat": "Число доп. целей",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Число доп. целей",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a259",
        "abilityName": "Flak Cannon",
        "abilityImg": "./assets/spells/gyrocopter_flak_cannon.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a260",
        "abilityName": "Flak Cannon",
        "abilityImg": "./assets/spells/gyrocopter_flak_cannon.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a261",
        "abilityName": "Afterburner",
        "abilityImg": "./assets/spells/gyrocopter_afterburner.webp",
        "stat": "Доп. скорость за героя + Доп. скорость за крипа",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Доп. скорость за героя",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          },
          {
            "name": "Доп. скорость за крипа",
            "values": [
              "+0,5",
              "+1",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "gy_a262",
        "abilityName": "Side Gunner",
        "abilityImg": "./assets/spells/gyrocopter_side_gunner_spawn_ability.webp",
        "stat": "Число турелей",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Число турелей",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "gy_a263",
        "abilityName": "Side Gunner",
        "abilityImg": "./assets/spells/gyrocopter_side_gunner_spawn_ability.webp",
        "stat": "Интервал атак",
        "values": [
          "—",
          "+10",
          "+15",
          "+20"
        ],
        "stats": [
          {
            "name": "Интервал атак",
            "values": [
              "—",
              "+10",
              "+15",
              "+20"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "gy_a264",
        "abilityName": "Call Down",
        "abilityImg": "./assets/spells/gyrocopter_call_down.webp",
        "stat": "Радиус + Замедление",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Замедление",
            "values": [
              "+15%",
              "+20%",
              "+25%",
              "+30%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a265",
        "abilityName": "Call Down",
        "abilityImg": "./assets/spells/gyrocopter_call_down.webp",
        "stat": "Число ударов + Урон",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Число ударов",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          },
          {
            "name": "Урон",
            "values": [
              "+200",
              "+275",
              "+350",
              "+425"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a266",
        "abilityName": "Call Down",
        "abilityImg": "./assets/spells/gyrocopter_call_down.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "gy_a267",
        "abilityName": "Call Down",
        "abilityImg": "./assets/spells/gyrocopter_call_down.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "hoodwink": {
    "personalSouvenirIds": [
      "seed-repeater",
      "conifer-caltrops",
      "bandits-net",
      "squirrel-scope",
      "ball-of-light",
      "clasureme-cloak",
      "explosive-boots",
      "gorgons-gem",
      "gummy-vitamin",
      "keen-beacon",
      "old-pebble",
      "side-gunner",
      "staff-of-the-scion",
      "trample-claws",
      "death-ward",
      "blade-dance"
    ],
    "ultLv1SouvenirIds": [
      "squirrel-scope"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "squirrel-scope"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 95,
        "to4Pct": 91,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.91,
          0.84,
          0.8,
          0.78,
          0.73
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 86,
        "segments": [
          0.92,
          0.91,
          0.9,
          0.86,
          0.73,
          0.69,
          0.67,
          0.47
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 84,
        "to4Pct": 73,
        "segments": [
          0.84,
          0.81,
          0.79,
          0.73,
          0.65,
          0.63,
          0.58,
          0.51
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 80,
        "to4Pct": 62,
        "segments": [
          0.8,
          0.75,
          0.72,
          0.62,
          0.51,
          0.46,
          0.43,
          0.32
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 57,
        "to4Pct": 42,
        "segments": [
          0.57,
          0.52,
          0.48,
          0.42,
          0.34,
          0.31,
          0.29,
          0.23
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 50,
        "to4Pct": 35,
        "segments": [
          0.5,
          0.43,
          0.4,
          0.35,
          0.12,
          0.09,
          0.08,
          0.07
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 32,
        "to4Pct": 8,
        "segments": [
          0.32,
          0.25,
          0.16,
          0.08,
          0.05,
          0.03,
          0.03,
          0.02
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 27,
        "to4Pct": 14,
        "segments": [
          0.26,
          0.21,
          0.18,
          0.14,
          0.06,
          0.04,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "hw_a268",
        "abilityName": "Acorn Shot",
        "abilityImg": "./assets/spells/hoodwink_acorn_shot.webp",
        "stat": "Отскоков",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Отскоков",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a269",
        "abilityName": "Acorn Shot",
        "abilityImg": "./assets/spells/hoodwink_acorn_shot.webp",
        "stat": "Базовый урон + Доля урона от атаки",
        "values": [
          "+60",
          "+90",
          "+120",
          "+150"
        ],
        "stats": [
          {
            "name": "Базовый урон",
            "values": [
              "+60",
              "+90",
              "+120",
              "+150"
            ]
          },
          {
            "name": "Доля урона от атаки",
            "values": [
              "+5%",
              "+10%",
              "+15%",
              "+20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a270",
        "abilityName": "Acorn Shot",
        "abilityImg": "./assets/spells/hoodwink_acorn_shot.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a271",
        "abilityName": "Acorn Shot",
        "abilityImg": "./assets/spells/hoodwink_acorn_shot.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a272",
        "abilityName": "Bushwhack",
        "abilityImg": "./assets/spells/hoodwink_bushwhack.webp",
        "stat": "Радиус",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a273",
        "abilityName": "Bushwhack",
        "abilityImg": "./assets/spells/hoodwink_bushwhack.webp",
        "stat": "Суммарный урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Суммарный урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a274",
        "abilityName": "Bushwhack",
        "abilityImg": "./assets/spells/hoodwink_bushwhack.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a275",
        "abilityName": "Bushwhack",
        "abilityImg": "./assets/spells/hoodwink_bushwhack.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a276",
        "abilityName": "Scurry",
        "abilityImg": "./assets/spells/hoodwink_scurry.webp",
        "stat": "Доп. скорость передвижения",
        "values": [
          "+10%",
          "+12%",
          "+14%",
          "+16%"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+10%",
              "+12%",
              "+14%",
              "+16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a277",
        "abilityName": "Scurry",
        "abilityImg": "./assets/spells/hoodwink_scurry.webp",
        "stat": "Длительность",
        "values": [
          "+1,5",
          "+2",
          "+2,5",
          "+3"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1,5",
              "+2",
              "+2,5",
              "+3"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a278",
        "abilityName": "Scurry",
        "abilityImg": "./assets/spells/hoodwink_scurry.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a279",
        "abilityName": "Decoy",
        "abilityImg": "./assets/spells/hoodwink_decoy.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "hw_a280",
        "abilityName": "Decoy",
        "abilityImg": "./assets/spells/hoodwink_decoy.webp",
        "stat": "Урон от Sharpshooter + Радиус оглушения",
        "values": [
          "+26%",
          "+32%",
          "+38%",
          "+44%"
        ],
        "stats": [
          {
            "name": "Урон от Sharpshooter",
            "values": [
              "+26%",
              "+32%",
              "+38%",
              "+44%"
            ]
          },
          {
            "name": "Радиус оглушения",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "hw_a281",
        "abilityName": "Hunter's Boomerang",
        "abilityImg": "./assets/spells/hoodwink_hunters_boomerang.webp",
        "stat": "Урон + Доп. урон от заклинаний",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Доп. урон от заклинаний",
            "values": [
              "+2%",
              "+3%",
              "+4%",
              "+5%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a282",
        "abilityName": "Hunter's Boomerang",
        "abilityImg": "./assets/spells/hoodwink_hunters_boomerang.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a283",
        "abilityName": "Sharpshooter",
        "abilityImg": "./assets/spells/hoodwink_sharpshooter.webp",
        "stat": "Макс. урон",
        "values": [
          "+440",
          "+660",
          "+880",
          "+1100"
        ],
        "stats": [
          {
            "name": "Макс. урон",
            "values": [
              "+440",
              "+660",
              "+880",
              "+1100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a284",
        "abilityName": "Sharpshooter",
        "abilityImg": "./assets/spells/hoodwink_sharpshooter.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a285",
        "abilityName": "Sharpshooter",
        "abilityImg": "./assets/spells/hoodwink_sharpshooter.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "hw_a286",
        "abilityName": "Mistwoods Wayfarer",
        "abilityImg": "./assets/spells/hoodwink_mistwoods_wayfarer.webp",
        "stat": "Шанс срабатывания",
        "values": [
          "+5%",
          "+10%",
          "+15%",
          "+20%"
        ],
        "stats": [
          {
            "name": "Шанс срабатывания",
            "values": [
              "+5%",
              "+10%",
              "+15%",
              "+20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      }
    ]
  },
  "void_spirit": {
    "personalSouvenirIds": [
      "dimensional-blade",
      "aether-echoes",
      "reverberating-gloves",
      "rift-aid-kit",
      "clasureme-cloak",
      "frostburn-skull",
      "kings-pincer",
      "lightning-generals-hat",
      "nishai-totem",
      "old-pebble",
      "oyo-malt-draught",
      "slyraks-heart",
      "staff-of-the-scion",
      "trample-claws",
      "veil-of-avernus",
      "xins-flame"
    ],
    "ultLv1SouvenirIds": [
      "aether-echoes",
      "dimensional-blade"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "dimensional-blade"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 94,
        "segments": [
          0.96,
          0.96,
          0.95,
          0.94,
          0.88,
          0.85,
          0.84,
          0.79
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.92,
          0.91,
          0.89,
          0.76,
          0.72,
          0.7,
          0.48
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 89,
        "to4Pct": 81,
        "segments": [
          0.89,
          0.87,
          0.85,
          0.81,
          0.74,
          0.72,
          0.67,
          0.58
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 83,
        "to4Pct": 70,
        "segments": [
          0.83,
          0.8,
          0.78,
          0.7,
          0.59,
          0.55,
          0.52,
          0.4
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 52,
        "to4Pct": 39,
        "segments": [
          0.52,
          0.47,
          0.43,
          0.39,
          0.13,
          0.08,
          0.07,
          0.05
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 48,
        "to4Pct": 35,
        "segments": [
          0.48,
          0.43,
          0.39,
          0.35,
          0.2,
          0.13,
          0.12,
          0.09
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 43,
        "to4Pct": 26,
        "segments": [
          0.43,
          0.37,
          0.33,
          0.26,
          0.2,
          0.18,
          0.17,
          0.12
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 32,
        "to4Pct": 8,
        "segments": [
          0.32,
          0.24,
          0.16,
          0.08,
          0.04,
          0.03,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "vs_a287",
        "abilityName": "Aether Remnant",
        "abilityImg": "./assets/spells/void_spirit_aether_remnant.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a288",
        "abilityName": "Aether Remnant",
        "abilityImg": "./assets/spells/void_spirit_aether_remnant.webp",
        "stat": "Длительность притягивания + Дальность поиска цели + Радиус притягивания",
        "values": [
          "+0,6",
          "+0,8",
          "+1",
          "+1,2"
        ],
        "stats": [
          {
            "name": "Длительность притягивания",
            "values": [
              "+0,6",
              "+0,8",
              "+1",
              "+1,2"
            ]
          },
          {
            "name": "Дальность поиска цели",
            "values": [
              "+60",
              "+90",
              "+120",
              "+150"
            ]
          },
          {
            "name": "Радиус притягивания",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a289",
        "abilityName": "Aether Remnant",
        "abilityImg": "./assets/spells/void_spirit_aether_remnant.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a290",
        "abilityName": "Aether Remnant",
        "abilityImg": "./assets/spells/void_spirit_aether_remnant.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a291",
        "abilityName": "Dissimilate",
        "abilityImg": "./assets/spells/void_spirit_dissimilate.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a292",
        "abilityName": "Dissimilate",
        "abilityImg": "./assets/spells/void_spirit_dissimilate.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a293",
        "abilityName": "Dissimilate",
        "abilityImg": "./assets/spells/void_spirit_dissimilate.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a294",
        "abilityName": "Resonant Pulse",
        "abilityImg": "./assets/spells/void_spirit_resonant_pulse.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a295",
        "abilityName": "Resonant Pulse",
        "abilityImg": "./assets/spells/void_spirit_resonant_pulse.webp",
        "stat": "Базовое здоровье барьера + Барьер за капитана + Барьер за крипа",
        "values": [
          "+80",
          "+120",
          "+160",
          "+200"
        ],
        "stats": [
          {
            "name": "Базовое здоровье барьера",
            "values": [
              "+80",
              "+120",
              "+160",
              "+200"
            ]
          },
          {
            "name": "Барьер за капитана",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          },
          {
            "name": "Барьер за крипа",
            "values": [
              "+4",
              "+6",
              "+8",
              "+10"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a296",
        "abilityName": "Resonant Pulse",
        "abilityImg": "./assets/spells/void_spirit_resonant_pulse.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a297",
        "abilityName": "Resonant Pulse",
        "abilityImg": "./assets/spells/void_spirit_resonant_pulse.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a298",
        "abilityName": "Resonant Pulse",
        "abilityImg": "./assets/spells/void_spirit_resonant_pulse.webp",
        "stat": "Сила метки",
        "values": [
          "+5%",
          "+10%",
          "+15%",
          "+20%"
        ],
        "stats": [
          {
            "name": "Сила метки",
            "values": [
              "+5%",
              "+10%",
              "+15%",
              "+20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "vs_a299",
        "abilityName": "Resonant Pulse",
        "abilityImg": "./assets/spells/void_spirit_resonant_pulse.webp",
        "stat": "Максимум зарядов",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Максимум зарядов",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "vs_a300",
        "abilityName": "Intrinsic Edge",
        "abilityImg": "./assets/spells/void_spirit_intrinsic_edge.webp",
        "stat": "Увеличение неосновных бонусов от атрибутов + Доп. урон за единицу атрибута",
        "values": [
          "+6%",
          "+9%",
          "+12%",
          "+15%"
        ],
        "stats": [
          {
            "name": "Увеличение неосновных бонусов от атрибутов",
            "values": [
              "+6%",
              "+9%",
              "+12%",
              "+15%"
            ]
          },
          {
            "name": "Доп. урон за единицу атрибута",
            "values": [
              "+4%",
              "+6%",
              "+8%",
              "+10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "vs_a301",
        "abilityName": "Astral Step",
        "abilityImg": "./assets/spells/void_spirit_astral_step.webp",
        "stat": "Дальность + Доп. действенность предметов",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Дальность",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Доп. действенность предметов",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a302",
        "abilityName": "Astral Step",
        "abilityImg": "./assets/spells/void_spirit_astral_step.webp",
        "stat": "Урон от метки пустоты + Замедление передвижения",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон от метки пустоты",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+20%",
              "+25%",
              "+30%",
              "+35%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a303",
        "abilityName": "Astral Step",
        "abilityImg": "./assets/spells/void_spirit_astral_step.webp",
        "stat": "Время восстановления заряда + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Время восстановления заряда",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vs_a304",
        "abilityName": "Astral Step",
        "abilityImg": "./assets/spells/void_spirit_astral_step.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "oracle": {
    "personalSouvenirIds": [
      "false-prophets-manuscripts",
      "flameweavers-spark",
      "fatespinners-threads",
      "wheel-of-fortune",
      "chaotic-sacrifice",
      "purification",
      "clasureme-cloak",
      "frogling-bell",
      "frostburn-skull",
      "tether",
      "gorgons-gem",
      "grand-magus-staff",
      "shadow-priests-chasuble",
      "staff-of-the-scion",
      "stormcrafters-armor",
      "veil-of-avernus"
    ],
    "ultLv1SouvenirIds": [
      "false-prophets-manuscripts"
    ],
    "ultMaxLvPlus1SouvenirIds": [],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 97,
        "to4Pct": 96,
        "segments": [
          0.97,
          0.97,
          0.97,
          0.96,
          0.9,
          0.88,
          0.86,
          0.82
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 95,
        "to4Pct": 91,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.91,
          0.8,
          0.77,
          0.74,
          0.54
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 88,
        "to4Pct": 77,
        "segments": [
          0.88,
          0.86,
          0.84,
          0.77,
          0.67,
          0.63,
          0.59,
          0.46
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 83,
        "to4Pct": 74,
        "segments": [
          0.83,
          0.8,
          0.78,
          0.74,
          0.66,
          0.65,
          0.6,
          0.53
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 62,
        "to4Pct": 46,
        "segments": [
          0.62,
          0.56,
          0.52,
          0.46,
          0.23,
          0.18,
          0.14,
          0.08
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 59,
        "to4Pct": 44,
        "segments": [
          0.59,
          0.54,
          0.49,
          0.44,
          0.18,
          0.13,
          0.12,
          0.1
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 39,
        "to4Pct": 12,
        "segments": [
          0.38,
          0.31,
          0.2,
          0.12,
          0.08,
          0.06,
          0.05,
          0.04
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 15,
        "to4Pct": 6,
        "segments": [
          0.15,
          0.12,
          0.09,
          0.06,
          0.03,
          0.03,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "or_a415",
        "abilityName": "Fortune's End",
        "abilityImg": "./assets/spells/oracle_fortunes_end.webp",
        "stat": "Урон",
        "values": [
          "+65",
          "+130",
          "+195",
          "+260"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+65",
              "+130",
              "+195",
              "+260"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a416",
        "abilityName": "Fortune's End",
        "abilityImg": "./assets/spells/oracle_fortunes_end.webp",
        "stat": "Мин. длительность обездвиживания + Макс. длительность обездвиживания + Радиус",
        "values": [
          "+0,35",
          "+0,65",
          "+0,95",
          "+1,25"
        ],
        "stats": [
          {
            "name": "Мин. длительность обездвиживания",
            "values": [
              "+0,35",
              "+0,65",
              "+0,95",
              "+1,25"
            ]
          },
          {
            "name": "Макс. длительность обездвиживания",
            "values": [
              "+0,35",
              "+0,65",
              "+0,95",
              "+1,25"
            ]
          },
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a417",
        "abilityName": "Fortune's End",
        "abilityImg": "./assets/spells/oracle_fortunes_end.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a418",
        "abilityName": "Fortune's End",
        "abilityImg": "./assets/spells/oracle_fortunes_end.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a419",
        "abilityName": "Fate's Edict",
        "abilityImg": "./assets/spells/oracle_fates_edict.webp",
        "stat": "Снижение урона",
        "values": [
          "+1%",
          "+2%",
          "+3%",
          "+4%"
        ],
        "stats": [
          {
            "name": "Снижение урона",
            "values": [
              "+1%",
              "+2%",
              "+3%",
              "+4%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a420",
        "abilityName": "Fate's Edict",
        "abilityImg": "./assets/spells/oracle_fates_edict.webp",
        "stat": "Длительность",
        "values": [
          "+0,5",
          "+1",
          "+1,5",
          "+2"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+0,5",
              "+1",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a421",
        "abilityName": "Fate's Edict",
        "abilityImg": "./assets/spells/oracle_fates_edict.webp",
        "stat": "Время восстановления заряда",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Время восстановления заряда",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a422",
        "abilityName": "Fate's Edict",
        "abilityImg": "./assets/spells/oracle_fates_edict.webp",
        "stat": "Дальность применения + Расход маны",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a423",
        "abilityName": "Purifying Flames",
        "abilityImg": "./assets/spells/oracle_purifying_flames.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a424",
        "abilityName": "Purifying Flames",
        "abilityImg": "./assets/spells/oracle_purifying_flames.webp",
        "stat": "Лечение в секунду + Полное лечение",
        "values": [
          "+15",
          "+20",
          "+25",
          "+30"
        ],
        "stats": [
          {
            "name": "Лечение в секунду",
            "values": [
              "+15",
              "+20",
              "+25",
              "+30"
            ]
          },
          {
            "name": "Полное лечение",
            "values": [
              "+150",
              "+200",
              "+250",
              "+300"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a425",
        "abilityName": "Purifying Flames",
        "abilityImg": "./assets/spells/oracle_purifying_flames.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a426",
        "abilityName": "Purifying Flames",
        "abilityImg": "./assets/spells/oracle_purifying_flames.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a427",
        "abilityName": "Rain of Destiny",
        "abilityImg": "./assets/spells/oracle_rain_of_destiny.webp",
        "stat": "Урон/лечение в секунду + Длительность + Радиус",
        "values": [
          "+5",
          "+10",
          "+15",
          "+20"
        ],
        "stats": [
          {
            "name": "Урон/лечение в секунду",
            "values": [
              "+5",
              "+10",
              "+15",
              "+20"
            ]
          },
          {
            "name": "Длительность",
            "values": [
              "+0,5",
              "+1",
              "+1,5",
              "+2"
            ]
          },
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+100",
              "+150",
              "+200"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a428",
        "abilityName": "Rain of Destiny",
        "abilityImg": "./assets/spells/oracle_rain_of_destiny.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a429",
        "abilityName": "Diviner's Deck",
        "abilityImg": "./assets/spells/oracle_diviners_deck.webp",
        "stat": "Бонусы карт таро",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Бонусы карт таро",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "or_a430",
        "abilityName": "False Promise",
        "abilityImg": "./assets/spells/oracle_false_promise.webp",
        "stat": "Длительность",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a431",
        "abilityName": "False Promise",
        "abilityImg": "./assets/spells/oracle_false_promise.webp",
        "stat": "Усиление отсроченного лечения",
        "values": [
          "+20%",
          "+30%",
          "+40%",
          "+50%"
        ],
        "stats": [
          {
            "name": "Усиление отсроченного лечения",
            "values": [
              "+20%",
              "+30%",
              "+40%",
              "+50%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a432",
        "abilityName": "False Promise",
        "abilityImg": "./assets/spells/oracle_false_promise.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "or_a433",
        "abilityName": "False Promise",
        "abilityImg": "./assets/spells/oracle_false_promise.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "dazzle": {
    "personalSouvenirIds": [
      "dezun-charm",
      "hexbloom-orchid",
      "gravediggers-cloak",
      "nothl-sigil",
      "aiushthas-pendant",
      "chaotic-sacrifice",
      "purification",
      "clasureme-cloak",
      "frogling-bell",
      "tether",
      "gorgons-gem",
      "lightning-generals-hat",
      "paragons-hammer",
      "stormcrafters-armor",
      "death-ward",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "nothl-sigil"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "nothl-sigil"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 97,
        "to4Pct": 94,
        "segments": [
          0.97,
          0.96,
          0.96,
          0.94,
          0.9,
          0.87,
          0.86,
          0.82
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 95,
        "to4Pct": 91,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.91,
          0.81,
          0.77,
          0.76,
          0.57
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 86,
        "to4Pct": 73,
        "segments": [
          0.86,
          0.83,
          0.81,
          0.73,
          0.63,
          0.59,
          0.56,
          0.43
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 85,
        "to4Pct": 76,
        "segments": [
          0.84,
          0.82,
          0.8,
          0.76,
          0.68,
          0.67,
          0.62,
          0.56
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 61,
        "to4Pct": 48,
        "segments": [
          0.61,
          0.56,
          0.53,
          0.48,
          0.17,
          0.12,
          0.09,
          0.06
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 58,
        "to4Pct": 45,
        "segments": [
          0.58,
          0.54,
          0.49,
          0.45,
          0.19,
          0.14,
          0.13,
          0.11
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 37,
        "to4Pct": 10,
        "segments": [
          0.37,
          0.29,
          0.18,
          0.1,
          0.07,
          0.05,
          0.04,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 20,
        "to4Pct": 10,
        "segments": [
          0.2,
          0.16,
          0.13,
          0.1,
          0.06,
          0.05,
          0.05,
          0.03
        ]
      }
    ],
    "affixes": [
      {
        "id": "dz_a322",
        "abilityName": "Poison Touch",
        "abilityImg": "./assets/spells/dazzle_poison_touch.webp",
        "stat": "Целей",
        "values": [
          "+6",
          "+9",
          "+12",
          "+15"
        ],
        "stats": [
          {
            "name": "Целей",
            "values": [
              "+6",
              "+9",
              "+12",
              "+15"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a323",
        "abilityName": "Poison Touch",
        "abilityImg": "./assets/spells/dazzle_poison_touch.webp",
        "stat": "Урон в секунду",
        "values": [
          "+16",
          "+24",
          "+32",
          "+40"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+16",
              "+24",
              "+32",
              "+40"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a324",
        "abilityName": "Poison Touch",
        "abilityImg": "./assets/spells/dazzle_poison_touch.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a325",
        "abilityName": "Poison Touch",
        "abilityImg": "./assets/spells/dazzle_poison_touch.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a326",
        "abilityName": "Shallow Grave",
        "abilityImg": "./assets/spells/dazzle_shallow_grave.webp",
        "stat": "Длительность",
        "values": [
          "+0,4",
          "+0,6",
          "+0,8",
          "+1"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+0,4",
              "+0,6",
              "+0,8",
              "+1"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a327",
        "abilityName": "Shallow Grave",
        "abilityImg": "./assets/spells/dazzle_shallow_grave.webp",
        "stat": "Усиление лечения за 10% отсутствующего здоровья",
        "values": [
          "+6%",
          "+9%",
          "+12%",
          "+15%"
        ],
        "stats": [
          {
            "name": "Усиление лечения за 10% отсутствующего здоровья",
            "values": [
              "+6%",
              "+9%",
              "+12%",
              "+15%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a328",
        "abilityName": "Shallow Grave",
        "abilityImg": "./assets/spells/dazzle_shallow_grave.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a329",
        "abilityName": "Shallow Grave",
        "abilityImg": "./assets/spells/dazzle_shallow_grave.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a330",
        "abilityName": "Shadow Wave",
        "abilityImg": "./assets/spells/dazzle_shadow_wave.webp",
        "stat": "Урон",
        "values": [
          "+60",
          "+90",
          "+120",
          "+150"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+60",
              "+90",
              "+120",
              "+150"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a331",
        "abilityName": "Shadow Wave",
        "abilityImg": "./assets/spells/dazzle_shadow_wave.webp",
        "stat": "Макс. целей + Макс. целей лечения",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Макс. целей",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          },
          {
            "name": "Макс. целей лечения",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a332",
        "abilityName": "Shadow Wave",
        "abilityImg": "./assets/spells/dazzle_shadow_wave.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a333",
        "abilityName": "Shadow Wave",
        "abilityImg": "./assets/spells/dazzle_shadow_wave.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a334",
        "abilityName": "Weave",
        "abilityImg": "./assets/spells/dazzle_innate_weave.webp",
        "stat": "Изменение брони за эффект",
        "values": [
          "+0,2",
          "+0,3",
          "+0,4",
          "+0,5"
        ],
        "stats": [
          {
            "name": "Изменение брони за эффект",
            "values": [
              "+0,2",
              "+0,3",
              "+0,4",
              "+0,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "dz_a335",
        "abilityName": "Nothl Projection",
        "abilityImg": "./assets/spells/dazzle_nothl_projection.webp",
        "stat": "Дальность применения",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a336",
        "abilityName": "Nothl Projection",
        "abilityImg": "./assets/spells/dazzle_nothl_projection.webp",
        "stat": "Макс. длительность",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Макс. длительность",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a337",
        "abilityName": "Nothl Projection",
        "abilityImg": "./assets/spells/dazzle_nothl_projection.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "dz_a338",
        "abilityName": "Nothl Projection",
        "abilityImg": "./assets/spells/dazzle_nothl_projection.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "keeper_of_the_light": {
    "personalSouvenirIds": [
      "wizards-staff",
      "prayer-beads",
      "celestial-saddle",
      "sanctified-shroud",
      "ball-of-light",
      "chaotic-sacrifice",
      "purification",
      "clasureme-cloak",
      "frostburn-skull",
      "tether",
      "gorgons-gem",
      "keen-beacon",
      "shadow-priests-chasuble",
      "staff-of-the-scion",
      "stormcrafters-armor",
      "veil-of-avernus"
    ],
    "ultLv1SouvenirIds": [
      "wizards-staff"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "wizards-staff"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 97,
        "to4Pct": 95,
        "segments": [
          0.97,
          0.96,
          0.96,
          0.94,
          0.9,
          0.87,
          0.86,
          0.81
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.93,
          0.92,
          0.89,
          0.78,
          0.74,
          0.72,
          0.51
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 86,
        "to4Pct": 74,
        "segments": [
          0.86,
          0.83,
          0.8,
          0.74,
          0.63,
          0.58,
          0.55,
          0.42
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 83,
        "to4Pct": 73,
        "segments": [
          0.83,
          0.8,
          0.78,
          0.73,
          0.65,
          0.63,
          0.58,
          0.52
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 57,
        "to4Pct": 42,
        "segments": [
          0.57,
          0.53,
          0.48,
          0.42,
          0.29,
          0.22,
          0.18,
          0.11
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 53,
        "to4Pct": 39,
        "segments": [
          0.53,
          0.47,
          0.43,
          0.39,
          0.14,
          0.1,
          0.09,
          0.07
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 32,
        "to4Pct": 8,
        "segments": [
          0.32,
          0.23,
          0.16,
          0.08,
          0.05,
          0.04,
          0.03,
          0.02
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 15,
        "to4Pct": 6,
        "segments": [
          0.15,
          0.11,
          0.09,
          0.06,
          0.04,
          0.03,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "kl_a480",
        "abilityName": "Illuminate",
        "abilityImg": "./assets/spells/keeper_of_the_light_illuminate.webp",
        "stat": "Макс. урон",
        "values": [
          "+160",
          "+240",
          "+320",
          "+400"
        ],
        "stats": [
          {
            "name": "Макс. урон",
            "values": [
              "+160",
              "+240",
              "+320",
              "+400"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a481",
        "abilityName": "Illuminate",
        "abilityImg": "./assets/spells/keeper_of_the_light_illuminate.webp",
        "stat": "Расстояние",
        "values": [
          "+200",
          "+300",
          "+400",
          "+500"
        ],
        "stats": [
          {
            "name": "Расстояние",
            "values": [
              "+200",
              "+300",
              "+400",
              "+500"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a482",
        "abilityName": "Illuminate",
        "abilityImg": "./assets/spells/keeper_of_the_light_illuminate.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a483",
        "abilityName": "Blinding Light",
        "abilityImg": "./assets/spells/keeper_of_the_light_blinding_light.webp",
        "stat": "Длительность",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a484",
        "abilityName": "Blinding Light",
        "abilityImg": "./assets/spells/keeper_of_the_light_blinding_light.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a485",
        "abilityName": "Blinding Light",
        "abilityImg": "./assets/spells/keeper_of_the_light_blinding_light.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a486",
        "abilityName": "Blinding Light",
        "abilityImg": "./assets/spells/keeper_of_the_light_blinding_light.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a487",
        "abilityName": "Chakra Magic",
        "abilityImg": "./assets/spells/keeper_of_the_light_chakra_magic.webp",
        "stat": "Восстановление маны",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Восстановление маны",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a488",
        "abilityName": "Chakra Magic",
        "abilityImg": "./assets/spells/keeper_of_the_light_chakra_magic.webp",
        "stat": "Уменьшение перезарядок",
        "values": [
          "+0,5",
          "+0,75",
          "+1",
          "+1,25"
        ],
        "stats": [
          {
            "name": "Уменьшение перезарядок",
            "values": [
              "+0,5",
              "+0,75",
              "+1",
              "+1,25"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a489",
        "abilityName": "Chakra Magic",
        "abilityImg": "./assets/spells/keeper_of_the_light_chakra_magic.webp",
        "stat": "Перезарядка",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a490",
        "abilityName": "Chakra Magic",
        "abilityImg": "./assets/spells/keeper_of_the_light_chakra_magic.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a491",
        "abilityName": "Will-O-Wisp",
        "abilityImg": "./assets/spells/keeper_of_the_light_will_o_wisp.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "kl_a492",
        "abilityName": "Spirit Form",
        "abilityImg": "./assets/spells/keeper_of_the_light_spirit_form.webp",
        "stat": "Длительность + Бонус к дальности заклинаний",
        "values": [
          "+4",
          "+6",
          "+8",
          "+10"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+4",
              "+6",
              "+8",
              "+10"
            ]
          },
          {
            "name": "Бонус к дальности заклинаний",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a493",
        "abilityName": "Spirit Form",
        "abilityImg": "./assets/spells/keeper_of_the_light_spirit_form.webp",
        "stat": "Лечение от Illuminate",
        "values": [
          "+20%",
          "+30%",
          "+40%",
          "+50%"
        ],
        "stats": [
          {
            "name": "Лечение от Illuminate",
            "values": [
              "+20%",
              "+30%",
              "+40%",
              "+50%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a494",
        "abilityName": "Spirit Form",
        "abilityImg": "./assets/spells/keeper_of_the_light_spirit_form.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a495",
        "abilityName": "Spirit Form",
        "abilityImg": "./assets/spells/keeper_of_the_light_spirit_form.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "kl_a496",
        "abilityName": "Bright Speed",
        "abilityImg": "./assets/spells/keeper_of_the_light_bright_speed.webp",
        "stat": "Доп. скорость передвижения",
        "values": [
          "+0,5",
          "+0,75",
          "+1",
          "+1,25"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+0,5",
              "+0,75",
              "+1",
              "+1,25"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      }
    ]
  },
  "dark_seer": {
    "personalSouvenirIds": [
      "pocket-mirror",
      "ishkafels-kaleidoscope",
      "quantum-knuckles",
      "damathryx-belt",
      "aiushthas-pendant",
      "axe",
      "ball-of-light",
      "chaotic-sacrifice",
      "explosive-boots",
      "frostburn-skull",
      "lightning-hands",
      "oyo-malt-draught",
      "staff-of-the-scion",
      "stormcrafters-armor",
      "trample-claws",
      "veil-of-avernus"
    ],
    "ultLv1SouvenirIds": [
      "pocket-mirror"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "pocket-mirror"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 93,
        "to4Pct": 89,
        "segments": [
          0.93,
          0.92,
          0.91,
          0.89,
          0.81,
          0.78,
          0.76,
          0.7
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 86,
        "segments": [
          0.92,
          0.9,
          0.89,
          0.86,
          0.72,
          0.68,
          0.66,
          0.47
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 81,
        "to4Pct": 70,
        "segments": [
          0.81,
          0.78,
          0.76,
          0.7,
          0.61,
          0.59,
          0.53,
          0.47
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 80,
        "to4Pct": 64,
        "segments": [
          0.8,
          0.76,
          0.73,
          0.64,
          0.51,
          0.47,
          0.44,
          0.33
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 50,
        "to4Pct": 35,
        "segments": [
          0.5,
          0.44,
          0.4,
          0.35,
          0.13,
          0.1,
          0.09,
          0.07
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 48,
        "to4Pct": 34,
        "segments": [
          0.47,
          0.43,
          0.39,
          0.34,
          0.23,
          0.19,
          0.16,
          0.11
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 38,
        "to4Pct": 13,
        "segments": [
          0.38,
          0.29,
          0.23,
          0.13,
          0.08,
          0.06,
          0.05,
          0.04
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 21,
        "to4Pct": 10,
        "segments": [
          0.21,
          0.17,
          0.14,
          0.1,
          0.06,
          0.05,
          0.05,
          0.03
        ]
      }
    ],
    "affixes": [
      {
        "id": "ds_a459",
        "abilityName": "Vacuum",
        "abilityImg": "./assets/spells/dark_seer_vacuum.webp",
        "stat": "Радиус",
        "values": [
          "+75",
          "+100",
          "+125",
          "+150"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+75",
              "+100",
              "+125",
              "+150"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a460",
        "abilityName": "Vacuum",
        "abilityImg": "./assets/spells/dark_seer_vacuum.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+175",
          "+225",
          "+275"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+175",
              "+225",
              "+275"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a461",
        "abilityName": "Vacuum",
        "abilityImg": "./assets/spells/dark_seer_vacuum.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a462",
        "abilityName": "Vacuum",
        "abilityImg": "./assets/spells/dark_seer_vacuum.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a463",
        "abilityName": "Ion Shell",
        "abilityImg": "./assets/spells/dark_seer_ion_shell.webp",
        "stat": "Радиус",
        "values": [
          "+30",
          "+40",
          "+50",
          "+60"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+30",
              "+40",
              "+50",
              "+60"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a464",
        "abilityName": "Ion Shell",
        "abilityImg": "./assets/spells/dark_seer_ion_shell.webp",
        "stat": "Урон в секунду",
        "values": [
          "+24",
          "+36",
          "+48",
          "+60"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+24",
              "+36",
              "+48",
              "+60"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a465",
        "abilityName": "Ion Shell",
        "abilityImg": "./assets/spells/dark_seer_ion_shell.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a466",
        "abilityName": "Ion Shell",
        "abilityImg": "./assets/spells/dark_seer_ion_shell.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a467",
        "abilityName": "Surge",
        "abilityImg": "./assets/spells/dark_seer_surge.webp",
        "stat": "Длительность",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a468",
        "abilityName": "Surge",
        "abilityImg": "./assets/spells/dark_seer_surge.webp",
        "stat": "Доп. скорость передвижения",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a469",
        "abilityName": "Surge",
        "abilityImg": "./assets/spells/dark_seer_surge.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a470",
        "abilityName": "Surge",
        "abilityImg": "./assets/spells/dark_seer_surge.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a471",
        "abilityName": "Surge",
        "abilityImg": "./assets/spells/dark_seer_surge.webp",
        "stat": "Радиус следа + Замедление передвижения от следа",
        "values": [
          "+30",
          "+45",
          "+60",
          "+75"
        ],
        "stats": [
          {
            "name": "Радиус следа",
            "values": [
              "+30",
              "+45",
              "+60",
              "+75"
            ]
          },
          {
            "name": "Замедление передвижения от следа",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a472",
        "abilityName": "Surge",
        "abilityImg": "./assets/spells/dark_seer_surge.webp",
        "stat": "Урон следа в секунду",
        "values": [
          "+30",
          "+45",
          "+60",
          "+75"
        ],
        "stats": [
          {
            "name": "Урон следа в секунду",
            "values": [
              "+30",
              "+45",
              "+60",
              "+75"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a473",
        "abilityName": "Normal Punch",
        "abilityImg": "./assets/spells/dark_seer_normal_punch.webp",
        "stat": "Максимальный урон",
        "values": [
          "+100",
          "+175",
          "+250",
          "+325"
        ],
        "stats": [
          {
            "name": "Максимальный урон",
            "values": [
              "+100",
              "+175",
              "+250",
              "+325"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "ds_a474",
        "abilityName": "Normal Punch",
        "abilityImg": "./assets/spells/dark_seer_normal_punch.webp",
        "stat": "Макс. длительность оглушения + Макс. дальность толчка",
        "values": [
          "+0,5",
          "+0,75",
          "+1",
          "+1,25"
        ],
        "stats": [
          {
            "name": "Макс. длительность оглушения",
            "values": [
              "+0,5",
              "+0,75",
              "+1",
              "+1,25"
            ]
          },
          {
            "name": "Макс. дальность толчка",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "ds_a475",
        "abilityName": "Quick Wit",
        "abilityImg": "./assets/spells/dark_seer_aggrandize.webp",
        "stat": "Скорость атаки за ед. интеллекта",
        "values": [
          "+0,25",
          "+0,5",
          "+0,75",
          "+1"
        ],
        "stats": [
          {
            "name": "Скорость атаки за ед. интеллекта",
            "values": [
              "+0,25",
              "+0,5",
              "+0,75",
              "+1"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "ds_a476",
        "abilityName": "Wall of Replica",
        "abilityImg": "./assets/spells/dark_seer_wall_of_replica.webp",
        "stat": "Урон копий + Урон копий + Время действия стены",
        "values": [
          "+10",
          "+15",
          "+20",
          "+25"
        ],
        "stats": [
          {
            "name": "Урон копий",
            "values": [
              "+10",
              "+15",
              "+20",
              "+25"
            ]
          },
          {
            "name": "Урон копий",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          },
          {
            "name": "Время действия стены",
            "values": [
              "+3",
              "+4",
              "+5",
              "+6"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a477",
        "abilityName": "Wall of Replica",
        "abilityImg": "./assets/spells/dark_seer_wall_of_replica.webp",
        "stat": "Урон + Длительность замедления",
        "values": [
          "+30",
          "+45",
          "+60",
          "+75"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+30",
              "+45",
              "+60",
              "+75"
            ]
          },
          {
            "name": "Длительность замедления",
            "values": [
              "+0,5",
              "+0,75",
              "+1",
              "+1,25"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a478",
        "abilityName": "Wall of Replica",
        "abilityImg": "./assets/spells/dark_seer_wall_of_replica.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ds_a479",
        "abilityName": "Wall of Replica",
        "abilityImg": "./assets/spells/dark_seer_wall_of_replica.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "bex_bogg": {
    "personalSouvenirIds": [
      "bloated-bilesac",
      "curse-whistle",
      "engorgers-orb",
      "fertile-wraps",
      "ball-of-light",
      "chaotic-sacrifice",
      "clasureme-cloak",
      "explosive-boots",
      "frostburn-skull",
      "keen-beacon",
      "oyo-malt-draught",
      "shadow-priests-chasuble",
      "staff-of-the-scion",
      "stormcrafters-armor",
      "veil-of-avernus",
      "death-ward"
    ],
    "ultLv1SouvenirIds": [
      "engorgers-orb"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "engorgers-orb"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.95,
          0.94,
          0.93,
          0.87,
          0.84,
          0.82,
          0.77
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 93,
        "to4Pct": 88,
        "segments": [
          0.93,
          0.92,
          0.9,
          0.88,
          0.75,
          0.73,
          0.7,
          0.49
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 83,
        "to4Pct": 69,
        "segments": [
          0.82,
          0.79,
          0.76,
          0.69,
          0.59,
          0.54,
          0.5,
          0.38
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 82,
        "to4Pct": 71,
        "segments": [
          0.82,
          0.79,
          0.77,
          0.71,
          0.63,
          0.61,
          0.56,
          0.49
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 51,
        "to4Pct": 36,
        "segments": [
          0.51,
          0.46,
          0.42,
          0.36,
          0.25,
          0.21,
          0.17,
          0.12
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 48,
        "to4Pct": 34,
        "segments": [
          0.48,
          0.43,
          0.39,
          0.34,
          0.13,
          0.09,
          0.08,
          0.07
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 33,
        "to4Pct": 9,
        "segments": [
          0.33,
          0.25,
          0.17,
          0.09,
          0.05,
          0.04,
          0.03,
          0.02
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 20,
        "to4Pct": 9,
        "segments": [
          0.2,
          0.16,
          0.13,
          0.09,
          0.06,
          0.05,
          0.04,
          0.03
        ]
      }
    ],
    "affixes": [
      {
        "id": "bb_a497",
        "abilityName": "Cosmic Horrors",
        "abilityImg": "./assets/spells/bex_cosmic_horrors.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a498",
        "abilityName": "Cosmic Horrors",
        "abilityImg": "./assets/spells/bex_cosmic_horrors.webp",
        "stat": "Здоровье ужаса + Урон ужаса + Мин. урон ужаса + Макс. урон ужаса + Скорость передвижения ужаса",
        "values": [
          "+80",
          "+120",
          "+160",
          "+200"
        ],
        "stats": [
          {
            "name": "Здоровье ужаса",
            "values": [
              "+80",
              "+120",
              "+160",
              "+200"
            ]
          },
          {
            "name": "Урон ужаса",
            "values": [
              "+15",
              "+20",
              "+25",
              "+30"
            ]
          },
          {
            "name": "Мин. урон ужаса",
            "values": [
              "+15",
              "+20",
              "+25",
              "+30"
            ]
          },
          {
            "name": "Макс. урон ужаса",
            "values": [
              "+15",
              "+20",
              "+25",
              "+30"
            ]
          },
          {
            "name": "Скорость передвижения ужаса",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a499",
        "abilityName": "Cosmic Horrors",
        "abilityImg": "./assets/spells/bex_cosmic_horrors.webp",
        "stat": "Урон от попадания + Радиус + Длительность оцепенения",
        "values": [
          "+80",
          "+120",
          "+160",
          "+200"
        ],
        "stats": [
          {
            "name": "Урон от попадания",
            "values": [
              "+80",
              "+120",
              "+160",
              "+200"
            ]
          },
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Длительность оцепенения",
            "values": [
              "+0,6",
              "+0,8",
              "+1",
              "+1,2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a500",
        "abilityName": "Cosmic Horrors",
        "abilityImg": "./assets/spells/bex_cosmic_horrors.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a501",
        "abilityName": "Eldritch Grasp",
        "abilityImg": "./assets/spells/bex_eldritch_grasp.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a502",
        "abilityName": "Eldritch Grasp",
        "abilityImg": "./assets/spells/bex_eldritch_grasp.webp",
        "stat": "Урон в секунду + Урон от притягивания",
        "values": [
          "+13",
          "+20",
          "+27",
          "+34"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+13",
              "+20",
              "+27",
              "+34"
            ]
          },
          {
            "name": "Урон от притягивания",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a503",
        "abilityName": "Eldritch Grasp",
        "abilityImg": "./assets/spells/bex_eldritch_grasp.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a504",
        "abilityName": "Eldritch Grasp",
        "abilityImg": "./assets/spells/bex_eldritch_grasp.webp",
        "stat": "Длина захвата + Дистанция разрыва + Замедление передвижения + Радиус",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Длина захвата",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          },
          {
            "name": "Дистанция разрыва",
            "values": [
              "+65",
              "+220",
              "+125",
              "+160"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          },
          {
            "name": "Радиус",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a505",
        "abilityName": "Shriek of Shuggoth",
        "abilityImg": "./assets/spells/bex_shriek.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a506",
        "abilityName": "Shriek of Shuggoth",
        "abilityImg": "./assets/spells/bex_shriek.webp",
        "stat": "Урон за срабатывание + Число срабатываний урона",
        "values": [
          "+12",
          "+18",
          "+24",
          "+30"
        ],
        "stats": [
          {
            "name": "Урон за срабатывание",
            "values": [
              "+12",
              "+18",
              "+24",
              "+30"
            ]
          },
          {
            "name": "Число срабатываний урона",
            "values": [
              "+4",
              "+5",
              "+6",
              "+7"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a507",
        "abilityName": "Shriek of Shuggoth",
        "abilityImg": "./assets/spells/bex_shriek.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a508",
        "abilityName": "Shriek of Shuggoth",
        "abilityImg": "./assets/spells/bex_shriek.webp",
        "stat": "Радиус + Радиус во время ульта",
        "values": [
          "+30",
          "+60",
          "+90",
          "+120"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+30",
              "+60",
              "+90",
              "+120"
            ]
          },
          {
            "name": "Радиус во время ульта",
            "values": [
              "+30",
              "+60",
              "+90",
              "+120"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a509",
        "abilityName": "Tendril from Beyond",
        "abilityImg": "./assets/spells/bex_tendril.webp",
        "stat": "Дальность атаки + Длительность замедления",
        "values": [
          "+75",
          "+125",
          "+175",
          "+200"
        ],
        "stats": [
          {
            "name": "Дальность атаки",
            "values": [
              "+75",
              "+125",
              "+175",
              "+200"
            ]
          },
          {
            "name": "Длительность замедления",
            "values": [
              "+0,2",
              "+0,3",
              "+0,4",
              "+0,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "bb_a510",
        "abilityName": "Tendril from Beyond",
        "abilityImg": "./assets/spells/bex_tendril.webp",
        "stat": "Интервал атак + Урон",
        "values": [
          "+8",
          "+12",
          "+16",
          "+20"
        ],
        "stats": [
          {
            "name": "Интервал атак",
            "values": [
              "+8",
              "+12",
              "+16",
              "+20"
            ]
          },
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "bb_a511",
        "abilityName": "The Howling Mass",
        "abilityImg": "./assets/spells/bex_howling_mass.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a512",
        "abilityName": "The Howling Mass",
        "abilityImg": "./assets/spells/bex_howling_mass.webp",
        "stat": "Урон в секунду + Радиус урона",
        "values": [
          "+35",
          "+50",
          "+65",
          "+80"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+35",
              "+50",
              "+65",
              "+80"
            ]
          },
          {
            "name": "Радиус урона",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a513",
        "abilityName": "The Howling Mass",
        "abilityImg": "./assets/spells/bex_howling_mass.webp",
        "stat": "Длительность + Здоровье барьера",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          },
          {
            "name": "Здоровье барьера",
            "values": [
              "+300",
              "+400",
              "+500",
              "+600"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a514",
        "abilityName": "The Howling Mass",
        "abilityImg": "./assets/spells/bex_howling_mass.webp",
        "stat": "Порог барьера",
        "values": [
          "+8",
          "+12",
          "+16",
          "+20"
        ],
        "stats": [
          {
            "name": "Порог барьера",
            "values": [
              "+8",
              "+12",
              "+16",
              "+20"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a515",
        "abilityName": "The Howling Mass",
        "abilityImg": "./assets/spells/bex_howling_mass.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a516",
        "abilityName": "Engorge",
        "abilityImg": "./assets/spells/bex_engorge.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a517",
        "abilityName": "Engorge",
        "abilityImg": "./assets/spells/bex_engorge.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "bb_a518",
        "abilityName": "Mouth of Madness",
        "abilityImg": "./assets/spells/bex_madness.webp",
        "stat": "Моментальный урон + Магический урон от атак жертвы",
        "values": [
          "+80",
          "+120",
          "+160",
          "+200"
        ],
        "stats": [
          {
            "name": "Моментальный урон",
            "values": [
              "+80",
              "+120",
              "+160",
              "+200"
            ]
          },
          {
            "name": "Магический урон от атак жертвы",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 4,
        "level4Cap": true,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "spirit_breaker": {
    "personalSouvenirIds": [
      "frenzied-whistle",
      "imperators-regalia",
      "heavy-dice",
      "planeshifting-gauntlets",
      "axe",
      "clasureme-cloak",
      "explosive-boots",
      "jaw-of-the-vile",
      "kings-pincer",
      "old-pebble",
      "oyo-malt-draught",
      "rigwarls-backplate",
      "slom-whistle",
      "trample-claws",
      "veil-of-avernus",
      "zarukina-cape"
    ],
    "ultLv1SouvenirIds": [
      "planeshifting-gauntlets"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "planeshifting-gauntlets"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 94,
        "to4Pct": 90,
        "segments": [
          0.94,
          0.93,
          0.93,
          0.9,
          0.84,
          0.82,
          0.8,
          0.75
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 86,
        "segments": [
          0.91,
          0.9,
          0.89,
          0.86,
          0.73,
          0.7,
          0.68,
          0.48
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 83,
        "to4Pct": 67,
        "segments": [
          0.83,
          0.79,
          0.76,
          0.67,
          0.55,
          0.51,
          0.48,
          0.37
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 82,
        "to4Pct": 72,
        "segments": [
          0.82,
          0.79,
          0.77,
          0.72,
          0.63,
          0.61,
          0.56,
          0.49
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 48,
        "to4Pct": 35,
        "segments": [
          0.48,
          0.42,
          0.39,
          0.35,
          0.13,
          0.09,
          0.08,
          0.07
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 44,
        "to4Pct": 20,
        "segments": [
          0.44,
          0.37,
          0.29,
          0.2,
          0.16,
          0.14,
          0.13,
          0.11
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 37,
        "to4Pct": 27,
        "segments": [
          0.37,
          0.34,
          0.31,
          0.27,
          0.15,
          0.11,
          0.09,
          0.06
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 24,
        "to4Pct": 11,
        "segments": [
          0.24,
          0.19,
          0.15,
          0.11,
          0.07,
          0.06,
          0.06,
          0.04
        ]
      }
    ],
    "affixes": [
      {
        "id": "sb_a367",
        "abilityName": "Charge of Darkness",
        "abilityImg": "./assets/spells/spirit_breaker_charge_of_darkness.webp",
        "stat": "Доп. скорость разбега",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Доп. скорость разбега",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a368",
        "abilityName": "Charge of Darkness",
        "abilityImg": "./assets/spells/spirit_breaker_charge_of_darkness.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a369",
        "abilityName": "Charge of Darkness",
        "abilityImg": "./assets/spells/spirit_breaker_charge_of_darkness.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a370",
        "abilityName": "Bulldoze",
        "abilityImg": "./assets/spells/spirit_breaker_bulldoze.webp",
        "stat": "Скорость передвижения",
        "values": [
          "+6%",
          "+8%",
          "+10%",
          "+12%"
        ],
        "stats": [
          {
            "name": "Скорость передвижения",
            "values": [
              "+6%",
              "+8%",
              "+10%",
              "+12%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a371",
        "abilityName": "Bulldoze",
        "abilityImg": "./assets/spells/spirit_breaker_bulldoze.webp",
        "stat": "Длительность",
        "values": [
          "+2",
          "+2,5",
          "+3",
          "+3,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+2",
              "+2,5",
              "+3",
              "+3,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a372",
        "abilityName": "Bulldoze",
        "abilityImg": "./assets/spells/spirit_breaker_bulldoze.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a373",
        "abilityName": "Bulldoze",
        "abilityImg": "./assets/spells/spirit_breaker_bulldoze.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a374",
        "abilityName": "Bulldoze",
        "abilityImg": "./assets/spells/spirit_breaker_bulldoze.webp",
        "stat": "Барьер",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Барьер",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a375",
        "abilityName": "Greater Bash",
        "abilityImg": "./assets/spells/spirit_breaker_greater_bash.webp",
        "stat": "Шанс оглушающего удара",
        "values": [
          "+2%",
          "+3%",
          "+4%",
          "+5%"
        ],
        "stats": [
          {
            "name": "Шанс оглушающего удара",
            "values": [
              "+2%",
              "+3%",
              "+4%",
              "+5%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a376",
        "abilityName": "Greater Bash",
        "abilityImg": "./assets/spells/spirit_breaker_greater_bash.webp",
        "stat": "Урон от скорости передвижения",
        "values": [
          "+6%",
          "+9%",
          "+12%",
          "+15%"
        ],
        "stats": [
          {
            "name": "Урон от скорости передвижения",
            "values": [
              "+6%",
              "+9%",
              "+12%",
              "+15%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a377",
        "abilityName": "Greater Bash",
        "abilityImg": "./assets/spells/spirit_breaker_greater_bash.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a378",
        "abilityName": "Greater Bash",
        "abilityImg": "./assets/spells/spirit_breaker_greater_bash.webp",
        "stat": "Доп. урон по невосприимчивым к эффектам",
        "values": [
          "+10",
          "+15",
          "+20",
          "+25"
        ],
        "stats": [
          {
            "name": "Доп. урон по невосприимчивым к эффектам",
            "values": [
              "+10",
              "+15",
              "+20",
              "+25"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a379",
        "abilityName": "Empowering Haste",
        "abilityImg": "./assets/spells/spirit_breaker_bull_rush.webp",
        "stat": "Доп. скорость от героев + Доп. скорость от крипов",
        "values": [
          "+2%",
          "+3%",
          "+4%",
          "+5%"
        ],
        "stats": [
          {
            "name": "Доп. скорость от героев",
            "values": [
              "+2%",
              "+3%",
              "+4%",
              "+5%"
            ]
          },
          {
            "name": "Доп. скорость от крипов",
            "values": [
              "+1%",
              "+1,5%",
              "+2%",
              "+2,5%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "sb_a380",
        "abilityName": "Nether Strike",
        "abilityImg": "./assets/spells/spirit_breaker_nether_strike.webp",
        "stat": "Дальность применения",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a381",
        "abilityName": "Nether Strike",
        "abilityImg": "./assets/spells/spirit_breaker_nether_strike.webp",
        "stat": "Дополнительный урон",
        "values": [
          "+150",
          "+200",
          "+250",
          "+300"
        ],
        "stats": [
          {
            "name": "Дополнительный урон",
            "values": [
              "+150",
              "+200",
              "+250",
              "+300"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a382",
        "abilityName": "Nether Strike",
        "abilityImg": "./assets/spells/spirit_breaker_nether_strike.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "sb_a383",
        "abilityName": "Nether Strike",
        "abilityImg": "./assets/spells/spirit_breaker_nether_strike.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "lina": {
    "personalSouvenirIds": [
      "dragon-wings",
      "splintered-bolt",
      "smoldering-soul",
      "brightest-core",
      "chaotic-sacrifice",
      "clasureme-cloak",
      "frostburn-skull",
      "gorgons-gem",
      "gummy-vitamin",
      "keen-beacon",
      "lightning-generals-hat",
      "lightning-hands",
      "side-gunner",
      "slyraks-heart",
      "staff-of-the-scion",
      "stormcrafters-armor"
    ],
    "ultLv1SouvenirIds": [
      "splintered-bolt"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "splintered-bolt"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.92,
          0.91,
          0.89,
          0.82,
          0.78,
          0.76,
          0.71
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 86,
        "segments": [
          0.92,
          0.91,
          0.89,
          0.86,
          0.73,
          0.7,
          0.66,
          0.49
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 80,
        "to4Pct": 70,
        "segments": [
          0.8,
          0.77,
          0.75,
          0.7,
          0.61,
          0.6,
          0.55,
          0.48
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 78,
        "to4Pct": 62,
        "segments": [
          0.78,
          0.74,
          0.71,
          0.62,
          0.5,
          0.46,
          0.42,
          0.31
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 49,
        "to4Pct": 33,
        "segments": [
          0.49,
          0.44,
          0.4,
          0.33,
          0.23,
          0.18,
          0.15,
          0.11
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 47,
        "to4Pct": 34,
        "segments": [
          0.47,
          0.42,
          0.38,
          0.34,
          0.12,
          0.09,
          0.08,
          0.07
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 37,
        "to4Pct": 24,
        "segments": [
          0.37,
          0.33,
          0.29,
          0.24,
          0.17,
          0.15,
          0.13,
          0.1
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 29,
        "to4Pct": 7,
        "segments": [
          0.29,
          0.22,
          0.15,
          0.07,
          0.04,
          0.03,
          0.02,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "ln_a160",
        "abilityName": "Dragon Slave",
        "abilityImg": "./assets/spells/lina_dragon_slave.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a161",
        "abilityName": "Dragon Slave",
        "abilityImg": "./assets/spells/lina_dragon_slave.webp",
        "stat": "Ширина + Конечная ширина",
        "values": [
          "+40",
          "+80",
          "+120",
          "+160"
        ],
        "stats": [
          {
            "name": "Ширина",
            "values": [
              "+40",
              "+80",
              "+120",
              "+160"
            ]
          },
          {
            "name": "Конечная ширина",
            "values": [
              "+40",
              "+80",
              "+120",
              "+160"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a162",
        "abilityName": "Dragon Slave",
        "abilityImg": "./assets/spells/lina_dragon_slave.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a163",
        "abilityName": "Dragon Slave",
        "abilityImg": "./assets/spells/lina_dragon_slave.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a164",
        "abilityName": "Light Strike Array",
        "abilityImg": "./assets/spells/lina_light_strike_array.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a165",
        "abilityName": "Light Strike Array",
        "abilityImg": "./assets/spells/lina_light_strike_array.webp",
        "stat": "Радиус + Длительность оглушения",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Длительность оглушения",
            "values": [
              "+0,4",
              "+0,6",
              "+0,8",
              "+1"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a166",
        "abilityName": "Light Strike Array",
        "abilityImg": "./assets/spells/lina_light_strike_array.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a167",
        "abilityName": "Light Strike Array",
        "abilityImg": "./assets/spells/lina_light_strike_array.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a168",
        "abilityName": "Fiery Soul",
        "abilityImg": "./assets/spells/lina_fiery_soul.webp",
        "stat": "Макс. эффектов",
        "values": [
          "+1",
          "+2",
          "+3",
          "+4"
        ],
        "stats": [
          {
            "name": "Макс. эффектов",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a169",
        "abilityName": "Fiery Soul",
        "abilityImg": "./assets/spells/lina_fiery_soul.webp",
        "stat": "Доп. скорость атаки + Доп. скорость передвижения",
        "values": [
          "+4",
          "+6",
          "+8",
          "+10"
        ],
        "stats": [
          {
            "name": "Доп. скорость атаки",
            "values": [
              "+4",
              "+6",
              "+8",
              "+10"
            ]
          },
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+0,5%",
              "+0,75%",
              "+1%",
              "+1,25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a170",
        "abilityName": "Fiery Soul",
        "abilityImg": "./assets/spells/lina_fiery_soul.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a171",
        "abilityName": "Flame Cloak",
        "abilityImg": "./assets/spells/lina_flame_cloak.webp",
        "stat": "Длительность",
        "values": [
          "—",
          "+1",
          "+2",
          "+3"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "—",
              "+1",
              "+2",
              "+3"
            ]
          }
        ],
        "minGrade": 2,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "ln_a172",
        "abilityName": "Flame Cloak",
        "abilityImg": "./assets/spells/lina_flame_cloak.webp",
        "stat": "Доп. урон от заклинаний + Сопротивление магии",
        "values": [
          "+3%",
          "+5%",
          "+7%",
          "+9%"
        ],
        "stats": [
          {
            "name": "Доп. урон от заклинаний",
            "values": [
              "+3%",
              "+5%",
              "+7%",
              "+9%"
            ]
          },
          {
            "name": "Сопротивление магии",
            "values": [
              "+6%",
              "+8%",
              "+10%",
              "+12%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": true,
        "isInnate": false
      },
      {
        "id": "ln_a173",
        "abilityName": "Slow Burn",
        "abilityImg": "./assets/spells/lina_slow_burn.webp",
        "stat": "Урон от горения",
        "values": [
          "+3%",
          "+4%",
          "+5%",
          "+6%"
        ],
        "stats": [
          {
            "name": "Урон от горения",
            "values": [
              "+3%",
              "+4%",
              "+5%",
              "+6%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "ln_a174",
        "abilityName": "Laguna Blade",
        "abilityImg": "./assets/spells/lina_laguna_blade.webp",
        "stat": "Урон",
        "values": [
          "+150",
          "+225",
          "+300",
          "+375"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+150",
              "+225",
              "+300",
              "+375"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a175",
        "abilityName": "Laguna Blade",
        "abilityImg": "./assets/spells/lina_laguna_blade.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "ln_a176",
        "abilityName": "Laguna Blade",
        "abilityImg": "./assets/spells/lina_laguna_blade.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "venomancer": {
    "personalSouvenirIds": [
      "spiteblood-gland",
      "miasma-fang",
      "serpent-locket",
      "nesting-urn",
      "chaotic-sacrifice",
      "purification",
      "clasureme-cloak",
      "frogling-bell",
      "frostburn-skull",
      "tether",
      "gorgons-gem",
      "gummy-vitamin",
      "keen-beacon",
      "side-gunner",
      "staff-of-the-scion",
      "ultimyr-hellchains"
    ],
    "ultLv1SouvenirIds": [
      "spiteblood-gland"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "spiteblood-gland"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 95,
        "to4Pct": 91,
        "segments": [
          0.95,
          0.94,
          0.93,
          0.91,
          0.85,
          0.82,
          0.8,
          0.75
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 92,
        "to4Pct": 86,
        "segments": [
          0.92,
          0.91,
          0.9,
          0.86,
          0.72,
          0.68,
          0.66,
          0.48
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 83,
        "to4Pct": 73,
        "segments": [
          0.83,
          0.8,
          0.78,
          0.73,
          0.65,
          0.62,
          0.57,
          0.5
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 82,
        "to4Pct": 67,
        "segments": [
          0.82,
          0.78,
          0.76,
          0.67,
          0.55,
          0.51,
          0.47,
          0.36
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 55,
        "to4Pct": 41,
        "segments": [
          0.55,
          0.51,
          0.47,
          0.41,
          0.25,
          0.19,
          0.16,
          0.12
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 54,
        "to4Pct": 40,
        "segments": [
          0.54,
          0.49,
          0.44,
          0.39,
          0.16,
          0.12,
          0.11,
          0.09
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 36,
        "to4Pct": 11,
        "segments": [
          0.36,
          0.28,
          0.2,
          0.11,
          0.07,
          0.05,
          0.04,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 25,
        "to4Pct": 12,
        "segments": [
          0.25,
          0.21,
          0.18,
          0.12,
          0.09,
          0.07,
          0.07,
          0.04
        ]
      }
    ],
    "affixes": [
      {
        "id": "vn_a339",
        "abilityName": "Venomous Gale",
        "abilityImg": "./assets/spells/venomancer_venomous_gale.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a340",
        "abilityName": "Venomous Gale",
        "abilityImg": "./assets/spells/venomancer_venomous_gale.webp",
        "stat": "Дальность применения + Скорость снаряда",
        "values": [
          "+315",
          "+380",
          "+445",
          "+510"
        ],
        "stats": [
          {
            "name": "Дальность применения",
            "values": [
              "+315",
              "+380",
              "+445",
              "+510"
            ]
          },
          {
            "name": "Скорость снаряда",
            "values": [
              "+410",
              "+565",
              "+660",
              "+750"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a341",
        "abilityName": "Venomous Gale",
        "abilityImg": "./assets/spells/venomancer_venomous_gale.webp",
        "stat": "Урон от попадания + Периодический урон",
        "values": [
          "+100",
          "+130",
          "+160",
          "+190"
        ],
        "stats": [
          {
            "name": "Урон от попадания",
            "values": [
              "+100",
              "+130",
              "+160",
              "+190"
            ]
          },
          {
            "name": "Периодический урон",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a342",
        "abilityName": "Venomous Gale",
        "abilityImg": "./assets/spells/venomancer_venomous_gale.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a343",
        "abilityName": "Snakekiss",
        "abilityImg": "./assets/spells/venomancer_snakebite.webp",
        "stat": "Начальное лечение + Лечение в секунду",
        "values": [
          "+20",
          "+25",
          "+30",
          "+35"
        ],
        "stats": [
          {
            "name": "Начальное лечение",
            "values": [
              "+20",
              "+25",
              "+30",
              "+35"
            ]
          },
          {
            "name": "Лечение в секунду",
            "values": [
              "+6",
              "+8",
              "+10",
              "+12"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a344",
        "abilityName": "Snakekiss",
        "abilityImg": "./assets/spells/venomancer_snakebite.webp",
        "stat": "Доп. скорость передвижения + Доп. скорость атаки",
        "values": [
          "+6%",
          "+8%",
          "+10%",
          "+12%"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+6%",
              "+8%",
              "+10%",
              "+12%"
            ]
          },
          {
            "name": "Доп. скорость атаки",
            "values": [
              "+6",
              "+12",
              "+15",
              "+18"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a345",
        "abilityName": "Snakekiss",
        "abilityImg": "./assets/spells/venomancer_snakebite.webp",
        "stat": "Длительность",
        "values": [
          "+1,5",
          "+2",
          "+2,5",
          "+3"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1,5",
              "+2",
              "+2,5",
              "+3"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a346",
        "abilityName": "Snakekiss",
        "abilityImg": "./assets/spells/venomancer_snakebite.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a347",
        "abilityName": "Plague Ward",
        "abilityImg": "./assets/spells/venomancer_plague_ward.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a348",
        "abilityName": "Plague Ward",
        "abilityImg": "./assets/spells/venomancer_plague_ward.webp",
        "stat": "Урон тотема + Здоровье тотема",
        "values": [
          "+25",
          "+40",
          "+55",
          "+70"
        ],
        "stats": [
          {
            "name": "Урон тотема",
            "values": [
              "+25",
              "+40",
              "+55",
              "+70"
            ]
          },
          {
            "name": "Здоровье тотема",
            "values": [
              "+65",
              "+130",
              "+195",
              "+260"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a349",
        "abilityName": "Plague Ward",
        "abilityImg": "./assets/spells/venomancer_plague_ward.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a350",
        "abilityName": "Poison Sting",
        "abilityImg": "./assets/spells/venomancer_poison_sting.webp",
        "stat": "Урон в секунду",
        "values": [
          "+12",
          "+15",
          "+18",
          "+21"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+12",
              "+15",
              "+18",
              "+21"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "vn_a351",
        "abilityName": "Noxious Plague",
        "abilityImg": "./assets/spells/venomancer_noxious_plague.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a352",
        "abilityName": "Noxious Plague",
        "abilityImg": "./assets/spells/venomancer_noxious_plague.webp",
        "stat": "Число передач",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Число передач",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a353",
        "abilityName": "Noxious Plague",
        "abilityImg": "./assets/spells/venomancer_noxious_plague.webp",
        "stat": "Начальный урон + Урон в секунду",
        "values": [
          "+90",
          "+135",
          "+180",
          "+225"
        ],
        "stats": [
          {
            "name": "Начальный урон",
            "values": [
              "+90",
              "+135",
              "+180",
              "+225"
            ]
          },
          {
            "name": "Урон в секунду",
            "values": [
              "+60",
              "+80",
              "+100",
              "+120"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "vn_a354",
        "abilityName": "Noxious Plague",
        "abilityImg": "./assets/spells/venomancer_noxious_plague.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "crystal_maiden": {
    "personalSouvenirIds": [
      "arctic-coat",
      "miniature-igloo",
      "frosty-locket",
      "chilling-cane",
      "ball-of-light",
      "bright-feather",
      "calming-mask",
      "chaotic-sacrifice",
      "clasureme-cloak",
      "frogling-bell",
      "frostburn-skull",
      "gorgons-gem",
      "grand-magus-staff",
      "staff-of-the-scion",
      "stormcrafters-armor",
      "death-ward"
    ],
    "ultLv1SouvenirIds": [
      "arctic-coat"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "arctic-coat"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 94,
        "to4Pct": 90,
        "segments": [
          0.94,
          0.93,
          0.92,
          0.9,
          0.82,
          0.78,
          0.76,
          0.71
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 91,
        "to4Pct": 85,
        "segments": [
          0.91,
          0.89,
          0.88,
          0.85,
          0.71,
          0.67,
          0.64,
          0.46
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 80,
        "to4Pct": 64,
        "segments": [
          0.8,
          0.76,
          0.73,
          0.64,
          0.51,
          0.48,
          0.45,
          0.33
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 78,
        "to4Pct": 67,
        "segments": [
          0.78,
          0.74,
          0.72,
          0.67,
          0.59,
          0.57,
          0.51,
          0.45
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 56,
        "to4Pct": 41,
        "segments": [
          0.56,
          0.51,
          0.47,
          0.41,
          0.29,
          0.23,
          0.2,
          0.14
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 50,
        "to4Pct": 36,
        "segments": [
          0.5,
          0.44,
          0.41,
          0.36,
          0.13,
          0.1,
          0.1,
          0.08
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 35,
        "to4Pct": 11,
        "segments": [
          0.35,
          0.27,
          0.2,
          0.11,
          0.07,
          0.06,
          0.05,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 17,
        "to4Pct": 8,
        "segments": [
          0.16,
          0.13,
          0.11,
          0.08,
          0.05,
          0.04,
          0.04,
          0.03
        ]
      }
    ],
    "affixes": [
      {
        "id": "cm_a399",
        "abilityName": "Crystal Nova",
        "abilityImg": "./assets/spells/crystal_maiden_crystal_nova.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a400",
        "abilityName": "Crystal Nova",
        "abilityImg": "./assets/spells/crystal_maiden_crystal_nova.webp",
        "stat": "Радиус + Замедление передвижения",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+10%",
              "+14%",
              "+18%",
              "+22%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a401",
        "abilityName": "Crystal Nova",
        "abilityImg": "./assets/spells/crystal_maiden_crystal_nova.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a402",
        "abilityName": "Crystal Nova",
        "abilityImg": "./assets/spells/crystal_maiden_crystal_nova.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a403",
        "abilityName": "Frostbite",
        "abilityImg": "./assets/spells/crystal_maiden_frostbite.webp",
        "stat": "Урон в секунду",
        "values": [
          "+35",
          "+50",
          "+65",
          "+80"
        ],
        "stats": [
          {
            "name": "Урон в секунду",
            "values": [
              "+35",
              "+50",
              "+65",
              "+80"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a404",
        "abilityName": "Frostbite",
        "abilityImg": "./assets/spells/crystal_maiden_frostbite.webp",
        "stat": "Длительность",
        "values": [
          "+1,75",
          "+2",
          "+2,25",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность",
            "values": [
              "+1,75",
              "+2",
              "+2,25",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a405",
        "abilityName": "Frostbite",
        "abilityImg": "./assets/spells/crystal_maiden_frostbite.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a406",
        "abilityName": "Frostbite",
        "abilityImg": "./assets/spells/crystal_maiden_frostbite.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a407",
        "abilityName": "Arcane Aura",
        "abilityImg": "./assets/spells/crystal_maiden_brilliance_aura.webp",
        "stat": "Доп. восстановление маны + Восполнение маны",
        "values": [
          "+1",
          "+1,25",
          "+1,5",
          "+1,75"
        ],
        "stats": [
          {
            "name": "Доп. восстановление маны",
            "values": [
              "+1",
              "+1,25",
              "+1,5",
              "+1,75"
            ]
          },
          {
            "name": "Восполнение маны",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a408",
        "abilityName": "Arcane Aura",
        "abilityImg": "./assets/spells/crystal_maiden_brilliance_aura.webp",
        "stat": "Перезарядка",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a409",
        "abilityName": "Arcane Aura",
        "abilityImg": "./assets/spells/crystal_maiden_brilliance_aura.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a410",
        "abilityName": "Glacial Guard",
        "abilityImg": "./assets/spells/crystal_maiden_glacial_guard.webp",
        "stat": "Барьер от расходуемой маны",
        "values": [
          "+10%",
          "+15%",
          "+20%",
          "+25%"
        ],
        "stats": [
          {
            "name": "Барьер от расходуемой маны",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "cm_a411",
        "abilityName": "Freezing Field",
        "abilityImg": "./assets/spells/crystal_maiden_freezing_field.webp",
        "stat": "Радиус + Замедление атаки + Замедление передвижения",
        "values": [
          "+75",
          "+100",
          "+125",
          "+150"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+75",
              "+100",
              "+125",
              "+150"
            ]
          },
          {
            "name": "Замедление атаки",
            "values": [
              "+40",
              "+60",
              "+80",
              "+100"
            ]
          },
          {
            "name": "Замедление передвижения",
            "values": [
              "+10%",
              "+15%",
              "+20%",
              "+25%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a412",
        "abilityName": "Freezing Field",
        "abilityImg": "./assets/spells/crystal_maiden_freezing_field.webp",
        "stat": "Урон от взрыва + Число взрывов",
        "values": [
          "+60",
          "+90",
          "+120",
          "+150"
        ],
        "stats": [
          {
            "name": "Урон от взрыва",
            "values": [
              "+60",
              "+90",
              "+120",
              "+150"
            ]
          },
          {
            "name": "Число взрывов",
            "values": [
              "+12",
              "+16",
              "+20",
              "+24"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a413",
        "abilityName": "Freezing Field",
        "abilityImg": "./assets/spells/crystal_maiden_freezing_field.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "cm_a414",
        "abilityName": "Freezing Field",
        "abilityImg": "./assets/spells/crystal_maiden_freezing_field.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "invoker": {
    "personalSouvenirIds": [
      "gasters-focusing-lens",
      "buluphonts-aureal-halo",
      "taraks-triune-orb",
      "sol-apex-mirror",
      "sadrons-fourfold-splinter",
      "aggrons-lucky-tibia",
      "chaotic-sacrifice",
      "clasureme-cloak",
      "frostburn-skull",
      "gorgons-gem",
      "grand-magus-staff",
      "lightning-generals-hat",
      "lightning-hands",
      "staff-of-the-scion",
      "stormcrafters-armor",
      "ultimyr-hellchains"
    ],
    "ultLv1SouvenirIds": [],
    "ultMaxLvPlus1SouvenirIds": [],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 92,
        "segments": [
          0.96,
          0.95,
          0.94,
          0.92,
          0.86,
          0.84,
          0.82,
          0.76
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 89,
        "segments": [
          0.94,
          0.93,
          0.92,
          0.89,
          0.76,
          0.73,
          0.7,
          0.5
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 83,
        "to4Pct": 68,
        "segments": [
          0.83,
          0.78,
          0.76,
          0.68,
          0.58,
          0.54,
          0.51,
          0.39
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 82,
        "to4Pct": 71,
        "segments": [
          0.82,
          0.79,
          0.77,
          0.71,
          0.64,
          0.62,
          0.57,
          0.5
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 56,
        "to4Pct": 44,
        "segments": [
          0.56,
          0.52,
          0.48,
          0.43,
          0.3,
          0.24,
          0.2,
          0.14
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 51,
        "to4Pct": 38,
        "segments": [
          0.51,
          0.46,
          0.42,
          0.38,
          0.15,
          0.11,
          0.1,
          0.08
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 34,
        "to4Pct": 10,
        "segments": [
          0.34,
          0.26,
          0.18,
          0.1,
          0.06,
          0.05,
          0.04,
          0.03
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 24,
        "to4Pct": 12,
        "segments": [
          0.24,
          0.19,
          0.16,
          0.12,
          0.08,
          0.06,
          0.06,
          0.03
        ]
      }
    ],
    "affixes": [
      {
        "id": "in_a434",
        "abilityName": "Quas",
        "abilityImg": "./assets/spells/invoker_quas.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a435",
        "abilityName": "Wex",
        "abilityImg": "./assets/spells/invoker_wex.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a436",
        "abilityName": "Exort",
        "abilityImg": "./assets/spells/invoker_exort.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a437",
        "abilityName": "Cold Snap",
        "abilityImg": "./assets/spells/invoker_cold_snap.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a438",
        "abilityName": "Cold Snap",
        "abilityImg": "./assets/spells/invoker_cold_snap.webp",
        "stat": "Урон от заморозки (Quas) + Длительность Cold Snap (Quas)",
        "values": [
          "+10",
          "+20",
          "+30",
          "+40"
        ],
        "stats": [
          {
            "name": "Урон от заморозки (Quas)",
            "values": [
              "+10",
              "+20",
              "+30",
              "+40"
            ]
          },
          {
            "name": "Длительность Cold Snap (Quas)",
            "values": [
              "+0,5",
              "+1",
              "+1,5",
              "+2"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a439",
        "abilityName": "Ghost Walk",
        "abilityImg": "./assets/spells/invoker_ghost_walk.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a440",
        "abilityName": "Ghost Walk",
        "abilityImg": "./assets/spells/invoker_ghost_walk.webp",
        "stat": "Скорость владельца (Wex) + Восстановление здоровья (Quas)",
        "values": [
          "+5%",
          "+10%",
          "+15%",
          "+20%"
        ],
        "stats": [
          {
            "name": "Скорость владельца (Wex)",
            "values": [
              "+5%",
              "+10%",
              "+15%",
              "+20%"
            ]
          },
          {
            "name": "Восстановление здоровья (Quas)",
            "values": [
              "+5",
              "+8",
              "+11",
              "+14"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a441",
        "abilityName": "Tornado",
        "abilityImg": "./assets/spells/invoker_tornado.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a442",
        "abilityName": "Tornado",
        "abilityImg": "./assets/spells/invoker_tornado.webp",
        "stat": "Базовый урон + Дальность перемещения (Wex)",
        "values": [
          "+125",
          "+190",
          "+255",
          "+320"
        ],
        "stats": [
          {
            "name": "Базовый урон",
            "values": [
              "+125",
              "+190",
              "+255",
              "+320"
            ]
          },
          {
            "name": "Дальность перемещения (Wex)",
            "values": [
              "+170",
              "+320",
              "+470",
              "+620"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a443",
        "abilityName": "E.M.P.",
        "abilityImg": "./assets/spells/invoker_emp.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a444",
        "abilityName": "E.M.P.",
        "abilityImg": "./assets/spells/invoker_emp.webp",
        "stat": "Мана за поражённое существо + Мана за поражённого капитана + Урон (Wex)",
        "values": [
          "+2",
          "+3",
          "+4",
          "+5"
        ],
        "stats": [
          {
            "name": "Мана за поражённое существо",
            "values": [
              "+2",
              "+3",
              "+4",
              "+5"
            ]
          },
          {
            "name": "Мана за поражённого капитана",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          },
          {
            "name": "Урон (Wex)",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a445",
        "abilityName": "E.M.P.",
        "abilityImg": "./assets/spells/invoker_emp.webp",
        "stat": "Радиус",
        "values": [
          "+100",
          "+125",
          "+150",
          "+175"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+100",
              "+125",
              "+150",
              "+175"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": true,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a446",
        "abilityName": "Alacrity",
        "abilityImg": "./assets/spells/invoker_alacrity.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a447",
        "abilityName": "Alacrity",
        "abilityImg": "./assets/spells/invoker_alacrity.webp",
        "stat": "Доп. скорость атаки (Wex) + Длительность + Дополнительный урон (Exort)",
        "values": [
          "+16",
          "+24",
          "+32",
          "+40"
        ],
        "stats": [
          {
            "name": "Доп. скорость атаки (Wex)",
            "values": [
              "+16",
              "+24",
              "+32",
              "+40"
            ]
          },
          {
            "name": "Длительность",
            "values": [
              "+1",
              "+2",
              "+3",
              "+4"
            ]
          },
          {
            "name": "Дополнительный урон (Exort)",
            "values": [
              "+16",
              "+24",
              "+32",
              "+40"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a448",
        "abilityName": "Chaos Meteor",
        "abilityImg": "./assets/spells/invoker_chaos_meteor.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a449",
        "abilityName": "Chaos Meteor",
        "abilityImg": "./assets/spells/invoker_chaos_meteor.webp",
        "stat": "Урон от горения в секунду (Exort) + Дальность перемещения (Wex) + Урон при касании (Exort)",
        "values": [
          "+8",
          "+16",
          "+32",
          "+40"
        ],
        "stats": [
          {
            "name": "Урон от горения в секунду (Exort)",
            "values": [
              "+8",
              "+16",
              "+32",
              "+40"
            ]
          },
          {
            "name": "Дальность перемещения (Wex)",
            "values": [
              "+90",
              "+170",
              "+250",
              "+330"
            ]
          },
          {
            "name": "Урон при касании (Exort)",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a450",
        "abilityName": "Sun Strike",
        "abilityImg": "./assets/spells/invoker_sun_strike.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a451",
        "abilityName": "Sun Strike",
        "abilityImg": "./assets/spells/invoker_sun_strike.webp",
        "stat": "Радиус + Урон (Exort)",
        "values": [
          "+20",
          "+40",
          "+60",
          "+80"
        ],
        "stats": [
          {
            "name": "Радиус",
            "values": [
              "+20",
              "+40",
              "+60",
              "+80"
            ]
          },
          {
            "name": "Урон (Exort)",
            "values": [
              "+45",
              "+85",
              "+125",
              "+165"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a452",
        "abilityName": "Forge Spirit",
        "abilityImg": "./assets/spells/invoker_forge_spirit.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a453",
        "abilityName": "Forge Spirit",
        "abilityImg": "./assets/spells/invoker_forge_spirit.webp",
        "stat": "Урон (Exort) + Здоровье (Quas)",
        "values": [
          "+16",
          "+24",
          "+32",
          "+40"
        ],
        "stats": [
          {
            "name": "Урон (Exort)",
            "values": [
              "+16",
              "+24",
              "+32",
              "+40"
            ]
          },
          {
            "name": "Здоровье (Quas)",
            "values": [
              "+200",
              "+300",
              "+400",
              "+500"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a454",
        "abilityName": "Forge Spirit",
        "abilityImg": "./assets/spells/invoker_forge_spirit.webp",
        "stat": "Число духов (Exort) + Число духов (Quas)",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Число духов (Exort)",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          },
          {
            "name": "Число духов (Quas)",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a455",
        "abilityName": "Ice Wall",
        "abilityImg": "./assets/spells/invoker_ice_wall.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a456",
        "abilityName": "Ice Wall",
        "abilityImg": "./assets/spells/invoker_ice_wall.webp",
        "stat": "Урон в секунду (Exort) + Время действия (Quas)",
        "values": [
          "+20",
          "+30",
          "+40",
          "+50"
        ],
        "stats": [
          {
            "name": "Урон в секунду (Exort)",
            "values": [
              "+20",
              "+30",
              "+40",
              "+50"
            ]
          },
          {
            "name": "Время действия (Quas)",
            "values": [
              "+3,5",
              "+4",
              "+4,5",
              "+5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a457",
        "abilityName": "Deafening Blast",
        "abilityImg": "./assets/spells/invoker_deafening_blast.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "in_a458",
        "abilityName": "Deafening Blast",
        "abilityImg": "./assets/spells/invoker_deafening_blast.webp",
        "stat": "Урон (Exort) + Длительность толчка (Quas)",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон (Exort)",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          },
          {
            "name": "Длительность толчка (Quas)",
            "values": [
              "+0,4",
              "+0,6",
              "+0,8",
              "+1"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  },
  "techies": {
    "personalSouvenirIds": [
      "cluster-charge",
      "bombastic-ordnance",
      "spare-coil",
      "medic-spring",
      "clasureme-cloak",
      "frogling-bell",
      "frostburn-skull",
      "gorgons-gem",
      "keen-beacon",
      "supernova",
      "slom-whistle",
      "staff-of-the-scion",
      "trample-claws",
      "veil-of-avernus",
      "death-ward",
      "xins-flame"
    ],
    "ultLv1SouvenirIds": [
      "bombastic-ordnance"
    ],
    "ultMaxLvPlus1SouvenirIds": [
      "bombastic-ordnance"
    ],
    "cogLadder": [
      {
        "id": "lavka",
        "name": "Лавка",
        "color": "#daa520",
        "icon": "./assets/upgrades/starting_gold.svg",
        "investPct": 96,
        "to4Pct": 93,
        "segments": [
          0.96,
          0.95,
          0.95,
          0.93,
          0.88,
          0.85,
          0.83,
          0.78
        ]
      },
      {
        "id": "vezenie",
        "name": "Везение",
        "color": "#00ced1",
        "icon": "./assets/upgrades/lucky_charm.svg",
        "investPct": 94,
        "to4Pct": 90,
        "segments": [
          0.94,
          0.93,
          0.92,
          0.9,
          0.78,
          0.75,
          0.72,
          0.52
        ]
      },
      {
        "id": "moshch",
        "name": "Мощь",
        "color": "#ff8c00",
        "icon": "./assets/upgrades/attributes.svg",
        "investPct": 86,
        "to4Pct": 77,
        "segments": [
          0.86,
          0.83,
          0.81,
          0.77,
          0.69,
          0.66,
          0.61,
          0.54
        ]
      },
      {
        "id": "skidki",
        "name": "Скидки",
        "color": "#6495ed",
        "icon": "./assets/upgrades/bigger_discounts.svg",
        "investPct": 85,
        "to4Pct": 71,
        "segments": [
          0.85,
          0.81,
          0.79,
          0.71,
          0.6,
          0.57,
          0.54,
          0.42
        ]
      },
      {
        "id": "zaklinaniya",
        "name": "Заклинания",
        "color": "#ba55d3",
        "icon": "./assets/upgrades/cast_range.svg",
        "investPct": 57,
        "to4Pct": 41,
        "segments": [
          0.57,
          0.52,
          0.47,
          0.41,
          0.28,
          0.22,
          0.18,
          0.12
        ]
      },
      {
        "id": "resursy",
        "name": "Ресурсы",
        "color": "#32cd32",
        "icon": "./assets/upgrades/vitality.svg",
        "investPct": 55,
        "to4Pct": 40,
        "segments": [
          0.54,
          0.49,
          0.45,
          0.4,
          0.15,
          0.11,
          0.1,
          0.08
        ]
      },
      {
        "id": "vyzhivanie",
        "name": "Выживание",
        "color": "#c0c0c0",
        "icon": "./assets/upgrades/magic_resist.svg",
        "investPct": 34,
        "to4Pct": 10,
        "segments": [
          0.34,
          0.25,
          0.18,
          0.1,
          0.06,
          0.05,
          0.03,
          0.02
        ]
      },
      {
        "id": "ataka",
        "name": "Атака",
        "color": "#dc143c",
        "icon": "./assets/upgrades/attack_damage.svg",
        "investPct": 19,
        "to4Pct": 8,
        "segments": [
          0.19,
          0.14,
          0.11,
          0.08,
          0.05,
          0.04,
          0.03,
          0.02
        ]
      }
    ],
    "affixes": [
      {
        "id": "tc_a536",
        "abilityName": "Sticky Bomb",
        "abilityImg": "./assets/spells/techies_sticky_bomb.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−8%",
          "−12%",
          "−16%",
          "−20%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−8%",
              "−12%",
              "−16%",
              "−20%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−4%",
              "−6%",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a537",
        "abilityName": "Sticky Bomb",
        "abilityImg": "./assets/spells/techies_sticky_bomb.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a538",
        "abilityName": "Sticky Bomb",
        "abilityImg": "./assets/spells/techies_sticky_bomb.webp",
        "stat": "Радиус приклеивания + Радиус взрыва",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус приклеивания",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          },
          {
            "name": "Радиус взрыва",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a539",
        "abilityName": "Sticky Bomb",
        "abilityImg": "./assets/spells/techies_sticky_bomb.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a540",
        "abilityName": "Reactive Tazer",
        "abilityImg": "./assets/spells/techies_reactive_tazer.webp",
        "stat": "Длительность заряда",
        "values": [
          "+1",
          "+1,5",
          "+2",
          "+2,5"
        ],
        "stats": [
          {
            "name": "Длительность заряда",
            "values": [
              "+1",
              "+1,5",
              "+2",
              "+2,5"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a541",
        "abilityName": "Reactive Tazer",
        "abilityImg": "./assets/spells/techies_reactive_tazer.webp",
        "stat": "Урон",
        "values": [
          "+100",
          "+150",
          "+200",
          "+250"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+100",
              "+150",
              "+200",
              "+250"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a542",
        "abilityName": "Reactive Tazer",
        "abilityImg": "./assets/spells/techies_reactive_tazer.webp",
        "stat": "Доп. скорость передвижения",
        "values": [
          "+6%",
          "+8%",
          "+10%",
          "+12%"
        ],
        "stats": [
          {
            "name": "Доп. скорость передвижения",
            "values": [
              "+6%",
              "+8%",
              "+10%",
              "+12%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a543",
        "abilityName": "Reactive Tazer",
        "abilityImg": "./assets/spells/techies_reactive_tazer.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a544",
        "abilityName": "Blast Off!",
        "abilityImg": "./assets/spells/techies_suicide.webp",
        "stat": "Радиус взрыва",
        "values": [
          "+65",
          "+100",
          "+135",
          "+170"
        ],
        "stats": [
          {
            "name": "Радиус взрыва",
            "values": [
              "+65",
              "+100",
              "+135",
              "+170"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a545",
        "abilityName": "Blast Off!",
        "abilityImg": "./assets/spells/techies_suicide.webp",
        "stat": "Полный урон",
        "values": [
          "+220",
          "+315",
          "+410",
          "+505"
        ],
        "stats": [
          {
            "name": "Полный урон",
            "values": [
              "+220",
              "+315",
              "+410",
              "+505"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a546",
        "abilityName": "Blast Off!",
        "abilityImg": "./assets/spells/techies_suicide.webp",
        "stat": "Перезарядка + Расход маны",
        "values": [
          "−10%",
          "−15%",
          "−20%",
          "−25%"
        ],
        "stats": [
          {
            "name": "Перезарядка",
            "values": [
              "−10%",
              "−15%",
              "−20%",
              "−25%"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "−7%",
              "−10%",
              "−13%",
              "−16%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a547",
        "abilityName": "Blast Off!",
        "abilityImg": "./assets/spells/techies_suicide.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Уровень способности",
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
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a548",
        "abilityName": "M.A.D.",
        "abilityImg": "./assets/spells/techies_mutually_assured_destruction.webp",
        "stat": "Восстановление от макс. маны",
        "values": [
          "+0,05%",
          "+0,1%",
          "+0,15%",
          "+0,2%"
        ],
        "stats": [
          {
            "name": "Восстановление от макс. маны",
            "values": [
              "+0,05%",
              "+0,1%",
              "+0,15%",
              "+0,2%"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": true
      },
      {
        "id": "tc_a549",
        "abilityName": "Proximity Mines",
        "abilityImg": "./assets/spells/techies_land_mines.webp",
        "stat": "Радиус взрыва",
        "values": [
          "+50",
          "+75",
          "+100",
          "+125"
        ],
        "stats": [
          {
            "name": "Радиус взрыва",
            "values": [
              "+50",
              "+75",
              "+100",
              "+125"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a550",
        "abilityName": "Proximity Mines",
        "abilityImg": "./assets/spells/techies_land_mines.webp",
        "stat": "Зарядов + Расход маны",
        "values": [
          "—",
          "—",
          "+1",
          "+2"
        ],
        "stats": [
          {
            "name": "Зарядов",
            "values": [
              "—",
              "—",
              "+1",
              "+2"
            ]
          },
          {
            "name": "Расход маны",
            "values": [
              "—",
              "—",
              "−8%",
              "−10%"
            ]
          }
        ],
        "minGrade": 3,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a551",
        "abilityName": "Proximity Mines",
        "abilityImg": "./assets/spells/techies_land_mines.webp",
        "stat": "Урон",
        "values": [
          "+125",
          "+200",
          "+275",
          "+350"
        ],
        "stats": [
          {
            "name": "Урон",
            "values": [
              "+125",
              "+200",
              "+275",
              "+350"
            ]
          }
        ],
        "minGrade": 1,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      },
      {
        "id": "tc_a552",
        "abilityName": "Proximity Mines",
        "abilityImg": "./assets/spells/techies_land_mines.webp",
        "stat": "Уровень способности",
        "values": [
          "—",
          "—",
          "—",
          "+1"
        ],
        "stats": [
          {
            "name": "Уровень способности",
            "values": [
              "—",
              "—",
              "—",
              "+1"
            ]
          }
        ],
        "minGrade": 4,
        "maxGrade": 7,
        "level4Cap": false,
        "requiresShard": false,
        "requiresScepter": false,
        "isInnate": false
      }
    ]
  }
};
