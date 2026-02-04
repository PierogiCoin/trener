import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Bell, BellSlash, Clock } from '@phosphor-icons/react'
import { toast } from 'sonner'
import type { Event } from '@/types'

interface EventRemindersProps {
  events: Event[]
  joinedEventIds: string[]
  onViewEvent: (eventId: string) => void
}

export function EventReminders({ events, joinedEventIds, onViewEvent }: EventRemindersProps) {
  const [reminders, setReminders] = useState<Record<string, boolean>>({})
  const [upcomingEvents, setUpcomingEvents] = useState<Event[]>([])

  useEffect(() => {
    const joined = events.filter(e => joinedEventIds.includes(e.id))
    
    const now = new Date()
    const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000)
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
    
    const upcoming = joined.filter(event => {
      const eventDate = new Date(event.date)
      return eventDate >= now && eventDate <= tomorrow
    })
    
    setUpcomingEvents(upcoming)
    
    const savedReminders = localStorage.getItem('event-reminders')
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders))
    }
  }, [events, joinedEventIds])

  const toggleReminder = (eventId: string) => {
    setReminders(prev => {
      const newReminders = { ...prev, [eventId]: !prev[eventId] }
      localStorage.setItem('event-reminders', JSON.stringify(newReminders))
      
      if (newReminders[eventId]) {
        toast.success('Przypomnienie włączone', {
          description: 'Dostaniesz powiadomienie 1h przed wydarzeniem'
        })
      } else {
        toast.info('Przypomnienie wyłączone')
      }
      
      return newReminders
    })
  }

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date()
      
      upcomingEvents.forEach(event => {
        if (!reminders[event.id]) return
        
        const eventDate = new Date(event.date)
        const oneHourBefore = new Date(eventDate.getTime() - 60 * 60 * 1000)
        
        const diff = oneHourBefore.getTime() - now.getTime()
        
        if (diff > 0 && diff < 60000) {
          toast.info('Przypomnienie o wydarzeniu', {
            description: `${event.title} zaczyna się za godzinę!`,
            duration: 10000,
            action: {
              label: 'Zobacz',
              onClick: () => onViewEvent(event.id)
            }
          })
        }
      })
    }
    
    const interval = setInterval(checkReminders, 60000)
    checkReminders()
    
    return () => clearInterval(interval)
  }, [upcomingEvents, reminders, onViewEvent])

  if (upcomingEvents.length === 0) {
    return null
  }

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Clock size={20} weight="duotone" className="text-primary" />
          Nadchodzące wydarzenia
        </CardTitle>
        <CardDescription>
          Wydarzenia w najbliższych 24 godzinach
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {upcomingEvents.map(event => (
          <div 
            key={event.id}
            className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-background transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{event.title}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="text-xs">
                  {event.date} • {event.time}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-3">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => toggleReminder(event.id)}
                className="h-8 w-8 p-0"
              >
                {reminders[event.id] ? (
                  <Bell size={18} weight="fill" className="text-primary" />
                ) : (
                  <BellSlash size={18} weight="duotone" className="text-muted-foreground" />
                )}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onViewEvent(event.id)}
                className="h-8"
              >
                Zobacz
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
