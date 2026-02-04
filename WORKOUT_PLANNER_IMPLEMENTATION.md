# Rozszerzone funkcje treningowe - Workout Planner

## ✅ Zaimplementowane funkcje

### A. Workout Planner/Calendar ✅

#### 1. Kalendarz z zaplanowanymi treningami ✅
- **Widok miesięczny** (`WorkoutPlanner.tsx`)
  - Pełny kalendarz miesiąca z wizualizacją wszystkich treningów
  - Różne kolory dla różnych typów treningów (siłowy, kardio, rozciąganie, sport)
  - Oznaczenie ukończonych treningów
  - Kliknięcie w dzień wyświetla szczegóły treningów

- **Widok tygodniowy** (`WorkoutWeekView.tsx`)
  - Szczegółowy widok tygodnia z godzinami treningów
  - Łatwa nawigacja między tygodniami
  - Wizualna indykacja przeszłych i przyszłych treningów
  - Podgląd treningów z lokalizacjami

#### 2. Powtarzalne sesje treningowe ✅
- **Różne częstotliwości:**
  - Codziennie (z możliwością ustawienia interwału)
  - Co tydzień (wybór konkretnych dni tygodnia)
  - Co miesiąc (wybór dnia miesiąca)
  
- **Zaawansowane opcje:**
  - Ustawienie daty zakończenia cyklu
  - Limit liczby powtórzeń
  - Interwał między powtórzeniami (np. co 2 tygodnie)

- **System recurrence:**
  - Automatyczne generowanie treningów na podstawie wzorca
  - Podgląd wszystkich nadchodzących instancji
  - Możliwość edycji pojedynczej instancji lub całej serii

#### 3. Przypomnienia push ✅
- **System notyfikacji** (`workoutNotifications.ts`)
  - Natywne powiadomienia przeglądarki
  - Prośba o zgodę użytkownika na powiadomienia
  - Monitoring nadchodzących treningów

- **Konfiguracja przypomnień:**
  - 15 minut przed treningiem
  - 30 minut przed (domyślnie)
  - 1 godzina przed
  - 2 godziny przed
  - 1 dzień przed

- **Toast notifications:**
  - Powiadomienia w aplikacji (Sonner)
  - Fallback gdy przeglądarkaNotifications nie są dostępne
  - Pokazywanie szczegółów treningu w powiadomieniu

#### 4. Integracja z kalendarzem Google ✅
- **Export do Google Calendar:**
  - Generowanie linku do dodania pojedynczego wydarzenia
  - Automatyczne ustawienie daty, czasu i lokalizacji
  - Obsługa treningów cyklicznych (RRULE)
  - Transfer wszystkich szczegółów treningu

- **Funkcje:**
  - Bezpośrednie otwarcie Google Calendar z wypełnionym formularzem
  - Możliwość eksportu wielu treningów na raz

#### 5. Export do iCal ✅
- **Pełna obsługa formatu iCal:**
  - Generowanie pliku .ics zgodnego ze standardem RFC 5545
  - Obsługa wszystkich pól treningu
  - Reguły cyklicznych wydarzeń (RRULE)
  - Przypomnienia (VALARM)

- **Eksportowane informacje:**
  - Tytuł, opis, lokalizacja
  - Data i czas rozpoczęcia/zakończenia
  - Status treningu
  - Reguły powtarzania
  - Alarmy/przypomnienia

- **Kompatybilność:**
  - Apple Calendar
  - Outlook
  - Thunderbird
  - Wszystkie aplikacje obsługujące iCal

---

## 📁 Struktura plików

### Komponenty
```
src/components/
├── WorkoutPlanner.tsx         # Główny komponent planera z kalendarzem miesięcznym
├── WorkoutWeekView.tsx        # Widok tygodniowy kalendarza
└── WorkoutPlannerPage.tsx     # Strona główna planera ze statystykami
```

### Biblioteki pomocnicze
```
src/lib/
└── workoutNotifications.ts    # System powiadomień i eksportu
```

