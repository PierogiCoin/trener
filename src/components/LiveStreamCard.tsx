import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { LiveStream } from '@/types'
import { 
  Video, 
  Users, 
  Calendar, 
  Clock, 
  VideoCamera, 
  LockKey,
  CheckCircle,
  Play,
  Record
} from '@phosphor-icons/react'

interface LiveStreamCardProps {
  stream: LiveStream
  onJoin: (streamId: string) => void
  onPurchase: (streamId: string) => void
  isPurchased?: boolean
  onViewDetails: (streamId: string) => void
}

export function LiveStreamCard({ 
  stream, 
  onJoin, 
  onPurchase,
  isPurchased = false,
  onViewDetails 
}: LiveStreamCardProps) {
  const getStatusBadge = () => {
    switch (stream.status) {
      case 'live':
        return (
          <Badge className="bg-destructive text-destructive-foreground animate-pulse">
            <Record size={12} weight="fill" className="mr-1" />
            NA ŻYWO
          </Badge>
        )
      case 'scheduled':
        return (
          <Badge variant="secondary">
            <Calendar size={12} className="mr-1" />
            Zaplanowane
          </Badge>
        )
      case 'ended':
        return (
          <Badge variant="outline">
            Zakończone
          </Badge>
        )
      default:
        return null
    }
  }

  const getCategoryLabel = () => {
    switch (stream.category) {
      case 'workout':
        return 'Trening'
      case 'tutorial':
        return 'Tutorial'
      case 'qa':
        return 'Q&A'
      case 'workshop':
        return 'Warsztat'
      default:
        return 'Inne'
    }
  }

  const isFullyBooked = stream.maxParticipants && stream.currentParticipants >= stream.maxParticipants
  const spotsLeft = stream.maxParticipants ? stream.maxParticipants - stream.currentParticipants : null

  return (
    <Card className="card-hover overflow-hidden group relative h-full flex flex-col">
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        {getStatusBadge()}
        {stream.type === 'private' && (
          <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
            <LockKey size={12} className="mr-1" />
            Prywatne
          </Badge>
        )}
      </div>

      {stream.coverImage ? (
        <div className="relative h-48 bg-muted overflow-hidden">
          <img 
            src={stream.coverImage} 
            alt={stream.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
          
          {stream.status === 'live' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-destructive/90 flex items-center justify-center shadow-2xl animate-pulse">
                <Play size={32} weight="fill" className="text-white ml-1" />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="h-48 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <VideoCamera size={64} weight="duotone" className="text-primary/60 relative z-10" />
        </div>
      )}

      <CardHeader className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="text-xs">
            {getCategoryLabel()}
          </Badge>
          {stream.level && (
            <Badge variant="secondary" className="text-xs">
              {stream.level === 'beginner' ? 'Początkujący' : 
               stream.level === 'intermediate' ? 'Średnio zaawansowany' : 
               stream.level === 'advanced' ? 'Zaawansowany' : 'Wszystkie'}
            </Badge>
          )}
        </div>
        
        <h3 className="font-semibold text-base line-clamp-2 group-hover:text-primary transition-colors">
          {stream.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
          {stream.description}
        </p>

        <div className="space-y-2 mt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar size={14} />
            <span>{stream.scheduledDate} o {stream.scheduledTime}</span>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock size={14} />
            <span>{stream.duration} min</span>
          </div>

          {stream.maxParticipants && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Users size={14} />
              <span>
                {stream.currentParticipants}/{stream.maxParticipants} uczestników
              </span>
              {spotsLeft && spotsLeft <= 5 && spotsLeft > 0 && (
                <Badge variant="destructive" className="text-xs ml-auto">
                  Zostało {spotsLeft}!
                </Badge>
              )}
            </div>
          )}
        </div>

        {stream.recordingAvailable && stream.status !== 'live' && (
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground bg-muted/50 px-3 py-2 rounded-lg">
            <Video size={14} />
            <span>Nagranie dostępne po zakończeniu</span>
            {stream.recordingPrice && stream.recordingPrice > 0 && (
              <span className="ml-auto font-semibold">+{stream.recordingPrice} PLN</span>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 mt-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold">
            {stream.hostName.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium truncate">{stream.hostName}</p>
          </div>
        </div>
      </CardHeader>

      <CardFooter className="flex flex-col gap-3 border-t pt-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">
              {stream.price} {stream.currency}
            </span>
            {stream.type === 'group' && (
              <span className="text-xs text-muted-foreground">za osobę</span>
            )}
          </div>
          
          <Button 
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails(stream.id)}
            className="btn-scale"
          >
            Szczegóły
          </Button>
        </div>

        {stream.status === 'live' && isPurchased ? (
          <Button 
            onClick={() => onJoin(stream.id)}
            className="w-full btn-scale bg-destructive hover:bg-destructive/90"
          >
            <Play size={18} weight="fill" className="mr-2" />
            Dołącz teraz
          </Button>
        ) : isPurchased ? (
          <Button 
            variant="outline"
            className="w-full"
            disabled
          >
            <CheckCircle size={18} weight="fill" className="mr-2 text-primary" />
            Zakupione
          </Button>
        ) : isFullyBooked ? (
          <Button 
            variant="outline"
            className="w-full"
            disabled
          >
            Wyprzedane
          </Button>
        ) : (
          <Button 
            onClick={() => onPurchase(stream.id)}
            className="w-full btn-scale"
            disabled={stream.status === 'ended' || stream.status === 'cancelled'}
          >
            <VideoCamera size={18} className="mr-2" />
            {stream.status === 'ended' ? 'Zakończone' : 'Zarezerwuj miejsce'}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
