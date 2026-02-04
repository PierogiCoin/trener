# 🗄️ Baza Danych - StyleSphere

## Obecna Architektura Danych

### ⚠️ WAŻNE: Bieżący Stan
Aplikacja StyleSphere obecnie działa na **lokalnym przechowywaniu danych** bez prawdziwej bazy danych. To rozwiązanie tymczasowe, idealne do prototypowania i testowania.

---

## 📊 Trzy Warstwy Przechowywania Danych

### 1. **Spark KV Storage** (Główna warstwa persistencji)
```typescript
import { useKV } from '@github/spark/hooks'

const [userData, setUserData] = useKV('user-profile', defaultValue)
```

**Co to jest:**
- Wbudowany system key-value storage platformy Spark
- Dane są **trwałe między sesjami**
- Synchronizowane automatycznie
- Idealne do danych użytkownika

**Gdzie używamy:**
- Profile użytkowników (`user-profile`)
- Posty społecznościowe (`social-posts`)
- Wydarzenia (`joined-events`, `favorite-events`)
- Rezerwacje treningów (`trainer-bookings`)
- Zakupy (`marketplace-purchases`)
- Cele osobiste (`personal-goals`)
- Obserwowani użytkownicy (`following-users`)
- Statystyki aktywności (`weekly-stats`, `activity-streak`)

### 2. **LocalStorage** (Autoryzacja i sesje)
```typescript
localStorage.setItem('auth_token', token)
localStorage.setItem('user_id', userId)
```

**Co to jest:**
- Standardowy browser storage
- Dane zapisane lokalnie w przeglądarce
- Przetrwają zamknięcie przeglądarki

**Gdzie używamy:**
- Tokeny autoryzacji
- ID zalogowanego użytkownika
- Cache sesji

### 3. **In-Memory Mock Database** (Symulacja backendu)
```typescript
// mockBackend.ts
const db: Database = {
  users: new Map(),
  posts: [],
  events: [],
  messages: [],
  trainers: [],
  sessions: new Map()
}
```

**Co to jest:**
- Symulacja prawdziwej bazy danych
- Dane istnieją **tylko podczas działania aplikacji**
- Resetują się po odświeżeniu strony
- Używane do testowania logiki backendowej

**Gdzie używamy:**
- Rejestracja/logowanie użytkowników
- Walidacja emaili
- Zarządzanie sesjami

---

## 🚀 Czy Możesz Ruszyć z Tym w Świat?

### ✅ TAK - Dla Prototypu/MVP
Obecna konfiguracja jest **wystarczająca** do:
- Prezentacji projektu
- Pozyskania pierwszych użytkowników testowych
- Walidacji pomysłu
- Demo dla inwestorów
- Portfolio projektowe

### ❌ NIE - Dla Pełnej Produkcji
**Ograniczenia:**
- ⚠️ Dane nie są współdzielone między użytkownikami
- ⚠️ Brak prawdziwej synchronizacji
- ⚠️ Każdy użytkownik widzi tylko swoje lokalne dane
- ⚠️ Brak backupu - dane można łatwo stracić
- ⚠️ Nie skaluje się dla wielu użytkowników

---

## 🔄 Migracja do Prawdziwej Bazy - Plan

### Opcja 1: Firebase (Najszybsza - Zalecana dla startu)
```bash
npm install firebase
```

**Dlaczego Firebase:**
- ✅ Szybka konfiguracja (2-3 godziny)
- ✅ Real-time synchronizacja
- ✅ Wbudowana autoryzacja
- ✅ Darmowy tier (wystarczy na start)
- ✅ Automatyczne skalowanie

**Co zmienić:**
```typescript
// Przed
const [posts, setPosts] = useKV('social-posts', [])

// Po (Firebase)
import { collection, query, onSnapshot } from 'firebase/firestore'

const postsRef = collection(db, 'posts')
const unsubscribe = onSnapshot(postsRef, (snapshot) => {
  const posts = snapshot.docs.map(doc => doc.data())
  setPosts(posts)
})
```

### Opcja 2: Supabase (Open-source Firebase)
```bash
npm install @supabase/supabase-js
```

**Dlaczego Supabase:**
- ✅ PostgreSQL (prawdziwa relacyjna baza)
- ✅ REST API + Realtime
- ✅ Wbudowana autoryzacja
- ✅ Darmowy tier
- ✅ Łatwe query SQL

### Opcja 3: Backend Node.js + PostgreSQL (Pełna kontrola)
**Stack:**
- Backend: Express.js / Fastify
- Baza: PostgreSQL / MySQL
- ORM: Prisma / Drizzle
- Hosting: Railway / Render / Fly.io

**Dlaczego własny backend:**
- ✅ Pełna kontrola
- ✅ Złożona logika biznesowa
- ✅ Niestandardowe wymagania
- ❌ Więcej pracy (2-4 tygodnie)
- ❌ Wymaga DevOps

---

## 📋 Struktura Danych - Co Trzeba Migrować

