import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { TrainingSession } from '@/types'
import { Calendar, Clock, MapPin, Users, CurrencyDollar, Play, Video } from '@phosphor-icons/react'

interface SessionCardProps {
  session: TrainingSession
  onBook: (sessionId: string) => void
  onStartLive?: (sessionId: string) => void
  onJoinLive?: (sessionId: string) => void
  isBooked?: boolean
  isTrainer?: boolean
}

export function SessionCard({ session, onBook, onStartLive, onJoinLive, isBooked, isTrainer }: SessionCardProps) {
  const spotsLeft = session.type === 'group' && session.maxParticipants
    ? session.maxParticipants - session.currentParticipants
    : null

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'beginner': return 'Początkujący'
      case 'intermediate': return 'Średniozaawansowany'
      case 'advanced': return 'Zaawansowany'
      case 'all': return 'Wszystkie poziomy'
      default: return level
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-lg line-clamp-1">{session.title}</h3>
          <div className="flex gap-1 flex-shrink-0">
            <Badge variant={session.type === 'group' ? 'secondary' : 'default'}>
              {session.type === 'group' ? 'Grupowe' : 'Indywidualne'}
            </Badge>
            {session.isLive && (
              <Badge className="bg-red-500 text-white animate-pulse">
                <Video size={12} weight="fill" className="mr-1" />
                LIVE
              </Badge>
            )}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">{session.trainerName}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{session.description}</p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar size={16} className="flex-shrink-0" />
            <span>{session.date}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock size={16} className="flex-shrink-0" />
            <span>{session.time} ({session.duration} min)</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin size={16} className="flex-shrink-0" />
            <span className="line-clamp-1">{session.location}</span>
          </div>
          {session.type === 'group' && session.maxParticipants && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users size={16} className="flex-shrink-0" />
              <span>
                {session.currentParticipants}/{session.maxParticipants} uczestników
                {spotsLeft && spotsLeft > 0 && (
                  <span className="text-accent ml-1">
                    (zostało {spotsLeft})
                  </span>
                )}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {getLevelLabel(session.level)}
            </Badge>
          </div>
        </div>
        <div className="pt-2 border-t">
          <div className="flex items-center gap-1">
            <CurrencyDollar size={18} className="text-primary" />
            <span className="text-xl font-bold text-primary">{session.price} zł</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        {session.isLive && !isTrainer && onJoinLive && (
          <Button 
            className="flex-1 bg-red-500 hover:bg-red-600" 
            onClick={() => onJoinLive(session.id)}
          >
            <Video size={18} weight="fill" className="mr-2" />
            Dołącz do LIVE
          </Button>
        )}
        {isTrainer && onStartLive && !session.isLive && (
          <Button 
            className="flex-1" 
            onClick={() => onStartLive(session.id)}
            variant="default"
          >
            <Play size={18} weight="fill" className="mr-2" />
            Rozpocznij LIVE
          </Button>
        )}
        {!session.isLive && !isTrainer && (
          <Button 
            className="flex-1" 
            onClick={() => onBook(session.id)}
            disabled={isBooked || (session.type === 'group' && spotsLeft === 0)}
          >
            {isBooked ? 'Zarezerwowano' : spotsLeft === 0 ? 'Brak miejsc' : 'Zarezerwuj sesję'}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
