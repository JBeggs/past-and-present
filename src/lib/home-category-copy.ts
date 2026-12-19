const BY_SLUG: Record<string, string> = {
  hardware:
    'Hand tools and everyday hardware for workshop, garage and home repairs.',
  consumables:
    'Blades, discs, nails and fixings you get through on every job, including bulk boxes.',
  'drill-bits': 'Drill and driver bits for wood, metal and masonry.',
  'welding-machines': 'Welding machines and gear for workshop and site work.',
  'ingco-20v': 'Ingco cordless tools on the 20V platform, as kits or tool only.',
  'ingco-42v': 'Ingco cordless tools on the 42V platform, as kits or tool only.',
  'mini-tools': 'Compact tools for small jobs, tight spaces and the toolbox.',
  'knife-sets': 'Knife sets for the kitchen and the braai.',
  lighting: 'Work lamps and floodlights, including cordless site lighting.',
  'bulk-sales': 'Bulk packs for contractors and repeat buyers.',
}

const DEFAULT_SHELF_DESCRIPTION =
  'Practical picks from our shelves, with delivery included in the price.'

/** Subtitle under a home category shelf heading. */
export function homeCategoryShelfDescription(slug: string, name: string): string {
  const key = String(slug || '').trim().toLowerCase()
  if (BY_SLUG[key]) return BY_SLUG[key]
  const normalizedName = String(name || '').trim().toLowerCase()
  for (const [slugKey, text] of Object.entries(BY_SLUG)) {
    if (normalizedName === slugKey.replace(/-/g, ' ')) return text
  }
  return DEFAULT_SHELF_DESCRIPTION
}