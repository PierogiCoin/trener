import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  CalendarPlus, 
  Users, 
  Trophy, 
  Barbell, 
  Article,
  Target
} from '@phosphor-icons/react'

interface QuickLinksProps {
  onNavigate: (tab: string) => void
}

export function QuickLinks({ onNavigate }: QuickLinksProps) {
  const links = [
    {
      icon: Article,
      label: 'Tablica',
      tab: 'feed',
      color: 'text-primary'
    },
    {
      icon: Users,
      label: 'Ludzie',
      tab: 'people',
      color: 'text-secondary'
    },
    {
      icon: CalendarPlus,
      label: 'Wydarzenia',
      tab: 'events',
      color: 'text-accent'
    },
    {
      icon: Target,
      label: 'Cele',
      tab: 'goals',
      color: 'text-primary'
    },
    {
      icon: Trophy,
      label: 'Ranking',
      tab: 'leaderboard',
      color: 'text-amber-500'
    },
    {
      icon: Barbell,
      label: 'Trenerzy',
      tab: 'trainers',
      color: 'text-secondary'
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Szybkie linki</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <Button
                key={link.tab}
                variant="ghost"
                size="sm"
                className="justify-start h-auto py-2"
                onClick={() => onNavigate(link.tab)}
              >
                <Icon size={16} weight="duotone" className={`mr-2 ${link.color}`} />
                <span className="text-xs">{link.label}</span>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
