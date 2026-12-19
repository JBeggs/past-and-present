/** Slugs that belong on a dev-agency blog, not the Past and Present hardware storefront. */
const SOFTWARE_AGENCY_SLUG_PREFIXES = [
  'flutter-',
  'django-',
  'your-cms-',
  'platform-development-',
  'admin-dashboards-',
  'full-stack-development-',
  'why-a-custom-react-',
  'checkout-is-a-logistics-',
] as const

const SOFTWARE_AGENCY_TITLE =
  /\b(flutter|django|cms|platform development|admin dashboard|full[- ]stack|react storefront|codebase)\b/i

export type ArticleLike = {
  slug?: string | null
  title?: string | null
  category?: { name?: string | null } | null
}

/** True when an article is software-agency content and should not appear on the storefront. */
export function isSoftwareAgencyArticle(article: ArticleLike): boolean {
  const slug = String(article.slug || '').toLowerCase()
  if (slug && SOFTWARE_AGENCY_SLUG_PREFIXES.some((p) => slug.startsWith(p))) return true

  const categoryName = String(article.category?.name || '').trim().toLowerCase()
  if (categoryName === 'jobs') return true

  const title = String(article.title || '')
  if (title && SOFTWARE_AGENCY_TITLE.test(title)) return true

  return false
}

export function filterStorefrontServiceArticles<T extends ArticleLike>(articles: T[]): T[] {
  return articles.filter((a) => !isSoftwareAgencyArticle(a))
}