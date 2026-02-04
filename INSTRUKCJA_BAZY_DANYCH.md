# 📊 Instrukcja konfiguracji bazy danych Supabase

## ⚡ Szybki Start (5 minut)

### Krok 1: Utwórz projekt na Supabase

1. Przejdź na [https://supabase.com](https://supabase.com)
2. Kliknij **"Start your project"** (lub **"New Project"** jeśli masz już konto)
3. Zaloguj się przez GitHub
4. Kliknij **"New Project"**
5. Wypełnij dane projektu:
   - **Name**: `stylesphere` (lub dowolna nazwa)
   - **Database Password**: Wymyśl silne hasło (ZAPISZ JE!)
   - **Region**: Wybierz najbliższy (np. Frankfurt dla Polski)
   - **Pricing Plan**: Free (wystarczy na start)
6. Kliknij **"Create new project"**
7. Poczekaj 1-2 minuty aż projekt się utworzy

### Krok 2: Skopiuj dane dostępowe

1. W panelu Supabase, przejdź do **Settings** (⚙️ ikona w lewym menu)
2. Kliknij **API** w menu po lewej stronie
3. Znajdź sekcję **"Project URL"**:
   - Skopiuj URL (wygląda jak: `https://xxxxxxxxxxxxx.supabase.co`)
4. Znajdź sekcję **"Project API keys"**:
   - Skopiuj klucz **"anon public"** (długi ciąg znaków)

### Krok 3: Skonfiguruj plik .env

1. W głównym katalogu projektu StyleSphere znajdź plik `.env`
2. Otwórz go i wklej swoje dane:

```env
VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=twoj-anon-key-tutaj
```

**UWAGA**: Zamień `https://twoj-projekt.supabase.co` i `twoj-anon-key-tutaj` na rzeczywiste wartości!

### Krok 4: Utwórz strukturę bazy danych

1. W panelu Supabase, kliknij **SQL Editor** w lewym menu
2. Kliknij **"New query"**
3. Otwórz plik `supabase-schema.sql` z głównego katalogu projektu StyleSphere
4. Skopiuj **CAŁĄ** zawartość pliku
5. Wklej do edytora SQL w Supabase
6. Kliknij **"Run"** (lub naciśnij Ctrl+Enter)
7. Poczekaj aż wszystkie zapytania się wykonają (może potrwać 30-60 sekund)

### Krok 5: Sprawdź czy działa

1. Uruchom aplikację StyleSphere
2. Przejdź do **Ustawienia** → zakładka **"Baza danych"**
3. Powinieneś zobaczyć status: ✅ **"Połączono z Supabase"**

---

## 🗄️ Struktura bazy danych

Baza danych zawiera następujące główne tabele:

### 👤 Użytkownicy i Profile
- `profiles` - Profile użytkowników
- `user_badges` - Odznaki użytkowników
- `user_spheres` - Sfery zainteresowań użytkowników
- `user_follows` - Relacje obserwowania między użytkownikami

### 📱 Media Społecznościowe
- `posts` - Posty użytkowników
- `post_reactions` - Reakcje na posty (like, love, celebrate, etc.)
- `post_comments` - Komentarze do postów

### 📅 Wydarzenia
- `events` - Wydarzenia utworzone przez użytkowników
- `event_participants` - Uczestnicy wydarzeń
- `favorite_events` - Ulubione wydarzenia

### 🏋️ Trenerzy i Sesje Treningowe
- `trainers` - Profile trenerów
- `training_sessions` - Sesje treningowe
- `session_bookings` - Rezerwacje sesji
- `trainer_reviews` - Opinie o trenerach
- `training_progress` - Historia treningów użytkowników

### 🎯 Wyzwania i Cele
- `user_challenges` - Aktywne wyzwania użytkowników
- `personal_goals` - Osobiste cele użytkowników
- `user_achievements` - Odblokowane osiągnięcia

### 🛍️ Marketplace
- `digital_products` - Produkty cyfrowe (e-booki, kursy, przewodniki)
- `live_streams` - Transmisje na żywo
- `purchases` - Historia zakupów

### 💬 Wiadomości
- `conversations` - Konwersacje
- `conversation_participants` - Uczestnicy konwersacji
- `messages` - Wiadomości

### 📊 Statystyki i Aktywność
- `user_activity` - Dziennik aktywności użytkowników
- `weekly_stats` - Tygodniowe statystyki
- `activity_streaks` - Serie aktywności (streaki)
- `notifications` - Powiadomienia

### ⚙️ Ustawienia
- `privacy_settings` - Ustawienia prywatności użytkowników

---

## 🔒 Bezpieczeństwo (Row Level Security)

Baza danych jest zabezpieczona za pomocą **Row Level Security (RLS)**:

- ✅ Użytkownicy mogą czytać publiczne dane (profile, posty, wydarzenia)
- ✅ Użytkownicy mogą edytować tylko swoje własne dane
- ✅ Wiadomości są widoczne tylko dla uczestników konwersacji
- ✅ Ustawienia prywatności chronią dane osobowe

---

## 🚀 Automatyczne funkcje

Baza danych zawiera automatyczne triggery:

1. **Automatyczne tworzenie profilu** - Gdy użytkownik się rejestruje, automatycznie tworzony jest profil
2. **Licznik uczestników wydarzeń** - Automatycznie aktualizowany gdy ktoś dołącza/opuszcza wydarzenie
3. **Aktualizacja ocen trenerów** - Średnia ocena automatycznie przeliczana po każdej nowej opinii
4. **Znaczniki czasu** - Pola `updated_at` automatycznie aktualizowane przy każdej zmianie

---

## 🧪 Testowe dane (opcjonalnie)

Jeśli chcesz dodać testowe dane do bazy:

1. W SQL Editor w Supabase, wykonaj następujące zapytania:

```sql
-- Najpierw musisz się zarejestrować w aplikacji, a potem możesz dodać testowe dane

-- Dodaj testowe sfery do swojego profilu
INSERT INTO user_spheres (user_id, sphere_id)
VALUES 
  (auth.uid(), 'cycling'),
  (auth.uid(), 'running'),
  (auth.uid(), 'yoga');

-- Dodaj testową odznakę
INSERT INTO user_badges (user_id, badge_code)
VALUES (auth.uid(), 'early_adopter');

-- Dodaj testowe wydarzenie
INSERT INTO events (organizer_id, sphere_id, title, location, event_date, event_time, max_attendees)
VALUES (
  auth.uid(),
  'cycling',
  'Poranna przejażdżka po Plantach',
  'Planty Krakowskie, start: Barbakan',
  CURRENT_DATE + INTERVAL '7 days',
  '07:00:00',
  10
);
```

---

## ❓ Rozwiązywanie problemów

### Problem: "supabaseUrl is required"
**Rozwiązanie**: 
1. Sprawdź czy plik `.env` istnieje w głównym katalogu
2. Upewnij się że zmienne `VITE_SUPABASE_URL` i `VITE_SUPABASE_ANON_KEY` są wypełnione
3. Zrestartuj serwer developerski (Ctrl+C i uruchom ponownie)

### Problem: "relation 'profiles' does not exist"
**Rozwiązanie**:
1. Przejdź do SQL Editor w Supabase
2. Wykonaj cały skrypt z pliku `supabase-schema.sql`
3. Sprawdź czy nie ma błędów w wykonaniu

### Problem: Nie mogę się zalogować
**Rozwiązanie**:
1. Sprawdź w Supabase: **Authentication** → **Providers**
2. Upewnij się że **Email** jest włączony
3. Sprawdź **Email Templates** czy są poprawnie skonfigurowane

### Problem: "JWT expired" lub "Invalid JWT"
**Rozwiązanie**:
1. Wyloguj się z aplikacji
2. Wyczyść localStorage (DevTools → Application → Local Storage)
3. Zaloguj się ponownie

---

## 📖 Dodatkowe zasoby

- 📚 [Dokumentacja Supabase](https://supabase.com/docs)
- 🎥 [Supabase YouTube - Tutoriale](https://www.youtube.com/c/Supabase)
- 💬 [Supabase Discord - Pomoc społeczności](https://discord.supabase.com)
- 🐛 [GitHub Issues - Zgłaszanie błędów](https://github.com/supabase/supabase/issues)

---

## 📞 Wsparcie

Jeśli masz problemy z konfiguracją:

1. Sprawdź konsolę przeglądarki (F12) - szukaj czerwonych błędów
2. Sprawdź zakładkę **Ustawienia → Baza danych** w aplikacji
3. Przeczytaj logi w Supabase: **Database** → **Logs**

---

## ✅ Checklist konfiguracji

- [ ] Utworzono projekt na Supabase
- [ ] Skopiowano URL projektu
- [ ] Skopiowano anon key
- [ ] Uzupełniono plik `.env`
- [ ] Wykonano skrypt `supabase-schema.sql`
- [ ] Zrestartowano serwer developerski
- [ ] Zarejestrowano pierwszego użytkownika
- [ ] Status w aplikacji pokazuje: "Połączono z Supabase"

---

## 🎉 Gotowe!

Po wykonaniu wszystkich kroków, Twoja aplikacja StyleSphere będzie w pełni połączona z bazą danych Supabase i gotowa do użycia!

**Miłego korzystania! 🚀**
