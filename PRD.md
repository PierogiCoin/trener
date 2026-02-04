# StyleSphere - PRD (Product Requirements Document)

Platforma społecznościowa łącząca ludzi o wspólnych pasjach i stylach życia, z naciskiem na aktywność fizyczną i rozwój osobisty. Aplikacja rozpoczyna się od efektownej strony powitalnej prezentującej wszystkie możliwości platformy.

**Experience Qualities**:
1. **Energetyczna** - Dynamiczne animacje i gradientowe kolory motywują do działania i aktywności
2. **Społecznościowa** - Łatwe nawiązywanie relacji, komunikacja i organizacja wydarzeń lokalnych
3. **Gamifikowana** - System punktów, odznak i wyzwań zwiększa zaangażowanie i buduje nawyki

**Complexity Level**: Complex Application (advanced functionality, accounts)
- Pełna platforma społecznościowa z wieloma modułami
- System użytkowników, trenerów, wydarzeń, wyzwań, rankingów
- Marketplace z produktami cyfrowymi i transmisjami live
- Zaawansowana personalizacja i rekomendacje
- Efektowna strona powitalna z animacjami i szczegółowym opisem funkcji

## Essential Features

### 0. Strona Powitalna (Landing Page)
- **Functionality**: Elegancka, animowana strona prezentująca platformę niezalogowanym użytkownikom
- **Purpose**: Zachęcenie do rejestracji poprzez prezentację możliwości i korzyści
- **Trigger**: Wejście na stronę bez zalogowania
- **Progression**: Hero section → Statystyki → Funkcje → Opinie → Korzyści → Call to action
- **Success criteria**: Użytkownik rozumie wartość platformy i klika "Rozpocznij przygodę"
- **Features**:
  - Hero section z animowanym logo i głównym CTA
  - Sekcja statystyk (10,000+ użytkowników, 500+ wydarzeń, 200+ trenerów)
  - 8 kart funkcji z ikonami i opisami
  - Sekcja opinii użytkowników (testimonials)
  - Wizualizacja korzyści z checklistami
  - Końcowy CTA z gradientowym tłem
  - Płynne animacje scroll reveal
  - Responsywny design

### 1. System Profili Użytkowników
- **Functionality**: Tworzenie i edycja profilu z podstawowymi danymi (imię, lokalizacja, poziom)
- **Purpose**: Identyfikacja użytkownika i matchmaking po lokalizacji i zaawansowaniu
- **Trigger**: Kliknięcie przycisku "Utwórz profil" przy pierwszym uruchomieniu
- **Progression**: Formularz → Wypełnienie danych → Zapis → Przekierowanie do wyboru sfer
- **Success criteria**: Profil zapisany w useKV, wyświetlany w nagłówku i sidebara

### 2. System Sfer (Hobby Categories)
- **Functionality**: Wybór maksymalnie 5 sfer zainteresowań (kolarstwo, bieganie, joga, wspinaczka, itp.)
- **Purpose**: Filtrowanie treści, użytkowników i wydarzeń po wspólnych zainteresowaniach
- **Trigger**: Przejście do zakładki "Sfery" lub onboarding po utworzeniu profilu
- **Progression**: Lista sfer → Kliknięcie sfery (toggle) → Wizualna konfirmacja → Odblokowanie zakładek Ludzie/Wydarzenia
- **Success criteria**: Wybrane sfery zapisane w useKV, widoczne jako badges, odblokowują powiązane funkcje

### 3. Tablica Społecznościowa (Social Feed)
- **Functionality**: Tworzenie postów, komentowanie, reagowanie, filtrowanie po sferach/obserwowanych
- **Purpose**: Budowanie społeczności, dzielenie się osiągnięciami, komunikacja
- **Trigger**: Zakładka "Tablica" (domyślna po zalogowaniu)
- **Progression**: Pole tekstowe → Napisanie posta → Publikacja → Post na liście → Reakcje/komentarze innych
- **Success criteria**: Posty persystują w useKV, wyświetlają się w czasie rzeczywistym, naliczają energię profilu

### 4. Wydarzenia Lokalne
- **Functionality**: Przeglądanie, tworzenie i dołączanie do lokalnych wydarzeń w wybranej sferze
- **Purpose**: Organizacja spotkań offline, budowanie lokalnej społeczności
- **Trigger**: Zakładka "Wydarzenia" (wymaga wybrania sfer)
- **Progression**: Lista wydarzeń → Filtrowanie po sferze → Kliknięcie "Dołącz" → Dodanie do "Moje wydarzenia" → Zwiększenie licznika uczestników
- **Success criteria**: Wydarzenia zapisane w useKV, licznik uczestników aktualizowany, energia profilu +5

