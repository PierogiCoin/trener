import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Trainer } from '@/types'
import { Star, MapPin, Calendar, SealCheck, Certificate, Clock } from '@phosphor-icons/react'

interface TrainerProfileProps {
  trainer: Trainer | null
  isOpen: boolean
  onClose: () => void
  onBookSession: (trainerId: string) => void
}

export function TrainerProfile({ trainer, isOpen, onClose, onBookSession }: TrainerProfileProps) {
  if (!trainer) return null

  const initials = trainer.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <DialogTitle className="text-2xl">{trainer.name}</DialogTitle>
                {trainer.verified && (
                  <SealCheck size={24} weight="fill" className="text-primary" />
                )}
              </div>
              <DialogDescription className="flex items-center gap-1 mt-1">
                <MapPin size={14} />
                {trainer.location} • {trainer.distance} km od Ciebie
              </DialogDescription>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <Star size={18} weight="fill" className="text-accent" />
                  <span className="font-semibold">{trainer.rating.toFixed(1)}</span>
                  <span className="text-sm text-muted-foreground">({trainer.reviewCount} opinii)</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {trainer.experience} {trainer.experience === 1 ? 'rok' : 'lat'} doświadczenia
                </span>
              </div>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">O mnie</h3>
            <p className="text-muted-foreground">{trainer.bio}</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Certificate size={20} />
              Specjalizacje
            </h3>
            <div className="flex flex-wrap gap-2">
              {trainer.specializations.map((spec) => (
                <Badge key={spec} variant="secondary">
                  {spec}
                </Badge>
              ))}
            </div>
          </div>

          {trainer.certifications.length > 0 && (
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <SealCheck size={20} />
                Certyfikaty
              </h3>
              <ul className="space-y-2">
                {trainer.certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Clock size={20} />
              Dostępność
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {trainer.availability.map((day) => (
                <div key={day.day} className="p-3 bg-muted/50 rounded-lg">
                  <p className="font-medium text-sm mb-1">{day.day}</p>
                  <div className="flex flex-wrap gap-1">
                    {day.slots.map((slot) => (
                      <Badge key={slot} variant="outline" className="text-xs">
                        {slot}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Stawka godzinowa</p>
                <p className="text-3xl font-bold text-primary">{trainer.hourlyRate} zł</p>
              </div>
              <Button size="lg" onClick={() => {
                onBookSession(trainer.id)
                onClose()
              }}>
                <Calendar size={20} className="mr-2" />
                Zarezerwuj sesję
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
