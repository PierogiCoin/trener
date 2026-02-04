import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Trainer } from '@/types'
import { Star, MapPin, Calendar, SealCheck } from '@phosphor-icons/react'

interface TrainerCardProps {
  trainer: Trainer
  onBookSession: (trainerId: string) => void
  onViewProfile: (trainerId: string) => void
}

export function TrainerCard({ trainer, onBookSession, onViewProfile }: TrainerCardProps) {
  const initials = trainer.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card className="luxury-card card-hover perspective-card overflow-hidden border-2 border-transparent hover:border-primary/15 transition-all duration-300">
      <CardHeader className="space-y-3">
        <div className="flex items-start gap-3">
          <Avatar className="w-14 h-14">
            <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg truncate">{trainer.name}</h3>
              {trainer.verified && (
                <SealCheck size={20} weight="fill" className="text-primary flex-shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
              <MapPin size={14} />
              <span className="truncate">{trainer.location}</span>
              <span className="text-xs">• {trainer.distance} km</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star size={16} weight="fill" className="text-accent" />
            <span className="font-semibold">{trainer.rating.toFixed(1)}</span>
            <span className="text-sm text-muted-foreground">({trainer.reviewCount})</span>
          </div>
          <span className="text-sm text-muted-foreground">
            {trainer.experience} {trainer.experience === 1 ? 'rok' : 'lat'} doświadczenia
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{trainer.bio}</p>
        <div className="flex flex-wrap gap-1.5">
          {trainer.specializations.slice(0, 3).map((spec) => (
            <Badge key={spec} variant="secondary" className="text-xs">
              {spec}
            </Badge>
          ))}
          {trainer.specializations.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{trainer.specializations.length - 3}
            </Badge>
          )}
        </div>
        <div className="pt-2 border-t">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-primary">{trainer.hourlyRate} zł</span>
            <span className="text-sm text-muted-foreground">/godz</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline" className="flex-1" onClick={() => onViewProfile(trainer.id)}>
          Profil
        </Button>
        <Button className="flex-1" onClick={() => onBookSession(trainer.id)}>
          <Calendar size={16} className="mr-2" />
          Rezerwuj
        </Button>
      </CardFooter>
    </Card>
  )
}
