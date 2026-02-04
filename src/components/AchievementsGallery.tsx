import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Achievement } from '@/types'
import { Trophy, Lock } from '@phosphor-icons/react'
import { Progress } from '@/components/ui/progress'
import { motion } from 'framer-motion'

interface AchievementsGalleryProps {
  achievements: Achievement[]
  unlockedIds: string[]
}

export function AchievementsGallery({ achievements, unlockedIds }: AchievementsGalleryProps) {
  const rarityColors = {
    common: { bg: 'bg-gray-500', border: 'border-gray-500', glow: 'shadow-gray-500/50' },
    rare: { bg: 'bg-blue-500', border: 'border-blue-500', glow: 'shadow-blue-500/50' },
    epic: { bg: 'bg-purple-500', border: 'border-purple-500', glow: 'shadow-purple-500/50' },
    legendary: { bg: 'bg-amber-500', border: 'border-amber-500', glow: 'shadow-amber-500/50' }
  }

  const rarityLabels = {
    common: 'Powszechne',
    rare: 'Rzadkie',
    epic: 'Epickie',
    legendary: 'Legendarne'
  }

  const groupedByRarity = achievements.reduce((acc, achievement) => {
    if (!acc[achievement.rarity]) {
      acc[achievement.rarity] = []
    }
    acc[achievement.rarity].push(achievement)
    return acc
  }, {} as Record<string, Achievement[]>)

  const renderAchievement = (achievement: Achievement) => {
    const isUnlocked = unlockedIds.includes(achievement.id)
    const colors = rarityColors[achievement.rarity]
    const progress = achievement.progress && achievement.maxProgress 
      ? (achievement.progress / achievement.maxProgress) * 100 
      : 0

    return (
      <motion.div
        key={achievement.id}
        whileHover={isUnlocked ? { scale: 1.05, y: -4 } : {}}
        className="relative"
      >
        <Card 
          className={`${isUnlocked ? `border-2 ${colors.border} shadow-lg ${colors.glow}` : 'opacity-60 grayscale'} transition-all`}
        >
          <CardContent className="p-4">
            <div className="flex flex-col items-center text-center space-y-3">
              <div 
                className={`w-16 h-16 rounded-full flex items-center justify-center ${colors.bg} ${isUnlocked ? '' : 'opacity-40'}`}
              >
                {isUnlocked ? (
                  <Trophy size={32} weight="fill" className="text-white" />
                ) : (
                  <Lock size={32} weight="fill" className="text-white" />
                )}
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-sm">{achievement.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {achievement.description}
                </p>
              </div>

              {!isUnlocked && achievement.progress !== undefined && achievement.maxProgress && (
                <div className="w-full space-y-1">
                  <Progress value={progress} className="h-1.5" />
                  <p className="text-xs text-muted-foreground">
                    {achievement.progress} / {achievement.maxProgress}
                  </p>
                </div>
              )}

              {isUnlocked && achievement.unlockedAt && (
                <p className="text-xs text-accent font-medium">
                  Odblokowano: {achievement.unlockedAt}
                </p>
              )}

              <div className={`text-xs px-2 py-1 rounded-full ${colors.bg} text-white font-medium`}>
                {rarityLabels[achievement.rarity]}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  const unlockedCount = achievements.filter(a => unlockedIds.includes(a.id)).length
  const totalCount = achievements.length
  const completionPercent = (unlockedCount / totalCount) * 100

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy size={24} weight="duotone" className="text-primary" />
              Galeria Osiągnięć
            </CardTitle>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">
                {unlockedCount}/{totalCount}
              </div>
              <div className="text-xs text-muted-foreground">Odblokowane</div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Progress value={completionPercent} className="h-3" />
            <p className="text-sm text-muted-foreground text-center">
              {Math.round(completionPercent)}% ukończenia kolekcji
            </p>
          </div>
        </CardContent>
      </Card>

      {Object.entries(groupedByRarity).map(([rarity, achs]) => {
        const rarityKey = rarity as Achievement['rarity']
        const colors = rarityColors[rarityKey]
        const unlockedInRarity = achs.filter(a => unlockedIds.includes(a.id)).length

        return (
          <div key={rarity}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-bold flex items-center gap-2`}>
                <div className={`w-3 h-3 rounded-full ${colors.bg}`} />
                {rarityLabels[rarityKey]}
              </h3>
              <span className="text-sm text-muted-foreground">
                {unlockedInRarity}/{achs.length}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {achs.map(renderAchievement)}
            </div>
          </div>
        )
      })}
    </div>
  )
}
