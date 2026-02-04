import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from '@/components/ui/popover'
import { Separator } from '@/components/ui/separator'
import { 
  Article, 
  Sparkle, 
  Users, 
  CalendarPlus, 
  Target, 
  Trophy,
  Compass,
  RocketLaunch,
  Barbell,
  TrendUp,
  UserCircle,
  Lock
} from '@phosphor-icons/react'

interface QuickNavProps {
  onNavigate: (tab: string) => void
  hasSpheres: boolean
}

export function QuickNav({ onNavigate, hasSpheres }: QuickNavProps) {
  const [open, setOpen] = useState(false)

  const quickLinks = [
    { icon: Article, label: 'Tablica', value: 'feed', disabled: false },
    { icon: Sparkle, label: 'Sfery', value: 'spheres', disabled: false },
    { icon: Users, label: 'Ludzie', value: 'people', disabled: !hasSpheres, requiresSpheres: true },
    { icon: UserCircle, label: 'Obserwowani', value: 'following', disabled: false },
    { icon: CalendarPlus, label: 'Wydarzenia', value: 'events', disabled: !hasSpheres, requiresSpheres: true },
    { icon: Target, label: 'Wyzwania', value: 'challenges', disabled: false },
    { icon: Trophy, label: 'Osiągnięcia', value: 'achievements', disabled: false },
    { icon: RocketLaunch, label: 'Ranking', value: 'leaderboard', disabled: false },
    { icon: Barbell, label: 'Trenerzy', value: 'trainers', disabled: false },
    { icon: TrendUp, label: 'Postępy', value: 'progress', disabled: false },
  ]

  const handleNavigate = (value: string) => {
    onNavigate(value)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="hidden lg:flex btn-scale">
          <Compass size={20} weight="duotone" />
          <span className="ml-2">Nawigacja</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96" align="end">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Compass size={20} weight="duotone" className="text-primary" />
            <h4 className="font-semibold text-base">Szybka nawigacja</h4>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {quickLinks.map((link) => {
              const Icon = link.icon
              return (
                <Button
                  key={link.value}
                  variant="ghost"
                  size="sm"
                  disabled={link.disabled}
                  onClick={() => !link.disabled && handleNavigate(link.value)}
                  className="justify-start h-auto py-3 px-3 hover:bg-primary/10 transition-all duration-200 group relative disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Icon 
                    size={18} 
                    weight="duotone" 
                    className="mr-2 flex-shrink-0 transition-transform group-hover:scale-110" 
                  />
                  <span className="text-sm flex-1 text-left">{link.label}</span>
                  {link.disabled && link.requiresSpheres && (
                    <Lock size={14} className="ml-1 text-muted-foreground opacity-50" />
                  )}
                </Button>
              )
            })}
          </div>
          {!hasSpheres && (
            <>
              <Separator className="my-2" />
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                <div className="flex items-start gap-2">
                  <Lock size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-medium text-foreground">Odblokuj więcej!</span>
                    <br />
                    Wybierz sfery, aby uzyskać dostęp do sekcji "Ludzie" i "Wydarzenia"
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
