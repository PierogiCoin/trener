# 🚀 Szybka Konfiguracja Supabase

StyleSphere jest gotowa do pracy **z lub bez** Supabase!

## 📌 Opcja 1: Praca bez Supabase (Domyślnie)

Aplikacja działa od razu używając wbudowanego systemu `spark.kv` do przechowywania danych lokalnie w przeglądarce.

✅ **Gotowe do użycia - nic nie musisz robić!**

```bash
npm run dev
```

Dane są przechowywane lokalnie w przeglądarce i działają offline.

---

## 📌 Opcja 2: Włącz Supabase (Synchronizacja w chmurze)

Jeśli chcesz synchronizację danych w chmurze, współdzielenie między urządzeniami i real-time updates:

### Krok 1: Utwórz projekt Supabase (2 minuty)

1. Przejdź na https://supabase.com
2. Kliknij **"New Project"**
3. Wypełnij:
   - Project name: `stylesphere` (lub dowolna nazwa)
   - Database Password: **zapisz to hasło!**
   - Region: wybierz najbliższy (np. Central EU)
4. Kliknij **"Create new project"**
5. Poczekaj ~2 minuty na utworzenie projektu

### Krok 2: Wykonaj schema bazy danych (30 sekund)

1. W Supabase Dashboard kliknij **SQL Editor** (ikona </>)
2. Kliknij **"New Query"**
3. Otwórz plik `supabase-schema.sql` z tego projektu
4. Skopiuj **całą zawartość** i wklej do SQL Editor
5. Kliknij **"Run"** lub naciśnij Ctrl+Enter
6. Poczekaj na komunikat: ✅ Success

### Krok 3: Pobierz klucze API (30 sekund)

1. W Supabase Dashboard kliknij **Settings** (ikona koła zębatego)
2. Kliknij **API**
3. Skopiuj:
   - **Project URL** (np. `https://abcdefgh.supabase.co`)
   - **anon public** key (długi ciąg znaków)

### Krok 4: Skonfiguruj zmienne środowiskowe (30 sekund)

1. W folderze projektu skopiuj plik przykładowy:
   ```bash
   cp .env.example .env
   ```

2. Otwórz plik `.env` i uzupełnij:
   ```bash
   VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
   VITE_SUPABASE_ANON_KEY=twój-długi-anon-key
   ```

3. **Zapisz plik .env**

### Krok 5: Uruchom aplikację

```bash
npm run dev
```

🎉 **Gotowe!** Aplikacja automatycznie połączy się z Supabase.

---

## 🔍 Sprawdź status połączenia

W aplikacji przejdź do:
**Ustawienia → Baza danych**

Zobaczysz tam:
- ✅ Status połączenia
- ✅ Liczbę aktywnych tabel
- ✅ Wszelkie błędy z instrukcjami naprawy

---

## 🐛 Problemy?

### "Cannot connect to Supabase"

**Rozwiązanie:**
1. Sprawdź czy URL i Key są poprawne w pliku `.env`
2. Sprawdź czy wykonałeś `supabase-schema.sql`
3. Zrestartuj serwer: zatrzymaj (Ctrl+C) i uruchom ponownie `npm run dev`

### "Row Level Security policy violation"

**Rozwiązanie:**
1. Upewnij się, że wykonałeś **cały** plik `supabase-schema.sql`
2. Sprawdź w Supabase Dashboard → Authentication → Policies czy polityki zostały utworzone

### Dane nie synchronizują się

**Rozwiązanie:**
1. Sprawdź zakładkę **Ustawienia → Baza danych** w aplikacji
2. Sprawdź console w przeglądarce (F12) - czy są błędy?
3. W Supabase Dashboard → Logs sprawdź czy są błędy

---

## 📚 Więcej informacji

- **Szczegółowa dokumentacja:** `SUPABASE_INTEGRATION.md`
- **Setup krok po kroku:** `SUPABASE_SETUP.md`
- **Schema bazy danych:** `supabase-schema.sql`

---

## ✨ Korzyści z Supabase

| Bez Supabase | Z Supabase |
|--------------|------------|
| ✅ Działa offline | ✅ Działa offline |
| ✅ Szybkie | ✅ Szybkie |
| ✅ Dane lokalne | ✅ **Dane w chmurze** |
| ❌ Brak synchronizacji | ✅ **Sync między urządzeniami** |
| ❌ Tylko jedno urządzenie | ✅ **Multi-device** |
| ❌ Brak real-time | ✅ **Real-time updates** |
| ❌ Brak backupu | ✅ **Automatyczne backupy** |

---

**🎯 Wybór należy do Ciebie!** Aplikacja działa świetnie w obu trybach.
