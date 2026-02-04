# Co ulepszyć w StyleSphere

Krótka lista priorytetowych ulepszeń: od szybkich wygranych po większe zmiany.

---

## Szybkie wygrane (kod + UX)

### 1. **Zachowanie zakładki przy odświeżeniu**
- **Problem:** `activeTab` jest w `useState('feed')` – po F5 użytkownik zawsze wraca na Tablicę.
- **Ulepszenie:** Zapisywać `activeTab` w useKV (np. `'app-active-tab'`) i przy mount ustawiać `setActiveTab(savedTab)`.
- **Efekt:** Odświeżenie nie gubi kontekstu (Wydarzenia, Trenerzy, Sklep itd.).

### 2. **Aktualizacja licznika uczestników wydarzenia**
- **Problem:** Po `handleJoinEvent` lista `joinedEvents` rośnie, ale `mockEvents[].attendees` się nie zmienia – karty dalej pokazują starą liczbę.
- **Ulepszenie:** Przy dołączeniu zwiększać `attendees` w kopii wydarzenia (albo trzymać liczniki w stanie/useKV i mapować na listę wydarzeń).
- **Efekt:** „5/10 osób” zmienia się na „6/10 osób” po dołączeniu.

### 3. **Język (i18n)**
- **Problem:** `LanguageContext` i `lib/i18n` istnieją, ale w `main.tsx` nie ma `LanguageProvider` – teksty na stałe po polsku.
- **Ulepszenie:** Owinąć aplikację w `LanguageProvider` w `main.tsx` i w kluczowych komponentach używać `useLanguage().t('key')` zamiast na stałe wpisanych stringów (nawet jeśli na start tylko PL).
- **Efekt:** Gotowość do PL/EN i spójne miejsce na tłumaczenia.

### 4. **Breadcrumbs i URL (opcjonalnie)**
- **Problem:** Brak React Routera – brak adresów typu `/wydarzenia`, `/trenerzy`.
- **Ulepszenie (lekka):** `activeTab` w useKV (p. 1) + ewentualnie `history.replaceState` przy zmianie zakładki, np. `?tab=events`, i odczyt przy starcie.
- **Efekt:** Ładne linki do konkretnych widoków, możliwość „udostępnij link do Sklepu”.

### 5. **Walidacja formularzy**
- **Problem:** Część formularzy (np. wydarzenie, profil) może mieć walidację rozproszoną lub tylko po stronie UI.
- **Ulepszenie:** Spójne użycie `react-hook-form` + `zod` (już w projekcie) dla tworzenia wydarzenia, edycji profilu, rezerwacji – jedne schematy w `lib/validators.ts`.
- **Efekt:** Mniej błędów, czytelne komunikaty, mniej duplikacji logiki.

### 6. **Obsługa błędów z mockBackend**
- **Problem:** Wywołania `mockBackend.auth.*` / `posts.create` mogą rzucać lub zwracać `{ success: false }` – nie wszędzie jest toast lub komunikat.
- **Ulepszenie:** W każdym miejscu, gdzie wywołujesz mockBackend, obsłużyć `success: false` i błędy z `try/catch` – zawsze toast lub stan błędu w formularzu.
- **Efekt:** Użytkownik wie, dlaczego rejestracja/post/rezerwacja się nie udały.

---

## Architektura i utrzymanie

### 7. **Podział App.tsx**
- **Problem:** Jedno plik ~6100 linii – trudne utrzymanie i nawigacja.
- **Ulepszenie:** Wydzielić:
  - **Konteksty/hooki:** np. `useAppState()` (useKV + useState dla tabów/dialogów), `useAppActions()` (handleJoinEvent, handleCreatePost, …).
  - **Layout:** `AppLayout.tsx` (header, main, footer, skip link).
  - **Widoki:** np. `FeedView`, `EventsView`, `TrainersView` – każdy przyjmuje dane i handlery z props/kontekstu.
  - W `App.tsx` tylko: init, auth gate, provider + `<AppLayout><CurrentView /></AppLayout>`.
- **Efekt:** Łatwiejsze code review, testy i dodawanie nowych zakładek.

### 8. **Routing (długoterminowo)**
- **Problem:** Wszystko oparte o `activeTab` – brak prawdziwych URLi i deep linków.
- **Ulepszenie:** Wprowadzić React Router (np. `react-router-dom`): `/`, `/feed`, `/events`, `/trainers`, `/settings`, `/trainer/*` itd. Stan zakładki = ścieżka.
- **Efekt:** Lepsze UX (linki, wstecz), SEO jeśli kiedyś SSR/SSG.

### 9. **Warstwa danych**
- **Problem:** Mocki i handlery rozproszone w App; mieszanie „co jest w mocku” z „co w useKV”.
- **Ulepszenie:** Jeden moduł typu `dataLayer` lub `services`: funkcje `getEvents()`, `joinEvent(id)`, `createPost(...)`, które wewnętrznie wybierają mock vs Supabase i aktualizują stan/useKV. App tylko wywołuje `dataLayer.joinEvent(id)`.
- **Efekt:** Łatwa zamiana mock → API bez grzebania w całym App.

---

## Funkcje produktowe (z CZEGO_JESZCZE_BRAKUJE)

### 10. **Znajomi vs obserwowani**
- **Status:** Są `friends`, `friendRequests`, `FriendRequests`, `FriendsManagement`, ale flow zaproszeń/akceptacji może być niepełny.
- **Ulepszenie:** Doprecyzować: wysyłanie zaproszenia → lista „Oczekujące” → akceptacja/odrzucenie → lista „Znajomi”; ewentualnie „Prywatne wydarzenia tylko dla znajomych”.

### 11. **Kalendarz / planner treningów**
- **Status:** EventCalendar istnieje, brak pełnego planera.
- **Ulepszenie:** Widok „Mój tydzień”: zaplanowane sesje + wydarzenia w jednym kalendarzu; przypomnienia (np. powiadomienie dzień wcześniej).

### 12. **Odtwarzacz wideo (Marketplace)**
- **Status:** Zakupy i biblioteka są; brak odtwarzacza dla kursów wideo.
- **Ulepszenie:** Komponent `VideoPlayer` / `CourseViewer`: odtwarzanie z biblioteki, pauza, prędkość, ewentualnie zapis „ostatnio oglądane”.

### 13. **Płatności**
- **Status:** Zakupy mockowane.
- **Ulepszenie:** Integracja Stripe lub PayPal (checkout, subskrypcje dla trenerów, prowizje, wypłaty) – osobny dokument i kroki w CZEGO_JESZCZE_BRAKUJE.

### 14. **Stories (24h)**
- **Status:** Nie zaimplementowane.
- **Ulepszenie:** StoriesList/StoryViewer rozszerzyć o: upload zdjęcia/wideo, wygaśnięcie po 24h, widoczność (sfery/znajomi); albo odłożyć na później.

---

## Podsumowanie priorytetów

| Priorytet | Działanie | Wysiłek |
|-----------|-----------|---------|
| Wysoki | activeTab w useKV (odświeżenie) | Mały |
| Wysoki | Licznik uczestników po dołączeniu | Mały |
| Wysoki | Obsługa błędów mockBackend + toasty | Mały |
| Średni | LanguageProvider + t() w kluczowych miejscach | Średni |
| Średni | Podział App (hooki, layout, widoki) | Średni |
| Średni | Jeden data layer (mock/API) | Średni |
| Niższy | React Router + URL | Duży |
| Niższy | Płatności, VOD, Stories | Duży |

Zacznij od górnych wierszy – szybko poprawią spójność i UX bez wielkiego refaktoru.
