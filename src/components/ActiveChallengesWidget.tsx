import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Challenge } from '@/types'
import { 
  Target, 
  CalendarPlus, 
  Article,
  Users,
  Barbell,
  Fire,
  Trophy,
  Sparkle,
  Clock
} from '@phosphor-icons/react'

interface ActiveChallengesWidgetProps {
  dailyChallenge: Challenge | null
  weeklyChallenge: Challenge | null
  seasonalChallenge: Challenge | null
  onClaimReward: (challengeId: string) => void
  onViewAll: () => void
}

export function ActiveChallengesWidget({
  dailyChallenge,
  weeklyChallenge,
  seasonalChallenge,
  onClaimReward,
  onViewAll
}: ActiveChallengesWidgetProps) {
  const getIcon = (iconName: string) => {
    const icons: { [key: string]: any } = {
      CalendarPlus,
      Article,
      Users,
      Barbell,
      Fire,
      Trophy,
      Target
    }
    const Icon = icons[iconName] || Target
    return <Icon size={20} weight="duotone" />
  }

  const renderChallenge = (challenge: Challenge | null, type: 'daily' | 'weekly' | 'seasonal') => {
    if (!challenge) return null

    const progress = (challenge.current / challenge.target) * 100
    const isCompleted = challenge.completed

    const typeConfig = {
      daily: {
        label: 'Dzienne',
        bgColor: 'from-blue-500/10 to-cyan-500/10',
        borderColor: 'border-blue-500/20',
        badgeColor: 'bg-blue-500'
      },
      weekly: {
        label: 'Tygodniowe',
        bgColor: 'from-purple-500/10 to-pink-500/10',
        borderColor: 'border-purple-500/20',
        badgeColor: 'bg-purple-500'
      },
      seasonal: {
        label: 'Sezonowe',
        bgColor: 'from-amber-500/10 to-orange-500/10',
        borderColor: 'border-amber-500/20',
        badgeColor: 'bg-amber-500'
      }
    }

    const config = typeConfig[type]

    return (
      <div
        className={`p-4 bg-gradient-to-br ${config.bgColor} rounded-lg border ${config.borderColor} space-y-3`}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3 flex-1">
            <div 
              className="p-2 rounded-lg" 
              style={{ backgroundColor: challenge.color, color: 'white' }}
            >
              {getIcon(challenge.icon)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className={`${config.badgeColor} text-white text-xs`}>
                  {config.label}
                </Badge>
                {challenge.bonusMultiplier && challenge.bonusMultiplier > 1 && (
                  <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs">
                    x{challenge.bonusMultiplier} Bonus
                  </Badge>
                )}
              </div>
              <h4 className="font-semibold text-sm mb-1 leading-tight">{challenge.title}</h4>
              <p className="text-xs text-muted-foreground mb-2">{challenge.description}</p>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    Postęp: {challenge.current}/{challenge.target}
                  </span>
                  <span className="font-semibold">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {challenge.expiresAt && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                  <Clock size={12} />
                  <span>Wygasa za: {challenge.expiresAt}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {isCompleted && (
          <Button 
            size="sm" 
            className="w-full"
            onClick={() => onClaimReward(challenge.id)}
          >
            <Trophy size={16} className="mr-2" weight="fill" />
            Odbierz {challenge.bonusMultiplier 
              ? challenge.rewardEnergy * challenge.bonusMultiplier 
              : challenge.rewardEnergy} energii
          </Button>
        )}
      </div>
    )
  }

  const hasAnyChallenges = dailyChallenge || weeklyChallenge || seasonalChallenge

  if (!hasAnyChallenges) {
    return null
  }

  return (
    <Card className="shadow-smooth">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkle size={20} weight="fill" className="text-primary" />
              Aktywne wyzwania
            </CardTitle>
            <CardDescription className="mt-1">
              Twoje bieżące cele do osiągnięcia
            </CardDescription>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onViewAll}
          >
            Zobacz wszystkie
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {renderChallenge(dailyChallenge, 'daily')}
        {renderChallenge(weeklyChallenge, 'weekly')}
        {renderChallenge(seasonalChallenge, 'seasonal')}
      </CardContent>
    </Card>
  )
}
