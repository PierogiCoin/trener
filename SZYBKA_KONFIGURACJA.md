# 🚀 SZYBKA KONFIGURACJA SUPABASE - 5 MINUT

## 1️⃣ Utwórz projekt (2 min)
```
1. Idź na: https://supabase.com
2. Kliknij: "Start your project"
3. Zaloguj przez GitHub
4. "New Project" → Wypełnij:
   - Nazwa: stylesphere
   - Hasło: [WYMYŚL I ZAPISZ!]
   - Region: Frankfurt
5. "Create new project" → Czekaj 1-2 min
```

## 2️⃣ Skopiuj dane (1 min)
```
1. Settings (⚙️) → API
2. Skopiuj "Project URL"
3. Skopiuj "anon public" key
```

## 3️⃣ Skonfiguruj .env (30 sek)
```env
VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=twoj-klucz-tutaj
```

## 4️⃣ Utwórz bazę (1 min)
```
1. SQL Editor w Supabase
2. "New query"
3. Skopiuj CAŁOŚĆ z: supabase-schema.sql
4. Wklej i kliknij "Run"
5. Czekaj 30-60 sek
```

## 5️⃣ Restart (30 sek)
```
1. Ctrl+C (zatrzymaj serwer)
2. Uruchom ponownie
3. Sprawdź: Ustawienia → Baza danych
4. Powinno być: ✅ "Połączono z Supabase"
```

## ✅ GOTOWE!

---

## 🆘 Najczęstsze błędy

| Błąd | Rozwiązanie |
|------|-------------|
| "supabaseUrl is required" | Sprawdź plik `.env`, zrestartuj serwer |
| "relation profiles does not exist" | Wykonaj `supabase-schema.sql` w SQL Editor |
| "Invalid JWT" | Wyloguj się, wyczyść localStorage, zaloguj ponownie |

---

## 📚 Pełna instrukcja
👉 Zobacz: **INSTRUKCJA_BAZY_DANYCH.md**

---

## 💡 Bez Supabase?
Aplikacja działa BEZ Supabase (używa localStorage).
Supabase jest OPCJONALNY - dodaje synchronizację i współdzielenie danych.
# 🚀 SZYBKA KONFIGURACJA SUPABASE - 5 MINUT

## 1️⃣ Utwórz projekt (2 min)
```
1. Idź na: https://supabase.com
2. Kliknij: "Start your project"
3. Zaloguj przez GitHub
4. "New Project" → Wypełnij:
   - Nazwa: stylesphere
   - Hasło: [WYMYŚL I ZAPISZ!]
   - Region: Frankfurt
5. "Create new project" → Czekaj 1-2 min
```

## 2️⃣ Skopiuj dane (1 min)
```
1. Settings (⚙️) → API
2. Skopiuj "Project URL"
3. Skopiuj "anon public" key
```

## 3️⃣ Skonfiguruj .env (30 sek)
```env
VITE_SUPABASE_URL=https://twoj-projekt.supabase.co
VITE_SUPABASE_ANON_KEY=twoj-klucz-tutaj
```

## 4️⃣ Utwórz bazę (1 min)
```
1. SQL Editor w Supabase
2. "New query"
3. Skopiuj CAŁOŚĆ z: supabase-schema.sql
4. Wklej i kliknij "Run"
5. Czekaj 30-60 sek
```

## 5️⃣ Restart (30 sek)
```
1. Ctrl+C (zatrzymaj serwer)
2. Uruchom ponownie
3. Sprawdź: Ustawienia → Baza danych
4. Powinno być: ✅ "Połączono z Supabase"
```

## ✅ GOTOWE!

---

## 🆘 Najczęstsze błędy

| Błąd | Rozwiązanie |
|------|-------------|
| "supabaseUrl is required" | Sprawdź plik `.env`, zrestartuj serwer |
| "relation profiles does not exist" | Wykonaj `supabase-schema.sql` w SQL Editor |
| "Invalid JWT" | Wyloguj się, wyczyść localStorage, zaloguj ponownie |

---

## 📚 Pełna instrukcja
👉 Zobacz: **INSTRUKCJA_BAZY_DANYCH.md**

---

## 💡 Bez Supabase?
Aplikacja działa BEZ Supabase (używa localStorage).
Supabase jest OPCJONALNY - dodaje synchronizację i współdzielenie danych.
