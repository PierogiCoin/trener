import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  Sparkle, 
  Trophy, 
  Fire, 
  CheckCircle,
  Article,
  Users,
  CalendarPlus
} from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

export interface DailyChallenge {
  id: string
  title: string
  description: string
  target: number
  current: number
  reward: number
  type: 'post' | 'comment' | 'reaction' | 'connection' | 'event'
  completed: boolean
  expiresIn: string
}

interface DailyChallengesProps {
  challenges: DailyChallenge[]
  onClaimReward: (challengeId: string) => void
}

export function DailyChallenges({ challenges, onClaimReward }: DailyChallengesProps) {
  const completedCount = challenges.filter(c => c.completed).length
  const totalRewards = challenges
    .filter(c => c.completed)
    .reduce((sum, c) => sum + c.reward, 0)

  const getIcon = (type: DailyChallenge['type']) => {
    switch (type) {
      case 'post':
        return <Article size={20} weight="duotone" />
      case 'comment':
      case 'reaction':
        return <Sparkle size={20} weight="duotone" />
      case 'connection':
        return <Users size={20} weight="duotone" />
      case 'event':
        return <CalendarPlus size={20} weight="duotone" />
      default:
        return <Trophy size={20} weight="duotone" />
    }
  }

  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg animate-glow">
              <Fire size={24} weight="fill" className="text-white" />
            </div>
            <div>
              <CardTitle className="text-lg">Dzienne Wyzwania</CardTitle>
              <CardDescription>
                Resetują się codziennie o północy
              </CardDescription>
            </div>
          </div>
          {completedCount > 0 && (
            <Badge className="bg-primary text-primary-foreground">
              {completedCount}/{challenges.length} ukończone
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {totalRewards > 0 && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-4 rounded-xl bg-gradient-to-r from-accent/10 to-primary/10 border-2 border-accent/30"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy size={24} weight="fill" className="text-accent" />
                <div>
                  <div className="font-bold text-lg">{totalRewards} punktów</div>
                  <div className="text-xs text-muted-foreground">
                    Zdobyte dzisiaj
                  </div>
                </div>
              </div>
              {completedCount === challenges.length && (
                <Badge className="bg-accent text-accent-foreground animate-pulse">
                  Wszystkie ukończone! 🎉
                </Badge>
              )}
            </div>
          </motion.div>
        )}

        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {challenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <div
                  className={`p-4 rounded-lg border-2 transition-all ${
                    challenge.completed
                      ? 'bg-primary/5 border-primary/30'
                      : 'bg-card border-border hover:border-primary/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      challenge.completed
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {challenge.completed ? (
                        <CheckCircle size={24} weight="fill" />
                      ) : (
                        getIcon(challenge.type)
                      )}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className={`font-semibold text-sm ${
                            challenge.completed ? 'text-primary' : ''
                          }`}>
                            {challenge.title}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {challenge.description}
                          </p>
                        </div>
                        <Badge variant="outline" className="flex-shrink-0 text-xs">
                          +{challenge.reward} pkt
                        </Badge>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            Postęp: {challenge.current}/{challenge.target}
                          </span>
                          <span className="text-muted-foreground">
                            {Math.round((challenge.current / challenge.target) * 100)}%
                          </span>
                        </div>
                        <Progress
                          value={(challenge.current / challenge.target) * 100}
                          className={`h-2 ${
                            challenge.completed ? 'bg-primary/20' : ''
                          }`}
                        />
                      </div>

                      {challenge.completed && (
                        <Button
                          size="sm"
                          className="w-full btn-scale"
                          onClick={() => onClaimReward(challenge.id)}
                        >
                          <Trophy size={16} className="mr-2" weight="fill" />
                          Odbierz nagrodę
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="pt-2 border-t text-center text-xs text-muted-foreground">
          <Fire size={14} className="inline mr-1" weight="fill" />
          Odnawia się za {challenges[0]?.expiresIn || '24 godziny'}
        </div>
      </CardContent>
    </Card>
  )
}
