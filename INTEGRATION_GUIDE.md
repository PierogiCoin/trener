# Przewodnik Integracji Nowych Komponentów

## Komponenty gotowe do użycia

Wszystkie nowe komponenty zostały stworzone i są gotowe do integracji w `App.tsx`. Poniżej instrukcje jak je dodać:

## 1. Import komponentów

Dodaj na początku `App.tsx`:

```typescript
import { NotificationManager } from '@/components/NotificationManager'
import { CalendarView } from '@/components/CalendarView'
import { PersonalAnalytics } from '@/components/PersonalAnalytics'
import { DataExport } from '@/components/DataExport'
import { GroupChats } from '@/components/GroupChats'
import { CertificateGenerator } from '@/components/CertificateGenerator'
import { HealthIntegrations } from '@/components/HealthIntegrations'
```

## 2. Dodaj nowe zakładki do Tabs

W sekcji `<TabsList>` dodaj nowe triggery:

```typescript
<TabsTrigger value="calendar">
  <CalendarIcon size={20} weight="duotone" />
  <span className="hidden sm:inline">Kalendarz</span>
</TabsTrigger>

<TabsTrigger value="analytics">
  <ChartLine size={20} weight="duotone" />
  <span className="hidden sm:inline">Analityka</span>
</TabsTrigger>

<TabsTrigger value="chats">
  <ChatCircleDots size={20} weight="duotone" />
  <span className="hidden sm:inline">Czaty</span>
</TabsTrigger>

<TabsTrigger value="certificates">
  <Certificate size={20} weight="duotone" />
  <span className="hidden sm:inline">Certyfikaty</span>
</TabsTrigger>

<TabsTrigger value="settings">
  <Gear size={20} weight="duotone" />
  <span className="hidden sm:inline">Ustawienia</span>
</TabsTrigger>
```

## 3. Dodaj TabsContent dla każdego komponentu

