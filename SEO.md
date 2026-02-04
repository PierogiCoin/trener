# SEO – StyleSphere

## Co jest skonfigurowane

- **index.html**: tytuł, meta description, keywords, author, robots, canonical, Open Graph, Twitter Card, JSON-LD (WebSite).
- **Canonical URL**: ustawiany w runtime na `window.location.origin + '/'`, więc na każdym wdrożeniu (dev/staging/prod) canonical wskazuje na aktualną domenę.
- **public/robots.txt**: Allow wszystkich botów, link do sitemap.
- **public/sitemap.xml**: jedna strona (główna); przy dodaniu podstron zaktualizuj sitemap.
- **src/lib/seo.ts**: stałe (title, description, baseUrl) i funkcje `setCanonicalUrl()`, `setPageTitle()` na przyszłość (np. przy routach).

## Przed wdrożeniem produkcyjnym

1. **Domena**  
   W `index.html` ustawiono przykładową domenę `https://stylesphere.pl/`. Jeśli używasz innej:
   - Zamień `https://stylesphere.pl` w `index.html` (og:url, og:image, twitter:image, JSON-LD).
   - W `public/robots.txt` w linii `Sitemap:` podaj docelowy URL sitemap.
   - W `public/sitemap.xml` w `<loc>` podaj docelowy URL strony.

2. **Obrazek OG (udostępnianie w social media)**  
   Dodaj plik **public/og-image.png** (zalecane 1200×630 px).  
   Jeśli nie dodasz, w udostępnieniach może brakować podglądu; meta `og:image` wskazuje na `https://stylesphere.pl/og-image.png` (lub Twoją domenę).

3. **Sitemap**  
   Przy dodaniu nowych ścieżek (np. `/o-nas`, `/regulamin`) dopisz kolejne `<url>` w `public/sitemap.xml` i zaktualizuj `lastmod`.

## Testowanie

- **Open Graph**: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) lub [opengraph.xyz](https://www.opengraph.xyz/).
- **Structured Data**: [Google Rich Results Test](https://search.google.com/test/rich-results) (wklej URL po wdrożeniu).