### 5. Matchmaking i Rekomendacje
- **Functionality**: Inteligentne sugerowanie użytkowników, wydarzeń i wyzwań na podstawie profilu
- **Purpose**: Ułatwienie odkrywania wartościowych treści i nawiązywania relacji
- **Trigger**: Zakładka "Rekomendacje" lub widgety na stronie głównej
- **Progression**: Algorytm analizuje profil → Generuje sugestie → Wyświetla karty → Użytkownik podejmuje akcję
- **Success criteria**: Trafne rekomendacje (te same sfery, podobny poziom, bliska lokalizacja)

### 6. System Wyzwań (Challenges)
- **Functionality**: Rozpoczynanie wyzwań, śledzenie postępu, odbieranie nagród
- **Purpose**: Motywacja do regularnej aktywności i eksploracji platformy
- **Trigger**: Zakładka "Wyzwania" lub widget z sugestiami
- **Progression**: Lista wyzwań → Start wyzwania → Automatyczne śledzenie postępu → Ukończenie → Odbiór nagrody (energia/odznaki)
- **Success criteria**: Postęp wyzwań aktualizowany automatycznie, nagrody przyznawane po ukończeniu

### 7. System Celów Osobistych
- **Functionality**: Tworzenie własnych celów treningowych/aktywności z określonym targetem
- **Purpose**: Personalizacja motywacji i trackowanie indywidualnych postępów
- **Trigger**: Zakładka "Cele" lub przycisk "Ustaw cel"
- **Progression**: Formularz nowego celu → Określenie typu i targetu → Zapis → Automatyczne śledzenie → Powiadomienie o ukończeniu
- **Success criteria**: Cele persystują, postęp aktualizuje się z akcjami użytkownika

### 8. System Trenerów i Sesji Treningowych
- **Functionality**: Przeglądanie trenerów, rezerwacja sesji indywidualnych/grupowych, dołączanie do sesji live
- **Purpose**: Profesjonalne wsparcie w rozwoju umiejętności
- **Trigger**: Zakładka "Trenerzy"
- **Progression**: Lista trenerów → Profil trenera → Rezerwacja sesji → Potwierdzenie → Sesja w "Moje rezerwacje"
- **Success criteria**: Rezerwacje zapisane, trener otrzymuje powiadomienie, możliwość join do live session

### 9. Tryb Trenera (Trainer Mode)
- **Functionality**: Panel dla trenerów do zarządzania sesjami, rezerwacjami, klientami
- **Purpose**: Umożliwienie trenerom prowadzenia biznesu na platformie
- **Trigger**: Przełącznik "Tryb trenera" w nagłówku
- **Progression**: Toggle → Zmiana UI → Panel trenera → Tworzenie sesji → Zarządzanie rezerwacjami → Start transmisji live
- **Success criteria**: Tylko trenerzy mogą tworzyć sesje i transmisje, panel dostępny po przełączeniu

### 10. Transmisje Live (tylko dla trenerów)
- **Functionality**: Prowadzenie live training sessions z czatem, listą uczestników, ćwiczeniami
- **Purpose**: Zdalne prowadzenie zajęć grupowych w czasie rzeczywistym
- **Trigger**: Przycisk "Start transmisji" przy sesji treningowej (tylko tryb trenera)
- **Progression**: Wybór sesji → Konfiguracja (chat, nagrywanie) → Start → Live view z czatem → Lista uczestników → Zakończenie
- **Success criteria**: Stream widoczny dla uczestników, chat działa real-time, licznik widzów aktualizowany

### 11. Marketplace (Produkty Cyfrowe)
- **Functionality**: Przeglądanie i zakup e-booków, kursów wideo, planów treningowych
- **Purpose**: Monetyzacja dla trenerów, dostęp do materiałów edukacyjnych dla użytkowników
- **Trigger**: Zakładka "Sklep"
- **Progression**: Lista produktów → Filtrowanie → Szczegóły produktu → Zakup → Dodanie do biblioteki
- **Success criteria**: Zakupy zapisane w useKV, produkty dostępne w zakładce "Biblioteka"

### 12. Biblioteka (Moja Biblioteka)
- **Functionality**: Dostęp do zakupionych produktów i nagrań ze streamów
- **Purpose**: Centralne miejsce na zakupioną treść
- **Trigger**: Zakładka "Biblioteka"
- **Progression**: Lista zakupionych → Kliknięcie → Pobieranie/odtwarzanie
- **Success criteria**: Wszystkie zakupy widoczne, możliwość pobrania/odtworzenia

