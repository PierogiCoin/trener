import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Fire, Trophy, CalendarCheck, TrendUp, Star, Lightning } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMemo } from 'react'

interface ActivityStreakProps {
  currentStreak: number
  longestStreak: number
  totalActiveDays: number
  thisWeekActivity: number
  weeklyActivityData?: boolean[]
}

export function ActivityStreak({ 
  currentStreak, 
  longestStreak, 
  totalActiveDays,
  thisWeekActivity,
  weeklyActivityData
}: ActivityStreakProps) {
  const weekDays = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd']
  
  const activityLevel = weeklyActivityData || [
    true, true, false, true, true, true, currentStreak >= 7
  ]

  const streakLevel = useMemo(() => {
    if (currentStreak >= 30) return { level: 'legendary', label: 'Legendarny', color: 'purple', icon: Star }
    if (currentStreak >= 21) return { level: 'epic', label: 'Epicka', color: 'pink', icon: Lightning }
    if (currentStreak >= 14) return { level: 'master', label: 'Mistrzowska', color: 'yellow', icon: Trophy }
    if (currentStreak >= 7) return { level: 'fire', label: 'Płomienna', color: 'orange', icon: Fire }
    return { level: 'building', label: 'W budowie', color: 'gray', icon: TrendUp }
  }, [currentStreak])

  const nextMilestone = useMemo(() => {
    if (currentStreak < 7) return { days: 7 - currentStreak, milestone: 7, label: 'Płomienna seria' }
    if (currentStreak < 14) return { days: 14 - currentStreak, milestone: 14, label: 'Mistrzowska seria' }
    if (currentStreak < 21) return { days: 21 - currentStreak, milestone: 21, label: 'Epicka seria' }
    if (currentStreak < 30) return { days: 30 - currentStreak, milestone: 30, label: 'Legenda' }
    return { days: 0, milestone: 30, label: 'Maksymalny poziom!' }
  }, [currentStreak])

  const streakPercentage = currentStreak >= 30 ? 100 : (currentStreak / nextMilestone.milestone) * 100

  const getGradientForStreak = () => {
    switch (streakLevel.level) {
      case 'legendary':
        return 'from-purple-500/10 via-pink-500/10 to-purple-500/10'
      case 'epic':
        return 'from-pink-500/10 via-rose-500/10 to-orange-500/10'
      case 'master':
        return 'from-yellow-500/10 via-orange-500/10 to-red-500/10'
      case 'fire':
        return 'from-orange-500/10 to-red-500/10'
      default:
        return 'from-muted/50 to-muted/30'
    }
  }

  const getIconColor = () => {
    switch (streakLevel.level) {
      case 'legendary':
        return 'text-purple-500'
      case 'epic':
        return 'text-pink-500'
      case 'master':
        return 'text-yellow-500'
      case 'fire':
        return 'text-orange-500'
      default:
        return 'text-muted-foreground'
    }
  }

  const getBorderColor = () => {
    switch (streakLevel.level) {
      case 'legendary':
        return 'border-purple-500/20'
      case 'epic':
        return 'border-pink-500/20'
      case 'master':
        return 'border-yellow-500/20'
      case 'fire':
        return 'border-orange-500/20'
      default:
        return 'border-border'
    }
  }

  const StreakIcon = streakLevel.icon

  return (
    <Card className={`bg-gradient-to-br ${getGradientForStreak()} ${getBorderColor()} overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      
      <CardHeader className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              animate={currentStreak >= 7 ? { 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              } : {}}
              transition={{ 
                duration: 2, 
                repeat: currentStreak >= 7 ? Infinity : 0,
                repeatDelay: 3
              }}
            >
              <StreakIcon size={20} weight="fill" className={getIconColor()} />
            </motion.div>
            <CardTitle className="text-base">Seria aktywności</CardTitle>
          </div>
          {streakLevel.level !== 'building' && (
            <Badge 
              variant="secondary" 
              className={`text-xs ${
                streakLevel.level === 'legendary' ? 'bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30' :
                streakLevel.level === 'epic' ? 'bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-500/30' :
                streakLevel.level === 'master' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30' :
                'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30'
              }`}
            >
              {streakLevel.label}
            </Badge>
          )}
        </div>
        {currentStreak < 30 && (
          <CardDescription className="mt-2">
            Jeszcze {nextMilestone.days} {nextMilestone.days === 1 ? 'dzień' : 'dni'} do: {nextMilestone.label}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="space-y-5 relative z-10">
        <div className="text-center space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStreak}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className={`text-5xl font-bold ${getIconColor()} flex items-center justify-center gap-3`}
            >
              {currentStreak}
              <motion.div
                animate={currentStreak >= 7 ? { 
                  scale: [1, 1.15, 1],
                } : {}}
                transition={{ 
                  duration: 1.5, 
                  repeat: currentStreak >= 7 ? Infinity : 0,
                  repeatDelay: 2
                }}
              >
                <StreakIcon size={40} weight="fill" className={getIconColor()} />
              </motion.div>
            </motion.div>
          </AnimatePresence>
          <p className="text-sm text-muted-foreground font-medium">
            {currentStreak === 0 ? 'Zacznij swoją serię!' : currentStreak === 1 ? 'dzień z rzędu' : 'dni z rzędu'}
          </p>
        </div>

        {currentStreak < 30 && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Postęp do następnego poziomu</span>
              <span className="font-semibold">{currentStreak}/{nextMilestone.milestone}</span>
            </div>
            <Progress value={streakPercentage} className="h-2" />
          </div>
        )}

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground font-semibold">Aktywność w tym tygodniu</p>
          <TooltipProvider>
            <div className="flex justify-between gap-1.5">
              {weekDays.map((day, index) => {
                const isActive = activityLevel[index]
                const isToday = index === new Date().getDay() - 1 || (index === 6 && new Date().getDay() === 0)
                
                return (
                  <Tooltip key={day}>
                    <TooltipTrigger asChild>
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex-1"
                      >
                        <div className="flex flex-col items-center gap-1.5">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`w-full aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all cursor-pointer ${
                              isActive
                                ? `${
                                    streakLevel.level === 'legendary' ? 'bg-purple-500' :
                                    streakLevel.level === 'epic' ? 'bg-pink-500' :
                                    streakLevel.level === 'master' ? 'bg-yellow-500' :
                                    'bg-orange-500'
                                  } text-white shadow-md ring-2 ring-offset-2 ${
                                    streakLevel.level === 'legendary' ? 'ring-purple-500/20' :
                                    streakLevel.level === 'epic' ? 'ring-pink-500/20' :
                                    streakLevel.level === 'master' ? 'ring-yellow-500/20' :
                                    'ring-orange-500/20'
                                  }`
                                : isToday
                                ? 'bg-muted border-2 border-dashed border-primary/50 text-muted-foreground'
                                : 'bg-muted/50 text-muted-foreground/50'
                            }`}
                          >
                            {isActive && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2 + index * 0.05, type: "spring" }}
                              >
                                <CalendarCheck size={16} weight="fill" />
                              </motion.div>
                            )}
                          </motion.div>
                          <span className={`text-[10px] font-medium ${isToday ? 'text-primary' : 'text-muted-foreground'}`}>
                            {day}
                          </span>
                        </div>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p className="text-xs">
                        {day}: {isActive ? 'Aktywny' : isToday ? 'Dzisiaj' : 'Nieaktywny'}
                      </p>
                    </TooltipContent>
                  </Tooltip>
                )
              })}
            </div>
          </TooltipProvider>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-3">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-center p-2 rounded-lg bg-background/50 border border-border/50 hover:border-orange-500/30 transition-colors cursor-pointer">
                  <div className="text-xl font-bold text-orange-500 flex items-center justify-center gap-1">
                    <Trophy size={18} weight="fill" />
                    {longestStreak}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 font-medium">Rekord</div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">Twoja najdłuższa seria aktywności</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-center p-2 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 transition-colors cursor-pointer">
                  <div className="text-xl font-bold text-primary flex items-center justify-center gap-1">
                    <CalendarCheck size={18} weight="fill" />
                    {totalActiveDays}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 font-medium">Łącznie</div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">Wszystkie dni z aktywnością</p>
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="text-center p-2 rounded-lg bg-background/50 border border-border/50 hover:border-secondary/30 transition-colors cursor-pointer">
                  <div className="text-xl font-bold text-secondary flex items-center justify-center gap-1">
                    <TrendUp size={18} weight="fill" />
                    {thisWeekActivity}
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-0.5 font-medium">Ten tydzień</div>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">Dni aktywności w tym tygodniu</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <AnimatePresence>
          {currentStreak >= 7 && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.9 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <Badge 
                className={`w-full justify-center py-2 text-sm font-semibold shadow-lg ${
                  streakLevel.level === 'legendary' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' 
                    : streakLevel.level === 'epic'
                    ? 'bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600'
                    : streakLevel.level === 'master'
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600'
                    : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'
                } text-white border-0`}
              >
                <StreakIcon size={16} className="mr-2" weight="fill" />
                {streakLevel.level === 'legendary' && 'Jesteś legendą! ⭐'}
                {streakLevel.level === 'epic' && 'Epicka seria! ⚡'}
                {streakLevel.level === 'master' && 'Mistrzowska seria! 🏆'}
                {streakLevel.level === 'fire' && 'Płomienna seria! 🔥'}
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>

        {currentStreak === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-3 bg-muted/50 rounded-lg border border-dashed border-border"
          >
            <p className="text-xs text-muted-foreground">
              Wykonaj jakąkolwiek aktywność, aby rozpocząć swoją serię! 💪
            </p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}