### Kluczowe Kolekcje/Tabele:

#### 1. Users (Użytkownicy)
```typescript
{
  id: string
  email: string
  name: string
  location: string
  level: 'beginner' | 'intermediate' | 'advanced'
  spheres: string[]
  energy: number
  badges: string[]
  createdAt: timestamp
}
```

#### 2. Posts (Posty społecznościowe)
```typescript
{
  id: string
  authorId: string
  content: string
  sphereId?: string
  imageUrl?: string
  reactions: Array<{userId, type}>
  comments: Array<{userId, text, timestamp}>
  timestamp: timestamp
}
```

#### 3. Events (Wydarzenia)
```typescript
{
  id: string
  sphereId: string
  title: string
  location: string
  date: string
  time: string
  maxAttendees: number
  attendees: string[]
  createdBy: string
}
```

#### 4. Trainers (Trenerzy)
```typescript
{
  id: string
  name: string
  specializations: string[]
  rating: number
  hourlyRate: number
  certifications: string[]
}
```

#### 5. Bookings (Rezerwacje)
```typescript
{
  id: string
  userId: string
  sessionId: string
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  bookedAt: timestamp
}
```

---

## 🎯 Rekomendowany Plan Wdrożenia

### Faza 1: Prototyp (TERAZ) ✅
- Obecne rozwiązanie z Spark KV + LocalStorage
- Testy użyteczności
- Zbieranie feedbacku

### Faza 2: MVP z Firebase (1-2 tygodnie)
```bash
# Instalacja
npm install firebase

# Konfiguracja
# 1. Utwórz projekt w Firebase Console
# 2. Dodaj web app
# 3. Skopiuj config
```

**Kod startowy:**
```typescript
// firebase.ts
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: "stylesphere.firebaseapp.com",
  projectId: "stylesphere",
  storageBucket: "stylesphere.appspot.com",
  messagingSenderId: "...",
  appId: "..."
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
```

### Faza 3: Skalowanie (gdy osiągniesz 1000+ użytkowników)
- Migracja do Supabase lub własnego backendu
- Optymalizacja zapytań
- Caching (Redis)
- CDN dla statycznych zasobów

---

## 💰 Koszty

### Obecne rozwiązanie: **0 PLN/miesiąc**

### Firebase (MVP):
- **0-500 użytkowników**: DARMOWE
- **500-5000 użytkowników**: ~50-200 PLN/miesiąc
- **5000+ użytkowników**: ~500+ PLN/miesiąc

### Supabase:
- **0-10k użytkowników**: DARMOWE
- **10k-50k użytkowników**: ~100-400 PLN/miesiąc

### Własny Backend (VPS):
- **Mały serwer**: ~40-80 PLN/miesiąc (Railway, Render)
- **Średni serwer**: ~200-400 PLN/miesiąc
- **+ Baza danych**: ~40-200 PLN/miesiąc

---

## 🔐 Bezpieczeństwo

### Obecny Stan:
- ⚠️ Brak prawdziwej autoryzacji
- ⚠️ Dane w localStorage (dostępne przez DevTools)
- ⚠️ Brak szyfrowania

### Po Migracji (Firebase/Supabase):
- ✅ Prawdziwa autoryzacja JWT
- ✅ Row Level Security (Supabase)
- ✅ Firestore Rules (Firebase)
- ✅ Szyfrowane połączenia (SSL)
- ✅ OAuth integration (Google, Facebook)

---

## 🎬 Następne Kroki

### Aby ruszyć w świat z obecną wersją:
1. ✅ **Dodaj disclaimer** - "Wersja beta - dane lokalne"
2. ✅ **Export/Import danych** - pozwól użytkownikom zapisać dane
3. ✅ **Instrukcja** - wyjaśnij, że dane są lokalne
4. ✅ **Deploy** - Vercel, Netlify, GitHub Pages

### Aby przejść na produkcję:
1. 📝 **Wybierz rozwiązanie** (polecam Firebase na start)
2. 🔨 **Stwórz warstwę abstrakcji** - oddziel logikę storage
3. 🔄 **Migruj funkcję po funkcji** - nie wszystko naraz
4. ✅ **Testuj** - upewnij się, że dane się synchronizują
5. 🚀 **Deploy** - wypuść na produkcję

---

## 📞 Potrzebujesz Pomocy z Migracją?

Gotowy kod migracji na Firebase mogę przygotować w następnej iteracji!

Powiedz tylko:
- "Przygotuj migrację Firebase" 
- "Pokaż setup Supabase"
- "Stwórz własny backend"

---

**Podsumowanie:**
- ✅ Obecne rozwiązanie: **Idealne do testów i demo**
- ⚠️ Do produkcji: **Potrzebna migracja do prawdziwej bazy**
- 🚀 Najszybsza ścieżka: **Firebase (1-2 tygodnie)**
- 💰 Koszt startu: **DARMOWY (tier Firebase/Supabase)**
