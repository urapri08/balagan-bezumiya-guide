import type { Wave1HeroGuide } from '../../types/game';

/**
 * Карта ленивой загрузки гайдов по батчам: на телефоне сначала грузится только
 * лёгкая главная страница, а тяжёлый файл гайдов подтягивается по клику на героя.
 */
const HERO_BATCH_MAP: Record<string, 'w1' | 'b1' | 'b2' | 'b3' | 'b4' | 'b5'> = {
  // Волна 1
  legion_commander: 'w1',
  snapfire: 'w1',
  largo: 'w1',
  muerta: 'w1',
  troll_warlord: 'w1',
  // Батч 1
  windranger: 'b1',
  kez: 'b1',
  marci: 'b1',
  sniper: 'b1',
  ursa: 'b1',
  // Батч 2
  kunkka: 'b2',
  mars: 'b2',
  timbersaw: 'b2',
  axe: 'b2',
  dawnbreaker: 'b2',
  // Батч 3
  mirana: 'b3',
  arc_warden: 'b3',
  gyrocopter: 'b3',
  hoodwink: 'b3',
  void_spirit: 'b3',
  // Батч 4
  oracle: 'b4',
  dazzle: 'b4',
  keeper_of_the_light: 'b4',
  dark_seer: 'b4',
  bex_bogg: 'b4',
  spirit_breaker: 'b4',
  // Батч 5
  lina: 'b5',
  venomancer: 'b5',
  crystal_maiden: 'b5',
  invoker: 'b5',
  techies: 'b5',
};

const batchCache = new Map<string, Promise<Record<string, Wave1HeroGuide>>>();

export function hasHeroGuide(heroId: string): boolean {
  return heroId in HERO_BATCH_MAP;
}

export async function loadHeroGuide(heroId: string): Promise<Wave1HeroGuide | null> {
  const batch = HERO_BATCH_MAP[heroId];
  if (!batch) return null;

  let promise = batchCache.get(batch);
  if (!promise) {
    promise = (async () => {
      switch (batch) {
        case 'w1':
          return (await import('../wave1Guides')).WAVE1_GUIDES;
        case 'b1':
          return (await import('./batch1_s_tier_carries')).BATCH1_GUIDES;
        case 'b2':
          return (await import('./batch2_tanks')).BATCH2_GUIDES;
        case 'b3':
          return (await import('./batch3_ranged_carries')).BATCH3_GUIDES;
        case 'b4':
          return (await import('./batch4_supports')).BATCH4_GUIDES;
        case 'b5':
          return (await import('./batch5_mages')).BATCH5_GUIDES;
      }
    })();
    batchCache.set(batch, promise);
  }

  const mod = await promise;
  return mod[heroId] ?? null;
}