### 13. System Rankingów (Leaderboard)
- **Functionality**: Ranking użytkowników według punktów, możliwość filtrowania po okresie
- **Purpose**: Motywacja przez konkurencję społecznościową
- **Trigger**: Zakładka "Ranking"
- **Progression**: Wyświetlenie rankingu → Filtr (tydzień/miesiąc/wszystko) → Pozycja użytkownika podświetlona
- **Success criteria**: Ranking sortowany po punktach, pozycja użytkownika widoczna

### 14. System Osiągnięć (Achievements)
- **Functionality**: Galeria odznak z postępem, odblokowane/zablokowane
- **Purpose**: Długoterminowa motywacja i prestiż
- **Trigger**: Zakładka "Osiągnięcia"
- **Progression**: Lista wszystkich → Wizualizacja postępu → Odblokowanie przez akcje → Toast notification
- **Success criteria**: Osiągnięcia odblokowują się automatycznie, widoczne w profilu

### 15. Messaging i Komunikacja
- **Functionality**: Wiadomości prywatne między użytkownikami
- **Purpose**: Bezpośrednia komunikacja, organizacja wspólnych aktywności
- **Trigger**: Przycisk "Wiadomości" w nagłówku lub na karcie użytkownika
- **Progression**: Lista konwersacji → Wybór rozmówcy → Napisanie wiadomości → Wysłanie → Powiadomienie
- **Success criteria**: Wiadomości persystują, licznik nieprzeczytanych, real-time update

### 16. Command Palette (Wyszukiwarka)
- **Functionality**: Globalne wyszukiwanie użytkowników, wydarzeń, trenerów, postów
- **Purpose**: Szybki dostęp do dowolnej treści
- **Trigger**: Cmd/Ctrl + K lub przycisk wyszukiwania
- **Progression**: Otworzenie → Wpisanie frazy → Lista wyników → Wybór → Nawigacja
- **Success criteria**: Szybkie wyszukiwanie (< 100ms), trafne wyniki, keyboard navigation

### 17. Obserwowani (Following)
- **Functionality**: Obserwowanie innych użytkowników, lista obserwowanych
- **Purpose**: Budowanie sieci kontaktów, filtrowanie feedu
- **Trigger**: Przycisk "Obserwuj" na profilu użytkownika lub zakładka "Obserwowani"
- **Progression**: Kliknięcie "Obserwuj" → Dodanie do listy → Możliwość filtrowania feedu → Unfollow
- **Success criteria**: Lista obserwowanych persystuje, feed można filtrować po obserwowanych

## Edge Case Handling

- **Brak profilu** - Wyświetlenie ekranu onboardingu z zachętą do utworzenia profilu
- **Brak wybranych sfer** - Zablokowanie zakładek "Ludzie" i "Wydarzenia" z tooltipem informującym
- **Puste listy** - EmptyState component z sugestią akcji (np. "Brak postów - napisz pierwszy!")
- **Maksymalna liczba sfer** - Toast error przy próbie wyboru 6. sfery
- **Duplikaty akcji** - Sprawdzanie czy użytkownik już dołączył/obserwuje przed wykonaniem akcji
- **Błędy zapisu** - Try-catch z toast error notification i rollback stanu
- **Brak internetu** - Dane cached w useKV działają offline, sync po powrocie połączenia
- **Długie loadowanie** - Loading skeletons podczas inicjalizacji
- **Puste pola formularzy** - Walidacja z komunikatami błędów przed zapisem

## Design Direction

Design powinien być **energetyczny, nowoczesny i motywujący** - wykorzystanie żywych gradientów (fiolet → niebieski → pomarańczowy), płynnych animacji i efektów glassmorphic. Interface **średnio bogaty** z balansem między funkcjonalnością a estetyką - widgety, karty, stats, ale bez przesytu.

## Color Selection

**Triadic** (trzy równomiernie rozmieszczone kolory): Fioletowy (brand/energia), Niebieski (spokój/profesjonalizm), Pomarańczowy (akcja/osiągnięcia)

- **Primary Color**: oklch(0.55 0.22 290) - Głęboki fiolet komunikujący energię, pasję i transformację
- **Secondary Colors**: oklch(0.60 0.15 200) - Spokojny niebieski dla równowagi i zaufania
- **Accent Color**: oklch(0.70 0.20 50) - Ciepły pomarańczowy dla akcji, motywacji i osiągnięć

