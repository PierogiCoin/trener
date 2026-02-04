import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Event } from '@/types'
import { Calendar, Clock, MapPin, Users } from '@phosphor-icons/react'

interface EventCardProps {
  event: Event
  onJoin: () => void
  hasJoined?: boolean
}

export function EventCard({ event, onJoin, hasJoined = false }: EventCardProps) {
  const spotsLeft = event.maxAttendees - event.attendees

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg leading-tight flex-1 pr-2">
            {event.title}
          </CardTitle>
          {spotsLeft <= 3 && spotsLeft > 0 && (
            <Badge variant="destructive" className="text-xs">
              {spotsLeft} miejsc
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar size={16} />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock size={16} />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users size={16} />
            <span>{event.attendees}/{event.maxAttendees} uczestników</span>
          </div>
        </div>
        <Button 
          className="w-full" 
          variant={hasJoined ? "secondary" : "default"}
          disabled={event.attendees >= event.maxAttendees || hasJoined}
          onClick={onJoin}
        >
          {hasJoined ? 'Zapisany' : event.attendees >= event.maxAttendees ? 'Brak miejsc' : 'Dołącz do wydarzenia'}
        </Button>
      </CardContent>
    </Card>
  )
}
