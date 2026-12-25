import type { HeroAffix } from '../../types/game';

export type TruthAffixStub = Omit<HeroAffix, 'why' | 'tags'> & {
  truthId: string;
};

export function mergeWave1AffixesWithTruth(
  heroId: string,
  manualAffixes: HeroAffix[],
  manualToTruthId: Record<string, string>
): HeroAffix[] {
  const truthList = WAVE1_TRUTH_AFFIXES[heroId] ?? [];
  const truthById = new Map(truthList.map((stub) => [stub.truthId, stub]));
  const usedTruthIds = new Set<string>();

  const mergedManual: HeroAffix[] = manualAffixes.map((af) => {
    const mappedTruthId = manualToTruthId[af.id];
    const stub = mappedTruthId ? truthById.get(mappedTruthId) : undefined;
    if (!stub) {
      throw new Error(
        `mergeWave1AffixesWithTruth: missing truth mapping for ${heroId}.${af.id} -> ${String(mappedTruthId)}`
      );
    }
    usedTruthIds.add(stub.truthId);
    return {
      ...af,
      truthId: stub.truthId,
      values: [...stub.values] as [string, string, string, string],
      stats: stub.stats
        ? stub.stats.map((s) => ({
            name: s.name,
            values: [...s.values] as [string, string, string, string],
          }))
        : undefined,
      minGrade: stub.minGrade,
      maxGrade: stub.maxGrade,
      level4Cap: stub.level4Cap,
      requiresShard: stub.requiresShard,
      requiresScepter: stub.requiresScepter,
      isInnate: stub.isInnate,
    };
  });

  const missing: HeroAffix[] = truthList
    .filter((stub) => !usedTruthIds.has(stub.truthId))
    .map((stub) => {
      const vals = stub.values.filter((v) => v !== '—').join(' / ');
      const autoWhy = stub.isInnate
        ? `Усиливает врождённую способность ${stub.abilityName}: ${stub.stat.toLowerCase()} (${vals}).`
        : stub.requiresShard
          ? `Усиливает ${stub.abilityName} (${stub.stat}) при купленном Aghanim's Shard.`
          : stub.requiresScepter
            ? `Усиливает ${stub.abilityName} (${stub.stat}) при купленном Aghanim's Scepter.`
            : `Усиливает ${stub.abilityName}: ${stub.stat.toLowerCase()} (${vals}).`;

      return {
        ...stub,
        why: autoWhy,
        tags: ['planb'],
      };
    });

  return [...mergedManual, ...missing];
}

