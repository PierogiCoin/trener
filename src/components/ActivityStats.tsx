import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Trophy, Fire, Calendar, TrendUp } from '@phosphor-icons/react'

interface ActivityStatsProps {
  eventsAttended: number
  eventsOrganized: number
  currentStreak: number
  totalEnergy: number
  onNavigate?: (tab: string) => void
}

export function ActivityStats({ eventsAttended, eventsOrganized, currentStreak, totalEnergy, onNavigate }: ActivityStatsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Twoja aktywność</CardTitle>
        <CardDescription>Statystyki ostatnich 30 dni</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-primary" />
              <span className="text-sm font-medium">Wydarzenia</span>
            </div>
            <span className="text-sm font-bold">{eventsAttended}</span>
          </div>
          <Progress value={(eventsAttended / 20) * 100} className="h-2" />
          <p className="text-xs text-muted-foreground">Cel: 20 wydarzeń miesięcznie</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy size={18} className="text-accent" />
              <span className="text-sm font-medium">Zorganizowane</span>
            </div>
            <span className="text-sm font-bold">{eventsOrganized}</span>
          </div>
          <Progress value={(eventsOrganized / 5) * 100} className="h-2" />
          <p className="text-xs text-muted-foreground">Cel: 5 wydarzeń miesięcznie</p>
        </div>

        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2">
            <Fire size={20} weight="fill" className="text-orange-500" />
            <span className="text-sm font-medium">Seria dni</span>
          </div>
          <span className="text-lg font-bold">{currentStreak}</span>
        </div>

        {onNavigate && (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => onNavigate('achievements')}
          >
            <TrendUp size={16} className="mr-2" />
            Zobacz osiągnięcia
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
