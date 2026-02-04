import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { CalendarPlus, UserPlus, Target } from '@phosphor-icons/react'

interface QuickActionsProps {
  onCreateEvent: () => void
  onInviteFriend: () => void
  onSetGoal: () => void
}

export function QuickActions({ onCreateEvent, onInviteFriend, onSetGoal }: QuickActionsProps) {
  return (
    <Card className="shadow-smooth">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">Szybkie akcje</CardTitle>
        <CardDescription className="text-base">Najczęściej używane funkcje w jednym miejscu</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-3 gap-3">
        <Button 
          variant="outline" 
          className="flex-col h-auto py-6 gap-3 btn-scale border-2 hover:border-primary/50 hover:bg-primary/5 group"
          onClick={onCreateEvent}
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <CalendarPlus size={28} weight="duotone" className="text-primary" />
          </div>
          <span className="text-sm font-medium">Nowe wydarzenie</span>
        </Button>
        <Button 
          variant="outline" 
          className="flex-col h-auto py-6 gap-3 btn-scale border-2 hover:border-secondary/50 hover:bg-secondary/5 group"
          onClick={onInviteFriend}
        >
          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
            <UserPlus size={28} weight="duotone" className="text-secondary" />
          </div>
          <span className="text-sm font-medium">Zaproś znajomego</span>
        </Button>
        <Button 
          variant="outline" 
          className="flex-col h-auto py-6 gap-3 btn-scale border-2 hover:border-accent/50 hover:bg-accent/5 group"
          onClick={onSetGoal}
        >
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
            <Target size={28} weight="duotone" className="text-accent" />
          </div>
          <span className="text-sm font-medium">Ustaw cel</span>
        </Button>
      </CardContent>
    </Card>
  )
}
