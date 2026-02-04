# StyleSphere - Odkryj swoją sferę aktywnego życia

**Platforma społecznościowa łącząca ludzi o wspólnych pasjach sportowych i lifestyle'owych.**

## 🚀 Szybki Start

```bash
npm install
npm run dev
```

Gotowe! Aplikacja działa na http://localhost:5173

## 💾 Przechowywanie danych - Masz wybór!

### Opcja 1: Lokalnie (Domyślnie) ✅

Aplikacja działa od razu używając `spark.kv` - wbudowany system przechowywania danych w przeglądarce.

**Gotowe do użycia - nic nie musisz konfigurować!**

### Opcja 2: Supabase (Synchronizacja w chmurze) ☁️

Włącz Supabase w 4 krokach (~5 minut):

1. **Utwórz projekt:** https://supabase.com (2 min)
2. **Wykonaj schema:** Skopiuj i uruchom `supabase-schema.sql` w SQL Editor
3. **Pobierz klucze:** Settings > API → skopiuj URL i anon key
4. **Skonfiguruj:**
   ```bash
   cp .env.example .env
   # Uzupełnij VITE_SUPABASE_URL i VITE_SUPABASE_ANON_KEY
   npm run dev
   ```

**📖 Szczegółowa instrukcja:** [QUICK_SUPABASE_SETUP.md](./QUICK_SUPABASE_SETUP.md)

### Korzyści Supabase

✅ Synchronizacja między urządzeniami  
✅ Real-time updates  
✅ Automatyczne backupy  
✅ Współdzielenie danych  
✅ Offline-first (działa bez internetu)

## 🎯 Funkcjonalności

### Społeczność
- 📱 **Tablica społecznościowa** - posty, komentarze, reakcje
- 👥 **System znajomych** - zaproszenia, obserwowanie
- 🎯 **Sfery zainteresowań** - cycling, running, yoga, gym i więcej
- 📅 **Wydarzenia** - organizuj i dołączaj do spotkań
- 🏆 **Ranking i osiągnięcia** - zdobywaj punkty i odznaki

### Trening
- 💪 **Trenerzy personalni** - znajdź i zarezerwuj sesje
- 📊 **Śledzenie postępów** - historia treningów i statystyki
- 🎯 **Cele osobiste** - ustal i monitoruj swoje cele
- 🏅 **Wyzwania** - dzienne, tygodniowe i sezonowe

### Monetyzacja
- 🛒 **Marketplace** - sprzedawaj e-booki, kursy, plany treningowe
- 📹 **Transmisje live** - prowadź płatne sesje online
- 💰 **Panel zarobków** - śledź swoją sprzedaż
- 📊 **Analytics** - statystyki i trendy

## 🎨 Technologie

- **Frontend:** React 19 + TypeScript
- **Styling:** Tailwind CSS 4 + shadcn/ui v4
- **Animacje:** Framer Motion
- **Przechowywanie:** Spark KV / Supabase (optional)
- **Autentykacja:** Mock system / Supabase Auth (optional)
- **Icons:** Phosphor Icons

## 📁 Struktura projektu

```
src/
├── components/          # Komponenty React
│   ├── ui/             # shadcn/ui komponenty (40+)
│   └── ...             # Komponenty biznesowe
├── hooks/              # Custom hooks
│   ├── use-supabase.ts # Integracja Supabase
│   └── ...
├── lib/                # Utilities i konfiguracja
│   ├── supabase.ts     # Klient Supabase
│   └── ...
└── types/              # TypeScript typy
```

## 🔒 Bezpieczeństwo

- ✅ Row Level Security (RLS) w Supabase
- ✅ Walidacja danych na froncie i backendzie
- ✅ Klucze API w zmiennych środowiskowych
- ✅ Nigdy nie commituj `.env`

## 📚 Dokumentacja

- [QUICK_SUPABASE_SETUP.md](./QUICK_SUPABASE_SETUP.md) - Szybka konfiguracja Supabase
- [SUPABASE_INTEGRATION.md](./SUPABASE_INTEGRATION.md) - Szczegółowa integracja
- [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) - Setup krok po kroku
- [PRD.md](./PRD.md) - Product Requirements Document

## 🐛 Troubleshooting

### Aplikacja nie łączy się z Supabase

1. Sprawdź plik `.env` - czy zawiera poprawne wartości?
2. Sprawdź czy wykonałeś `supabase-schema.sql`
3. W aplikacji: **Ustawienia → Baza danych** - sprawdź status
4. Zrestartuj serwer: `Ctrl+C` → `npm run dev`

### Dane nie synchronizują się

1. Sprawdź zakładkę **Ustawienia → Baza danych**
2. Otwórz console przeglądarki (F12) - szukaj błędów
3. W Supabase Dashboard → Logs - sprawdź logi

## 🤝 Wkład

Projekt open-source! Mile widziane pull requesty.

## 📄 Licencja

MIT License - Copyright GitHub, Inc.

---

**Zbudowane z ❤️ używając GitHub Spark**