**Foreground/Background Pairings**:
- Background (Light Gray oklch(0.98 0 0)): Foreground oklch(0.20 0 0) - Ratio 17.8:1 ✓
- Card (White oklch(1 0 0)): Foreground oklch(0.20 0 0) - Ratio 20.4:1 ✓
- Primary (Violet oklch(0.55 0.22 290)): White text oklch(1 0 0) - Ratio 5.2:1 ✓
- Secondary (Blue oklch(0.60 0.15 200)): White text oklch(1 0 0) - Ratio 6.8:1 ✓
- Accent (Orange oklch(0.70 0.20 50)): Dark text oklch(0.20 0 0) - Ratio 9.1:1 ✓
- Muted (Light Gray oklch(0.95 0 0)): Muted foreground oklch(0.45 0 0) - Ratio 6.3:1 ✓

## Font Selection

**Inter** - nowoczesny, czytelny sans-serif idealny do UI z doskonałą czytelnością w różnych rozmiarach. Charakteryzuje się dużą wysokością x (czytelność na małych ekranach) i profesjonalnym, tech-forward wyglądem.

- **Typographic Hierarchy**:
  - H1 (Page Headers): Inter Bold / 40-64px / tight letter-spacing -0.025em / line-height 1.1
  - H2 (Section Titles): Inter Semibold / 28-36px / letter-spacing -0.02em / line-height 1.2
  - H3 (Card Titles): Inter Semibold / 22-28px / letter-spacing -0.015em / line-height 1.3
  - H4 (Widget Titles): Inter Semibold / 18-22px / line-height 1.4
  - Body (Regular Text): Inter Regular / 15-16px / line-height 1.6
  - Small (Captions/Labels): Inter Regular / 14px / line-height 1.5

## Animations

**Subtelne funkcjonalne** z momentami zachwytu - animacje służą orientacji użytkownika i wzmacniają feedback, nie odwracają uwagi. Balance: 80% subtle utility, 20% delight moments.

- **Purposeful Meaning**: Motion komunikuje energię i dynamizm platformy - gradient shifts, floating elements, smooth transitions między stanami
- **Hierarchy of Movement**: 
  - Priorytet 1: Interactive feedback (hover, click) - 100-200ms
  - Priorytet 2: State changes (tabs, dialogs) - 200-300ms
  - Priorytet 3: Page transitions - 300-500ms
  - Priorytet 4: Delight (achievement unlocks) - 500-800ms

## Component Selection

- **Components**: 
  - Card (glassmorphic dla widgetów, elevated dla głównej treści)
  - Button (variant: default/outline/ghost, sizes z ripple effect)
  - Dialog (dla profilu, wydarzeń, rezerwacji)
  - Tabs (nawigacja mobile i desktop)
  - Badge (sfery, statusy, liczniki)
  - Progress (cele, osiągnięcia, seria)
  - Avatar (użytkownicy, trenerzy)
  - Select/Input (formularze z focus states)
  - Tooltip (podpowiedzi, locked features)
  - Separator (wizualne podziały sekcji)
  - ScrollArea (długie listy)

- **Customizations**: 
  - SphereCard - custom component z hover animations i glow effect
  - UserCard/TrainerCard - custom z distance badge i energy indicator
  - EventCard - enhanced z favorite/share actions
  - ProfileCard - gradient background z energy ring
  - ActivityStreak - custom z daily indicators i flame animation
  - LiveStreamView - fullscreen custom component z chat overlay

- **States**: 
  - Buttons: default, hover (+scale 1.05), active (scale 0.95), disabled (opacity 0.5), loading (spinner)
  - Inputs: default, focus (ring-2 ring-primary), error (ring-destructive), success (ring-accent)
  - Cards: default, hover (lift -4px, shadow increase), active/selected (border-primary)

- **Icon Selection**: 
  - @phosphor-icons/react (duotone weight dla visual richness)
  - Sparkle - energia, magia, achievements
  - Users - społeczność, matching
  - CalendarPlus - wydarzenia
  - Barbell - trening, sesje
  - Trophy - osiągnięcia, ranking
  - Target - cele, wyzwania
  - VideoCamera - transmisje
  - ChatCircleDots - wiadomości

- **Spacing**: 
  - Consistent scale: 4px base unit
  - Card padding: p-6 (24px)
  - Section gaps: gap-6 lg:gap-8 (24-32px)
  - Component gaps: gap-4 (16px)
  - Button padding: px-4 py-2 (size default)
  - Container max-width: max-w-7xl

- **Mobile**: 
  - Mobile-first approach
  - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
  - Bottom nav bar (MobileNav) < lg
  - Sidebar hidden < lg, replaced with tabs
  - Stack grids vertically on mobile
  - Touch-friendly targets (min 44x44px)
  - Swipe gestures dla tabs i cards
  - Collapsible sections dla długich treści
  - Floating action buttons dla kluczowych akcji
