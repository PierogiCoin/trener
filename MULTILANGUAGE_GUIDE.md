# System Wielojęzyczności - StyleSphere

## Przegląd

StyleSphere wspiera 4 języki:
- 🇵🇱 **Polski** (domyślny)
- 🇬🇧 **Angielski**
- 🇨🇿 **Czeski**
- 🇩🇪 **Niemiecki**

## Implementacja

### Struktura plików

```
src/
├── lib/
│   └── i18n.ts              # Definicje języków i tłumaczeń
├── contexts/
│   └── LanguageContext.tsx  # Context React dla języka
└── components/
    └── LanguageSelector.tsx # Komponent wyboru języka
```

### Użycie w komponentach

```typescript
import { useLanguage } from '@/contexts/LanguageContext'

function MyComponent() {
  const { t, language, setLanguage } = useLanguage()
  
  return (
    <div>
      <h1>{t('app.name')}</h1>
      <p>{t('app.description')}</p>
    </div>
  )
}
```

### Dostępne klucze tłumaczeń

#### Aplikacja
- `app.name` - Nazwa aplikacji
- `app.tagline` - Tagline
- `app.description` - Opis aplikacji

#### Autentykacja
- `auth.login` - Zaloguj się
- `auth.register` - Zarejestruj
- `auth.logout` - Wyloguj
- `auth.loginRegister` - Zaloguj / Zarejestruj
- `auth.loginSuccess` - Komunikat sukcesu logowania
- `auth.logoutSuccess` - Komunikat sukcesu wylogowania

#### Nawigacja
- `nav.feed` - Tablica
- `nav.recommendations` - Rekomendacje
- `nav.spheres` - Sfery
- `nav.people` - Ludzie
- `nav.friends` - Znajomi
- `nav.following` - Obserwowani
- `nav.events` - Wydarzenia
- `nav.challenges` - Wyzwania
- `nav.goals` - Cele
- `nav.stats` - Statystyki
- `nav.achievements` - Osiągnięcia
- `nav.leaderboard` - Ranking
- `nav.streams` - Transmisje
- `nav.trainers` - Trenerzy
- `nav.progress` - Postępy
- `nav.marketplace` - Sklep
- `nav.library` - Biblioteka
- `nav.messages` - Wiadomości
- `nav.profile` - Profil
- `nav.search` - Wyszukaj

#### Profil
- `profile.createProfile` - Utwórz profil
- `profile.editProfile` - Edytuj profil
- `profile.name` - Imię i nazwisko
- `profile.location` - Lokalizacja
- `profile.level` - Poziom zaawansowania
- `profile.beginner` - Początkujący
- `profile.intermediate` - Średniozaawansowany
- `profile.advanced` - Zaawansowany
- `profile.energy` - Energia
- `profile.badges` - Odznaki
- `profile.save` - Zapisz
- `profile.cancel` - Anuluj

#### Sfery
- `spheres.title` - Wybierz swoje sfery
- `spheres.description` - Opis
- `spheres.selected` - Wybrane sfery
- `spheres.viewPeople` - Zobacz ludzi
- `spheres.viewEvents` - Zobacz wydarzenia
- `spheres.selectFirst` - Najpierw wybierz sfery
- `spheres.goToSpheres` - Przejdź do Sfer

#### Wydarzenia
- `events.create` - Organizuj wydarzenie
- `events.title` - Tytuł wydarzenia
- `events.location` - Miejsce
- `events.date` - Data
- `events.time` - Godzina
- `events.maxAttendees` - Maksymalna liczba uczestników
- `events.join` - Dołącz
- `events.joined` - Dołączono
- `events.upcoming` - Nadchodzące wydarzenia
- `events.noEvents` - Brak wydarzeń

#### Social
- `social.createPost` - Napisz post
- `social.publish` - Opublikuj
- `social.comment` - Komentarz
- `social.like` - Polub
- `social.share` - Udostępnij
- `social.reactions` - Reakcje
- `social.comments` - Komentarze

