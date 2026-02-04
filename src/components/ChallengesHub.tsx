import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Challenge } from '@/types'
import { Trophy, Calendar, Users, TrendUp, Fire, Target, Check } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import type { ReactElement } from 'react'

interface ChallengesHubProps {
  challenges: Challenge[]
  onStartChallenge: (challengeId: string) => void
  onClaimReward: (challengeId: string) => void
}

export function ChallengesHub({ challenges, onStartChallenge, onClaimReward }: ChallengesHubProps) {
  const [filter, setFilter] = useState<'active' | 'completed' | 'available'>('active')

  const activeChallenges = challenges.filter(c => !c.completed && c.current > 0)
  const completedChallenges = challenges.filter(c => c.completed)
  const availableChallenges = challenges.filter(c => !c.completed && c.current === 0)
  
  const dailyChallenges = challenges.filter(c => c.isDaily)
  const weeklyChallenges = challenges.filter(c => c.isWeekly)
  const seasonalChallenges = challenges.filter(c => c.isSeasonal)

  const getIcon = (type: string) => {
    switch (type) {
      case 'event': return Calendar
      case 'social': return Users
      case 'training': return TrendUp
      case 'distance': return Target
      case 'streak': return Fire
      default: return Trophy
    }
  }

  const getRarityColor = (progress: number) => {
    if (progress >= 100) return 'text-accent'
    if (progress >= 75) return 'text-primary'
    if (progress >= 50) return 'text-secondary'
    return 'text-muted-foreground'
  }

  const renderChallenge = (challenge: Challenge) => {
    const Icon = getIcon(challenge.type)
    const progressPercent = (challenge.current / challenge.target) * 100
    const isCompleted = challenge.completed
    const isSpecial = challenge.isDaily || challenge.isWeekly || challenge.isSeasonal
    const hasBonus = challenge.bonusMultiplier && challenge.bonusMultiplier > 1

    let specialBadge: ReactElement | null = null
    if (challenge.isDaily) {
      specialBadge = <Badge className="bg-blue-500 text-white">Dzienne</Badge>
    } else if (challenge.isWeekly) {
      specialBadge = <Badge className="bg-purple-500 text-white">Tygodniowe</Badge>
    } else if (challenge.isSeasonal) {
      specialBadge = <Badge className="bg-amber-500 text-white">Sezonowe</Badge>
    }

    return (
      <motion.div
        key={challenge.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <Card className={`${isCompleted ? 'border-accent bg-accent/5' : ''} ${isSpecial ? 'shadow-lg' : ''}`}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: challenge.color + '20' }}
                >
                  <Icon size={24} weight="duotone" style={{ color: challenge.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {specialBadge}
                    {hasBonus && (
                      <Badge variant="secondary" className="bg-accent text-accent-foreground">
                        x{challenge.bonusMultiplier} Bonus
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {challenge.title}
                    {isCompleted && <Check size={20} weight="bold" className="text-accent" />}
                  </CardTitle>
                  <CardDescription className="mt-1">{challenge.description}</CardDescription>
                </div>
              </div>
              <Badge variant={isCompleted ? 'default' : 'secondary'}>
                {hasBonus 
                  ? `+${challenge.rewardEnergy * (challenge.bonusMultiplier || 1)} energii`
                  : challenge.reward
                }
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className={getRarityColor(progressPercent)}>
                  Postęp: {challenge.current}/{challenge.target}
                </span>
                <span className="font-semibold">{Math.round(progressPercent)}%</span>
              </div>
              <Progress value={progressPercent} className="h-2" />
            </div>

            {challenge.expiresAt && !isCompleted && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar size={14} />
                <span>Wygasa: {challenge.expiresAt}</span>
              </div>
            )}

            {isCompleted && challenge.completedAt && (
              <div className="flex items-center gap-2 text-xs text-accent">
                <Trophy size={14} weight="fill" />
                <span>Ukończono: {challenge.completedAt}</span>
              </div>
            )}

            <div className="flex gap-2">
              {isCompleted ? (
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => onClaimReward(challenge.id)}
                >
                  <Trophy size={16} className="mr-2" />
                  Odbierz nagrodę
                </Button>
              ) : challenge.current === 0 ? (
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={() => onStartChallenge(challenge.id)}
                >
                  Rozpocznij wyzwanie
                </Button>
              ) : (
                <Button size="sm" variant="ghost" className="w-full" disabled>
                  W trakcie realizacji
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <Trophy size={28} weight="duotone" className="text-primary" />
            </div>
            <div>
              <CardTitle>Hub Wyzwań</CardTitle>
              <CardDescription>
                Osiągaj cele i zdobywaj nagrody
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{activeChallenges.length}</div>
              <div className="text-xs text-muted-foreground">Aktywne</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{completedChallenges.length}</div>
              <div className="text-xs text-muted-foreground">Ukończone</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-secondary">{availableChallenges.length}</div>
              <div className="text-xs text-muted-foreground">Dostępne</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs value={filter} onValueChange={(v) => setFilter(v as any)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">
            Aktywne ({activeChallenges.length})
          </TabsTrigger>
          <TabsTrigger value="available">
            Dostępne ({availableChallenges.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Ukończone ({completedChallenges.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4 mt-6">
          {activeChallenges.length > 0 ? (
            activeChallenges.map(renderChallenge)
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Target size={48} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Brak aktywnych wyzwań</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Rozpocznij nowe wyzwanie z zakładki "Dostępne"
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="available" className="space-y-4 mt-6">
          {availableChallenges.length > 0 ? (
            availableChallenges.map(renderChallenge)
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Trophy size={48} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Wszystkie wyzwania rozpoczęte!</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 mt-6">
          {completedChallenges.length > 0 ? (
            completedChallenges.map(renderChallenge)
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Trophy size={48} className="mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Jeszcze nie ukończyłeś żadnego wyzwania</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Rozpocznij swoją przygodę już dziś!
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
