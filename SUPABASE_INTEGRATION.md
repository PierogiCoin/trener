# Integracja Supabase - Przewodnik

## 📋 Przegląd

StyleSphere został zintegrowany z Supabase jako głównym systemem przechowywania danych. Aplikacja automatycznie synchronizuje dane między lokalnym storage a bazą danych Supabase.

## 🎯 Co zostało zaimplementowane

### 1. Struktura bazy danych
- ✅ **11 tabel** do przechowywania wszystkich danych aplikacji
- ✅ **Row Level Security (RLS)** dla bezpieczeństwa danych
- ✅ **Indeksy** dla optymalnej wydajności
- ✅ **Triggery** do automatycznych aktualizacji (np. licznik uczestników wydarzeń)
- ✅ **Funkcje** pomocnicze (np. automatyczna aktualizacja `updated_at`)

### 2. Synchronizacja w czasie rzeczywistym
- ✅ **Real-time subscriptions** - automatyczne aktualizacje gdy dane się zmienią
- ✅ **Optimistic updates** - natychmiastowa reakcja UI
- ✅ **Fallback do localStorage** gdy Supabase nie jest dostępny

### 3. Tabele w bazie danych

| Tabela | Opis | Funkcje |
|--------|------|---------|
| `profiles` | Profile użytkowników | Imię, lokalizacja, sfery, poziom, energia, odznaki |
| `posts` | Posty społecznościowe | Treść, autor, sfera, zdjęcia |
| `post_reactions` | Reakcje na posty | Like, love, celebrate, support, insightful |
| `comments` | Komentarze do postów | Tekst, autor, liczba polubień |
| `events` | Wydarzenia | Tytuł, lokalizacja, data, liczba uczestników |
| `event_participants` | Uczestnicy wydarzeń | User ID + Event ID |
| `bookings` | Rezerwacje sesji | Status (pending/confirmed/cancelled/completed) |
| `training_progress` | Historia treningów | Sesja, czas trwania, ocena, notatki |
| `challenges` | Wyzwania | Tytuł, postęp, nagroda |
| `personal_goals` | Osobiste cele | Tytuł, kategoria, deadline, postęp |
| `following` | Relacje obserwowania | Follower ID + Following ID |

## 🚀 Jak zacząć

### Szybki start (3 kroki)

1. **Utwórz projekt Supabase**
   ```
   Przejdź do: https://supabase.com
   Kliknij: New Project
   Wypełnij formularz i poczekaj ~2 minuty
   ```

2. **Wykonaj SQL schema**
   ```
   W Supabase Dashboard → SQL Editor
   Skopiuj całą zawartość pliku: supabase-schema.sql
   Wklej i kliknij Run
   ```

3. **Skonfiguruj zmienne środowiskowe**
   ```bash
   cp .env.example .env
   # Edytuj .env i wypełnij:
   # VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
   # VITE_SUPABASE_ANON_KEY=twój-anon-key
   
   npm run dev
   ```

Gotowe! Aplikacja automatycznie rozpocznie synchronizację danych.

## 📚 Pliki integracji

### Główne pliki

```
src/lib/supabase.ts              # Konfiguracja klienta Supabase
src/hooks/use-supabase.ts        # Hooki do synchronizacji danych
src/components/SupabaseStatus.tsx # Komponent statusu połączenia
supabase-schema.sql               # Schema bazy danych
SUPABASE_SETUP.md                 # Szczegółowe instrukcje konfiguracji
.env.example                      # Przykładowa konfiguracja zmiennych
```

### Używanie w kodzie

#### Przykład 1: Profile użytkownika
```typescript
import { useSupabaseProfile } from '@/hooks/use-supabase'

function MyComponent() {
  const [profile, setProfile, loading] = useSupabaseProfile(userId)
  
  // Odczyt
  console.log(profile.name, profile.energy)
  
  // Zapis (automatycznie synchronizuje z Supabase)
  setProfile({
    ...profile,
    energy: profile.energy + 10
  })
}
```

#### Przykład 2: Posty
```typescript
import { useSupabasePosts } from '@/hooks/use-supabase'

function Feed() {
  const { data: posts, setData: setPosts } = useSupabasePosts(userId)
  
  // Dodaj nowy post
  setPosts(current => [...current, newPost])
  
  // Automatycznie zapisze się w Supabase i zaktualizuje u innych użytkowników!
}
```

#### Przykład 3: Custom query
```typescript
import { useSupabaseState } from '@/hooks/use-supabase'

const { data, setData } = useSupabaseState({
  table: 'events',
  fallbackKey: 'my-events',
  defaultValue: [],
  filter: (query) => query.eq('organizer_id', userId).order('date', { ascending: true })
})
```

## 🔒 Bezpieczeństwo

### Row Level Security (RLS)

Wszystkie tabele mają włączone RLS z następującymi politykami:

**Odczyt (SELECT):**
- ✅ Wszyscy mogą czytać dane publiczne (profile, posty, wydarzenia)
- ✅ Użytkownicy mogą czytać swoje prywatne dane (bookings, goals, challenges)

**Zapis (INSERT/UPDATE/DELETE):**
- ✅ Użytkownicy mogą modyfikować tylko swoje dane
- ✅ Automatyczne filtrowanie po `user_id`
- ✅ Walidacja na poziomie bazy danych

### Najlepsze praktyki

❌ **NIE COMMITUJ:**
```bash
.env                 # Zawiera klucze API!
```

✅ **COMMITUJ:**
```bash
.env.example         # Szablon bez kluczy
supabase-schema.sql  # Schema bazy danych
```

## 🔄 Tryby działania

### 1. Z Supabase (produkcja)
```
✅ Dane w chmurze
✅ Synchronizacja między urządzeniami
✅ Real-time updates
✅ Backup automatyczny
```

### 2. Bez Supabase (development/offline)
```
✅ Dane w localStorage (useKV)
✅ Pełna funkcjonalność offline
✅ Automatyczna migracja do Supabase po konfiguracji
```

## 📊 Monitoring

### Status połączenia

Dodaj komponent `SupabaseStatus` do swojego dashboardu:

```typescript
import { SupabaseStatus } from '@/components/SupabaseStatus'

<SupabaseStatus />
```

Pokazuje:
- ✅ Status połączenia (connected/disconnected/not-configured)
- ✅ Liczbę aktywnych tabel
- ✅ Błędy połączenia z instrukcjami naprawy
- ✅ Przycisk do sprawdzenia połączenia

### Logi w konsoli

```javascript
// Wszystkie operacje są logowane:
Error fetching from profiles: ...
Error updating posts: ...
```

## 🛠 Troubleshooting

### Problem: "Supabase nie jest skonfigurowany"

**Rozwiązanie:**
1. Sprawdź czy plik `.env` istnieje
2. Sprawdź czy zawiera poprawne wartości
3. Zrestartuj serwer dev (`npm run dev`)

### Problem: "Cannot connect to Supabase"

**Rozwiązanie:**
1. Sprawdź czy URL i klucz są poprawne
2. Sprawdź czy wykonałeś `supabase-schema.sql`
3. Sprawdź czy projekt Supabase jest aktywny
4. Sprawdź console.log w przeglądarce

### Problem: "Row Level Security policy violation"

**Rozwiązanie:**
1. Sprawdź czy polityki RLS są utworzone (patrz `supabase-schema.sql`)
2. Sprawdź czy `user_id` jest poprawnie ustawiony
3. W Supabase Dashboard → Authentication sprawdź użytkowników

### Problem: Dane nie synchronizują się

**Rozwiązanie:**
1. Sprawdź komponent `SupabaseStatus` - czy pokazuje "Połączono"
2. Sprawdź Network tab w Dev Tools - czy są zapytania do Supabase
3. Sprawdź Supabase Dashboard → Logs
4. Spróbuj ręcznie odświeżyć stronę

## 🎓 Zaawansowane

### Migracja istniejących danych

Jeśli masz już dane w localStorage:

```typescript
// Hook automatycznie:
// 1. Odczyta dane z localStorage (useKV)
// 2. Wyśle do Supabase przy pierwszym zapisie
// 3. Będzie używał Supabase jako źródła prawdy
```

### Backup i restore

**Backup:**
```bash
# W Supabase Dashboard: Settings → Database → Backups
# Automatyczne backupy codziennie
```

**Export danych:**
```sql
-- W SQL Editor
COPY (SELECT * FROM profiles) TO STDOUT WITH CSV HEADER;
```

### Custom migrations

Dodaj nową tabelę:
```sql
-- Utwórz tabelę
CREATE TABLE my_table (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT NOT NULL,
  data JSONB
);

-- Dodaj RLS
ALTER TABLE my_table ENABLE ROW LEVEL SECURITY;

-- Dodaj polityki
CREATE POLICY "Users read own data" ON my_table
  FOR SELECT USING (user_id = current_setting('request.jwt.claim.sub'));
```

## 📞 Wsparcie

**Dokumentacja Supabase:**
- [Getting Started](https://supabase.com/docs)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Real-time](https://supabase.com/docs/guides/realtime)

**Problemy z integracją:**
- Sprawdź `SUPABASE_SETUP.md` dla szczegółowych instrukcji
- Zobacz przykłady w `src/hooks/use-supabase.ts`
- Testuj połączenie z komponentem `SupabaseStatus`

## ✨ Co dalej?

Po skonfigurowaniu Supabase możesz:

1. **Dodać autentykację** - Supabase Auth
2. **Dodać storage plików** - Supabase Storage (dla zdjęć/avatarów)
3. **Dodać Edge Functions** - Serverless functions
4. **Włączyć analytics** - Supabase Analytics
5. **Skonfigurować backupy** - Automatyczne w planie Pro

Wszystkie te funkcje są wbudowane w Supabase i łatwe do dodania!
