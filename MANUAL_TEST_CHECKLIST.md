# 🧪 Manual Testing Checklist - StyleSphere

## 📋 Status Testowania
**Data:** 2025-11-26  
**Tester:** _________  
**Środowisko:** Development (http://localhost:5000)  
**Przeglądarka:** _________  

---

## ✅ LANDING PAGE & AUTHENTICATION

### 1. Landing Page (Niezalogowany)
- [ ] Strona ładuje się bez błędów
- [ ] Logo StyleSphere widoczne
- [ ] Przycisk "Rozpocznij" działa
- [ ] Przycisk "Zaloguj się" działa
- [ ] Hero section wyświetla się poprawnie
- [ ] Feature cards widoczne
- [ ] Footer z linkami działa
- [ ] Theme toggle (dark/light) działa
- [ ] Animacje są płynne
- [ ] Responsywność na mobile

**Błędy:** ___________________________________________

---

### 2. Rejestracja
- [ ] Kliknięcie "Rozpocznij" otwiera dialog
- [ ] Wszystkie pola formularza widoczne:
  - [ ] Imię
  - [ ] Email
  - [ ] Hasło
  - [ ] Lokalizacja
- [ ] Walidacja email działa
- [ ] Walidacja hasła (min. długość)
- [ ] Wybór Sfer działa
- [ ] Przycisk "Dalej" aktywny po wypełnieniu
- [ ] Wybór poziomu (beginner/intermediate/advanced)
- [ ] Przycisk "Zarejestruj się" działa
- [ ] Po rejestracji przekierowanie do głównej aplikacji
- [ ] Welcome banner pojawia się

**Błędy:** ___________________________________________

---

### 3. Logowanie
- [ ] Kliknięcie "Zaloguj się" otwiera dialog
- [ ] Pola email i hasło widoczne
- [ ] Link "Nie pamiętasz hasła?" działa
- [ ] Przycisk "Zaloguj" działa
- [ ] Po zalogowaniu przekierowanie do dashboard
- [ ] Błędne dane pokazują error message
- [ ] Przycisk "Anuluj" zamyka dialog

**Błędy:** ___________________________________________

---

## ✅ GŁÓWNA APLIKACJA (Zalogowany użytkownik)

### 4. Navigation & Header
- [ ] Avatar użytkownika widoczny
- [ ] Kliknięcie avatar otwiera menu:
  - [ ] Profil
  - [ ] Ustawienia
  - [ ] Wyloguj
- [ ] Notification bell działa
- [ ] Licznik notyfikacji aktualizuje się
- [ ] Theme toggle działa
- [ ] Search bar (jeśli widoczny) działa
- [ ] Logo prowadzi do home
- [ ] Command palette (Ctrl+K / Cmd+K) działa

**Błędy:** ___________________________________________

---

### 5. Tabs Navigation
- [ ] Tab "Strona główna" działa
- [ ] Tab "Wydarzenia" działa
- [ ] Tab "Użytkownicy" działa
- [ ] Tab "Wyzwania" działa
- [ ] Tab "Treningi" działa (jeśli użytkownik = trener)
- [ ] Tab "Marketplace" działa
- [ ] Tab "Ustawienia" działa
- [ ] Active tab ma highlight
- [ ] Content się zmienia po kliknięciu

**Błędy:** ___________________________________________

---

### 6. Home Tab - Dashboard
- [ ] Welcome banner widoczny (dla nowych użytkowników)
- [ ] Profile card widoczny:
  - [ ] Avatar
  - [ ] Nazwa użytkownika
  - [ ] Lokalizacja
  - [ ] Energy level
  - [ ] Badges count
  - [ ] Przycisk "Edytuj profil"
- [ ] Activity Streak widget:
  - [ ] Obecna seria dni
  - [ ] Kalendarz aktywności
  - [ ] Animacje streak
- [ ] Active Challenges widget:
  - [ ] Lista aktywnych wyzwań
  - [ ] Progress bars
  - [ ] Kliknięcie przenosi do wyzwania
- [ ] Quick Actions:
  - [ ] Log Workout
  - [ ] Join Event
  - [ ] Start Challenge
  - [ ] Wszystkie przyciski działają
- [ ] Social Feed:
  - [ ] Aktywności znajomych widoczne
  - [ ] Like button działa
  - [ ] Comment button działa
  - [ ] Share button działa
- [ ] Activity Insights:
  - [ ] Wykresy aktywności
  - [ ] Statystyki tygodniowe
  - [ ] Goal progress

**Błędy:** ___________________________________________

---

### 7. Wydarzenia Tab
- [ ] Lista wydarzeń się ładuje
- [ ] Filter bar działa:
  - [ ] Filter by sphere
  - [ ] Filter by date
  - [ ] Filter by location
  - [ ] Search events
- [ ] Event cards wyświetlają:
  - [ ] Tytuł
  - [ ] Data i czas
  - [ ] Lokalizacja
  - [ ] Liczba uczestników
  - [ ] Organizator
  - [ ] Przycisk "Dołącz"
- [ ] Kliknięcie event card otwiera szczegóły
- [ ] Event Details dialog:
  - [ ] Pełny opis
  - [ ] Mapa (placeholder)
  - [ ] Lista uczestników
  - [ ] Przycisk "Dołącz/Opuść"
  - [ ] Share button
  - [ ] Report button
- [ ] Dołączanie do wydarzenia działa
- [ ] Opuszczanie wydarzenia działa
- [ ] Notyfikacja po dołączeniu/opuszczeniu
- [ ] Przycisk "Utwórz Wydarzenie" widoczny
- [ ] Dialog tworzenia wydarzenia:
  - [ ] Wszystkie pola formularza
  - [ ] Wybór sphere
  - [ ] Date picker
  - [ ] Przycisk "Utwórz" działa

**Błędy:** ___________________________________________

---

### 8. Użytkownicy Tab
- [ ] Lista użytkowników ładuje się
- [ ] Search bar działa
- [ ] Filter by sphere działa
- [ ] Filter by location działa
- [ ] User cards wyświetlają:
  - [ ] Avatar
  - [ ] Nazwa
  - [ ] Lokalizacja
  - [ ] Level
  - [ ] Spheres (ikony)
  - [ ] Przycisk "Obserwuj"
- [ ] Obserwowanie użytkownika działa
- [ ] Kliknięcie na user card otwiera profil
- [ ] User Profile Dialog:
  - [ ] Pełne info użytkownika
  - [ ] Activity feed
  - [ ] Badges
  - [ ] Stats
  - [ ] Przycisk "Wyślij wiadomość"
  - [ ] Przycisk "Zgłoś"
- [ ] Following list widoczny
- [ ] Suggested matches widget działa

**Błędy:** ___________________________________________

---

### 9. Wyzwania Tab
- [ ] Challenges Hub ładuje się
- [ ] Tabs: Wszystkie / Aktywne / Ukończone
- [ ] Filter by type działa:
  - [ ] Daily
  - [ ] Weekly
  - [ ] Seasonal
- [ ] Challenge cards wyświetlają:
  - [ ] Nazwa
  - [ ] Opis
  - [ ] Reward (XP, badges)
  - [ ] Difficulty
  - [ ] Deadline
  - [ ] Przycisk "Rozpocznij"
- [ ] Rozpoczynanie wyzwania działa
- [ ] Progress tracking działa
- [ ] Ukończenie wyzwania:
  - [ ] Achievement toast
  - [ ] Badge unlock animation
  - [ ] XP increment
- [ ] Leaderboard widoczny
- [ ] Personal goals manager:
  - [ ] Lista celów
  - [ ] Add goal działa
  - [ ] Edit goal działa
  - [ ] Complete goal działa
  - [ ] Delete goal działa

**Błędy:** ___________________________________________

---

### 10. Treningi Tab (Trainer Features)
**Tylko dla użytkowników-trenerów**

- [ ] Trainer Dashboard widoczny
- [ ] Stats cards:
  - [ ] Total clients
  - [ ] Active sessions
  - [ ] Reviews
  - [ ] Earnings
- [ ] Sessions Manager:
  - [ ] Lista sesji
  - [ ] Create session button
  - [ ] Edit session
  - [ ] Cancel session
  - [ ] Client details
- [ ] My Bookings (jako klient):
  - [ ] Lista zarezerwowanych sesji
  - [ ] Upcoming vs Past
  - [ ] Cancel booking
  - [ ] Review trainer after session
- [ ] Live Streaming:
  - [ ] Start stream button
  - [ ] Stream setup dialog
  - [ ] Stream controls (jeśli live)
  - [ ] Viewer count
  - [ ] Chat
- [ ] Commission Management:
  - [ ] Earnings overview
  - [ ] Transaction history
  - [ ] Payout requests
  - [ ] Charts

**Błędy:** ___________________________________________

---

### 11. Marketplace Tab
- [ ] Marketplace ładuje się
- [ ] Categories widoczne:
  - [ ] Training Plans
  - [ ] Nutrition Plans
  - [ ] Equipment
  - [ ] Services
- [ ] Product/Service cards:
  - [ ] Image
  - [ ] Title
  - [ ] Price
  - [ ] Rating
  - [ ] Seller info
  - [ ] Przycisk "Kup" / "Zobacz"
- [ ] Search i filters działają
- [ ] Sort by (price, rating) działa
- [ ] Product detail dialog:
  - [ ] Full description
  - [ ] Reviews
  - [ ] Seller profile
  - [ ] Purchase button
- [ ] Purchase flow działa
- [ ] My Library pokazuje zakupione

**Błędy:** ___________________________________________

---

### 12. Ustawienia Tab
- [ ] Settings page ładuje się
- [ ] Sidebar navigation:
  - [ ] Profil
  - [ ] Konto
  - [ ] Prywatność
  - [ ] Notyfikacje
  - [ ] Bezpieczeństwo
- [ ] Profile Settings:
  - [ ] Edycja zdjęcia profilowego
  - [ ] Upload photo działa
  - [ ] Crop/resize działa
  - [ ] Save changes działa
  - [ ] Edycja bio
  - [ ] Zmiana lokalizacji
  - [ ] Wybór sfer zainteresowań
- [ ] Account Settings:
  - [ ] Zmiana email
  - [ ] Zmiana hasła
  - [ ] Zmiana języka
  - [ ] Delete account (z potwierdzeniem)
- [ ] Privacy Settings:
  - [ ] Profile visibility (public/private/friends)
  - [ ] Activity visibility
  - [ ] Location sharing
  - [ ] Who can contact
- [ ] Notification Settings:
  - [ ] Email notifications toggle
  - [ ] Push notifications toggle
  - [ ] Notification preferences per type
- [ ] Security Settings:
  - [ ] Two-factor authentication
  - [ ] Active sessions
  - [ ] Login history
- [ ] Badge Collection:
  - [ ] Wszystkie odznaki widoczne
  - [ ] Locked vs Unlocked
  - [ ] Badge details on click
  - [ ] Progress bars

**Błędy:** ___________________________________________

---

## ✅ SOCIAL FEATURES

### 13. Notifications
- [ ] Notification bell pokazuje count
- [ ] Kliknięcie otwiera panel
- [ ] Lista notyfikacji:
  - [ ] New follower
  - [ ] Event invitation
  - [ ] Challenge completed
  - [ ] Message received
  - [ ] Booking confirmation
- [ ] Mark as read działa
- [ ] Clear all działa
- [ ] Kliknięcie notyfikacji przenosi do właściwego miejsca
- [ ] Real-time updates (jeśli zaimplementowane)

**Błędy:** ___________________________________________

---

### 14. Messaging (jeśli zaimplementowane)
- [ ] Message icon widoczny
- [ ] Unread count aktualizuje się
- [ ] Messaging panel otwiera się
- [ ] Lista konwersacji
- [ ] New message button
- [ ] Chat interface:
  - [ ] Message input
  - [ ] Send button
  - [ ] Messages display
  - [ ] Timestamps
  - [ ] Read receipts
- [ ] Send message działa
- [ ] Receive message (test z drugim użytkownikiem)
- [ ] Emoji picker (jeśli jest)
- [ ] File attachment (jeśli jest)

**Błędy:** ___________________________________________

---

### 15. Social Feed & Activity
- [ ] Social feed na home tab
- [ ] Activity cards pokazują:
  - [ ] User avatar i nazwa
  - [ ] Activity type (completed challenge, joined event, etc.)
  - [ ] Timestamp
  - [ ] Like count
  - [ ] Comment count
- [ ] Like button działa
- [ ] Like count aktualizuje się
- [ ] Comment button otwiera komentarze
- [ ] Add comment działa
- [ ] Comment wyświetla się
- [ ] Share button działa
- [ ] Share dialog z opcjami

**Błędy:** ___________________________________________

---

## ✅ GAMIFICATION & PROGRESS

### 16. Streaks & Progress
- [ ] Activity Streak widget:
  - [ ] Current streak pokazuje poprawną liczbę
  - [ ] Calendar view z zaznaczonymi dniami
  - [ ] Streak bonus info
  - [ ] Best streak stat
- [ ] Streak increments po aktywności
- [ ] Streak breaks po braku aktywności (test długoterminowy)
- [ ] Streak milestones (7, 14, 30 dni):
  - [ ] Achievement toast
  - [ ] Bonus XP
  - [ ] Badge unlock

**Błędy:** ___________________________________________

---

### 17. Achievements & Badges
- [ ] Achievement toast po spełnieniu warunków
- [ ] Animation jest smooth
- [ ] Badge Collection w settings:
  - [ ] Grid layout badges
  - [ ] Locked badges są szare
  - [ ] Progress bars na locked badges
  - [ ] Click shows details
- [ ] Badge categories:
  - [ ] Activity
  - [ ] Social
  - [ ] Challenge
  - [ ] Special
- [ ] Rare badges mają specjalne style

**Błędy:** ___________________________________________

---

### 18. Leaderboards
- [ ] Leaderboard widoczny w Challenges tab
- [ ] Tabs: Global / Friends / Sphere
- [ ] User ranking pokazuje:
  - [ ] Position
  - [ ] Avatar
  - [ ] Name
  - [ ] Points/Score
- [ ] Own position highlighted
- [ ] Pagination działa
- [ ] Updates w czasie rzeczywistym (jeśli zaimplementowane)
- [ ] Filter by time period (week, month, all-time)

**Błędy:** ___________________________________________

---

## ✅ TRAINER-SPECIFIC FEATURES

### 19. Trainer Profile
- [ ] Become Trainer flow:
  - [ ] Button widoczny dla non-trainerów
  - [ ] Application form
  - [ ] Submit działa
- [ ] Trainer Profile pokazuje:
  - [ ] Specializations
  - [ ] Certifications
  - [ ] Experience
  - [ ] Rating
  - [ ] Price range
  - [ ] Availability calendar
- [ ] Book Session button
- [ ] Booking Dialog:
  - [ ] Date picker
  - [ ] Time slots
  - [ ] Session type
  - [ ] Notes
  - [ ] Price calculation
  - [ ] Confirm booking
- [ ] Review system:
  - [ ] After session - review prompt
  - [ ] Star rating
  - [ ] Text review
  - [ ] Submit review

**Błędy:** ___________________________________________

---

### 20. Live Streaming (Trainer)
- [ ] Start Stream button w Trainer Dashboard
- [ ] Stream Setup Dialog:
  - [ ] Title
  - [ ] Description
  - [ ] Category/Sphere
  - [ ] Privacy (public/private/paid)
  - [ ] Start button
- [ ] Stream View (Trainer):
  - [ ] Camera preview
  - [ ] Viewer count
  - [ ] Chat panel
  - [ ] Controls (mute, camera toggle)
  - [ ] End stream
- [ ] Streams Browser (dla widzów):
  - [ ] Live streams list
  - [ ] Thumbnails
  - [ ] Viewer counts
  - [ ] Join stream button
- [ ] Stream View (Viewer):
  - [ ] Video player
  - [ ] Chat
  - [ ] Reactions (like, love, etc.)
  - [ ] Tip/Gift button (jeśli monetyzacja)

**Błędy:** ___________________________________________

---

## ✅ FORMS & VALIDATION

### 21. Form Validation
Test na różnych formularzach:

**Event Creation Form:**
- [ ] Empty fields pokazują error
- [ ] Invalid date pokazuje error
- [ ] Past date jest zablokowana
- [ ] Required fields są oznaczone
- [ ] Success message po submit

**Profile Edit Form:**
- [ ] Email validation
- [ ] Phone number validation (jeśli jest)
- [ ] URL validation (jeśli jest)
- [ ] Character limits działają
- [ ] Save pokazuje success

**Booking Form:**
- [ ] Date in past jest disabled
- [ ] Conflicting time slots są disabled
- [ ] Payment info validation
- [ ] Confirmation przed submit

**Challenge Creation (jeśli dostępne):**
- [ ] All fields validated
- [ ] Reward values are valid numbers
- [ ] End date > start date

**Błędy:** ___________________________________________

---

## ✅ UI/UX ELEMENTS

### 22. Dialogs & Modals
- [ ] Otwierają się smooth
- [ ] Overlay przyciemnia tło
- [ ] Click outside zamyka (jeśli enabled)
- [ ] ESC key zamyka
- [ ] X button działa
- [ ] Scrollowanie w długich modalach
- [ ] Mobile responsiveness

**Błędy:** ___________________________________________

---

### 23. Tooltips & Hints
- [ ] Hover na ikonach pokazuje tooltip
- [ ] Tooltip text jest czytelny
- [ ] Position nie wychodzi poza ekran
- [ ] Delay jest odpowiedni
- [ ] Hint messages w formularzach
- [ ] Help icons działają

**Błędy:** ___________________________________________

---

### 24. Loading States
- [ ] Skeleton screens podczas ładowania
- [ ] Spinner dla async actions
- [ ] Loading text jest informacyjny
- [ ] Disabled state na buttons podczas loading
- [ ] Error states są obsłużone
- [ ] Retry option przy błędach

**Błędy:** ___________________________________________

---

### 25. Animations & Transitions
- [ ] Page transitions są smooth
- [ ] Hover effects działają
- [ ] Button animations (ripple, scale)
- [ ] Card animations on scroll (jeśli jest)
- [ ] Achievement unlock animations
- [ ] Confetti effect (jeśli jest)
- [ ] Progress bar animations
- [ ] No janky animations
- [ ] 60fps performance

**Błędy:** ___________________________________________

---

## ✅ RESPONSIVE & MOBILE

### 26. Mobile Layout (< 768px)
- [ ] Navigation collapse do hamburger menu
- [ ] Mobile nav działa
- [ ] Wszystkie buttons są clickable (nie za małe)
- [ ] Text jest czytelny
- [ ] Images skalują się
- [ ] Forms są używalne
- [ ] Dialogs fit na ekranie
- [ ] Scroll działa poprawnie
- [ ] No horizontal scroll

**Błędy:** ___________________________________________

---

### 27. Tablet Layout (768px - 1024px)
- [ ] Layout dostosowuje się
- [ ] Sidebar poprawnie się zachowuje
- [ ] Grid layouts responsywne
- [ ] Touch targets odpowiedniej wielkości

**Błędy:** ___________________________________________

---

### 28. Desktop Layout (> 1024px)
- [ ] Full layout widoczny
- [ ] Sidebar zawsze widoczny (jeśli projekt)
- [ ] Multi-column layouts działają
- [ ] Hover states działają (nie na touch)

**Błędy:** ___________________________________________

---

## ✅ ACCESSIBILITY

### 29. Keyboard Navigation
- [ ] Tab order jest logiczny
- [ ] Focus indicators widoczne
- [ ] Enter/Space aktywuje buttons
- [ ] ESC zamyka dialogs
- [ ] Arrow keys w listach (jeśli applicable)
- [ ] Skip to content link (jeśli jest)

**Błędy:** ___________________________________________

---

### 30. Screen Reader
- [ ] Alt text na images
- [ ] ARIA labels na buttons
- [ ] Form labels są poprawne
- [ ] Error messages są ogłaszane
- [ ] Success messages są ogłaszane
- [ ] Semantic HTML (h1, h2, nav, main, etc.)

**Błędy:** ___________________________________________

---

### 31. Color Contrast
- [ ] Text jest czytelny (WCAG AA)
- [ ] Dark mode ma dobry contrast
- [ ] Links są wyróżnione
- [ ] Error states są widoczne
- [ ] Disabled states są rozpoznawalne

**Błędy:** ___________________________________________

---

## ✅ PERFORMANCE

### 32. Load Performance
- [ ] Initial load < 3s (4G)
- [ ] Images lazy load
- [ ] No FOUC (Flash of Unstyled Content)
- [ ] Fonts load properly (no FOIT)
- [ ] Large lists virtualized (jeśli applicable)

**Błędy:** ___________________________________________

---

### 33. Runtime Performance
- [ ] Scrolling jest smooth (60fps)
- [ ] Animations nie lagują
- [ ] Button clicks są instant
- [ ] Form inputs są responsive
- [ ] No memory leaks (długie użytkowanie)
- [ ] Search/filter jest fast

**Błędy:** ___________________________________________

---

## ✅ DATA & STATE

### 34. Data Persistence
- [ ] Dane po refresh strony pozostają
- [ ] LocalStorage działa
- [ ] Session state utrzymany
- [ ] Unsaved changes warning (jeśli applicable)
- [ ] Auto-save działa (jeśli jest)

**Błędy:** ___________________________________________

---

### 35. Data Sync
- [ ] Zmiany zapisują się na backend (jeśli połączony)
- [ ] Conflict resolution (jeśli multi-device)
- [ ] Offline mode działa (PWA)
- [ ] Sync po powrocie online

**Błędy:** ___________________________________________

---

## ✅ ERROR HANDLING

### 36. Error States
- [ ] Network error pokazuje message
- [ ] 404 pages mają fallback
- [ ] Form errors są czytelne
- [ ] Toast notifications dla errors
- [ ] Retry options dostępne
- [ ] Error boundaries nie crashują całej app

**Błędy:** ___________________________________________

---

### 37. Edge Cases
- [ ] Brak danych pokazuje empty state
- [ ] Very long names/text są truncated lub wrapped
- [ ] Special characters w input
- [ ] Emoji support
- [ ] Multiple rapid clicks nie powodują bugów

**Błędy:** ___________________________________________

---

## ✅ SECURITY

### 38. Security Checks
- [ ] Hasła są maskowane
- [ ] HTTPS (w production)
- [ ] XSS protection (input sanitization)
- [ ] CSRF tokens (jeśli applicable)
- [ ] Sensitive data nie są w URL
- [ ] Session timeout działa
- [ ] Logout czyści dane

**Błędy:** ___________________________________________

---

## ✅ BROWSER COMPATIBILITY

### 39. Cross-Browser Testing
Test w przeglądarkach:

**Chrome:**
- [ ] Wszystko działa
- [ ] Błędy: ___________

**Firefox:**
- [ ] Wszystko działa
- [ ] Błędy: ___________

**Safari:**
- [ ] Wszystko działa
- [ ] Błędy: ___________

**Edge:**
- [ ] Wszystko działa
- [ ] Błędy: ___________

**Mobile Safari (iOS):**
- [ ] Wszystko działa
- [ ] Błędy: ___________

**Mobile Chrome (Android):**
- [ ] Wszystko działa
- [ ] Błędy: ___________

---

## 📊 PODSUMOWANIE TESTÓW

### Statystyki
```
Total Tests:     ___ / 200+
Passed:          ___
Failed:          ___
Blocked:         ___
Not Tested:      ___

Pass Rate:       ____%
```

### Critical Bugs (P0)
1. ___________________________________________
2. ___________________________________________
3. ___________________________________________

### High Priority Bugs (P1)
1. ___________________________________________
2. ___________________________________________
3. ___________________________________________

### Medium Priority Bugs (P2)
1. ___________________________________________
2. ___________________________________________

### Low Priority / Enhancements
1. ___________________________________________
2. ___________________________________________

---

## 🚀 REKOMENDACJE

### Must Fix Before Release:
- [ ] ___________________________________________
- [ ] ___________________________________________
- [ ] ___________________________________________

### Should Fix Soon:
- [ ] ___________________________________________
- [ ] ___________________________________________

### Nice to Have:
- [ ] ___________________________________________
- [ ] ___________________________________________

---

## ✅ SIGN-OFF

**Tester:** _________________________  
**Data:** ___________________________  
**Status:** ⬜ PASS / ⬜ FAIL / ⬜ PASS WITH ISSUES  

**Komentarze:**
_________________________________________________
_________________________________________________
_________________________________________________

---

**Następne kroki:**
1. Fix critical bugs
2. Retest failed scenarios
3. Deploy to staging
4. Final QA round
5. Production release ✅