### Typy
```
src/types/index.ts
├── WorkoutSession            # Typ pojedynczej sesji treningowej
├── RecurringPattern         # Wzorzec powtarzalności
├── WorkoutExercise          # Ćwiczenie w treningu
└── WorkoutStats             # Statystyki treningu
```

---

## 🎨 Funkcje UI/UX

### Kalendarz miesięczny
- **Intuicyjny interfejs:**
  - Kolorowe oznaczenia typów treningów
  - Mini podgląd godziny treningu na każdym dniu
  - Wskaźnik ukończonych treningów (zielony)
  - Podświetlenie dzisiejszej daty

- **Interaktywność:**
  - Kliknięcie w dzień otwiera szczegóły
  - Nawigacja strzałkami między miesiącami
  - Lista nadchodzących treningów pod kalendarzem

### Widok tygodniowy
- **Szczegółowy przegląd:**
  - 7 kolumn dla każdego dnia tygodnia
  - Wszystkie treningi danego dnia z godzinami
  - Kolorowe oznaczenia typu treningu
  - Lokalizacja dla każdego treningu

- **Nawigacja:**
  - Przycisk "Dziś" do szybkiego powrotu
  - Strzałki do przemieszczania się między tygodniami
  - Zakres dat tygodnia w nagłówku

### Formularz dodawania treningu
- **Podstawowe informacje:**
  - Tytuł i typ treningu
  - Data i godzina
  - Czas trwania (5-300 minut)
  - Lokalizacja (opcjonalna)
  - Notatki (opcjonalne)

- **Przypomnienia:**
  - Toggle włączania/wyłączania
  - Wybór czasu przypomnienia
  - Wizualna indykacja aktywnych przypomnień

- **Treningi cykliczne:**
  - Toggle włączania powtarzalności
  - Wybór częstotliwości (dziennie/tydzień/miesiąc)
  - Selektor dni tygodnia (dla treningów tygodniowych)
  - Data zakończenia lub liczba powtórzeń
  - Podgląd wygenerowanego wzorca

### Szczegóły sesji
- **Informacje:**
  - Typ i czas trwania
  - Lokalizacja z ikoną
  - Notatki użytkownika
  - Status przypomnienia
  - Informacje o cykliczności

- **Akcje:**
  - Oznacz jako ukończony
  - Duplikuj trening
  - Usuń trening
  - Edycja (w planach)

### Statystyki
- **Karty podsumowania:**
  - Wszystkie treningi
  - Ukończone treningi
  - Nadchodzące treningi
  - Treningi cykliczne

- **Następny trening:**
  - Wyróżniona karta z najbliższym treningiem
  - Szybka akcja "Oznacz jako ukończony"
  - Wszystkie szczegóły widoczne od razu

---

## 🔧 Techniczne szczegóły

### Obsługa treningów cyklicznych
```typescript
// Sprawdzanie czy trening występuje danego dnia
if (session.isRecurring && session.recurringPattern) {
  const sessionDate = new Date(session.date)
  const targetDate = new Date(dateStr)
  
  // Sprawdź czy nie przed startem
  if (targetDate < sessionDate) return false
  
  // Sprawdź datę końca
  if (pattern.endDate && targetDate > new Date(pattern.endDate)) {
    return false
  }
  
  // Sprawdź wzorzec
  if (pattern.frequency === 'weekly') {
    return pattern.daysOfWeek?.includes(targetDate.getDay())
  }
}
```

### System przypomnień
```typescript
// Monitoring nadchodzących treningów co minutę
setInterval(() => {
  sessions.forEach(session => {
    const minutesUntil = calculateMinutes(session)
    
    if (minutesUntil <= session.reminderMinutes) {
      sendNotification(session)
    }
  })
}, 60000)
```

### Generowanie iCal
```typescript
// Format RFC 5545
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//StyleSphere//Workout Planner//EN
BEGIN:VEVENT
UID:ws-123@stylesphere.app
DTSTART:20240520T180000Z
DTEND:20240520T191500Z
SUMMARY:Trening siłowy - Nogi
RRULE:FREQ=WEEKLY;BYDAY=MO,TH;UNTIL=20241231
BEGIN:VALARM
TRIGGER:-PT30M
END:VALARM
END:VEVENT
END:VCALENDAR
```

