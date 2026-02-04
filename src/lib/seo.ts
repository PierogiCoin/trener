/**
 * Stałe i narzędzia SEO.
 * Używaj przy ewentualnym dynamicznym ustawianiu title/meta (np. przy routach).
 */

export const SEO = {
  siteName: 'StyleSphere',
  defaultTitle: 'StyleSphere – Odkryj swoją sferę aktywnego życia',
  defaultDescription:
    'Platforma łącząca pasjonatów aktywnego stylu życia. Trenerzy personalni, wydarzenia sportowe, wyzwania i społeczność w jednym miejscu.',
  keywords:
    'trening, fitness, trener personalny, wydarzenia sportowe, aktywność, społeczność, cele treningowe, wyzwania, ranking, Polska',
  /** Domena produkcyjna – do podmiany przy deploy (np. z env). */
  baseUrl: typeof window !== 'undefined' ? window.location.origin : 'https://stylesphere.pl',
  locale: 'pl_PL',
} as const

/**
 * Ustawia canonical URL na bieżącą domenę (origin + path).
 * Wywołaj raz po załadowaniu aplikacji, żeby canonical pasował do środowiska (dev/staging/prod).
 */
export function setCanonicalUrl(path: string = '/'): void {
  if (typeof document === 'undefined') return
  const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (link) {
    link.href = `${window.location.origin}${path}`
  }
}

/**
 * Ustawia document.title (np. przy zmianie zakładki lub w przyszłości przy routach).
 */
export function setPageTitle(title: string | null): void {
  if (typeof document === 'undefined') return
  document.title = title ? `${title} | ${SEO.siteName}` : SEO.defaultTitle
}
