# 🚀 Instrukcja instalacji Supabase dla StyleSphere

## Opcja 1: Supabase Cloud (ZALECANE - DARMOWE)

### Krok 1: Utwórz projekt Supabase
1. Wejdź na: https://supabase.com
2. Kliknij "Start your project" / "Sign up"
3. Zaloguj się przez GitHub
4. Kliknij "New Project"
5. Wybierz nazwę projektu: `stylesphere`
6. Ustaw silne hasło do bazy danych (zapisz je!)
7. Wybierz region najbliżej Polski: `Central EU (Frankfurt)`
8. Kliknij "Create new project"
9. Poczekaj 2-3 minuty aż projekt się utworzy

### Krok 2: Pobierz dane połączenia
Po utworzeniu projektu:
1. Przejdź do "Project Settings" (ikona koła zębatego)
2. Kliknij "API" w lewym menu
3. Skopiuj:
   - **Project URL** (np. `https://xxxxx.supabase.co`)
   - **anon public key** (zaczyna się od `eyJ...`)

### Krok 3: Skonfiguruj zmienne środowiskowe

#### Lokalnie (development):
Utwórz plik `.env.local` w głównym katalogu projektu:

```env
VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=twoj-anon-key-tutaj
```

#### Na Railway (production):
1. Wejdź na https://railway.app
2. Otwórz swój projekt StyleSphere
3. Kliknij na swój serwis
4. Przejdź do zakładki "Variables"
5. Dodaj zmienne:
   - `VITE_SUPABASE_URL` = Twój Project URL
   - `VITE_SUPABASE_ANON_KEY` = Twój anon public key
6. Kliknij "Deploy" aby zrestartować aplikację

### Krok 4: Utwórz tabele w bazie danych

1. W Supabase przejdź do "SQL Editor"
2. Kliknij "New query"
3. Wklej SQL z pliku `supabase-schema.sql` (utworzony w projekcie)
4. Kliknij "Run" aby wykonać zapytanie

### Krok 5: Skonfiguruj Row Level Security (RLS)

1. Przejdź do "Authentication" → "Policies"
2. Włącz RLS dla wszystkich tabel
3. Dodaj podstawowe polityki (przykłady w `supabase-policies.sql`)

---

## Opcja 2: Self-hosted Supabase na Railway (ZAAWANSOWANE)

### Wymagania:
- Postgres database (Railway)
- Redis (opcjonalne)
- Docker compose dla wszystkich serwisów Supabase

### Krok 1: Dodaj Postgres do Railway
1. Wejdź na Railway
2. Kliknij "New" → "Database" → "Add PostgreSQL"
3. Skopiuj `DATABASE_URL` ze zmiennych

### Krok 2: Sklonuj Supabase
```bash
git clone --depth 1 https://github.com/supabase/supabase
cd supabase/docker
cp .env.example .env
```

### Krok 3: Skonfiguruj `.env`
Edytuj plik `.env` i ustaw:
```env
POSTGRES_HOST=railway-postgres-host
POSTGRES_DB=railway-db-name
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=twoje-haslo
```

**UWAGA**: To podejście wymaga dodatkowych serwisów i jest bardziej skomplikowane. Dla większości projektów zalecam Opcję 1.

---

## ✅ Weryfikacja instalacji

Po skonfigurowaniu Supabase, możesz przetestować połączenie:

1. Uruchom aplikację lokalnie: `npm run dev`
2. Sprawdź konsolę - nie powinno być błędów połączenia
3. Spróbuj się zarejestrować/zalogować
4. Sprawdź w Supabase Dashboard → "Authentication" czy użytkownik się pojawił

---

## 🆘 Troubleshooting

### Problem: "Invalid API key"
- Sprawdź czy zmienne środowiskowe są poprawnie ustawione
- Upewnij się że używasz `anon` key, nie `service_role` key

### Problem: "Failed to fetch"
- Sprawdź czy Project URL jest prawidłowy
- Sprawdź połączenie internetowe
- Sprawdź CORS w ustawieniach Supabase

### Problem: Brak uprawnień do tabel
- Włącz RLS (Row Level Security)
- Dodaj odpowiednie polityki dla tabel
- Sprawdź czy użytkownik jest zalogowany

---

## 📚 Przydatne linki

- [Supabase Dashboard](https://supabase.com/dashboard)
- [Dokumentacja Supabase](https://supabase.com/docs)
- [Railway Dashboard](https://railway.app/dashboard)
- [Supabase JS Client Docs](https://supabase.com/docs/reference/javascript/introduction)

---

## 💡 Pro Tips

1. **Backup**: Regularnie rób backup bazy danych (Supabase ma automatyczne backupy w planie Pro)
2. **Migracje**: Używaj Supabase CLI do zarządzania zmianami w schemacie
3. **Bezpieczeństwo**: Nigdy nie commituj kluczy API do Git
4. **Performance**: Używaj indeksów dla często odpytywanych kolumn
5. **Monitoring**: Monitoruj użycie API w Supabase Dashboard
