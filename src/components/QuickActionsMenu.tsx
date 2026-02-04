import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Plus, 
  CalendarPlus, 
  Article, 
  Users, 
  Target,
  Sparkle,
  Barbell,
  ShoppingBag
} from '@phosphor-icons/react'

interface QuickActionsMenuProps {
  onCreateEvent: () => void
  onCreatePost: () => void
  onInviteFriend: () => void
  onSetGoal: () => void
  onNavigate: (tab: string) => void
}

export function QuickActionsMenu({
  onCreateEvent,
  onCreatePost,
  onInviteFriend,
  onSetGoal,
  onNavigate
}: QuickActionsMenuProps) {
  const [open, setOpen] = useState(false)

  const handleAction = (action: () => void) => {
    action()
    setOpen(false)
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button 
          size="sm" 
          className="premium-button smooth-corners gap-2"
        >
          <Plus size={20} weight="bold" />
          <span className="hidden md:inline">Szybkie akcje</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 luxury-card elevated-3 p-2">
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-muted-foreground px-2 py-1">
          Utwórz
        </DropdownMenuLabel>
        <DropdownMenuItem 
          onClick={() => handleAction(onCreatePost)}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners hover:bg-primary/10 transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Article size={18} weight="duotone" className="text-primary" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Nowy post</div>
            <div className="text-xs text-muted-foreground">Podziel się myślami</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleAction(onCreateEvent)}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners hover:bg-secondary/10 transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <CalendarPlus size={18} weight="duotone" className="text-secondary" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Nowe wydarzenie</div>
            <div className="text-xs text-muted-foreground">Organizuj spotkanie</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleAction(onSetGoal)}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners hover:bg-accent/10 transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Target size={18} weight="duotone" className="text-accent" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Nowy cel</div>
            <div className="text-xs text-muted-foreground">Wyznacz target</div>
          </div>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator className="my-2" />
        <DropdownMenuLabel className="text-xs uppercase tracking-wide text-muted-foreground px-2 py-1">
          Przejdź do
        </DropdownMenuLabel>
        
        <DropdownMenuItem 
          onClick={() => handleAction(() => onNavigate('trainers'))}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners hover:bg-muted transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
            <Barbell size={18} weight="duotone" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Znajdź trenera</div>
            <div className="text-xs text-muted-foreground">Profesjonalna pomoc</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleAction(() => onNavigate('marketplace'))}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners hover:bg-muted transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
            <ShoppingBag size={18} weight="duotone" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Przeglądaj sklep</div>
            <div className="text-xs text-muted-foreground">Produkty cyfrowe</div>
          </div>
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleAction(() => onNavigate('people'))}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners hover:bg-muted transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
            <Users size={18} weight="duotone" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Znajdź ludzi</div>
            <div className="text-xs text-muted-foreground">Poznaj społeczność</div>
          </div>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator className="my-2" />
        
        <DropdownMenuItem 
          onClick={() => handleAction(onInviteFriend)}
          className="cursor-pointer gap-3 py-3 px-3 smooth-corners bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
            <Sparkle size={18} weight="fill" className="text-white" />
          </div>
          <div className="flex-1">
            <div className="font-medium">Zaproś znajomego</div>
            <div className="text-xs text-muted-foreground">Rozwijaj społeczność</div>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
