import type { Wave1HeroGuide } from '../../types/game';
import { WAVE1_GUIDES } from '../wave1Guides';
import { BATCH1_GUIDES } from './batch1_s_tier_carries';
import { BATCH2_GUIDES } from './batch2_tanks';
import { BATCH3_GUIDES } from './batch3_ranged_carries';
import { BATCH4_GUIDES } from './batch4_supports';
import { BATCH5_GUIDES } from './batch5_mages';

/**
 * Единый реестр интерактивных гайдов и правил советника для всех 31 героя «Балагана безумия» (сборка 7041).
 */
export const ALL_HERO_GUIDES: Record<string, Wave1HeroGuide> = {
  ...WAVE1_GUIDES,
  ...BATCH1_GUIDES,
  ...BATCH2_GUIDES,
  ...BATCH3_GUIDES,
  ...BATCH4_GUIDES,
  ...BATCH5_GUIDES,
};