---

## 📊 Dane seed

Aplikacja zawiera 5 przykładowych treningów:

1. **Trening siłowy - Nogi**
   - Poniedziałki i czwartki, 18:00
   - 75 minut w Fitness Club Energy
   - Cykliczny do końca roku

2. **Bieg interwałowy**
   - Wtorki i piątki, 06:30
   - 45 minut w Parku Jordana
   - Treningi kardio

3. **Yoga i rozciąganie**
   - Niedziele i środy, 09:00
   - 60 minut w Studio Wellness
   - Regeneracja i elastyczność

4. **Trening górnej części ciała**
   - Środy i soboty, 17:30
   - 60 minut w Fitness Club Energy
   - Wyciskanie, wiosłowanie, ramiona

5. **Mecz koszykówki**
   - Czwartki, 19:00
   - 90 minut w Hali sportowej AGH
   - Treningi sportowe

---

## 🎯 Użycie

### Dodawanie treningu
1. Kliknij "Dodaj trening"
2. Wypełnij formularz
3. (Opcjonalnie) Ustaw jako cykliczny
4. (Opcjonalnie) Włącz przypomnienia
5. Kliknij "Dodaj trening"

### Włączanie powiadomień
1. Kliknij "Włącz powiadomienia" w nagłówku
2. Potwierdź w przeglądarce
3. System będzie automatycznie wysyłać przypomnienia

### Eksport do kalendarza
1. Kliknij "Eksport" w planerze
2. Wybierz:
   - Google Calendar (otwiera nowe okno)
   - iCal (pobiera plik .ics)
3. Zaimportuj do swojej aplikacji kalendarzowej

### Zarządzanie treningami
- **Duplikuj:** Skopiuj trening na następny dzień
- **Usuń:** Usuń pojedynczy trening
- **Oznacz jako ukończony:** Śledź postęp

---

## 🔮 Możliwe rozszerzenia (nie zaimplementowane)

### Szablony treningów
- Zapisywanie ulubionych planów treningowych
- Szybkie dodawanie z szablonu
- Biblioteka gotowych planów

### Integracja z trackerami fitness
- Synchronizacja z Apple Health
- Import danych z Google Fit
- Automatyczne uzupełnianie statystyk

### Analiza postępów
- Wykresy częstotliwości treningów
- Statystyki według typu
- Trendy i rekomendacje

### Współdzielenie planów
- Eksport planu do znajomych
- Wspólne treningi w kalendarzu
- Grupy treningowe

### Przypomnienia SMS/Email
- Alternatywne kanały powiadomień
- Podsumowania tygodniowe
- Motywacyjne wiadomości

---

## ✨ Najważniejsze funkcje

### ✅ Kompletny system planowania
- Kalendarz miesięczny i tygodniowy
- Intuicyjne dodawanie treningów
- Pełna kontrola nad szczegółami

### ✅ Automatyzacja
- Treningi cykliczne z zaawansowanymi regułami
- Automatyczne przypomnienia
- Inteligentne zarządzanie harmonogramem

### ✅ Integracja z ekosystemem
- Export do Google Calendar
- Format iCal dla wszystkich aplikacji
- Natywne powiadomienia przeglądarki

### ✅ Doskonałe UX
- Responsywny design
- Kolorowe oznaczenia
- Szybkie akcje
- Szczegółowe statystyki

---

## 🚀 Gotowe do użycia!

Wszystkie funkcje workout plannera są w pełni zaimplementowane i gotowe do użycia. System oferuje:

- ✅ Pełny kalendarz treningowy
- ✅ Powtarzalne sesje
- ✅ Przypomnienia push
- ✅ Integrację z Google Calendar
- ✅ Export do iCal

Użytkownicy mogą teraz skutecznie planować, organizować i śledzić swoje treningi w jednym miejscu!