#### Wspólne
- `common.loading` - Ładowanie
- `common.error` - Błąd
- `common.success` - Sukces
- `common.save` - Zapisz
- `common.cancel` - Anuluj
- `common.delete` - Usuń
- `common.edit` - Edytuj
- `common.close` - Zamknij
- `common.back` - Wstecz
- `common.next` - Dalej
- `common.search` - Szukaj
- `common.filter` - Filtruj
- `common.sort` - Sortuj
- `common.all` - Wszystkie

#### Ekran powitalny
- `welcome.title` - Witaj w StyleSphere!
- `welcome.subtitle` - Opis powitalny
- `welcome.startAdventure` - Rozpocznij przygodę

#### Trenerzy
- `trainers.title` - Trenerzy personalni
- `trainers.bookSession` - Zarezerwuj sesję
- `trainers.viewProfile` - Zobacz profil
- `trainers.hourlyRate` - Stawka godzinowa
- `trainers.experience` - Doświadczenie
- `trainers.rating` - Ocena
- `trainers.reviews` - Opinie

#### Wyzwania
- `challenges.title` - Wyzwania
- `challenges.active` - Aktywne
- `challenges.completed` - Ukończone
- `challenges.start` - Rozpocznij
- `challenges.claim` - Odbierz nagrodę
- `challenges.progress` - Postęp

#### Cele
- `goals.title` - Cele osobiste
- `goals.add` - Dodaj cel
- `goals.complete` - Ukończ
- `goals.delete` - Usuń cel
- `goals.noGoals` - Brak celów

## Dodawanie nowych tłumaczeń

### 1. Dodaj klucz do pliku i18n.ts

```typescript
export const translations = {
  pl: {
    // ... istniejące tłumaczenia
    mySection: {
      myKey: 'Moja wartość po polsku'
    }
  },
  en: {
    // ... istniejące tłumaczenia
    mySection: {
      myKey: 'My value in English'
    }
  },
  cs: {
    // ... istniejące tłumaczenia
    mySection: {
      myKey: 'Moje hodnota v češtině'
    }
  },
  de: {
    // ... istniejące tłumaczenia
    mySection: {
      myKey: 'Mein Wert auf Deutsch'
    }
  }
}
```

### 2. Użyj w komponencie

```typescript
const { t } = useLanguage()
<p>{t('mySection.myKey')}</p>
```

## Zmiana języka

Język zmienia się poprzez komponent `<LanguageSelector />` umieszczony w headerze aplikacji.
Wybrany język jest zapisywany w `useKV` i pozostaje zachowany między sesjami.

## Personalizacja

### Dodanie nowego języka

1. Dodaj język do tablicy `languages` w `i18n.ts`:

```typescript
export const languages = [
  // ... istniejące języki
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
]
```

2. Dodaj tłumaczenia do obiektu `translations`:

```typescript
export const translations = {
  // ... istniejące języki
  fr: {
    app: {
      name: 'StyleSphere',
      tagline: 'Trouvez votre sphère',
      description: 'Plateforme connectant des personnes partageant les mêmes passions',
    },
    // ... pozostałe tłumaczenia
  }
}
```

3. Zaktualizuj typ `Language`:

```typescript
export type Language = 'pl' | 'en' | 'cs' | 'de' | 'fr'
```

## Persystencja

Wybór języka jest automatycznie zapisywany w lokalnej bazie danych za pomocą `useKV` 
i przywracany przy następnym logowaniu użytkownika.

```typescript
const [language, setLanguageKV] = useKV<Language>('user-language', 'pl')
```

## Best Practices

1. **Zawsze używaj kluczy tłumaczeń** zamiast hardcoded tekstów
2. **Grupuj klucze logicznie** (auth, nav, profile, itp.)
3. **Utrzymuj spójność** między językami
4. **Testuj wszystkie języki** przed wdrożeniem
5. **Dokumentuj nowe klucze** w tym pliku

## Przykłady użycia

### Prosty tekst
```typescript
<h1>{t('app.name')}</h1>
```

### Warunkowy tekst
```typescript
<span>{isTrainerMode ? t('nav.trainers') : t('nav.profile')}</span>
```

### W atrybutach
```typescript
<Button aria-label={t('common.save')}>
  {t('common.save')}
</Button>
```

### Z interpolacją (do implementacji w przyszłości)
Obecnie nie obsługujemy interpolacji, ale można to dodać rozszerzając funkcję `getTranslation()`.
