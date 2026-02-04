# Analiza funkcjonowania aplikacji StyleSphere

Dokument opisuje architekturę, przepływy danych i kluczowe mechanizmy działania aplikacji.

---

## 1. Architektura ogólna

### 1.1 Stack technologiczny
- **React 19** + **Vite 6** – SPA
- **TypeScript** – typowanie
- **Tailwind CSS 4** + **Radix UI** – stylowanie i komponenty
- **Framer Motion** – animacje
- **@github/spark (useKV)** – persystencja stanu (klucz–wartość)
- **Sonner** – toasty
- **next-themes** – tryb jasny/ciemny
- **PWA** (vite-plugin-pwa) – rejestracja Service Workera

### 1.2 Punkt wejścia
- **main.tsx**: `createRoot` → `ThemeProvider` → `ErrorBoundary` → `App` + `Toaster`.
- Brak React Routera – **nawigacja oparta jest na jednej zmiennej stanu `activeTab`** w `App.tsx`.
- Język: brak `LanguageProvider` w `main.tsx`; teksty są na stałe po polsku w komponentach (kontekst i18n istnieje w `contexts/LanguageContext.tsx`, ale nie jest używany w korzeniu).

### 1.3 Struktura plików
- **src/App.tsx** – główny kontener: stan, handlery, layout, warunkowe renderowanie treści (~6100 linii).
- **src/components/** – komponenty UI (Landing, karty, dialogi, nawigacja, feed, trenerzy, marketplace itd.).
- **src/components/ui/** – komponenty bazowe (Button, Card, Input, Tabs, Dialog itd.).
- **src/lib/** – logika: `mockBackend`, `challengeSystem`, `data` (SPHERES, BADGES), `supabase`, `authService`, `i18n`, validatory, formatowanie.
- **src/hooks/** – `use-notifications`, `use-supabase`, `use-mobile`, `use-modal` itd.
- **src/types/** – typy TypeScript (UserProfile, Event, Post, Trainer, Booking itd.).

---

## 2. Cykl życia i autentykacja

### 2.1 Inicjalizacja (useEffect przy mount)
1. `setIsInitialized(false)`.
2. **mockBackend.auth.getCurrentUser()** – odczyt sesji (np. z `localStorage`: `auth_token`, `user_id`).
3. Jeśli użytkownik istnieje:
   - `setIsAuthenticated(true)`
   - `setUserProfile(user)`
   - `mockBackend.setCurrentUserId(...)`
   - jeśli `user.isTrainer` → `setIsTrainerMode(true)`.
4. Po krótkim opóźnieniu: `setIsInitialized(true)`.
5. W razie błędu: `setInitError(...)`.

### 2.2 Trzy stany głównego widoku
- **!isInitialized** → ekran „Ładowanie...” (spinner).
- **initError** → karta z komunikatem błędu i przyciskiem „Odśwież stronę”.
- **!isAuthenticated** → **LandingPage** + **AuthDialog** (rejestracja/logowanie).
- **isAuthenticated** → pełny layout aplikacji (header, nawigacja, treść wg `activeTab`).

### 2.3 Logowanie / rejestracja
- **AuthDialog** wywołuje `mockBackend.auth.register` lub `mockBackend.auth.login`.
- Po sukcesie: zapis tokena i `user_id` w `localStorage`, ustawienie `currentUserId` w mockBackend.
- **handleAuthSuccess**: `getCurrentUser()` → `setIsAuthenticated(true)`, `setUserProfile(user)`, ewentualnie `setIsTrainerMode(true)`.
- **handleLogout**: `mockBackend.auth.logout()`, czyszczenie stanu użytkownika i sfer, toast.

### 2.4 Źródło danych użytkownika
- **mockBackend** (`lib/mockBackend.ts`): w pamięci `db.users`, `db.sessions`; sesja w `localStorage`.
- Opcjonalnie **Supabase** – hook `useSupabaseState` i `lib/supabase`; gdy brak zmiennych `VITE_SUPABASE_*`, aplikacja działa na mocku.

---

## 3. Stan aplikacji i persystencja (useKV)

### 3.1 useKV (@github/spark)
- Stan klucz–wartość **trwały** (np. localStorage / Spark backend).
- Użycie: `const [value, setValue] = useKV<Type>('key', defaultValue)`.
- Wszystkie dane użytkownika (profil, sfery, wydarzenia, posty, rezerwacje, wyzwania, punkty, ustawienia itd.) są trzymane przez **useKV** w App.

### 3.2 Główne klucze useKV (wybór)
- `user-spheres`, `user-profile`, `joined-events`, `favorite-events`, `trainer-bookings`, `conversations`, `training-progress`, `trainer-reviews`, `is-trainer-mode`
- `social-posts`, `feed-filter`, `user-challenges`, `unlocked-achievements`, `following-users`, `friends-list`, `friend-requests`
- `user-points`, `leaderboard-period`, `activity-streak`, `longest-streak`, `total-active-days`, `weekly-activity`, `personal-goals`, `marketplace-purchases`
- `profile-photos`, `activity-badges`, `privacy-settings`, `weekly-stats`, `previous-week-stats`, `training-sessions`, `trainer-streams`
- wyzwania dzienne/tygodniowe/sezonowe, historia bonusów za streak itd.

### 3.3 Stan ulotny (useState)
- `activeTab`, `selectedSphere`, `showProfileDialog`, `showEventDialog`, `showBookingDialog`, `showMessaging`, `showCommandPalette`, `selectedEvent`, `selectedTrainer`, `showLiveSession`, `activeLiveSession`, `trainerStreams` (część), dialogi prawne, raportowanie, wyszukiwanie, filtry dystansu/poziomu/sortowania, `eventsListLoaded`, `trainersListLoaded` itd.

---

## 4. Nawigacja (zakładki)

### 4.1 Mechanizm
- Jedna zmienna: **activeTab** (string).
- **handleTabChange(tab)**:
  - W trybie trenera: tylko zakładki `trainer-*` lub powrót do `feed` przy wyborze „Strona główna”.
  - Dla `people` i `events`: jeśli brak wybranych sfer → toast + wymuszenie `activeTab = 'spheres'`.
  - Dla `people`/`events`: jeśli brak `selectedSphere` → ustawienie `selectedSphere` na pierwszą z listy.
  - Na końcu: `setActiveTab(tab)` i `window.scrollTo({ top: 0 })`.

### 4.2 Zakładki użytkownika (wybór)
- feed, recommendations, spheres, people, following, events, challenges, goals, achievements, leaderboard, trainers, progress, marketplace, library, settings, streams, platform-owner (VIP).

### 4.3 Zakładki trenera
- trainer-dashboard, trainer-sessions, trainer-bookings, trainer-clients, trainer-schedule, trainer-marketplace, trainer-reviews.

### 4.4 UI nawigacji
- **Desktop**: Tabs (np. QuickNav) w headerze lub w sidebarze z TabsTrigger.
- **Mobile**: **MobileNav** (Sheet z lewej) z listą przycisków; aktywna zakładka ma wizualne podświetlenie (pasek, variant).

Treść główna to jeden duży blok warunkowy: `activeTab === 'feed'` → feed, `activeTab === 'events'` → wydarzenia itd. **Brak routera URL** – odświeżenie strony przy obecnej implementacji może wrócić do domyślnego `activeTab` (feed), chyba że stan jest odtwarzany z useKV (activeTab nie jest w useKV).

---

## 5. Przepływ danych – przykłady

### 5.1 Dołączenie do wydarzenia
1. Użytkownik klika „Dołącz” na **EnhancedEventCard**.
2. Wywołanie **handleJoinEvent(event.id)** w App.
3. **setJoinedEvents** – dopisanie `eventId` do listy (useKV).
4. **setWeeklyStats** – zwiększenie `eventsJoined` i `eventsChange`.
5. **setUserProfile** – zwiększenie `energy` o 5 (cap 100).
6. **notificationSystem.notifyEventReminder** – przypomnienie o wydarzeniu.
7. **updateDailyActivity()** – aktualizacja aktywności.
8. **toast.success** z opcją „Szczegóły” (otwarcie EventDetails).
9. Listy wydarzeń używają `mockEvents` + `joinedEvents` (np. `hasJoined={joinedEvents?.includes(event.id)}`). Liczba uczestników w mocku (`event.attendees`) **nie** jest zwiększana w kodzie – to dane statyczne.

### 5.2 Tworzenie posta
1. **SocialFeed** / **CreatePost** → **handleCreatePost(content, sphereId, imageUrl)**.
2. Walidacja (min/max znaków).
3. **mockBackend.posts.create(...)** – zwraca nowy post.
4. **setPosts** – dopisanie na początek listy (useKV).
5. **setWeeklyStats** – zwiększenie `posts` i `postsChange`.
6. **setUserProfile** – +5 energii.
7. **updateDailyActivity()**.
8. Toast sukcesu.
9. Feed korzysta z **filteredPosts** (useMemo z `posts`/mockPosts, `feedFilter`, `selectedSpheres`).

### 5.3 Wybór sfer
1. Zakładka „Sfery” → lista **SphereCard** (SPHERES z `lib/data`).
2. Klik toggluje sferę w **selectedSpheres** (useKV); max 5.
3. **selectedSphere** (useState) – aktualna sfera do filtrów (Ludzie, Wydarzenia); często `selectedSpheres[0]` lub wybór z Select.
4. Zakładki „Ludzie” i „Wydarzenia” są zablokowane (toast + przekierowanie na Sfery), dopóki `selectedSpheres.length === 0`.

### 5.4 Rezerwacja u trenera
1. **TrainerCard** → „Zarezerwuj” → **handleBookTrainerSession(trainer.id)** → **setShowBookingDialog(true)**, **setSelectedTrainer(trainer)**.
2. **BookingDialog** – wybór sesji, termin itd.; zatwierdzenie wywołuje handler z App (np. dodanie rezerwacji do **bookings** przez useKV).
3. **MyBookings** pokazuje listę z `bookings` i sesjami (mockSessions + trainingSessions).

### 5.5 Tryb trenera
1. Przełącznik w headerze → **setIsTrainerMode(!current)** (useKV).
2. useEffect: gdy `isTrainerMode` i `activeTab` nie zaczyna się od `trainer-` → **setActiveTab('trainer-dashboard')**; gdy wyjście z trybu trenera i activeTab to trainer-* → **setActiveTab('feed')**.
3. W trybie trenera widoczne są: TrainerDashboard (lazy), TrainerSessionsManager, rezerwacje, harmonogram, transmisje, opinie itd.

---

## 6. Dane mockowe vs backend

### 6.1 Stałe mocki w App
- **mockUsers**, **mockEvents**, **mockTrainers**, **mockSessions**, **mockConversations**, **mockDigitalProducts**, **mockLiveStreams**, **mockPosts**, **mockAchievements**, **mockActivityBadges** itd. – zdefiniowane w App lub import z `lib/data`.
- Listy wydarzeń/trenerów/ludzi to te mocki **przefiltrowane** (np. po `sphereId`, `selectedSphere`).

### 6.2 mockBackend (lib/mockBackend.ts)
- **auth**: register, login, logout, getCurrentUser – sesja w localStorage i `db.sessions` / `db.users`.
- **posts.create** – dodaje post do `db.posts`, zwraca obiekt posta.
- Inne metody mogą uzupełniać np. konwersacje, rezerwacje – w zależności od implementacji.

### 6.3 Supabase
- **supabase.ts** / **supabaseClient.ts** – konfiguracja klienta.
- **useSupabaseState** – opcjonalna synchronizacja tabel z backendem z fallbackiem na useKV.
- Aplikacja **działa bez Supabase** (mock); z Supabase – gdy ustawione zmienne środowiskowe i kod korzysta z hooków/usług Supabase.

---

## 7. Efekty uboczne i automatyka

### 7.1 Wyzwania i cele
- **useEffect** na `joinedEvents`, `trainingProgress`, `followingUsers`, `activityStreak`, `posts` aktualizuje **current** w wyzwaniach i celach.
- Przy osiągnięciu celu/wyzwania: toast, ewentualnie aktualizacja energii/odznak (w zależności od implementacji).

### 7.2 Bonus za streak
- **useEffect** zależny od `activityStreak`: jeśli użytkownik ma odpowiednią serię dni i nie dostał dziś bonusu → dopisanie energii i punktów, zapis w **streakBonusHistory**, toast.

### 7.3 Powiadomienia
- **useNotifications()** – np. przypomnienia o wydarzeniach (notifyEventReminder).
- **notifications** (useKV) – lista powiadomień wyświetlana w **NotificationCenter**.

### 7.4 Skeletony ładowania
- Przy pierwszym wejściu na zakładki **Wydarzenia** i **Trenerzy**: przez ~400 ms pokazywane są **EventsListSkeleton** / **TrainersListSkeleton**, potem prawdziwe listy (stan `eventsListLoaded`, `trainersListLoaded`).
- Lazy **Marketplace** i **TrainerDashboard** mają fallback **MarketplaceSkeleton** i **TrainerDashboardSkeleton**.

---

## 8. UI i warstwy

### 8.1 Layout (zalogowany)
- Skip link „Przejdź do treści” (a11y).
- Header (sticky): MobileNav, logo StyleSphere, QuickActionsMenu, pasek wyszukiwania, powiadomienia, profil, theme toggle, wylogowanie.
- **main#main-content**: Breadcrumbs + zawartość wg **activeTab** (jeden wielki blok warunkowy).
- Footer (linki Regulamin/Polityka, rok, „Stworzone z sercem”).
- Overlay’e: LiveTrainingSession, TrainerLiveStreamView, MessagingPanel, dialogi (Auth, Event, Booking, Review, UserProfile, EventDetails, Legal, Report itd.), Command Palette.

### 8.2 Command Palette
- Skrót (np. Cmd/Ctrl+K) lub przycisk → **setShowCommandPalette(true)**.
- **CommandPalette**: wyszukiwanie, nawigacja do zakładek, tworzenie wydarzenia/postu.

### 8.3 Dostępność
- Skip link, **main** z `id="main-content"` i `tabIndex={-1}`, focus po skoku.
- Klasa **input-focus-glow** na polach (wyraźny focus).
- **prefers-reduced-motion** w CSS (skrócone animacje).

---

## 9. Podsumowanie

| Aspekt | Sposób działania |
|--------|-------------------|
| **Routing** | Brak React Routera; jedna zmienna `activeTab` w App. |
| **Autentykacja** | mockBackend (localStorage + mapa użytkowników); opcjonalnie Supabase. |
| **Persystencja** | useKV (Spark) dla profilu, sfer, postów, wydarzeń, rezerwacji, wyzwań, ustawień itd. |
| **Dane list** | Głównie mocki w App (mockEvents, mockTrainers, mockUsers…) + stan useKV (joinedEvents, posts, bookings…). |
| **Nawigacja** | handleTabChange + warunek sfer dla Ludzie/Wydarzenia; tryb trenera ogranicza zakładki do trainer-*. |
| **Komunikacja** | Handlery w App przekazywane w dół (props); stan podnoszony do App. |
| **Lazy loading** | Marketplace, TrainerDashboard, BadgeCollection przez React.lazy + Suspense i szkielety. |

Aplikacja jest **monolitycznym SPA** ze stanem i logiką skupioną w **App.tsx**, persystencją przez **useKV** oraz opcjonalnym backendem **Supabase** przy zachowaniu działania w trybie wyłącznie mockowym.
