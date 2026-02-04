Instrukcja deploya na Railway
=============================

Krótkie kroki, żeby wystartować tę aplikację na Railway (z GitHub):

1. Połącz repozytorium GitHub z Railway (New Project -> Deploy from GitHub).
2. Wybierz repozytorium `PierogiCoin/app-functionality-ch` i gałąź `main`.
3. W ustawieniach serwisu ustaw wartości:
   - Build command: `npm ci && npm run build`
   - Start command: `npm run start`
   - Root directory: (puste) — domyślnie repo root
4. Railway automatycznie ustawi zmienną `PORT` — aplikacja używa jej w skrypcie start (`serve -s dist -l $PORT`).
5. Dodaj wymagane zmienne środowiskowe (Environment > Variables):
   - SUPABASE_URL, SUPABASE_ANON_KEY (jeśli używasz Supabase)
   - GITHUB_TOKEN lub inne sekrety (jeśli potrzebne)
   - (opcjonalnie) PROJECT_ROOT jeśli potrzebujesz przestawić aliasy w `vite.config.ts`
6. Wdróż i obserwuj logi. Jeśli build się powiedzie, Railway uruchomi `npm run start` i powinno pojawić się działające web URL.

Uwagi i rekomendacje
---------------------
- `serve` znajduje się w `dependencies`, więc działa również gdy platforma uruchamia `npm ci --omit=dev`.
- Używamy `vite build` do wygenerowania statycznych plików w `dist`, a `serve` je serwuje. To proste i stabilne dla SPA.
- Dla lepszej wydajności produkcyjnej rozważ hostowanie jako static site (Vercel/Netlify/Cloudflare Pages) lub użycie CDN.
- Jeśli aplikacja używa workspace (`packages/*`), upewnij się, że Railway/CI instaluje workspaces poprawnie (domyślnie `npm ci` w repo root powinno działać).

Problemy, które mogą się pojawić
--------------------------------
- Brak wymaganych zmiennych środowiskowych → app może zwracać błędy w logach.
- Zależności lokalne (linkowane) — w `package-lock.json` widzę `link: packages/spark-tools`. Jeśli te pakiety nie są obecne lub wymagają buildu, upewnij się, że Railway ma dostęp do wszystkich plików w repo lub użyj publishowanych wersji pakietów.

Gotowe do deploya
------------------
Po wypchnięciu na `main` repo jest gotowe do podłączenia do Railway. Jeżeli chcesz, mogę przeprowadzić Cię krok po kroku przez UI Railway lub pomóc skonfigurować dodatkowe zmienne/secret-y.
