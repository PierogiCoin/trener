import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { TrainingProgress } from '@/types'
import { 
  TrendUp, 
  Barbell, 
  Clock, 
  CalendarBlank,
  Star
} from '@phosphor-icons/react'

interface TrainingHistoryProps {
  progress: TrainingProgress[]
  totalSessions: number
  totalHours: number
  currentStreak: number
}

export function TrainingHistory({ 
  progress, 
  totalSessions, 
  totalHours,
  currentStreak
}: TrainingHistoryProps) {
  const recentProgress = progress.slice(0, 10)
  const avgRating = progress
    .filter(p => p.rating)
    .reduce((acc, p) => acc + (p.rating || 0), 0) / progress.filter(p => p.rating).length || 0

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendUp size={20} className="text-primary" weight="duotone" />
          Historia Treningów
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-primary/5 rounded-lg">
            <Barbell size={24} className="mx-auto mb-2 text-primary" weight="duotone" />
            <p className="text-2xl font-bold">{totalSessions}</p>
            <p className="text-xs text-muted-foreground">Sesji</p>
          </div>
          <div className="text-center p-3 bg-secondary/5 rounded-lg">
            <Clock size={24} className="mx-auto mb-2 text-secondary" weight="duotone" />
            <p className="text-2xl font-bold">{totalHours}h</p>
            <p className="text-xs text-muted-foreground">Treningów</p>
          </div>
          <div className="text-center p-3 bg-accent/5 rounded-lg">
            <CalendarBlank size={24} className="mx-auto mb-2 text-accent" weight="duotone" />
            <p className="text-2xl font-bold">{currentStreak}</p>
            <p className="text-xs text-muted-foreground">Dni z rzędu</p>
          </div>
          <div className="text-center p-3 bg-primary/5 rounded-lg">
            <Star size={24} className="mx-auto mb-2 text-primary" weight="fill" />
            <p className="text-2xl font-bold">{avgRating.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">Śr. ocena</p>
          </div>
        </div>

        <Separator />

        <div>
          <h4 className="font-semibold mb-3 text-sm">Ostatnie sesje</h4>
          <ScrollArea className="h-[300px]">
            <div className="space-y-3">
              {recentProgress.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Barbell size={48} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Brak ukończonych sesji</p>
                  <p className="text-xs mt-1">Zarezerwuj swój pierwszy trening!</p>
                </div>
              ) : (
                recentProgress.map(session => (
                  <div 
                    key={session.id}
                    className="p-3 bg-muted/50 rounded-lg space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{session.date}</p>
                        <p className="text-xs text-muted-foreground">
                          {session.duration} min
                        </p>
                      </div>
                      {session.rating && (
                        <div className="flex items-center gap-1">
                          <Star size={14} weight="fill" className="text-primary" />
                          <span className="text-sm font-semibold">{session.rating}</span>
                        </div>
                      )}
                    </div>
                    {session.notes && (
                      <p className="text-xs text-muted-foreground italic">
                        "{session.notes}"
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  )
}