```typescript
<TabsContent value="calendar" className="space-y-6 animate-fade-in">
  <CalendarView
    events={mockEvents.filter(e => joinedEvents?.includes(e.id))}
    trainingSessions={bookings?.map(b => {
      const session = mockSessions.find(s => s.id === b.sessionId)
      return session ? { ...session, id: b.id } : null
    }).filter(Boolean) || []}
    goals={personalGoals || []}
    onEventClick={(event) => {
      if (event.type === 'event') {
        const fullEvent = mockEvents.find(e => e.id === event.id)
        if (fullEvent) handleViewEventDetails(fullEvent)
      }
    }}
    onCreateEvent={() => setShowEventDialog(true)}
  />
</TabsContent>

<TabsContent value="analytics" className="space-y-6 animate-fade-in">
  <PersonalAnalytics
    weeklyStats={weeklyStats || {
      posts: 0,
      postsChange: 0,
      comments: 0,
      commentsChange: 0,
      reactions: 0,
      reactionsChange: 0,
      eventsJoined: 0,
      eventsChange: 0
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
      posts: Array(12).fill(0).map(() => Math.floor(Math.random() * 10)),
      comments: Array(12).fill(0).map(() => Math.floor(Math.random() * 15)),
      reactions: Array(12).fill(0).map(() => Math.floor(Math.random() * 20)),
      events: Array(12).fill(0).map(() => Math.floor(Math.random() * 5)),
      following: Array(12).fill(0).map((_, i) => i + 5),
      trainings: Array(12).fill(0).map(() => Math.floor(Math.random() * 6)),
      points: Array(12).fill(0).map(() => Math.floor(Math.random() * 100))
    }}
    totalStats={{
      posts: posts?.length || 0,
      comments: posts?.reduce((acc, p) => acc + p.comments.length, 0) || 0,
      eventsAttended: joinedEvents?.length || 0,
      eventsOrganized: 1,
      trainingSessions: trainingProgress?.length || 0,
      goalsCompleted: personalGoals?.filter(g => g.completedAt).length || 0,
      totalPoints: userPoints || 0,
      currentStreak: activityStreak || 7,
      longestStreak: longestStreak || 12
    }}
  />
</TabsContent>

<TabsContent value="chats" className="space-y-6 animate-fade-in">
  <GroupChats
    events={mockEvents.filter(e => joinedEvents?.includes(e.id))}
    currentUserId={userProfile?.name || 'user'}
    currentUserName={userProfile?.name || 'Użytkownik'}
  />
</TabsContent>

<TabsContent value="certificates" className="space-y-6 animate-fade-in">
  <CertificateGenerator
    userName={userProfile?.name || 'Użytkownik'}
    achievements={mockAchievements}
    goals={personalGoals || []}
    stats={{
      totalPoints: userPoints || 0,
      currentStreak: activityStreak || 7
    }}
  />
</TabsContent>

<TabsContent value="settings" className="space-y-6 animate-fade-in">
  <Tabs defaultValue="notifications">
    <TabsList className="grid w-full grid-cols-3">
      <TabsTrigger value="notifications">Powiadomienia</TabsTrigger>
      <TabsTrigger value="integrations">Integracje</TabsTrigger>
      <TabsTrigger value="export">Eksport</TabsTrigger>
    </TabsList>
    
    <TabsContent value="notifications">
      <NotificationManager
        events={mockEvents.filter(e => joinedEvents?.includes(e.id))}
        goals={personalGoals || []}
        streak={activityStreak || 7}
      />
    </TabsContent>
    
    <TabsContent value="integrations">
      <HealthIntegrations />
    </TabsContent>
    
    <TabsContent value="export">
      <DataExport
        userProfile={userProfile}
        posts={posts || []}
        events={mockEvents.filter(e => joinedEvents?.includes(e.id))}
        goals={personalGoals || []}
        achievements={mockAchievements.filter(a => a.unlockedAt)}
        trainingSessions={trainingProgress || []}
        stats={{
          points: userPoints,
          streak: activityStreak,
          energy: userProfile?.energy,
          totalPosts: posts?.length || 0,
          totalEvents: joinedEvents?.length || 0
        }}
      />
    </TabsContent>
  </Tabs>
</TabsContent>
```

## 4. Dodaj ikony do importów

```typescript
import { 
  // ... existing icons
  Calendar as CalendarIcon,
  ChartLine,
  Certificate,
  Gear
} from '@phosphor-icons/react'
```

## 5. Opcjonalnie: Dodaj skróty w panelu bocznym

W komponencie `QuickActions` lub `QuickLinks` dodaj przyciski do nowych funkcji:

```typescript
<Button
  variant="outline"
  onClick={() => handleTabChange('calendar')}
>
  <CalendarIcon size={18} className="mr-2" />
  Kalendarz
</Button>

<Button
  variant="outline"
  onClick={() => handleTabChange('settings')}
>
  <Gear size={18} className="mr-2" />
  Ustawienia
</Button>
```

## 6. Testowanie

Po integracji:
1. Sprawdź czy wszystkie zakładki działają
2. Przetestuj każdą funkcję indywidualnie
3. Sprawdź responsywność na mobile
4. Zweryfikuj czy dane są zapisywane w useKV

## Uwagi

- Wszystkie komponenty używają już istniejących typów z `@/types`
- Komponenty są w pełni responsywne
- Używają tych samych wzorców UI co reszta aplikacji
- Animacje i transitions są spójne z resztą
- Empty states są zaimplementowane
- Toast notifications dla feedbacku użytkownika

## Kolejność dodawania (sugerowana)

1. **Kalendarz** - najprostsza integracja, natychmiastowa wartość
2. **Powiadomienia** - wymaga zgody przeglądarki
3. **Analityka** - świetna do pokazania postępów
4. **Czaty** - społecznościowa funkcja
5. **Integracje** - zaawansowana funkcja
6. **Certyfikaty** - nagroda za osiągnięcia
7. **Eksport** - funkcja RODO/privacy

Wszystkie komponenty są niezależne i mogą być dodawane stopniowo.
