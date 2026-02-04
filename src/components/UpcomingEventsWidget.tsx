import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CalendarCheck, MapPin, Users, Clock, ArrowRight, Confetti } from '@phosphor-icons/react'
import { Event } from '@/types'

interface UpcomingEventsWidgetProps {
  events: Event[]
  joinedEventIds: string[]
  onJoinEvent: (eventId: string) => void
  onViewEvent: (eventId: string) => void
}

function parseEventDate(dateStr: string, timeStr: string): Date {
  const months: Record<string, number> = {
    'stycznia': 0, 'lutego': 1, 'marca': 2, 'kwietnia': 3,
    'maja': 4, 'czerwca': 5, 'lipca': 6, 'sierpnia': 7,
    'września': 8, 'października': 9, 'listopada': 10, 'grudnia': 11
  }
  
  const parts = dateStr.split(' ')
  if (parts.length === 3) {
    const day = parseInt(parts[0])
    const month = months[parts[1]]
    const year = parseInt(parts[2])
    
    if (!isNaN(day) && month !== undefined && !isNaN(year)) {
      const [hours, minutes] = timeStr.split(':').map(n => parseInt(n))
      const date = new Date(year, month, day, hours || 0, minutes || 0)
      return date
    }
  }
  
  return new Date()
}

function isEventToday(dateStr: string): boolean {
  const today = new Date()
  const parts = dateStr.split(' ')
  if (parts.length === 3) {
    const day = parseInt(parts[0])
    const months: Record<string, number> = {
      'stycznia': 0, 'lutego': 1, 'marca': 2, 'kwietnia': 3,
      'maja': 4, 'czerwca': 5, 'lipca': 6, 'sierpnia': 7,
      'września': 8, 'października': 9, 'listopada': 10, 'grudnia': 11
    }
    const month = months[parts[1]]
    const year = parseInt(parts[2])
    
    return today.getDate() === day && 
           today.getMonth() === month && 
           today.getFullYear() === year
  }
  return false
}

function isEventTomorrow(dateStr: string): boolean {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  
  const parts = dateStr.split(' ')
  if (parts.length === 3) {
    const day = parseInt(parts[0])
    const months: Record<string, number> = {
      'stycznia': 0, 'lutego': 1, 'marca': 2, 'kwietnia': 3,
      'maja': 4, 'czerwca': 5, 'lipca': 6, 'sierpnia': 7,
      'września': 8, 'października': 9, 'listopada': 10, 'grudnia': 11
    }
    const month = months[parts[1]]
    const year = parseInt(parts[2])
    
    return tomorrow.getDate() === day && 
           tomorrow.getMonth() === month && 
           tomorrow.getFullYear() === year
  }
  return false
}

export function UpcomingEventsWidget({ 
  events, 
  joinedEventIds,
  onJoinEvent,
  onViewEvent 
}: UpcomingEventsWidgetProps) {
  const joinedEvents = events.filter(e => joinedEventIds.includes(e.id))
  
  const upcomingEvents = joinedEvents
    .map(event => ({
      ...event,
      parsedDate: parseEventDate(event.date, event.time)
    }))
    .sort((a, b) => a.parsedDate.getTime() - b.parsedDate.getTime())
    .slice(0, 3)

  if (upcomingEvents.length === 0) {
    return null
  }

  return (
    <Card className="shadow-smooth border-primary/10">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <CalendarCheck size={20} weight="duotone" className="text-primary" />
              Twoje nadchodzące wydarzenia
            </CardTitle>
            <CardDescription className="mt-1">
              {upcomingEvents.length} {upcomingEvents.length === 1 ? 'zaplanowane wydarzenie' : 'zaplanowanych wydarzeń'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {upcomingEvents.map((event, index) => {
          const isToday = isEventToday(event.date)
          const isTomorrow = isEventTomorrow(event.date)
          const spotsLeft = event.maxAttendees - event.attendees
          const almostFull = spotsLeft <= 2 && spotsLeft > 0
          
          return (
            <div key={event.id}>
              {index > 0 && <Separator className="my-3" />}
              <div
                className="group cursor-pointer space-y-2.5"
                onClick={() => onViewEvent(event.id)}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                    {event.title}
                  </h4>
                  <div className="flex flex-col gap-1 shrink-0">
                    <Badge 
                      variant="secondary" 
                      className="text-xs font-medium"
                    >
                      Zapisany
                    </Badge>
                    {isToday && (
                      <Badge 
                        className="text-xs font-medium bg-accent text-accent-foreground animate-pulse"
                      >
                        Dziś!
                      </Badge>
                    )}
                    {isTomorrow && (
                      <Badge 
                        className="text-xs font-medium bg-primary/10 text-primary"
                      >
                        Jutro
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock size={14} className="shrink-0" weight="duotone" />
                    <span className="font-medium">{event.date} o {event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin size={14} className="shrink-0" weight="duotone" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Users size={14} className="shrink-0" weight="duotone" />
                    <span className={almostFull ? "text-accent font-semibold" : "text-muted-foreground"}>
                      {event.attendees}/{event.maxAttendees} uczestników
                    </span>
                    {almostFull && (
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5 border-accent text-accent">
                        Ostatnie miejsca!
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Zobacz szczegóły</span>
                  <ArrowRight size={14} weight="bold" />
                </div>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
