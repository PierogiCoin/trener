import { Card, CardContent } from '@/components/ui/card'
import { Users, CalendarPlus, TrendUp } from '@phosphor-icons/react'

interface SphereStatsProps {
  sphereName: string
  userCount: number
  eventCount: number
  growthRate: number
}

export function SphereStats({ sphereName, userCount, eventCount, growthRate }: SphereStatsProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            <Users size={32} weight="duotone" className="text-primary mb-2" />
            <p className="text-2xl font-bold">{userCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Aktywnych użytkowników</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            <CalendarPlus size={32} weight="duotone" className="text-secondary mb-2" />
            <p className="text-2xl font-bold">{eventCount}</p>
            <p className="text-xs text-muted-foreground mt-1">Wydarzeń w tym miesiącu</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            <TrendUp size={32} weight="duotone" className="text-accent mb-2" />
            <p className="text-2xl font-bold">+{growthRate}%</p>
            <p className="text-xs text-muted-foreground mt-1">Wzrost społeczności</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
