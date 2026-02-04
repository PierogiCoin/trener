import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Target, TrendUp, Trophy, Fire } from '@phosphor-icons/react'

interface PersonalGoalsProps {
  goals: {
    id: string
    title: string
    description: string
    current: number
    target: number
    category: 'events' | 'training' | 'social' | 'streak'
    reward?: string
  }[]
  onGoalComplete?: (goalId: string) => void
}

export function PersonalGoals({ goals, onGoalComplete }: PersonalGoalsProps) {
  const getIcon = (category: string) => {
    switch (category) {
      case 'events':
        return <Target size={16} weight="duotone" className="text-primary" />
      case 'training':
        return <TrendUp size={16} weight="duotone" className="text-secondary" />
      case 'social':
        return <Trophy size={16} weight="duotone" className="text-accent" />
      case 'streak':
        return <Fire size={16} weight="fill" className="text-orange-500" />
      default:
        return <Target size={16} weight="duotone" />
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return 'bg-green-500'
    if (progress >= 75) return 'bg-blue-500'
    if (progress >= 50) return 'bg-yellow-500'
    return 'bg-gray-400'
  }

  return (
    <Card className="shadow-smooth">
      <CardHeader>
        <CardTitle className="text-base flex items-center gap-2">
          <Target size={20} weight="duotone" className="text-primary" />
          Twoje cele
        </CardTitle>
        <CardDescription>
          Śledź swoje postępy i osiągaj cele
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {goals.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground text-sm">
            Brak aktywnych celów. Rozpocznij aktywność, aby zdobywać nagrody!
          </div>
        ) : (
          goals.map(goal => {
            const progress = Math.min((goal.current / goal.target) * 100, 100)
            const isComplete = progress >= 100

            return (
              <div
                key={goal.id}
                className={`p-4 rounded-lg border space-y-3 transition-all ${
                  isComplete 
                    ? 'bg-green-500/5 border-green-500/30' 
                    : 'bg-card'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      {getIcon(goal.category)}
                      <h4 className="font-semibold text-sm">{goal.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {goal.description}
                    </p>
                  </div>
                  {isComplete && (
                    <Badge className="bg-green-500 hover:bg-green-600 shrink-0">
                      <Trophy size={12} weight="fill" className="mr-1" />
                      Ukończono!
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Postęp</span>
                    <span className="font-semibold">
                      {goal.current}/{goal.target}
                    </span>
                  </div>
                  <Progress 
                    value={progress} 
                    className="h-2"
                  />
                </div>

                {goal.reward && (
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Trophy size={14} weight="duotone" className="text-accent" />
                    <span>Nagroda: {goal.reward}</span>
                  </div>
                )}
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