export const WAVE1_TRUTH_AFFIXES: Record<string, TruthAffixStub[]> = {
  "legion_commander": [
    {
      "id": "A001",
      "truthId": "A001",
      "abilityName": "Overwhelming Odds",
      "abilityImg": "./assets/spells/legion_commander_overwhelming_odds.webp",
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
      "id": "A002",
      "truthId": "A002",
      "abilityName": "Overwhelming Odds",
      "abilityImg": "./assets/spells/legion_commander_overwhelming_odds.webp",
      "stat": "Урон за крипа + Урон за капитана",
      "values": [
        "+6",
        "+8",
        "+10",
        "+12"
      ],
      "stats": [
        {
          "name": "Урон за крипа",
          "values": [
            "+6",
            "+8",
            "+10",
            "+12"
          ]
        },
        {
          "name": "Урон за капитана",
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
      "requiresShard": false,
      "requiresScepter": false,
      "isInnate": false
    },
    {
      "id": "A003",
      "truthId": "A003",
      "abilityName": "Overwhelming Odds",
      "abilityImg": "./assets/spells/legion_commander_overwhelming_odds.webp",
      "stat": "Доп. скорость атаки",
      "values": [
        "+25",
        "+50",
        "+75",
        "+100"
      ],
      "stats": [
        {
          "name": "Доп. скорость атаки",
          "values": [
            "+25",
            "+50",
            "+75",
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
      "id": "A004",
      "truthId": "A004",
      "abilityName": "Overwhelming Odds",
      "abilityImg": "./assets/spells/legion_commander_overwhelming_odds.webp",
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
      "id": "A005",
      "truthId": "A005",
      "abilityName": "Overwhelming Odds",
      "abilityImg": "./assets/spells/legion_commander_overwhelming_odds.webp",
      "stat": "Барьер за крипа + Барьер за капитана",
      "values": [
        "+6",
        "+9",
        "+12",
        "+15"
      ],
      "stats": [
        {
          "name": "Барьер за крипа",
          "values": [
            "+6",
            "+9",
            "+12",
            "+15"
          ]
        },
        {
          "name": "Барьер за капитана",
          "values": [
            "+30",
            "+50",
            "+70",
            "+90"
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
      "id": "A006",
      "truthId": "A006",
      "abilityName": "Overwhelming Odds",
      "abilityImg": "./assets/spells/legion_commander_overwhelming_odds.webp",
      "stat": "Длительность барьера",
      "values": [
        "—",
        "+1",
        "+2",
        "+3"
      ],
      "stats": [
        {
          "name": "Длительность барьера",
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
      "requiresShard": true,
      "requiresScepter": false,
      "isInnate": false
    },
    {
      "id": "A007",
      "truthId": "A007",
      "abilityName": "Press The Attack",
      "abilityImg": "./assets/spells/legion_commander_press_the_attack.webp",
      "stat": "Длительность",
      "values": [
        "—",
        "+1",
        "+1,5",
        "+2"
      ],
      "stats": [
        {
          "name": "Длительность",
          "values": [
            "—",
            "+1",
            "+1,5",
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
      "id": "A008",
      "truthId": "A008",
      "abilityName": "Press The Attack",
      "abilityImg": "./assets/spells/legion_commander_press_the_attack.webp",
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
      "id": "A009",
      "truthId": "A009",
      "abilityName": "Press The Attack",
      "abilityImg": "./assets/spells/legion_commander_press_the_attack.webp",
      "stat": "Доп. восстановление здоровья",
      "values": [
        "+12",
        "+18",
        "+24",
        "+30"
      ],
      "stats": [
        {
          "name": "Доп. восстановление здоровья",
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
      "isInnate": false
    },
    {
      "id": "A010",
      "truthId": "A010",
      "abilityName": "Press The Attack",
      "abilityImg": "./assets/spells/legion_commander_press_the_attack.webp",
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
      "id": "A011",
      "truthId": "A011",
      "abilityName": "Press The Attack",
      "abilityImg": "./assets/spells/legion_commander_press_the_attack.webp",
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
      "requiresScepter": true,
      "isInnate": false
    },
    {
      "id": "A012",
      "truthId": "A012",
      "abilityName": "Moment of Courage",
      "abilityImg": "./assets/spells/legion_commander_moment_of_courage.webp",
      "stat": "Вампиризм",
      "values": [
        "+12%",
        "+15%",
        "+18%",
        "+21%"
      ],
      "stats": [
        {
          "name": "Вампиризм",
          "values": [
            "+12%",
            "+15%",
            "+18%",
            "+21%"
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
      "id": "A013",
      "truthId": "A013",
      "abilityName": "Moment of Courage",
      "abilityImg": "./assets/spells/legion_commander_moment_of_courage.webp",
      "stat": "Доля урона от атаки",
      "values": [
        "+20%",
        "+30%",
        "+40%",
        "+50%"
      ],
      "stats": [
        {
          "name": "Доля урона от атаки",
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
      "id": "A014",
      "truthId": "A014",
      "abilityName": "Moment of Courage",
      "abilityImg": "./assets/spells/legion_commander_moment_of_courage.webp",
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
      "id": "A015",
      "truthId": "A015",
      "abilityName": "Outfight Them!",
      "abilityImg": "./assets/spells/legion_commander_outfight_them.webp",
      "stat": "Доп. броня",
      "values": [
        "+0,5",
        "+1",
        "+1,5",
        "+2"
      ],
      "stats": [
        {
          "name": "Доп. броня",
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
      "id": "A016",
      "truthId": "A016",
      "abilityName": "Gladiators, Unite!",
      "abilityImg": "./assets/spells/legion_commander_gladiators_unite.webp",
      "stat": "Радиус + Продолжительность",
      "values": [
        "+125",
        "+150",
        "+175",
        "+200"
      ],
      "stats": [
        {
          "name": "Радиус",
          "values": [
            "+125",
            "+150",
            "+175",
            "+200"
          ]
        },
        {
          "name": "Продолжительность",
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
      "id": "A017",
      "truthId": "A017",
      "abilityName": "Gladiators, Unite!",
      "abilityImg": "./assets/spells/legion_commander_gladiators_unite.webp",
      "stat": "Доп. урон за убитого крипа + Доп. урон за убитого капитана + Макс. постоянный урон за применение",
      "values": [
        "—",
        "+1",
        "+1",
        "+1"
      ],
      "stats": [
        {
          "name": "Доп. урон за убитого крипа",
          "values": [
            "—",
            "+1",
            "+1",
            "+1"
          ]
        },
        {
          "name": "Доп. урон за убитого капитана",
          "values": [
            "—",
            "+3",
            "+6",
            "+9"
          ]
        },
        {
          "name": "Макс. постоянный урон за применение",
          "values": [
            "—",
            "+6",
            "+9",
            "+12"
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
      "id": "A018",
      "truthId": "A018",
      "abilityName": "Gladiators, Unite!",
      "abilityImg": "./assets/spells/legion_commander_gladiators_unite.webp",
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
      "id": "A019",
      "truthId": "A019",
      "abilityName": "Gladiators, Unite!",
      "abilityImg": "./assets/spells/legion_commander_gladiators_unite.webp",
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
  ],
  "snapfire": [
    {
      "id": "A020",
      "truthId": "A020",
      "abilityName": "Scatterblast",
      "abilityImg": "./assets/spells/snapfire_scatterblast.webp",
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
      "id": "A021",
      "truthId": "A021",
      "abilityName": "Scatterblast",
      "abilityImg": "./assets/spells/snapfire_scatterblast.webp",
      "stat": "Дальность применения + Дальность выстрела в упор + Конечная ширина выстрела",
      "values": [
        "+130",
        "+160",
        "+190",
        "+220"
      ],
      "stats": [
        {
          "name": "Дальность применения",
          "values": [
            "+130",
            "+160",
            "+190",
            "+220"
          ]
        },
        {
          "name": "Дальность выстрела в упор",
          "values": [
            "+65",
            "+100",
            "+135",
            "+170"
          ]
        },
        {
          "name": "Конечная ширина выстрела",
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
      "id": "A022",
      "truthId": "A022",
      "abilityName": "Scatterblast",
      "abilityImg": "./assets/spells/snapfire_scatterblast.webp",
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
      "id": "A023",
      "truthId": "A023",
      "abilityName": "Scatterblast",
      "abilityImg": "./assets/spells/snapfire_scatterblast.webp",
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
      "id": "A024",
      "truthId": "A024",
      "abilityName": "Firesnap Cookie",
      "abilityImg": "./assets/spells/snapfire_firesnap_cookie.webp",
      "stat": "Урон от приземления",
      "values": [
        "+125",
        "+190",
        "+255",
        "+320"
      ],
      "stats": [
        {
          "name": "Урон от приземления",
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
      "id": "A025",
      "truthId": "A025",
      "abilityName": "Firesnap Cookie",
      "abilityImg": "./assets/spells/snapfire_firesnap_cookie.webp",
      "stat": "Радиус приземления",
      "values": [
        "+65",
        "+100",
        "+135",
        "+170"
      ],
      "stats": [
        {
          "name": "Радиус приземления",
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
      "id": "A026",
      "truthId": "A026",
      "abilityName": "Firesnap Cookie",
      "abilityImg": "./assets/spells/snapfire_firesnap_cookie.webp",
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
      "id": "A027",
      "truthId": "A027",
      "abilityName": "Firesnap Cookie",
      "abilityImg": "./assets/spells/snapfire_firesnap_cookie.webp",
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
      "id": "A028",
      "truthId": "A028",
      "abilityName": "Lil' Shredder",
      "abilityImg": "./assets/spells/snapfire_lil_shredder.webp",
      "stat": "Базовый урон + Урон от атаки",
      "values": [
        "+20",
        "+30",
        "+40",
        "+50"
      ],
      "stats": [
        {
          "name": "Базовый урон",
          "values": [
            "+20",
            "+30",
            "+40",
            "+50"
          ]
        },
        {
          "name": "Урон от атаки",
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
      "id": "A029",
      "truthId": "A029",
      "abilityName": "Lil' Shredder",
      "abilityImg": "./assets/spells/snapfire_lil_shredder.webp",
      "stat": "Число атак",
      "values": [
        "+1",
        "+2",
        "+3",
        "+4"
      ],
      "stats": [
        {
          "name": "Число атак",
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
      "id": "A030",
      "truthId": "A030",
      "abilityName": "Lil' Shredder",
      "abilityImg": "./assets/spells/snapfire_lil_shredder.webp",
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
      "id": "A031",
      "truthId": "A031",
      "abilityName": "Lil' Shredder",
      "abilityImg": "./assets/spells/snapfire_lil_shredder.webp",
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
      "id": "A032",
      "truthId": "A032",
      "abilityName": "Mortimer Kisses",
      "abilityImg": "./assets/spells/snapfire_mortimer_kisses.webp",
      "stat": "Урон от шара + Урон в секунду от лужи",
      "values": [
        "+100",
        "+150",
        "+200",
        "+250"
      ],
      "stats": [
        {
          "name": "Урон от шара",
          "values": [
            "+100",
            "+150",
            "+200",
            "+250"
          ]
        },
        {
          "name": "Урон в секунду от лужи",
          "values": [
            "+45",
            "+65",
            "+85",
            "+105"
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
      "id": "A033",
      "truthId": "A033",
      "abilityName": "Mortimer Kisses",
      "abilityImg": "./assets/spells/snapfire_mortimer_kisses.webp",
      "stat": "Время действия лужи + Радиус попадания",
      "values": [
        "+1,75",
        "+2",
        "+2,25",
        "+2,5"
      ],
      "stats": [
        {
          "name": "Время действия лужи",
          "values": [
            "+1,75",
            "+2",
            "+2,25",
            "+2,5"
          ]
        },
        {
          "name": "Радиус попадания",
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
      "id": "A034",
      "truthId": "A034",
      "abilityName": "Mortimer Kisses",
      "abilityImg": "./assets/spells/snapfire_mortimer_kisses.webp",
      "stat": "Число шаров",
      "values": [
        "+2",
        "+3",
        "+4",
        "+5"
      ],
      "stats": [
        {
          "name": "Число шаров",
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
      "id": "A035",
      "truthId": "A035",
      "abilityName": "Mortimer Kisses",
      "abilityImg": "./assets/spells/snapfire_mortimer_kisses.webp",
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
      "id": "A036",
      "truthId": "A036",
      "abilityName": "Mortimer Kisses",
      "abilityImg": "./assets/spells/snapfire_mortimer_kisses.webp",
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
      "id": "A037",
      "truthId": "A037",
      "abilityName": "Boomstick",
      "abilityImg": "./assets/spells/snapfire_boomstick.webp",
      "stat": "Макс. увеличение урона",
      "values": [
        "+6%",
        "+9%",
        "+12%",
        "+18%"
      ],
      "stats": [
        {
          "name": "Макс. увеличение урона",
          "values": [
            "+6%",
            "+9%",
            "+12%",
            "+18%"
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
  ],
  "troll_warlord": [
    {
      "id": "A110",
      "truthId": "A110",
      "abilityName": "Battle Stance",
      "abilityImg": "./assets/spells/troll_warlord_switch_stance.webp",
      "stat": "Броня за 30 скорости атаки",
      "values": [
        "+0,2",
        "+0,3",
        "+0,4",
        "+0,5"
      ],
      "stats": [
        {
          "name": "Броня за 30 скорости атаки",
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
      "id": "A111",
      "truthId": "A111",
      "abilityName": "Whirling Axes (Ranged)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_ranged.webp",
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
      "id": "A112",
      "truthId": "A112",
      "abilityName": "Whirling Axes (Ranged)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_ranged.webp",
      "stat": "Дальность + Длительность замедления",
      "values": [
        "+150",
        "+225",
        "+300",
        "+375"
      ],
      "stats": [
        {
          "name": "Дальность",
          "values": [
            "+150",
            "+225",
            "+300",
            "+375"
          ]
        },
        {
          "name": "Длительность замедления",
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
      "id": "A113",
      "truthId": "A113",
      "abilityName": "Whirling Axes (Ranged)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_ranged.webp",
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
      "id": "A114",
      "truthId": "A114",
      "abilityName": "Whirling Axes (Ranged)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_ranged.webp",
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
      "id": "A115",
      "truthId": "A115",
      "abilityName": "Whirling Axes (Melee)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_melee.webp",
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
      "id": "A116",
      "truthId": "A116",
      "abilityName": "Whirling Axes (Melee)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_melee.webp",
      "stat": "Радиус + Длительность промахов",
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
          "name": "Длительность промахов",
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
      "id": "A117",
      "truthId": "A117",
      "abilityName": "Whirling Axes (Melee)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_melee.webp",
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
      "id": "A118",
      "truthId": "A118",
      "abilityName": "Whirling Axes (Melee)",
      "abilityImg": "./assets/spells/troll_warlord_whirling_axes_melee.webp",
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
      "id": "A119",
      "truthId": "A119",
      "abilityName": "Fervor",
      "abilityImg": "./assets/spells/troll_warlord_fervor.webp",
      "stat": "Макс. число эффектов",
      "values": [
        "—",
        "—",
        "+1",
        "+2"
      ],
      "stats": [
        {
          "name": "Макс. число эффектов",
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
      "id": "A120",
      "truthId": "A120",
      "abilityName": "Fervor",
      "abilityImg": "./assets/spells/troll_warlord_fervor.webp",
      "stat": "Скорость атаки за эффект",
      "values": [
        "+2",
        "+3",
        "+4",
        "+5"
      ],
      "stats": [
        {
          "name": "Скорость атаки за эффект",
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
      "id": "A121",
      "truthId": "A121",
      "abilityName": "Fervor",
      "abilityImg": "./assets/spells/troll_warlord_fervor.webp",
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
      "id": "A122",
      "truthId": "A122",
      "abilityName": "Berserker's Rage",
      "abilityImg": "./assets/spells/troll_warlord_berserkers_rage.webp",
      "stat": "Шанс оцепенения + Шанс травмы + Длительность оцепенения + Длительность травмы",
      "values": [
        "+6%",
        "+8%",
        "+10%",
        "+12%"
      ],
      "stats": [
        {
          "name": "Шанс оцепенения",
          "values": [
            "+6%",
            "+8%",
            "+10%",
            "+12%"
          ]
        },
        {
          "name": "Шанс травмы",
          "values": [
            "+6%",
            "+8%",
            "+10%",
            "+12%"
          ]
        },
        {
          "name": "Длительность оцепенения",
          "values": [
            "+0,4",
            "+0,6",
            "+0,8",
            "+1"
          ]
        },
        {
          "name": "Длительность травмы",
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
      "id": "A123",
      "truthId": "A123",
      "abilityName": "Berserker's Rage",
      "abilityImg": "./assets/spells/troll_warlord_berserkers_rage.webp",
      "stat": "Урон от травмы + Замедление атаки от травмы + Замедление передвижения от травмы",
      "values": [
        "+6",
        "+9",
        "+12",
        "+15"
      ],
      "stats": [
        {
          "name": "Урон от травмы",
          "values": [
            "+6",
            "+9",
            "+12",
            "+15"
          ]
        },
        {
          "name": "Замедление атаки от травмы",
          "values": [
            "+8",
            "+12",
            "+16",
            "+20"
          ]
        },
        {
          "name": "Замедление передвижения от травмы",
          "values": [
            "+8%",
            "+12%",
            "+16%",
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
      "id": "A124",
      "truthId": "A124",
      "abilityName": "Berserker's Rage",
      "abilityImg": "./assets/spells/troll_warlord_berserkers_rage.webp",
      "stat": "Доп. скорость передвижения",
      "values": [
        "+8",
        "+12",
        "+16",
        "+20"
      ],
      "stats": [
        {
          "name": "Доп. скорость передвижения",
          "values": [
            "+8",
            "+12",
            "+16",
            "+20"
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
      "id": "A125",
      "truthId": "A125",
      "abilityName": "Berserker's Rage",
      "abilityImg": "./assets/spells/troll_warlord_berserkers_rage.webp",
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
      "id": "A126",
      "truthId": "A126",
      "abilityName": "Battle Trance",
      "abilityImg": "./assets/spells/troll_warlord_battle_trance.webp",
      "stat": "Длительность",
      "values": [
        "—",
        "—",
        "—",
        "+1"
      ],
      "stats": [
        {
          "name": "Длительность",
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
      "id": "A127",
      "truthId": "A127",
      "abilityName": "Battle Trance",
      "abilityImg": "./assets/spells/troll_warlord_battle_trance.webp",
      "stat": "Вампиризм",
      "values": [
        "+6%",
        "+9%",
        "+12%",
        "+15%"
      ],
      "stats": [
        {
          "name": "Вампиризм",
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
      "id": "A128",
      "truthId": "A128",
      "abilityName": "Battle Trance",
      "abilityImg": "./assets/spells/troll_warlord_battle_trance.webp",
      "stat": "Доп. скорость атаки",
      "values": [
        "+15",
        "+20",
        "+25",
        "+30"
      ],
      "stats": [
        {
          "name": "Доп. скорость атаки",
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
      "id": "A129",
      "truthId": "A129",
      "abilityName": "Battle Trance",
      "abilityImg": "./assets/spells/troll_warlord_battle_trance.webp",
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
      "id": "A130",
      "truthId": "A130",
      "abilityName": "Battle Trance",
      "abilityImg": "./assets/spells/troll_warlord_battle_trance.webp",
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
  ],
  "muerta": [
    {
      "id": "A194",
      "truthId": "A194",
      "abilityName": "Dead Shot",
      "abilityImg": "./assets/spells/muerta_dead_shot.webp",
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
      "id": "A195",
      "truthId": "A195",
      "abilityName": "Dead Shot",
      "abilityImg": "./assets/spells/muerta_dead_shot.webp",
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
      "id": "A196",
      "truthId": "A196",
      "abilityName": "Dead Shot",
      "abilityImg": "./assets/spells/muerta_dead_shot.webp",
      "stat": "Радиус + Радиус + Конечный радиус рикошета",
      "values": [
        "+25",
        "+50",
        "+75",
        "+100"
      ],
      "stats": [
        {
          "name": "Радиус",
          "values": [
            "+25",
            "+50",
            "+75",
            "+100"
          ]
        },
        {
          "name": "Радиус",
          "values": [
            "+25",
            "+50",
            "+75",
            "+100"
          ]
        },
        {
          "name": "Конечный радиус рикошета",
          "values": [
            "+25",
            "+50",
            "+75",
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
      "id": "A197",
      "truthId": "A197",
      "abilityName": "Dead Shot",
      "abilityImg": "./assets/spells/muerta_dead_shot.webp",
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
      "id": "A198",
      "truthId": "A198",
      "abilityName": "Dead Shot",
      "abilityImg": "./assets/spells/muerta_dead_shot.webp",
      "stat": "Расширение рикошета в секунду",
      "values": [
        "+75",
        "+100",
        "+125",
        "+150"
      ],
      "stats": [
        {
          "name": "Расширение рикошета в секунду",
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
      "requiresScepter": true,
      "isInnate": false
    },
    {
      "id": "A199",
      "truthId": "A199",
      "abilityName": "The Calling",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
      "stat": "Число призраков + Макс. скорость",
      "values": [
        "—",
        "+1",
        "+2",
        "+3"
      ],
      "stats": [
        {
          "name": "Число призраков",
          "values": [
            "—",
            "+1",
            "+2",
            "+3"
          ]
        },
        {
          "name": "Макс. скорость",
          "values": [
            "—",
            "+0,2",
            "+0,3",
            "+0,4"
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
      "id": "A200",
      "truthId": "A200",
      "abilityName": "The Calling",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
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
      "id": "A201",
      "truthId": "A201",
      "abilityName": "The Calling",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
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
      "id": "A202",
      "truthId": "A202",
      "abilityName": "The Calling",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
      "stat": "Урон",
      "values": [
        "+50",
        "+75",
        "+100",
        "+125"
      ],
      "stats": [
        {
          "name": "Урон",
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
      "id": "A203",
      "truthId": "A203",
      "abilityName": "The Calling",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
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
      "id": "A204",
      "truthId": "A204",
      "abilityName": "Gunslinger",
      "abilityImg": "./assets/spells/muerta_gunslinger.webp",
      "stat": "Шанс",
      "values": [
        "+6%",
        "+9%",
        "+12%",
        "+15%"
      ],
      "stats": [
        {
          "name": "Шанс",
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
      "id": "A205",
      "truthId": "A205",
      "abilityName": "Gunslinger",
      "abilityImg": "./assets/spells/muerta_gunslinger.webp",
      "stat": "Дополнительный урон",
      "values": [
        "+12",
        "+16",
        "+20",
        "+24"
      ],
      "stats": [
        {
          "name": "Дополнительный урон",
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
      "id": "A206",
      "truthId": "A206",
      "abilityName": "Gunslinger",
      "abilityImg": "./assets/spells/muerta_gunslinger.webp",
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
      "id": "A207",
      "truthId": "A207",
      "abilityName": "Spectral Blast",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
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
      "id": "A208",
      "truthId": "A208",
      "abilityName": "Spectral Blast",
      "abilityImg": "./assets/spells/muerta_the_calling.webp",
      "stat": "Урон + Макс. дальность отталкивания",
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
          "name": "Макс. дальность отталкивания",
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
      "id": "A209",
      "truthId": "A209",
      "abilityName": "Pierce the Veil",
      "abilityImg": "./assets/spells/muerta_pierce_the_veil.webp",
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
      "id": "A210",
      "truthId": "A210",
      "abilityName": "Pierce the Veil",
      "abilityImg": "./assets/spells/muerta_pierce_the_veil.webp",
      "stat": "Длительность эффекта",
      "values": [
        "+0,5",
        "+0,75",
        "+1",
        "+1,25"
      ],
      "stats": [
        {
          "name": "Длительность эффекта",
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
      "id": "A211",
      "truthId": "A211",
      "abilityName": "Pierce the Veil",
      "abilityImg": "./assets/spells/muerta_pierce_the_veil.webp",
      "stat": "Доп. базовый урон",
      "values": [
        "+6%",
        "+9%",
        "+12%",
        "+15%"
      ],
      "stats": [
        {
          "name": "Доп. базовый урон",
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
      "id": "A212",
      "truthId": "A212",
      "abilityName": "Pierce the Veil",
      "abilityImg": "./assets/spells/muerta_pierce_the_veil.webp",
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
      "id": "A213",
      "truthId": "A213",
      "abilityName": "Supernatural",
      "abilityImg": "./assets/spells/muerta_supernatural.webp",
      "stat": "Доп. урон от заклинаний за раунд",
      "values": [
        "+0,4%",
        "+0,6%",
        "+0,8%",
        "+1%"
      ],
      "stats": [
        {
          "name": "Доп. урон от заклинаний за раунд",
          "values": [
            "+0,4%",
            "+0,6%",
            "+0,8%",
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
    }
  ],
  "largo": [
    {
      "id": "A553",
      "truthId": "A553",
      "abilityName": "Catchy Lick",
      "abilityImg": "./assets/spells/largo_catchy_lick.webp",
      "stat": "Доп. восстановление здоровья + Урон",
      "values": [
        "+5",
        "+6",
        "+7",
        "+8"
      ],
      "stats": [
        {
          "name": "Доп. восстановление здоровья",
          "values": [
            "+5",
            "+6",
            "+7",
            "+8"
          ]
        },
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
      "id": "A554",
      "truthId": "A554",
      "abilityName": "Catchy Lick",
      "abilityImg": "./assets/spells/largo_catchy_lick.webp",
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
      "id": "A555",
      "truthId": "A555",
      "abilityName": "Catchy Lick",
      "abilityImg": "./assets/spells/largo_catchy_lick.webp",
      "stat": "Дальность применения + Дальность притягивания врага + Дальность притягивания союзника",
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
          "name": "Дальность притягивания врага",
          "values": [
            "+65",
            "+100",
            "+135",
            "+170"
          ]
        },
        {
          "name": "Дальность притягивания союзника",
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
      "id": "A556",
      "truthId": "A556",
      "abilityName": "Catchy Lick",
      "abilityImg": "./assets/spells/largo_catchy_lick.webp",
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
      "id": "A557",
      "truthId": "A557",
      "abilityName": "Frogstomp",
      "abilityImg": "./assets/spells/largo_frogstomp.webp",
      "stat": "Радиус",
      "values": [
        "+25",
        "+50",
        "+75",
        "+100"
      ],
      "stats": [
        {
          "name": "Радиус",
          "values": [
            "+25",
            "+50",
            "+75",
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
      "id": "A558",
      "truthId": "A558",
      "abilityName": "Frogstomp",
      "abilityImg": "./assets/spells/largo_frogstomp.webp",
      "stat": "Урон за притоп + Число притопов",
      "values": [
        "+12",
        "+18",
        "+24",
        "+30"
      ],
      "stats": [
        {
          "name": "Урон за притоп",
          "values": [
            "+12",
            "+18",
            "+24",
            "+30"
          ]
        },
        {
          "name": "Число притопов",
          "values": [
            "—",
            "+1",
            "+2",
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
      "id": "A559",
      "truthId": "A559",
      "abilityName": "Frogstomp",
      "abilityImg": "./assets/spells/largo_frogstomp.webp",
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
      "id": "A560",
      "truthId": "A560",
      "abilityName": "Frogstomp",
      "abilityImg": "./assets/spells/largo_frogstomp.webp",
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
      "id": "A561",
      "truthId": "A561",
      "abilityName": "Croak of Genius",
      "abilityImg": "./assets/spells/largo_croak_of_genius.webp",
      "stat": "Уменьшение расхода маны",
      "values": [
        "+4%",
        "+5%",
        "+6%",
        "+7%"
      ],
      "stats": [
        {
          "name": "Уменьшение расхода маны",
          "values": [
            "+4%",
            "+5%",
            "+6%",
            "+7%"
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
      "id": "A562",
      "truthId": "A562",
      "abilityName": "Croak of Genius",
      "abilityImg": "./assets/spells/largo_croak_of_genius.webp",
      "stat": "Урон эха",
      "values": [
        "+4%",
        "+5%",
        "+6%",
        "+7%"
      ],
      "stats": [
        {
          "name": "Урон эха",
          "values": [
            "+4%",
            "+5%",
            "+6%",
            "+7%"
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
      "id": "A563",
      "truthId": "A563",
      "abilityName": "Croak of Genius",
      "abilityImg": "./assets/spells/largo_croak_of_genius.webp",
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
      "id": "A564",
      "truthId": "A564",
      "abilityName": "Encore",
      "abilityImg": "./assets/spells/largo_encore.webp",
      "stat": "Доп. длительность",
      "values": [
        "+4%",
        "+7%",
        "+10%",
        "+13%"
      ],
      "stats": [
        {
          "name": "Доп. длительность",
          "values": [
            "+4%",
            "+7%",
            "+10%",
            "+13%"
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
      "id": "A565",
      "truthId": "A565",
      "abilityName": "Amphibian Rhapsody",
      "abilityImg": "./assets/spells/largo_amphibian_rhapsody.webp",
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
      "id": "A566",
      "truthId": "A566",
      "abilityName": "Bullbelly Blitz",
      "abilityImg": "./assets/spells/largo_song_fight_song.webp",
      "stat": "Урон",
      "values": [
        "+12",
        "+20",
        "+28",
        "+36"
      ],
      "stats": [
        {
          "name": "Урон",
          "values": [
            "+12",
            "+20",
            "+28",
            "+36"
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
      "id": "A567",
      "truthId": "A567",
      "abilityName": "Hotfeet Hustle",
      "abilityImg": "./assets/spells/largo_song_double_time.webp",
      "stat": "Доп. скорость передвижения",
      "values": [
        "+5%",
        "+7%",
        "+9%",
        "+11%"
      ],
      "stats": [
        {
          "name": "Доп. скорость передвижения",
          "values": [
            "+5%",
            "+7%",
            "+9%",
            "+11%"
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
      "id": "A568",
      "truthId": "A568",
      "abilityName": "Island Elixir",
      "abilityImg": "./assets/spells/largo_song_good_vibrations.webp",
      "stat": "Лечение",
      "values": [
        "+12",
        "+20",
        "+28",
        "+36"
      ],
      "stats": [
        {
          "name": "Лечение",
          "values": [
            "+12",
            "+20",
            "+28",
            "+36"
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
};
