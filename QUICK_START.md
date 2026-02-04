# Quick Start - Szybki Test Nowych Funkcji

## Najszybszy sposób na przetestowanie nowych komponentów

Jeśli chcesz szybko zobaczyć nowe funkcje bez pełnej integracji z App.tsx, możesz utworzyć prostą stronę testową:

### Opcja 1: Standalone test page

Utwórz plik `src/TestPage.tsx`:

```typescript
import { NotificationManager } from '@/components/NotificationManager'
import { CalendarView } from '@/components/CalendarView'
import { PersonalAnalytics } from '@/components/PersonalAnalytics'
import { DataExport } from '@/components/DataExport'
import { GroupChats } from '@/components/GroupChats'
import { CertificateGenerator } from '@/components/CertificateGenerator'
import { HealthIntegrations } from '@/components/HealthIntegrations'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function TestPage() {
  const mockEvents = [
    {
      id: '1',
      title: 'Poranna przejażdżka',
      location: 'Planty',
      date: '2024-05-20',
      time: '07:00',
      attendees: 5,
      maxAttendees: 10
    }
  ]

  const mockGoals = [
    {
      id: '1',
      title: 'Biegaj 3 razy w tygodniu',
      category: 'training',
      current: 2,
      target: 12,
      deadline: '2024-06-30',
      reward: '+50 energii'
    }
  ]

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">Test Nowych Funkcji</h1>
      
      <Tabs defaultValue="notifications">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="notifications">Powiadomienia</TabsTrigger>
          <TabsTrigger value="calendar">Kalendarz</TabsTrigger>
          <TabsTrigger value="analytics">Analityka</TabsTrigger>
          <TabsTrigger value="export">Eksport</TabsTrigger>
          <TabsTrigger value="chats">Czaty</TabsTrigger>
          <TabsTrigger value="certificates">Certyfikaty</TabsTrigger>
          <TabsTrigger value="integrations">Integracje</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="mt-6">
          <NotificationManager
            events={mockEvents}
            goals={mockGoals}
            streak={7}
          />
        </TabsContent>

        <TabsContent value="calendar" className="mt-6">
          <CalendarView
            events={mockEvents}
            trainingSessions={[]}
            goals={mockGoals}
            onEventClick={(event) => console.log('Clicked:', event)}
            onCreateEvent={() => console.log('Create event')}
          />
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <PersonalAnalytics
            weeklyStats={{
              posts: 5,
              postsChange: 20,
              comments: 12,
              commentsChange: -5,
              reactions: 30,
              reactionsChange: 15,
              eventsJoined: 3,
              eventsChange: 50
            }}
            monthlyData={{
              posts: [3, 5, 7, 2],
              comments: [5, 8, 6, 9],
              reactions: [12, 15, 18, 20],
              events: [1, 2, 3, 1],
              following: [5, 7, 10, 12],
              trainings: [2, 3, 2, 4],
              points: [50, 75, 100, 85]
            }}
            yearlyData={{
              posts: [10, 12, 15, 8, 9, 11, 13, 14, 16, 12, 10, 9],
              comments: [20, 25, 30, 22, 24, 28, 32, 35, 38, 30, 28, 26],
              reactions: [50, 60, 70, 55, 65, 75, 80, 85, 90, 75, 70, 65],
              events: [2, 3, 4, 2, 3, 5, 6, 5, 4, 3, 2, 3],
              following: [5, 8, 12, 15, 18, 22, 25, 28, 30, 32, 34, 36],
              trainings: [4, 6, 8, 5, 7, 10, 12, 11, 10, 8, 7, 6],
              points: [100, 150, 200, 120, 180, 250, 300, 280, 260, 220, 200, 180]
            }}
            totalStats={{
              posts: 50,
              comments: 120,
              eventsAttended: 35,
              eventsOrganized: 5,
              trainingSessions: 24,
              goalsCompleted: 8,
              totalPoints: 850,
              currentStreak: 7,
              longestStreak: 21
            }}
          />
        </TabsContent>

        <TabsContent value="export" className="mt-6">
          <DataExport
            userProfile={{ name: 'Test User', location: 'Kraków', energy: 85 }}
            posts={[]}
            events={mockEvents}
            goals={mockGoals}
            achievements={[]}
            trainingSessions={[]}
            stats={{ points: 850, streak: 7 }}
          />
        </TabsContent>

        <TabsContent value="chats" className="mt-6">
          <GroupChats
            events={mockEvents}
            currentUserId="test-user"
            currentUserName="Test User"
          />
        </TabsContent>

        <TabsContent value="certificates" className="mt-6">
          <CertificateGenerator
            userName="Test User"
            achievements={[
              {
                id: 'ach1',
                title: 'Pierwszy Krok',
                description: 'Stwórz swój profil',
                unlockedAt: 'Dzisiaj'
              }
            ]}
            goals={mockGoals}
            stats={{ totalPoints: 850, currentStreak: 7 }}
          />
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
          <HealthIntegrations />
        </TabsContent>
      </Tabs>
    </div>
  )
}
```

