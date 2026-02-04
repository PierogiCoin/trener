import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge as BadgeUI } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Trophy, Star, Fire, Target, Users, CalendarPlus, Article, Barbell, Sparkle, Crown, Medal, CheckCircle } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

export interface ActivityBadge {
  id: string
  name: string
  description: string
  icon: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  category: 'challenge' | 'social' | 'training' | 'streak' | 'special'
  unlockedAt?: string
  progress?: number
  maxProgress?: number
  requirement: string
  reward: string
}

interface BadgeCollectionProps {
  badges: ActivityBadge[]
  unlockedBadgeIds: string[]
  onViewBadge?: (badgeId: string) => void
}

const iconMap: Record<string, any> = {
  Trophy,
  Star,
  Fire,
  Target,
  Users,
  CalendarPlus,
  Article,
  Barbell,
  Sparkle,
  Crown,
  Medal,
  CheckCircle
}

const rarityColors = {
  common: 'from-gray-400 to-gray-600',
  rare: 'from-blue-400 to-blue-600',
  epic: 'from-purple-500 to-pink-600',
  legendary: 'from-amber-400 to-orange-600'
}

const rarityGlow = {
  common: 'shadow-gray-500/20',
  rare: 'shadow-blue-500/40',
  epic: 'shadow-purple-500/60',
  legendary: 'shadow-amber-500/80'
}

const rarityLabels = {
  common: 'Zwykła',
  rare: 'Rzadka',
  epic: 'Epicka',
  legendary: 'Legendarna'
}

export function BadgeCollection({ badges, unlockedBadgeIds, onViewBadge }: BadgeCollectionProps) {
  const unlockedBadges = badges.filter(b => unlockedBadgeIds.includes(b.id))
  const lockedBadges = badges.filter(b => !unlockedBadgeIds.includes(b.id))

  const categorizedBadges = {
    challenge: badges.filter(b => b.category === 'challenge'),
    social: badges.filter(b => b.category === 'social'),
    training: badges.filter(b => b.category === 'training'),
    streak: badges.filter(b => b.category === 'streak'),
    special: badges.filter(b => b.category === 'special')
  }

  const categoryLabels = {
    challenge: 'Wyzwania',
    social: 'Społeczność',
    training: 'Trening',
    streak: 'Serie',
    special: 'Specjalne'
  }

  const categoryIcons = {
    challenge: Target,
    social: Users,
    training: Barbell,
    streak: Fire,
    special: Crown
  }

  const renderBadge = (badge: ActivityBadge, isUnlocked: boolean) => {
    const IconComponent = iconMap[badge.icon] || Trophy
    const isPartiallyUnlocked = badge.progress !== undefined && badge.maxProgress !== undefined && badge.progress > 0

    return (
      <motion.div
        key={badge.id}
        layout
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05, y: -4 }}
        className={`relative cursor-pointer group ${
          isUnlocked ? 'opacity-100' : 'opacity-50'
        }`}
        onClick={() => onViewBadge?.(badge.id)}
      >
        <Card className={`overflow-hidden border-2 transition-all duration-300 ${
          isUnlocked 
            ? `border-transparent bg-gradient-to-br ${rarityColors[badge.rarity]} shadow-lg ${rarityGlow[badge.rarity]}` 
            : 'border-border bg-muted/50'
        }`}>
          <CardContent className="p-4 text-center space-y-3">
            <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
              isUnlocked 
                ? 'bg-white/20 backdrop-blur-sm shadow-inner' 
                : 'bg-muted'
            }`}>
              <IconComponent 
                size={32} 
                weight={isUnlocked ? 'fill' : 'regular'}
                className={isUnlocked ? 'text-white drop-shadow-lg' : 'text-muted-foreground'}
              />
            </div>
            
            <div>
              <h3 className={`font-bold text-sm mb-1 ${
                isUnlocked ? 'text-white' : 'text-foreground'
              }`}>
                {badge.name}
              </h3>
              <p className={`text-xs ${
                isUnlocked ? 'text-white/90' : 'text-muted-foreground'
              }`}>
                {badge.description}
              </p>
            </div>

            {isUnlocked && (
              <BadgeUI className="bg-white/20 text-white text-xs border-white/30">
                {rarityLabels[badge.rarity]}
              </BadgeUI>
            )}

            {!isUnlocked && isPartiallyUnlocked && badge.progress !== undefined && badge.maxProgress !== undefined && (
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Postęp</span>
                  <span className="font-semibold">{badge.progress}/{badge.maxProgress}</span>
                </div>
                <Progress value={(badge.progress / badge.maxProgress) * 100} className="h-1.5" />
              </div>
            )}

            {!isUnlocked && !isPartiallyUnlocked && (
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  <strong>Wymóg:</strong> {badge.requirement}
                </p>
              </div>
            )}

            {isUnlocked && badge.unlockedAt && (
              <p className="text-xs text-white/80">
                Odblokowano: {badge.unlockedAt}
              </p>
            )}
          </CardContent>
        </Card>

        {isUnlocked && (
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
          >
            <CheckCircle size={20} weight="fill" className="text-white" />
          </motion.div>
        )}
      </motion.div>
    )
  }

  return (
    <Card className="luxury-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Medal size={24} weight="duotone" className="text-primary" />
              Kolekcja odznak
            </CardTitle>
            <CardDescription>
              Odblokowano {unlockedBadges.length} z {badges.length} odznak
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {Math.round((unlockedBadges.length / badges.length) * 100)}%
            </div>
            <div className="text-xs text-muted-foreground">ukończone</div>
          </div>
        </div>
        <Progress value={(unlockedBadges.length / badges.length) * 100} className="mt-4" />
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid grid-cols-3 lg:grid-cols-6 w-full">
            <TabsTrigger value="all" className="text-xs">
              Wszystkie
            </TabsTrigger>
            {Object.entries(categoryLabels).map(([key, label]) => {
              const Icon = categoryIcons[key as keyof typeof categoryIcons]
              return (
                <TabsTrigger key={key} value={key} className="text-xs">
                  <Icon size={14} className="mr-1" />
                  {label}
                </TabsTrigger>
              )
            })}
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {unlockedBadges.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <CheckCircle size={16} weight="fill" className="text-green-500" />
                  Odblokowane ({unlockedBadges.length})
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <AnimatePresence mode="popLayout">
                    {unlockedBadges.map(badge => renderBadge(badge, true))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {lockedBadges.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-muted-foreground">
                  <Star size={16} />
                  Do odblokowania ({lockedBadges.length})
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <AnimatePresence mode="popLayout">
                    {lockedBadges.map(badge => renderBadge(badge, false))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </TabsContent>

          {Object.entries(categorizedBadges).map(([category, categoryBadges]) => (
            <TabsContent key={category} value={category} className="space-y-3">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <AnimatePresence mode="popLayout">
                  {categoryBadges.map(badge => 
                    renderBadge(badge, unlockedBadgeIds.includes(badge.id))
                  )}
                </AnimatePresence>
              </div>
              {categoryBadges.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-sm">Brak odznak w tej kategorii</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
