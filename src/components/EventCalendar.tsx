import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, CaretLeft, CaretRight, CalendarCheck, MapPin, Users } from '@phosphor-icons/react'
import { Event } from '@/types'

interface EventCalendarProps {
  events: Event[]
  joinedEventIds: string[]
  onViewEvent: (eventId: string) => void
  onJoinEvent: (eventId: string) => void
}

export function EventCalendar({ 
  events, 
  joinedEventIds,
  onViewEvent,
  onJoinEvent 
}: EventCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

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

  const getEventsForDay = (day: number) => {
    const dateStr = `${day} ${monthNames[currentDate.getMonth()].toLowerCase()} ${currentDate.getFullYear()}`
    return events.filter(event => {
      const eventDate = event.date.toLowerCase()
      return eventDate.includes(dateStr) || 
             eventDate.includes(`${day} ${monthNames[currentDate.getMonth()].slice(0, 3).toLowerCase()}`)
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
      const dayEvents = getEventsForDay(day)
      const isToday = isCurrentMonth && day === today.getDate()
      const hasEvents = dayEvents.length > 0
      const hasJoinedEvents = dayEvents.some(e => joinedEventIds.includes(e.id))

      days.push(
        <div
          key={day}
          className={`aspect-square p-1 border rounded-lg transition-all cursor-pointer ${
            isToday 
              ? 'bg-primary/10 border-primary' 
              : hasEvents
              ? 'bg-accent/5 border-accent/20 hover:bg-accent/10'
              : 'hover:bg-muted/50'
          }`}
          onClick={() => dayEvents.length > 0 && onViewEvent(dayEvents[0].id)}
        >
          <div className="h-full flex flex-col">
            <div className={`text-xs font-semibold mb-1 ${isToday ? 'text-primary' : ''}`}>
              {day}
            </div>
            {hasJoinedEvents && (
              <div className="mt-auto">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              </div>
            )}
            {hasEvents && !hasJoinedEvents && (
              <div className="mt-auto">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              </div>
            )}
          </div>
        </div>
      )
    }

    return days
  }

  const upcomingEvents = events
    .filter(e => {
      const eventMonth = monthNames.findIndex(m => 
        e.date.toLowerCase().includes(m.toLowerCase())
      )
      return eventMonth === currentDate.getMonth()
    })
    .slice(0, 3)

  return (
    <Card className="shadow-smooth">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar size={24} weight="duotone" className="text-primary" />
          Kalendarz wydarzeń
        </CardTitle>
        <CardDescription>
          Zobacz wszystkie nadchodzące wydarzenia
        </CardDescription>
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

          <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span>Zapisane</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent" />
              <span>Dostępne</span>
            </div>
          </div>
        </div>

        {upcomingEvents.length > 0 && (
          <div className="space-y-3 pt-4 border-t">
            <h4 className="font-semibold text-sm">
              Wydarzenia w tym miesiącu ({upcomingEvents.length})
            </h4>
            <div className="space-y-2">
              {upcomingEvents.map(event => (
                <div
                  key={event.id}
                  className="p-3 rounded-lg border hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => onViewEvent(event.id)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h5 className="font-semibold text-sm line-clamp-1">
                      {event.title}
                    </h5>
                    {joinedEventIds.includes(event.id) && (
                      <Badge className="bg-green-500 hover:bg-green-600 text-xs shrink-0">
                        Zapisany
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <CalendarCheck size={12} />
                      <span>{event.date} o {event.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin size={12} />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users size={12} />
                      <span>{event.attendees}/{event.maxAttendees}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
