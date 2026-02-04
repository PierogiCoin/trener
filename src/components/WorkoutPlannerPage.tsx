import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { WorkoutPlanner } from '@/components/WorkoutPlanner'
import { WorkoutWeekView } from '@/components/WorkoutWeekView'
import { WorkoutNotifications } from '@/lib/workoutNotifications'
import { WorkoutSession } from '@/types'
import { Calendar, ListBullets, Bell, Download, Upload, CalendarCheck } from '@phosphor-icons/react'
import { toast } from 'sonner'

export function WorkoutPlannerPage() {
  const [workoutSessions, setWorkoutSessions] = useKV<WorkoutSession[]>('workout-sessions', [])
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedSession, setSelectedSession] = useState<WorkoutSession | null>(null)

  useEffect(() => {
    if (workoutSessions && workoutSessions.length > 0 && notificationsEnabled) {
      WorkoutNotifications.startMonitoring(workoutSessions, (session) => {
        toast.info('Przypomnienie o treningu', {
          description: `${session.title} za ${session.reminderMinutes} minut`
        })
      })
    }

    return () => {
      WorkoutNotifications.stopMonitoring()
    }
  }, [workoutSessions, notificationsEnabled])

  const handleAddSession = (session: Omit<WorkoutSession, 'id' | 'createdAt'>) => {
    const newSession: WorkoutSession = {
      ...session,
      id: `ws-${Date.now()}`,
      createdAt: new Date().toISOString()
    }

    setWorkoutSessions((current) => [...(current || []), newSession])
    toast.success('Trening dodany do kalendarza!')
  }

  const handleUpdateSession = (id: string, updates: Partial<WorkoutSession>) => {
    setWorkoutSessions((current) =>
      (current || []).map(s => 
        s.id === id 
          ? { ...s, ...updates, updatedAt: new Date().toISOString() }
          : s
      )
    )
  }

  const handleDeleteSession = (id: string) => {
    setWorkoutSessions((current) =>
      (current || []).filter(s => s.id !== id)
    )
  }

  const handleDuplicateSession = (id: string) => {
    const session = workoutSessions?.find(s => s.id === id)
    if (!session) return

    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)

    const duplicated: WorkoutSession = {
      ...session,
      id: `ws-${Date.now()}`,
      date: tomorrow.toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      completed: false,
      status: 'scheduled'
    }

    setWorkoutSessions((current) => [...(current || []), duplicated])
  }

  const handleExportCalendar = async (format: 'ical' | 'google') => {
    if (!workoutSessions || workoutSessions.length === 0) {
      toast.error('Brak treningów do eksportu')
      return
    }

    if (format === 'ical') {
      WorkoutNotifications.downloadICalFile(workoutSessions)
      toast.success('Kalendarz eksportowany!')
    } else if (format === 'google') {
      if (workoutSessions.length === 1) {
        const url = WorkoutNotifications.createGoogleCalendarUrl(workoutSessions[0])
        window.open(url, '_blank')
      } else {
        WorkoutNotifications.downloadICalFile(workoutSessions, 'treningi-google.ics')
        toast.info('Pobrano plik iCal', {
          description: 'Importuj go do Google Calendar'
        })
      }
    }
  }

  const handleEnableNotifications = async () => {
    const granted = await WorkoutNotifications.requestPermission()
    if (granted) {
      setNotificationsEnabled(true)
      toast.success('Powiadomienia włączone!')
    } else {
      toast.error('Nie udało się włączyć powiadomień')
    }
  }

  const stats = {
    total: workoutSessions?.length || 0,
    completed: workoutSessions?.filter(s => s.completed).length || 0,
    upcoming: workoutSessions?.filter(s => {
      const sessionDate = new Date(`${s.date}T${s.time}`)
      return sessionDate > new Date() && !s.completed
    }).length || 0,
    recurring: workoutSessions?.filter(s => s.isRecurring).length || 0
  }

  const nextSession = workoutSessions
    ?.filter(s => {
      const sessionDate = new Date(`${s.date}T${s.time}`)
      return sessionDate > new Date() && !s.completed
    })
    .sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.time}`)
      const dateB = new Date(`${b.date}T${b.time}`)
      return dateA.getTime() - dateB.getTime()
    })[0]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gradient">Planer treningowy</h2>
          <p className="text-muted-foreground mt-1">
            Planuj, śledź i zarządzaj swoimi sesjami treningowymi
          </p>
        </div>
        <div className="flex gap-2">
          {!notificationsEnabled && (
            <Button
              variant="outline"
              onClick={handleEnableNotifications}
            >
              <Bell size={16} className="mr-2" />
              Włącz powiadomienia
            </Button>
          )}
          {notificationsEnabled && (
            <Badge variant="secondary" className="px-3 py-2">
              <Bell size={14} className="mr-2" />
              Powiadomienia włączone
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar size={20} className="text-primary" />
              <Badge variant="outline">{stats.total}</Badge>
            </div>
            <div className="text-2xl font-bold">{stats.total}</div>
            <div className="text-xs text-muted-foreground">Wszystkich treningów</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <CalendarCheck size={20} className="text-green-500" />
              <Badge variant="outline">{stats.completed}</Badge>
            </div>
            <div className="text-2xl font-bold text-green-500">{stats.completed}</div>
            <div className="text-xs text-muted-foreground">Ukończonych</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <ListBullets size={20} className="text-blue-500" />
              <Badge variant="outline">{stats.upcoming}</Badge>
            </div>
            <div className="text-2xl font-bold text-blue-500">{stats.upcoming}</div>
            <div className="text-xs text-muted-foreground">Nadchodzących</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-2">
              <Bell size={20} className="text-purple-500" />
              <Badge variant="outline">{stats.recurring}</Badge>
            </div>
            <div className="text-2xl font-bold text-purple-500">{stats.recurring}</div>
            <div className="text-xs text-muted-foreground">Cyklicznych</div>
          </CardContent>
        </Card>
      </div>

      {nextSession && (
        <Card className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarCheck size={20} weight="fill" className="text-primary" />
              Następny trening
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg mb-1">{nextSession.title}</h3>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div>{new Date(nextSession.date).toLocaleDateString('pl-PL')} o {nextSession.time}</div>
                  <div>Czas trwania: {nextSession.duration} minut</div>
                  {nextSession.location && <div>Miejsce: {nextSession.location}</div>}
                </div>
              </div>
              <Button onClick={() => {
                handleUpdateSession(nextSession.id, { completed: true, status: 'completed' })
                toast.success('Trening ukończony! 💪')
              }}>
                Oznacz jako ukończony
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="calendar" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="calendar">
            <Calendar size={16} className="mr-2" />
            Kalendarz miesięczny
          </TabsTrigger>
          <TabsTrigger value="week">
            <ListBullets size={16} className="mr-2" />
            Widok tygodniowy
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="space-y-4">
          <WorkoutPlanner
            sessions={workoutSessions || []}
            onAddSession={handleAddSession}
            onUpdateSession={handleUpdateSession}
            onDeleteSession={handleDeleteSession}
            onDuplicateSession={handleDuplicateSession}
            onExportCalendar={handleExportCalendar}
          />
        </TabsContent>

        <TabsContent value="week" className="space-y-4">
          <WorkoutWeekView
            sessions={workoutSessions || []}
            onSessionClick={(session) => setSelectedSession(session)}
            currentDate={currentDate}
            onDateChange={setCurrentDate}
          />
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Wskazówki dotyczące planera</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <p>Ustaw treningi jako <strong>cykliczne</strong>, aby automatycznie pojawiały się w kalendarzu co tydzień</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <p>Włącz <strong>przypomnienia</strong>, aby otrzymywać powiadomienia przed treningiem</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <p>Eksportuj treningi do <strong>Google Calendar</strong> lub pobierz plik iCal</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <p>Dodaj <strong>notatki</strong> do treningów, aby zapamiętać ważne szczegóły</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-primary">•</span>
            <p>Oznaczaj treningi jako ukończone, aby śledzić swój postęp</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
