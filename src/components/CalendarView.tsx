import { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calendar as CalendarIcon, 
  CaretLeft, 
  CaretRight,
  CalendarPlus,
  Target,
  Barbell,
  List
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface CalendarEvent {
  id: string
  title: string
  type: 'event' | 'training' | 'goal'
  date: string
  time?: string
  location?: string
  color: string
}

interface CalendarViewProps {
  events: any[]
  trainingSessions: any[]
  goals: any[]
  onEventClick: (event: CalendarEvent) => void
  onCreateEvent: () => void
}

export function CalendarView({ 
  events, 
  trainingSessions, 
  goals, 
  onEventClick,
  onCreateEvent 
}: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<'month' | 'week'>('month')

  const calendarEvents = useMemo<CalendarEvent[]>(() => {
    const allEvents: CalendarEvent[] = []

    events.forEach(event => {
      allEvents.push({
        id: event.id,
        title: event.title,
        type: 'event',
        date: event.date,
        time: event.time,
        location: event.location,
        color: 'oklch(0.60 0.15 200)'
      })
    })

    trainingSessions.forEach(session => {
      allEvents.push({
        id: session.id,
        title: session.title,
        type: 'training',
        date: session.date,
        time: session.time,
        location: session.location,
        color: 'oklch(0.55 0.22 290)'
      })
    })

    goals.forEach(goal => {
      if (goal.deadline && !goal.completedAt) {
        allEvents.push({
          id: goal.id,
          title: `Cel: ${goal.title}`,
          type: 'goal',
          date: goal.deadline,
          color: 'oklch(0.70 0.20 50)'
        })
      }
    })

    return allEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  }, [events, trainingSessions, goals])

  const daysInMonth = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysCount = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: Array<{ date: Date | null; events: CalendarEvent[] }> = []

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({ date: null, events: [] })
    }

    for (let day = 1; day <= daysCount; day++) {
      const date = new Date(year, month, day)
      const dateStr = date.toISOString().split('T')[0]
      const dayEvents = calendarEvents.filter(e => e.date.startsWith(dateStr))
      days.push({ date, events: dayEvents })
    }

    return days
  }, [currentDate, calendarEvents])

  const weekDays = useMemo(() => {
    const startOfWeek = new Date(currentDate)
    const day = startOfWeek.getDay()
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1)
    startOfWeek.setDate(diff)

    const days: Array<{ date: Date; events: CalendarEvent[] }> = []

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      const dateStr = date.toISOString().split('T')[0]
      const dayEvents = calendarEvents.filter(e => e.date.startsWith(dateStr))
      days.push({ date, events: dayEvents })
    }

    return days
  }, [currentDate, calendarEvents])

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const nextWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + 7)
    setCurrentDate(newDate)
  }

  const prevWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() - 7)
    setCurrentDate(newDate)
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const monthName = currentDate.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' })
  const weekRange = `${weekDays[0]?.date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' })} - ${weekDays[6]?.date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'short', year: 'numeric' })}`

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon size={24} weight="duotone" className="text-primary" />
              Kalendarz aktywności
            </CardTitle>
            <CardDescription>
              Wszystkie wydarzenia, treningi i cele w jednym miejscu
            </CardDescription>
          </div>
          <Button onClick={onCreateEvent} className="btn-scale">
            <CalendarPlus size={18} className="mr-2" />
            <span className="hidden sm:inline">Dodaj wydarzenie</span>
            <span className="sm:hidden">Dodaj</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Tabs value={view} onValueChange={(v) => setView(v as 'month' | 'week')} className="flex-1">
            <TabsList className="grid w-full max-w-xs grid-cols-2">
              <TabsTrigger value="month">Miesiąc</TabsTrigger>
              <TabsTrigger value="week">Tydzień</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={view === 'month' ? prevMonth : prevWeek}
              className="btn-scale"
            >
              <CaretLeft size={16} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={goToToday}
              className="btn-scale min-w-24"
            >
              Dziś
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={view === 'month' ? nextMonth : nextWeek}
              className="btn-scale"
            >
              <CaretRight size={16} />
            </Button>
          </div>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold capitalize">
            {view === 'month' ? monthName : weekRange}
          </h2>
        </div>

        <div className="flex gap-4 justify-center flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: 'oklch(0.60 0.15 200)' }} />
            <span className="text-sm">Wydarzenia</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: 'oklch(0.55 0.22 290)' }} />
            <span className="text-sm">Treningi</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: 'oklch(0.70 0.20 50)' }} />
            <span className="text-sm">Cele</span>
          </div>
        </div>

        {view === 'month' ? (
          <div className="grid grid-cols-7 gap-1">
            {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(day => (
              <div key={day} className="text-center font-semibold text-sm p-2 text-muted-foreground">
                {day}
              </div>
            ))}
            
            {daysInMonth.map((day, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.01 }}
                className={`min-h-24 p-1 border rounded-lg ${
                  day.date ? 'bg-card hover:bg-muted/50 cursor-pointer' : 'bg-muted/20'
                } ${
                  day.date && day.date.toDateString() === new Date().toDateString()
                    ? 'ring-2 ring-primary'
                    : ''
                } transition-all`}
              >
                {day.date && (
                  <>
                    <div className="text-sm font-semibold mb-1">
                      {day.date.getDate()}
                    </div>
                    <div className="space-y-1">
                      {day.events.slice(0, 2).map(event => (
                        <div
                          key={event.id}
                          onClick={() => onEventClick(event)}
                          className="text-xs p-1 rounded truncate"
                          style={{ 
                            backgroundColor: event.color + '20',
                            borderLeft: `3px solid ${event.color}`
                          }}
                        >
                          {event.time && <span className="font-semibold">{event.time} </span>}
                          {event.title}
                        </div>
                      ))}
                      {day.events.length > 2 && (
                        <div className="text-xs text-muted-foreground pl-1">
                          +{day.events.length - 2} więcej
                        </div>
                      )}
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {weekDays.map((day, idx) => {
              const isToday = day.date.toDateString() === new Date().toDateString()
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`p-4 border rounded-lg ${
                    isToday ? 'ring-2 ring-primary bg-primary/5' : 'bg-card'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-center min-w-16">
                      <div className="text-sm text-muted-foreground">
                        {day.date.toLocaleDateString('pl-PL', { weekday: 'short' })}
                      </div>
                      <div className="text-2xl font-bold">
                        {day.date.getDate()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {day.date.toLocaleDateString('pl-PL', { month: 'short' })}
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      {day.events.length > 0 ? (
                        day.events.map(event => (
                          <div
                            key={event.id}
                            onClick={() => onEventClick(event)}
                            className="p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                            style={{ 
                              backgroundColor: event.color + '10',
                              borderLeft: `4px solid ${event.color}`
                            }}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  {event.type === 'event' && <CalendarPlus size={16} weight="duotone" />}
                                  {event.type === 'training' && <Barbell size={16} weight="duotone" />}
                                  {event.type === 'goal' && <Target size={16} weight="duotone" />}
                                  <span className="font-semibold">{event.title}</span>
                                </div>
                                {event.time && (
                                  <p className="text-sm text-muted-foreground">
                                    🕐 {event.time}
                                  </p>
                                )}
                                {event.location && (
                                  <p className="text-sm text-muted-foreground">
                                    📍 {event.location}
                                  </p>
                                )}
                              </div>
                              <Badge 
                                variant="secondary"
                                style={{ borderColor: event.color }}
                              >
                                {event.type === 'event' && 'Wydarzenie'}
                                {event.type === 'training' && 'Trening'}
                                {event.type === 'goal' && 'Cel'}
                              </Badge>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground italic">
                          Brak zaplanowanych aktywności
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}

        {calendarEvents.length === 0 && (
          <div className="text-center py-12">
            <CalendarIcon size={48} weight="duotone" className="mx-auto mb-4 text-muted-foreground" />
            <h3 className="font-semibold mb-2">Brak zaplanowanych aktywności</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Rozpocznij planowanie swoich wydarzeń, treningów i celów
            </p>
            <Button onClick={onCreateEvent} className="btn-scale">
              <CalendarPlus size={18} className="mr-2" />
              Dodaj pierwszą aktywność
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
