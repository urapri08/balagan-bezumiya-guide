import { ITEMS } from '../data/items';
import type { HeroAffix, ItemEntry, Wave1HeroGuide } from '../types/game';

export interface SynergyHighlightResult {
  itemIds: Set<string>;
  affixIds: Set<string>;
  souvenirIds: Set<string>;
}

/**
 * Вычисляет кросс-секционную подсветку синергий между сувенирами, предметами и примочками
 * при наведении на карточку сувенира или предмета.
 */
export function computeSynergyHighlights(params: {
  guide: Wave1HeroGuide;
  hoveredSouvenirId: string | null;
  hoveredItemId: string | null;
  recommendedItems: Array<{ entry: ItemEntry; reason: string }>;
  recommendedAffixes: Array<{ entry: HeroAffix; reason: string }>;
  souvenirNamesById: Record<string, string>;
}): SynergyHighlightResult {
  const {
    guide,
    hoveredSouvenirId,
    hoveredItemId,
    recommendedItems,
    recommendedAffixes,
    souvenirNamesById,
  } = params;

  const itemIds = new Set<string>();
  const affixIds = new Set<string>();
  const souvenirIds = new Set<string>();

  if (hoveredSouvenirId) {
    souvenirIds.add(hoveredSouvenirId);

    for (const arch of guide.archetypes) {
      const isTrigger = arch.souvenirId === hoveredSouvenirId;
      const isOptional = hoveredSouvenirId in arch.keySouvenirs;
      if (isTrigger || isOptional) {
        for (const itemId of Object.keys(arch.keyItems)) {
          itemIds.add(itemId);
        }
        for (const affixId of Object.keys(arch.keyAffixes)) {
          affixIds.add(affixId);
        }
      }
    }

    const souvenirName = souvenirNamesById[hoveredSouvenirId]?.trim() ?? '';
    const souvenirNameLower = souvenirName.toLowerCase();
    const souvenirAffixPrefix = `souvenir:${hoveredSouvenirId}:`;

    for (const af of recommendedAffixes) {
      const matchesById = af.entry.id.startsWith(souvenirAffixPrefix);
      const matchesBySouvenirName =
        souvenirNameLower.length > 0 &&
        af.entry.souvenirName?.trim().toLowerCase() === souvenirNameLower;
      const matchesByReason =
        souvenirNameLower.length > 0 &&
        af.reason.toLowerCase().includes(souvenirNameLower);

      if (matchesById || matchesBySouvenirName || matchesByReason) {
        affixIds.add(af.entry.id);
      }
    }

    if (souvenirNameLower.length > 0) {
      for (const it of recommendedItems) {
        if (it.reason.toLowerCase().includes(souvenirNameLower)) {
          itemIds.add(it.entry.id);
        }
      }
    }

    return { itemIds, affixIds, souvenirIds };
  }

  if (hoveredItemId) {
    itemIds.add(hoveredItemId);

    for (const arch of guide.archetypes) {
      if (hoveredItemId in arch.keyItems) {
        if (arch.souvenirId) {
          souvenirIds.add(arch.souvenirId);
        }
        for (const affixId of Object.keys(arch.keyAffixes)) {
          affixIds.add(affixId);
        }
      }
    }

    const hoveredItemName =
      recommendedItems.find((it) => it.entry.id === hoveredItemId)?.entry.name ??
      ITEMS[hoveredItemId]?.name ??
      '';
    const itemNameLower = hoveredItemName.trim().toLowerCase();

    if (itemNameLower.length > 0) {
      for (const af of recommendedAffixes) {
        if (af.reason.toLowerCase().includes(itemNameLower)) {
          affixIds.add(af.entry.id);
        }
      }
    }

    return { itemIds, affixIds, souvenirIds };
  }

  return { itemIds, affixIds, souvenirIds };
}
