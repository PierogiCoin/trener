import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Heart, ShareNetwork, Info } from '@phosphor-icons/react'
import { Event } from '@/types'

interface EnhancedEventCardProps {
  event: Event
  onJoin: () => void
  hasJoined: boolean
  isFavorite?: boolean
  onToggleFavorite?: () => void
  onShare?: () => void
  onViewDetails?: () => void
}

export function EnhancedEventCard({ 
  event, 
  onJoin, 
  hasJoined, 
  isFavorite = false,
  onToggleFavorite,
  onShare,
  onViewDetails
}: EnhancedEventCardProps) {
  const spotsLeft = event.maxAttendees - event.attendees
  const isFull = spotsLeft <= 0

  return (
    <Card className="luxury-card card-hover perspective-card overflow-hidden border-2 border-transparent hover:border-primary/15 transition-all duration-300 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors cursor-pointer" onClick={onViewDetails}>
            {event.title}
          </CardTitle>
          <div className="flex gap-1 flex-shrink-0">
            {onToggleFavorite && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 btn-scale"
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleFavorite()
                }}
              >
                <Heart 
                  size={16} 
                  weight={isFavorite ? 'fill' : 'regular'}
                  className={isFavorite ? 'text-destructive' : ''}
                />
              </Button>
            )}
            {onShare && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 btn-scale"
                onClick={(e) => {
                  e.stopPropagation()
                  onShare()
                }}
              >
                <ShareNetwork size={16} weight="duotone" />
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1 text-sm">
          <p className="text-muted-foreground line-clamp-1">{event.location}</p>
          <p className="font-medium">{event.date} • {event.time}</p>
        </div>
        
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Badge variant={isFull ? 'destructive' : 'secondary'}>
              {event.attendees}/{event.maxAttendees} osób
            </Badge>
            {spotsLeft > 0 && spotsLeft <= 3 && (
              <Badge variant="outline" className="text-accent border-accent/30">
                Ostatnie {spotsLeft}!
              </Badge>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <Button 
            className="flex-1 btn-scale" 
            onClick={(e) => {
              e.stopPropagation()
              onJoin()
            }}
            disabled={hasJoined || isFull}
            variant={hasJoined ? 'secondary' : 'default'}
          >
            {hasJoined ? 'Zapisany' : isFull ? 'Brak miejsc' : 'Dołącz'}
          </Button>
          {onViewDetails && (
            <Button
              variant="outline"
              size="icon"
              onClick={(e) => {
                e.stopPropagation()
                onViewDetails()
              }}
              className="btn-scale"
            >
              <Info size={18} weight="duotone" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
