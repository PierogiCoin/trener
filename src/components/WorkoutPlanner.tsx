import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'
import { Calendar, CaretLeft, CaretRight, Plus, Barbell, Clock, MapPin, Trash, Copy, Bell, Export, CalendarCheck } from '@phosphor-icons/react'
import { WorkoutSession, RecurringPattern } from '@/types'
import { toast } from 'sonner'

interface WorkoutPlannerProps {
  sessions: WorkoutSession[]
  onAddSession: (session: Omit<WorkoutSession, 'id' | 'createdAt'>) => void
  onUpdateSession: (id: string, session: Partial<WorkoutSession>) => void
  onDeleteSession: (id: string) => void
  onDuplicateSession: (id: string) => void
  onExportCalendar: (format: 'ical' | 'google') => void
}

export function WorkoutPlanner({
  sessions,
  onAddSession,
  onUpdateSession,
  onDeleteSession,
  onDuplicateSession,
  onExportCalendar
}: WorkoutPlannerProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showSessionDetails, setShowSessionDetails] = useState(false)
  const [selectedSession, setSelectedSession] = useState<WorkoutSession | null>(null)
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month')

  const [newSession, setNewSession] = useState({
    title: '',
    type: 'strength' as const,
    date: '',
    time: '',
    duration: 60,
    location: '',
    notes: '',
    reminder: true,
    reminderMinutes: 30,
    isRecurring: false,
    recurringPattern: {
      frequency: 'weekly' as const,
      interval: 1,
      daysOfWeek: [] as number[],
      endDate: ''
    }
  })

  const monthNames = [
    'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
    'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'
  ]

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate()

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay()

  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const getSessionsForDay = (day: number) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      .toISOString()
      .split('T')[0]
    
    return sessions.filter(session => {
      if (session.date === dateStr) return true
      
      if (session.isRecurring && session.recurringPattern) {
        const sessionDate = new Date(session.date)
        const targetDate = new Date(dateStr)
        
        if (targetDate < sessionDate) return false
        if (session.recurringPattern.endDate && targetDate > new Date(session.recurringPattern.endDate)) {
          return false
        }
        
        if (session.recurringPattern.frequency === 'daily') {
          const daysDiff = Math.floor((targetDate.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24))
          return daysDiff % session.recurringPattern.interval === 0
        }
        
        if (session.recurringPattern.frequency === 'weekly') {
          const dayOfWeek = targetDate.getDay()
          return session.recurringPattern.daysOfWeek?.includes(dayOfWeek) || false
        }
      }
      
      return false
    })
  }

  const handleAddSession = () => {
    if (!newSession.title.trim()) {
      toast.error('Tytuł treningu jest wymagany')
      return
    }

    if (!newSession.date) {
      toast.error('Data treningu jest wymagana')
      return
    }

    if (!newSession.time) {
      toast.error('Godzina treningu jest wymagana')
      return
    }

    onAddSession({
      title: newSession.title,
      type: newSession.type,
      date: newSession.date,
      time: newSession.time,
      duration: newSession.duration,
      location: newSession.location || undefined,
      notes: newSession.notes || undefined,
      reminder: newSession.reminder,
      reminderMinutes: newSession.reminderMinutes,
      isRecurring: newSession.isRecurring,
      recurringPattern: newSession.isRecurring ? newSession.recurringPattern : undefined,
      status: 'scheduled',
      completed: false
    })

    setNewSession({
      title: '',
      type: 'strength',
      date: '',
      time: '',
      duration: 60,
      location: '',
      notes: '',
      reminder: true,
      reminderMinutes: 30,
      isRecurring: false,
      recurringPattern: {
        frequency: 'weekly',
        interval: 1,
        daysOfWeek: [],
        endDate: ''
      }
    })

    setShowAddDialog(false)
    toast.success('Trening dodany do kalendarza')
  }

  const handleToggleDayOfWeek = (day: number) => {
    const current = newSession.recurringPattern.daysOfWeek || []
    const updated = current.includes(day)
      ? current.filter(d => d !== day)
      : [...current, day].sort()
    
    setNewSession({
      ...newSession,
      recurringPattern: {
        ...newSession.recurringPattern,
        daysOfWeek: updated
      }
    })
  }

  const renderDays = () => {
    const days: React.ReactElement[] = []
    const today = new Date()
    const isCurrentMonth = 
      today.getMonth() === currentDate.getMonth() &&
      today.getFullYear() === currentDate.getFullYear()

    for (let i = 0; i < adjustedFirstDay; i++) {
      days.push(
        <div key={`empty-${i}`} className="aspect-square p-1" />
      )
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const daySessions = getSessionsForDay(day)
      const isToday = isCurrentMonth && day === today.getDate()
      const hasSessions = daySessions.length > 0
      const hasCompletedSessions = daySessions.some(s => s.completed)

      days.push(
        <div
          key={day}
          className={`aspect-square p-1 border rounded-lg transition-all cursor-pointer ${
            isToday 
              ? 'bg-primary/10 border-primary' 
              : hasSessions
              ? 'bg-accent/5 border-accent/20 hover:bg-accent/10'
              : 'hover:bg-muted/50'
          }`}
          onClick={() => {
            if (daySessions.length > 0) {
              setSelectedSession(daySessions[0])
              setShowSessionDetails(true)
            }
          }}
        >
          <div className="h-full flex flex-col">
            <div className={`text-xs font-semibold mb-1 ${isToday ? 'text-primary' : ''}`}>
              {day}
            </div>
            {hasSessions && (
              <div className="mt-auto space-y-0.5">
                {daySessions.slice(0, 2).map((session, idx) => (
                  <div
                    key={idx}
                    className={`text-[8px] leading-tight truncate px-1 py-0.5 rounded ${
                      session.completed
                        ? 'bg-green-500/20 text-green-700'
                        : 'bg-primary/20 text-primary'
                    }`}
                  >
                    {session.time}
                  </div>
                ))}
                {daySessions.length > 2 && (
                  <div className="text-[8px] text-muted-foreground text-center">
                    +{daySessions.length - 2}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )
    }

    return days
  }

  const workoutTypeColors = {
    strength: 'bg-red-500',
    cardio: 'bg-blue-500',
    flexibility: 'bg-purple-500',
    sports: 'bg-green-500',
    other: 'bg-gray-500'
  }

  const workoutTypeLabels = {
    strength: 'Siłowy',
    cardio: 'Kardio',
    flexibility: 'Rozciąganie',
    sports: 'Sport',
    other: 'Inne'
  }

  const upcomingSessions = sessions
    .filter(s => {
      const sessionDate = new Date(s.date)
      return sessionDate >= new Date() && !s.completed
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5)

  return (
    <>
      <Card className="shadow-smooth">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Calendar size={24} weight="duotone" className="text-primary" />
                Planer treningowy
              </CardTitle>
              <CardDescription>
                Zaplanuj i śledź swoje sesje treningowe
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onExportCalendar('google')}
              >
                <Export size={16} className="mr-2" />
                Eksport
              </Button>
              <Button onClick={() => setShowAddDialog(true)}>
                <Plus size={18} className="mr-2" />
                Dodaj trening
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={previousMonth}
              >
                <CaretLeft size={20} />
              </Button>
              <h3 className="font-semibold text-lg">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={nextMonth}
              >
                <CaretRight size={20} />
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(day => (
                <div key={day} className="text-center text-xs font-semibold text-muted-foreground p-1">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {renderDays()}
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-4 text-xs">
              {Object.entries(workoutTypeLabels).map(([type, label]) => (
                <div key={type} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded ${workoutTypeColors[type as keyof typeof workoutTypeColors]}`} />
                  <span className="text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {upcomingSessions.length > 0 && (
            <div className="space-y-3 pt-4 border-t">
              <h4 className="font-semibold text-sm">
                Nadchodzące treningi ({upcomingSessions.length})
              </h4>
              <div className="space-y-2">
                {upcomingSessions.map(session => (
                  <div
                    key={session.id}
                    className="p-3 rounded-lg border hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => {
                      setSelectedSession(session)
                      setShowSessionDetails(true)
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded ${workoutTypeColors[session.type]}`} />
                        <h5 className="font-semibold text-sm line-clamp-1">
                          {session.title}
                        </h5>
                      </div>
                      {session.isRecurring && (
                        <Badge variant="outline" className="text-xs shrink-0">
                          Powtarzalne
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <CalendarCheck size={12} />
                        <span>{new Date(session.date).toLocaleDateString('pl-PL')} o {session.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={12} />
                        <span>{session.duration} min</span>
                      </div>
                      {session.location && (
                        <div className="flex items-center gap-1.5">
                          <MapPin size={12} />
                          <span className="line-clamp-1">{session.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Dodaj trening do kalendarza</DialogTitle>
            <DialogDescription>
              Zaplanuj swoją sesję treningową
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Tytuł treningu</Label>
              <Input
                id="title"
                value={newSession.title}
                onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
                placeholder="Np. Trening siłowy - nogi"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Typ treningu</Label>
                <Select
                  value={newSession.type}
                  onValueChange={(value: any) => setNewSession({ ...newSession, type: value })}
                >
                  <SelectTrigger id="type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="strength">Siłowy</SelectItem>
                    <SelectItem value="cardio">Kardio</SelectItem>
                    <SelectItem value="flexibility">Rozciąganie</SelectItem>
                    <SelectItem value="sports">Sport</SelectItem>
                    <SelectItem value="other">Inne</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Czas trwania (min)</Label>
                <Input
                  id="duration"
                  type="number"
                  min="5"
                  max="300"
                  value={newSession.duration}
                  onChange={(e) => setNewSession({ ...newSession, duration: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Data</Label>
                <Input
                  id="date"
                  type="date"
                  value={newSession.date}
                  onChange={(e) => setNewSession({ ...newSession, date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">Godzina</Label>
                <Input
                  id="time"
                  type="time"
                  value={newSession.time}
                  onChange={(e) => setNewSession({ ...newSession, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Miejsce (opcjonalnie)</Label>
              <Input
                id="location"
                value={newSession.location}
                onChange={(e) => setNewSession({ ...newSession, location: e.target.value })}
                placeholder="Np. Siłownia Energy, Park Jordana"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notatki (opcjonalnie)</Label>
              <Textarea
                id="notes"
                value={newSession.notes}
                onChange={(e) => setNewSession({ ...newSession, notes: e.target.value })}
                placeholder="Dodaj szczegóły treningu, cele, ćwiczenia..."
                rows={3}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="reminder">Przypomnienie</Label>
                <Switch
                  id="reminder"
                  checked={newSession.reminder}
                  onCheckedChange={(checked) => setNewSession({ ...newSession, reminder: checked })}
                />
              </div>

              {newSession.reminder && (
                <div className="space-y-2">
                  <Label htmlFor="reminderMinutes">Przypomnienie na</Label>
                  <Select
                    value={newSession.reminderMinutes.toString()}
                    onValueChange={(value) => setNewSession({ ...newSession, reminderMinutes: parseInt(value) })}
                  >
                    <SelectTrigger id="reminderMinutes">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minut przed</SelectItem>
                      <SelectItem value="30">30 minut przed</SelectItem>
                      <SelectItem value="60">1 godzinę przed</SelectItem>
                      <SelectItem value="120">2 godziny przed</SelectItem>
                      <SelectItem value="1440">1 dzień przed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="recurring">Trening cykliczny</Label>
                  <p className="text-xs text-muted-foreground">Powtarzaj ten trening regularnie</p>
                </div>
                <Switch
                  id="recurring"
                  checked={newSession.isRecurring}
                  onCheckedChange={(checked) => setNewSession({ ...newSession, isRecurring: checked })}
                />
              </div>

              {newSession.isRecurring && (
                <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="frequency">Częstotliwość</Label>
                      <Select
                        value={newSession.recurringPattern.frequency}
                        onValueChange={(value: any) => 
                          setNewSession({
                            ...newSession,
                            recurringPattern: {
                              ...newSession.recurringPattern,
                              frequency: value
                            }
                          })
                        }
                      >
                        <SelectTrigger id="frequency">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="daily">Codziennie</SelectItem>
                          <SelectItem value="weekly">Co tydzień</SelectItem>
                          <SelectItem value="monthly">Co miesiąc</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="interval">Co ile</Label>
                      <Input
                        id="interval"
                        type="number"
                        min="1"
                        max="30"
                        value={newSession.recurringPattern.interval}
                        onChange={(e) => 
                          setNewSession({
                            ...newSession,
                            recurringPattern: {
                              ...newSession.recurringPattern,
                              interval: parseInt(e.target.value)
                            }
                          })
                        }
                      />
                    </div>
                  </div>

                  {newSession.recurringPattern.frequency === 'weekly' && (
                    <div className="space-y-2">
                      <Label>Dni tygodnia</Label>
                      <div className="flex flex-wrap gap-2">
                        {['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'].map((day, idx) => (
                          <Button
                            key={idx}
                            type="button"
                            variant={newSession.recurringPattern.daysOfWeek?.includes(idx) ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleToggleDayOfWeek(idx)}
                          >
                            {day}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="endDate">Data zakończenia (opcjonalnie)</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={newSession.recurringPattern.endDate}
                      onChange={(e) => 
                        setNewSession({
                          ...newSession,
                          recurringPattern: {
                            ...newSession.recurringPattern,
                            endDate: e.target.value
                          }
                        })
                      }
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Anuluj
            </Button>
            <Button onClick={handleAddSession}>
              <Plus size={18} className="mr-2" />
              Dodaj trening
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showSessionDetails} onOpenChange={setShowSessionDetails}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded ${selectedSession ? workoutTypeColors[selectedSession.type] : ''}`} />
              {selectedSession?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedSession && new Date(selectedSession.date).toLocaleDateString('pl-PL')} o {selectedSession?.time}
            </DialogDescription>
          </DialogHeader>

          {selectedSession && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Typ</div>
                  <div className="font-medium">{workoutTypeLabels[selectedSession.type]}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Czas trwania</div>
                  <div className="font-medium">{selectedSession.duration} min</div>
                </div>
              </div>

              {selectedSession.location && (
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Miejsce</div>
                  <div className="font-medium flex items-center gap-2">
                    <MapPin size={16} />
                    {selectedSession.location}
                  </div>
                </div>
              )}

              {selectedSession.notes && (
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Notatki</div>
                  <div className="text-sm">{selectedSession.notes}</div>
                </div>
              )}

              {selectedSession.reminder && (
                <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg">
                  <Bell size={16} className="text-primary" />
                  <span className="text-sm">
                    Przypomnienie {selectedSession.reminderMinutes} minut przed
                  </span>
                </div>
              )}

              {selectedSession.isRecurring && (
                <div className="p-3 bg-accent/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">Trening cykliczny</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Powtarza się: {selectedSession.recurringPattern?.frequency === 'daily' && 'Codziennie'}
                    {selectedSession.recurringPattern?.frequency === 'weekly' && 'Co tydzień'}
                    {selectedSession.recurringPattern?.frequency === 'monthly' && 'Co miesiąc'}
                  </div>
                </div>
              )}

              <Separator />

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    onDuplicateSession(selectedSession.id)
                    setShowSessionDetails(false)
                    toast.success('Trening zduplikowany')
                  }}
                >
                  <Copy size={16} className="mr-2" />
                  Duplikuj
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => {
                    onDeleteSession(selectedSession.id)
                    setShowSessionDetails(false)
                    toast.success('Trening usunięty')
                  }}
                >
                  <Trash size={16} className="mr-2" />
                  Usuń
                </Button>
              </div>

              {!selectedSession.completed && (
                <Button
                  className="w-full"
                  onClick={() => {
                    onUpdateSession(selectedSession.id, { completed: true, status: 'completed' })
                    setShowSessionDetails(false)
                    toast.success('Trening oznaczony jako ukończony! 💪')
                  }}
                >
                  <CalendarCheck size={18} className="mr-2" />
                  Oznacz jako ukończony
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