Następnie w `App.tsx` możesz tymczasowo zastąpić domyślny export:

```typescript
// import App from './App'
import TestPage from './TestPage'

export default TestPage
```

### Opcja 2: Dodaj jako nową zakładkę

W istniejącym `App.tsx` dodaj prostą zakładkę "Demo" z jednym komponentem:

```typescript
// W TabsList:
<TabsTrigger value="demo">🧪 Demo nowych funkcji</TabsTrigger>

// W sekcji TabsContent:
<TabsContent value="demo">
  <div className="space-y-6">
    <h2 className="text-2xl font-bold">Nowe funkcje - Demo</h2>
    
    {/* Test jednego komponentu na raz */}
    <CalendarView
      events={mockEvents.filter(e => joinedEvents?.includes(e.id))}
      trainingSessions={[]}
      goals={personalGoals || []}
      onEventClick={(event) => console.log(event)}
      onCreateEvent={() => setShowEventDialog(true)}
    />
  </div>
</TabsContent>
```

### Opcja 3: Dodaj do panelu bocznego (quickest!)

W sekcji sidebar dodaj karty testowe:

```typescript
{/* W panelu bocznym, po ActivityStats */}
<Card>
  <CardHeader>
    <CardTitle>🧪 Nowe funkcje</CardTitle>
  </CardHeader>
  <CardContent>
    <div className="space-y-2">
      <Button 
        variant="outline" 
        className="w-full"
        onClick={() => {
          // Otwarcie w modalu lub nowej zakładce
          window.open('/test-notifications', '_blank')
        }}
      >
        Test Powiadomień
      </Button>
      
      <Button 
        variant="outline" 
        className="w-full"
        onClick={() => handleTabChange('calendar')}
      >
        Test Kalendarza
      </Button>
    </div>
  </CardContent>
</Card>
```

---

## Najszybszy quick test (1 minuta)

1. Otwórz `src/App.tsx`
2. Na samym początku dodaj import:
```typescript
import { CalendarView } from '@/components/CalendarView'
```

3. W sekcji `return` zaraz po `<main>` dodaj:
```typescript
<main className="container mx-auto px-3 sm:px-4 lg:px-6 py-6 sm:py-8 lg:py-12">
  {/* QUICK TEST */}
  <CalendarView
    events={[]}
    trainingSessions={[]}
    goals={[]}
    onEventClick={() => {}}
    onCreateEvent={() => {}}
  />
  {/* END QUICK TEST */}
  
  {/* ... reszta aplikacji ... */}
```

4. Zapisz i zobacz kalendarz na górze aplikacji!

---

## Debugowanie

Jeśli coś nie działa:

1. **Sprawdź console**: Błędy TypeScript lub runtime
2. **Sprawdź imports**: Czy wszystkie ścieżki są poprawne
3. **Sprawdź useKV**: Czy dane są zapisywane (React DevTools)
4. **Sprawdź props**: Czy przekazujesz wymagane props

---

## Przykładowe dane testowe

Możesz użyć tych mock data dla testów:

```typescript
const testEvents = [
  { id: '1', title: 'Test Event', date: '2024-05-20', time: '10:00' }
]

const testGoals = [
  { id: '1', title: 'Test Goal', current: 5, target: 10, category: 'events' }
]

const testStats = {
  posts: 10,
  postsChange: 20,
  comments: 5,
  commentsChange: -10,
  reactions: 25,
  reactionsChange: 30,
  eventsJoined: 3,
  eventsChange: 50
}
```

---

Wybierz którąś z opcji i w kilka minut zobaczysz nowe funkcje w akcji! 🚀
