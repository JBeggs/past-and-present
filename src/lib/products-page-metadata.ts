import {
  CONSUMABLES_CATEGORY_SLUG,
  HARDWARE_CATEGORY_SLUG,
} from '@/lib/store-shelves'

type ProductsSearchParams = {
  category?: string
  bundle_only?: string
  condition?: string
  featured?: string
  timed_only?: string
  supplier_slug?: string
  search?: string
}

type FilterCategory = { slug?: string; name?: string }

function categoryDisplayName(
  slug: string,
  filterCategories: FilterCategory[],
): string {
  const match = filterCategories.find((c) => c.slug === slug)
  if (match?.name) return match.name
  return slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

/** SEO title + description for `/products` from query params. */
export function resolveProductsPageSeo(
  params: ProductsSearchParams,
  filterCategories: FilterCategory[],
): { title: string; description: string } {
  if (params.bundle_only === 'true') {
    return {
      title: 'Ingco 20V Bundles | Past and Present',
      description:
        'Ingco 20V bundles: drill kit with spare battery, angle grinder with battery, and battery with fast charger. Delivery included.',
    }
  }

  if (params.category) {
    const name = categoryDisplayName(params.category, filterCategories)
    return {
      title: `${name} | Past and Present`,
      description: `${name} at Past and Present: practical, affordable tools and hardware with delivery included in the price.`,
    }
  }

  const filteredListing =
    params.condition ||
    params.featured === 'true' ||
    params.timed_only === 'true' ||
    params.supplier_slug ||
    params.search

  if (!filteredListing) {
    return {
      title: 'Tools & Hardware | Past and Present',
      description:
        'Browse 90 tools, workshop consumables, welding and safety gear, and Ingco 20V bundles. Delivery is included in every price.',
    }
  }

  if (params.category === HARDWARE_CATEGORY_SLUG) {
    return {
      title: 'Hardware | Past and Present',
      description:
        'Hand tools and hardware for the workshop, garage and home, with delivery included in the price.',
    }
  }

  if (params.category === CONSUMABLES_CATEGORY_SLUG) {
    return {
      title: 'Consumables | Past and Present',
      description:
        'Blades, discs, fixings and supplies for everyday jobs, with delivery included in the price.',
    }
  }

  return {
    title: 'Tools & Hardware | Past and Present',
    description:
      'Browse tools, workshop consumables, and hardware at Past and Present. Delivery is included in every price.',
  }
}