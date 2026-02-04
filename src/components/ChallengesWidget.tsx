import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Target, CheckCircle, ArrowRight } from '@phosphor-icons/react'

interface Challenge {
  id: string
  title: string
  description: string
  progress: number
  total: number
  reward: string
  completed: boolean
}

interface ChallengesWidgetProps {
  challenges: Challenge[]
  onNavigate?: (tab: string) => void
}

export function ChallengesWidget({ challenges, onNavigate }: ChallengesWidgetProps) {
  const activeChallenges = challenges.filter(c => !c.completed)
  
  if (activeChallenges.length === 0) return null

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Target size={20} weight="fill" className="text-primary" />
          <div className="flex-1">
            <CardTitle className="text-lg">Wyzwania</CardTitle>
            <CardDescription>Ukończ, aby zdobyć nagrody</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {activeChallenges.slice(0, 3).map((challenge) => (
          <div key={challenge.id} className="space-y-2">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">{challenge.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{challenge.description}</p>
              </div>
              {challenge.completed && (
                <CheckCircle size={20} weight="fill" className="text-green-500 flex-shrink-0 ml-2" />
              )}
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  {challenge.progress}/{challenge.total}
                </span>
                <Badge variant="outline" className="text-xs">
                  {challenge.reward}
                </Badge>
              </div>
              <Progress value={(challenge.progress / challenge.total) * 100} className="h-1.5" />
            </div>
          </div>
        ))}
        {onNavigate && challenges.length > 3 && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-2"
            onClick={() => onNavigate('challenges')}
          >
            Zobacz wszystkie wyzwania
            <ArrowRight size={14} className="ml-2" />
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
