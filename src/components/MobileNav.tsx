import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { 
  Article, 
  Sparkle, 
  Users, 
  CalendarPlus, 
  Target, 
  Trophy, 
  RocketLaunch, 
  Barbell, 
  TrendUp, 
  UserCircle,
  List,
  Lock,
  UserCircleGear,
  ShoppingBag,
  Archive,
  CurrencyDollar
} from '@phosphor-icons/react'
import { useState } from 'react'

interface MobileNavProps {
  activeTab: string
  onTabChange: (tab: string) => void
  hasSpheres: boolean
  followingCount?: number
  isTrainerMode?: boolean
  onToggleTrainerMode?: () => void
  pendingBookings?: number
}

export function MobileNav({ 
  activeTab, 
  onTabChange, 
  hasSpheres, 
  followingCount = 0,
  isTrainerMode = false,
  onToggleTrainerMode,
  pendingBookings = 0
}: MobileNavProps) {
  const [open, setOpen] = useState(false)

  const userNavItems = [
    { value: 'feed', icon: Article, label: 'Tablica', disabled: false, requiresSpheres: false },
    { value: 'recommendations', icon: Sparkle, label: 'Rekomendacje', disabled: false, requiresSpheres: false },
    { value: 'spheres', icon: Sparkle, label: 'Sfery', disabled: false, requiresSpheres: false },
    { value: 'people', icon: Users, label: 'Ludzie', disabled: !hasSpheres, requiresSpheres: true },
    { value: 'following', icon: UserCircle, label: 'Obserwowani', disabled: false, requiresSpheres: false, badge: followingCount > 0 ? followingCount : undefined },
    { value: 'events', icon: CalendarPlus, label: 'Wydarzenia', disabled: !hasSpheres, requiresSpheres: true },
    { value: 'challenges', icon: Target, label: 'Wyzwania', disabled: false, requiresSpheres: false },
    { value: 'goals', icon: Target, label: 'Cele', disabled: false, requiresSpheres: false },
    { value: 'achievements', icon: Trophy, label: 'Osiągnięcia', disabled: false, requiresSpheres: false },
    { value: 'leaderboard', icon: RocketLaunch, label: 'Ranking', disabled: false, requiresSpheres: false },
    { value: 'trainers', icon: Barbell, label: 'Trenerzy', disabled: false, requiresSpheres: false },
    { value: 'progress', icon: TrendUp, label: 'Postępy', disabled: false, requiresSpheres: false },
    { value: 'marketplace', icon: ShoppingBag, label: 'Sklep', disabled: false, requiresSpheres: false },
    { value: 'library', icon: Archive, label: 'Biblioteka', disabled: false, requiresSpheres: false },
    { value: 'platform-owner', icon: Trophy, label: 'Moje Zarobki (VIP)', disabled: false, requiresSpheres: false, isVip: true },
  ]

  const trainerNavItems = [
    { value: 'trainer-dashboard', icon: TrendUp, label: 'Panel główny', disabled: false, requiresSpheres: false },
    { value: 'trainer-sessions', icon: Barbell, label: 'Moje sesje', disabled: false, requiresSpheres: false },
    { value: 'trainer-bookings', icon: CalendarPlus, label: 'Rezerwacje', disabled: false, requiresSpheres: false, badge: pendingBookings > 0 ? pendingBookings : undefined },
    { value: 'trainer-clients', icon: Users, label: 'Klienci', disabled: false, requiresSpheres: false },
    { value: 'trainer-schedule', icon: CalendarPlus, label: 'Harmonogram', disabled: false, requiresSpheres: false },
    { value: 'trainer-marketplace', icon: ShoppingBag, label: 'Moje produkty', disabled: false, requiresSpheres: false },
    { value: 'trainer-reviews', icon: Trophy, label: 'Opinie', disabled: false, requiresSpheres: false },
  ]

  const navItems = isTrainerMode ? trainerNavItems : userNavItems

  const handleNavClick = (value: string) => {
    onTabChange(value)
    setOpen(false)
  }

  const handleToggleMode = () => {
    if (onToggleTrainerMode) {
      onToggleTrainerMode()
      setOpen(false)
    }
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="lg:hidden btn-scale">
          <List size={24} weight="bold" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80 sm:w-96">
        <SheetHeader>
          <SheetTitle className="text-xl flex items-center gap-2">
            {isTrainerMode ? (
              <>
                <UserCircleGear size={24} weight="duotone" className="text-primary" />
                Tryb Trenera
              </>
            ) : (
              <>
                <Sparkle size={24} weight="duotone" className="text-primary" />
                Menu nawigacji
              </>
            )}
          </SheetTitle>
        </SheetHeader>
        
        {onToggleTrainerMode && (
          <>
            <div className="mt-4">
              <Button
                variant={isTrainerMode ? 'default' : 'outline'}
                className="w-full justify-start h-12"
                onClick={handleToggleMode}
              >
                <UserCircleGear size={20} weight="duotone" className="mr-3" />
                {isTrainerMode ? 'Powrót do trybu użytkownika' : 'Przełącz na tryb trenera'}
              </Button>
            </div>
            <Separator className="my-4" />
          </>
        )}

        <div className="mt-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.value
            const iconWeight = isActive ? 'fill' : (item.value === 'goals' ? 'fill' : 'duotone')
            
            return (
              <div key={item.value} className="relative group">
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b from-primary to-secondary" aria-hidden />
                )}
                <Button
                  variant={isActive ? 'default' : 'ghost'}
                  className={`w-full justify-start h-12 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative ${isActive ? 'pl-4 shadow-sm' : ''}`}
                  disabled={item.disabled}
                  onClick={() => !item.disabled && handleNavClick(item.value)}
                >
                  <Icon 
                    size={20} 
                    weight={iconWeight as any}
                    className={`mr-3 transition-transform group-hover:scale-110 shrink-0 ${isActive ? 'text-primary-foreground' : ''} ${item.value === 'goals' && !isActive ? 'text-primary' : ''}`}
                  />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.disabled && item.requiresSpheres && (
                    <Lock size={16} className="ml-2 text-muted-foreground" />
                  )}
                  {item.badge && (
                    <Badge className="ml-auto" variant={isActive ? 'secondary' : 'destructive'}>
                      {item.badge}
                    </Badge>
                  )}
                  {(item as any).isVip && (
                    <Badge className="ml-auto bg-primary text-primary-foreground">
                      VIP
                    </Badge>
                  )}
                </Button>
              </div>
            )
          })}
        </div>
        <Separator className="my-4" />
        <div className="space-y-3 px-2">
          {!isTrainerMode && !hasSpheres ? (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-start gap-2">
                <Lock size={18} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Odblokuj więcej funkcji</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Wybierz swoje sfery w zakładce "Sfery", aby uzyskać dostęp do sekcji Ludzie i Wydarzenia
                  </p>
                </div>
              </div>
            </div>
          ) : isTrainerMode ? (
            <p className="text-xs text-muted-foreground leading-relaxed">
              💪 Zarządzaj swoimi sesjami, klientami i harmonogramem w jednym miejscu
            </p>
          ) : (
            <p className="text-xs text-muted-foreground leading-relaxed">
              ✨ Odkrywaj społeczność StyleSphere i znajdź ludzi o podobnych pasjach
            </p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
