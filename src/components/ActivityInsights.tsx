import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  TrendUp, 
  ArrowUp, 
  ArrowDown, 
  Minus, 
  Article,
  ChatCircle,
  Heart,
  CalendarPlus,
  Lightbulb,
  Fire,
  Trophy,
  CheckCircle
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface ActivityInsightsProps {
  weeklyStats: {
    posts: number
    postsChange: number
    comments: number
    commentsChange: number
    reactions: number
    reactionsChange: number
    eventsJoined: number
    eventsChange: number
  }
  previousWeekStats?: {
    posts: number
    comments: number
    reactions: number
    eventsJoined: number
  }
  onNavigate?: (tab: string) => void
}

export function ActivityInsights({ weeklyStats, previousWeekStats, onNavigate }: ActivityInsightsProps) {
  const getChangeIcon = (change: number) => {
    if (change > 0) return <ArrowUp size={16} className="text-green-600 dark:text-green-400" weight="bold" />
    if (change < 0) return <ArrowDown size={16} className="text-red-600 dark:text-red-400" weight="bold" />
    return <Minus size={16} className="text-muted-foreground" weight="bold" />
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600 dark:text-green-400'
    if (change < 0) return 'text-red-600 dark:text-red-400'
    return 'text-muted-foreground'
  }

  const getChangeBadgeColor = (change: number) => {
    if (change > 0) return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800'
    if (change < 0) return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800'
    return 'bg-muted text-muted-foreground'
  }

  const totalActivity = weeklyStats.posts + weeklyStats.comments + weeklyStats.reactions + weeklyStats.eventsJoined
  const totalChange = weeklyStats.postsChange + weeklyStats.commentsChange + weeklyStats.reactionsChange + weeklyStats.eventsChange

  const insights = useMemo(() => {
    const generatedInsights: Array<{ text: string; type: 'success' | 'warning' | 'info' | 'tip' }> = []

    if (weeklyStats.postsChange > 3) {
      generatedInsights.push({
        text: `Świetnie! Twoje posty wzrosły o ${weeklyStats.postsChange}. Kontynuuj dzielenie się swoimi doświadczeniami!`,
        type: 'success'
      })
    } else if (weeklyStats.postsChange < -2) {
      generatedInsights.push({
        text: 'Spróbuj publikować więcej postów, aby zwiększyć swoją widoczność w społeczności.',
        type: 'tip'
      })
    }

    if (weeklyStats.commentsChange > 5) {
      generatedInsights.push({
        text: `Wow! +${weeklyStats.commentsChange} komentarzy! Twoja aktywność społeczna rośnie.`,
        type: 'success'
      })
    }

    if (weeklyStats.reactions > 20) {
      generatedInsights.push({
        text: 'Otrzymałeś wiele reakcji! Twoje treści są cenne dla społeczności.',
        type: 'success'
      })
    } else if (weeklyStats.reactions < 5) {
      generatedInsights.push({
        text: 'Reaguj na posty innych, aby zwiększyć swoją widoczność i budować relacje.',
        type: 'tip'
      })
    }

    if (weeklyStats.eventsJoined > 3) {
      generatedInsights.push({
        text: `Wspaniale! Uczestniczyłeś w ${weeklyStats.eventsJoined} wydarzeniach w tym tygodniu.`,
        type: 'success'
      })
    } else if (weeklyStats.eventsJoined === 0) {
      generatedInsights.push({
        text: 'Weź udział w wydarzeniach, aby poznać nowych ludzi z Twoich sfer.',
        type: 'info'
      })
    }

    if (totalChange > 10) {
      generatedInsights.push({
        text: '🔥 Jesteś na fali! Twoja całkowita aktywność znacznie wzrosła!',
        type: 'success'
      })
    } else if (totalChange < -5) {
      generatedInsights.push({
        text: 'Twoja aktywność spadła. Zastanów się, co możesz zrobić, aby być bardziej zaangażowanym.',
        type: 'warning'
      })
    }

    const mostActiveMetric = Object.entries({
      'posty': weeklyStats.posts,
      'komentarze': weeklyStats.comments,
      'reakcje': weeklyStats.reactions,
      'wydarzenia': weeklyStats.eventsJoined
    }).sort((a, b) => b[1] - a[1])[0]

    if (mostActiveMetric[1] > 0) {
      generatedInsights.push({
        text: `Twoja najmocniejsza strona w tym tygodniu to ${mostActiveMetric[0]}.`,
        type: 'info'
      })
    }

    if (generatedInsights.length === 0) {
      generatedInsights.push({
        text: 'Zacznij być bardziej aktywny, aby zobaczyć tutaj spersonalizowane wskazówki!',
        type: 'info'
      })
    }

    return generatedInsights.slice(0, 3)
  }, [weeklyStats, totalChange])

  const activityScore = Math.min(Math.round((totalActivity / 50) * 100), 100)

  const getScoreMessage = (score: number) => {
    if (score >= 80) return { text: 'Wyjątkowa aktywność!', icon: Trophy, color: 'text-yellow-600' }
    if (score >= 60) return { text: 'Bardzo aktywny', icon: Fire, color: 'text-orange-600' }
    if (score >= 40) return { text: 'Dobra aktywność', icon: CheckCircle, color: 'text-green-600' }
    if (score >= 20) return { text: 'Umiarkowana aktywność', icon: TrendUp, color: 'text-blue-600' }
    return { text: 'Zacznij być bardziej aktywny', icon: Lightbulb, color: 'text-muted-foreground' }
  }

  const scoreInfo = getScoreMessage(activityScore)

  const metrics = [
    {
      label: 'Postów',
      value: weeklyStats.posts,
      change: weeklyStats.postsChange,
      icon: Article,
      color: 'oklch(0.55 0.22 290)',
      bgColor: 'bg-gradient-to-br from-primary/10 to-primary/5',
      borderColor: 'border-primary/20',
      textColor: 'text-primary'
    },
    {
      label: 'Komentarzy',
      value: weeklyStats.comments,
      change: weeklyStats.commentsChange,
      icon: ChatCircle,
      color: 'oklch(0.60 0.15 200)',
      bgColor: 'bg-gradient-to-br from-secondary/10 to-secondary/5',
      borderColor: 'border-secondary/20',
      textColor: 'text-secondary'
    },
    {
      label: 'Reakcji',
      value: weeklyStats.reactions,
      change: weeklyStats.reactionsChange,
      icon: Heart,
      color: 'oklch(0.70 0.20 50)',
      bgColor: 'bg-gradient-to-br from-accent/10 to-accent/5',
      borderColor: 'border-accent/20',
      textColor: 'text-accent'
    },
    {
      label: 'Wydarzeń',
      value: weeklyStats.eventsJoined,
      change: weeklyStats.eventsChange,
      icon: CalendarPlus,
      color: 'oklch(0.62 0.24 25)',
      bgColor: 'bg-gradient-to-br from-primary/10 to-accent/5',
      borderColor: 'border-primary/20',
      textColor: 'text-primary'
    }
  ]

  return (
    <Card className="shadow-lifted border-2 overflow-hidden relative group hover:shadow-floating transition-all duration-500">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <CardHeader className="relative z-10 pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <TrendUp size={20} weight="duotone" className="text-primary" />
              </div>
              Wgląd w aktywność
            </CardTitle>
            <CardDescription className="text-sm">
              Twoja aktywność w tym tygodniu
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1.5 mb-1">
              <scoreInfo.icon size={18} weight="fill" className={scoreInfo.color} />
              <span className={`text-xs font-semibold ${scoreInfo.color}`}>
                {scoreInfo.text}
              </span>
            </div>
            <div className="text-2xl font-bold text-gradient">
              {activityScore}%
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 relative z-10">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground font-medium">Wynik aktywności</span>
            <span className="font-semibold">{totalActivity} akcji</span>
          </div>
          <Progress value={activityScore} className="h-2" />
        </div>

        <Separator />

        <div className="grid grid-cols-2 gap-3">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            const changePercent = previousWeekStats && previousWeekStats[metric.label.toLowerCase().slice(0, -2) as keyof typeof previousWeekStats] 
              ? Math.round((metric.change / (previousWeekStats[metric.label.toLowerCase().slice(0, -2) as keyof typeof previousWeekStats] || 1)) * 100)
              : 0

            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-3.5 rounded-xl ${metric.bgColor} border ${metric.borderColor} hover:scale-[1.02] transition-transform duration-200 cursor-pointer relative overflow-hidden group/card`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                
                <div className="flex items-start justify-between mb-2 relative z-10">
                  <div className={`p-2 rounded-lg ${metric.bgColor} border ${metric.borderColor}`}>
                    <Icon size={18} weight="duotone" className={metric.textColor} />
                  </div>
                  {metric.change !== 0 && (
                    <Badge className={`${getChangeBadgeColor(metric.change)} px-1.5 py-0.5 text-xs font-bold`}>
                      <div className="flex items-center gap-0.5">
                        {getChangeIcon(metric.change)}
                        <span>{Math.abs(metric.change)}</span>
                      </div>
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-1 relative z-10">
                  <div className={`text-3xl font-bold ${metric.textColor}`}>
                    {metric.value}
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground font-medium">{metric.label}</p>
                    {changePercent !== 0 && (
                      <span className={`text-xs font-semibold ${getChangeColor(metric.change)}`}>
                        {changePercent > 0 ? '+' : ''}{changePercent}%
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {insights.length > 0 && (
          <>
            <Separator />
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb size={18} weight="duotone" className="text-amber-600 dark:text-amber-400" />
                <h4 className="text-sm font-semibold">Spersonalizowane wskazówki</h4>
              </div>
              <div className="space-y-2">
                {insights.map((insight, index) => {
                  const bgColors = {
                    success: 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200',
                    warning: 'bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200',
                    info: 'bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
                    tip: 'bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-200'
                  }

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className={`p-3 rounded-lg border ${bgColors[insight.type]} text-sm leading-relaxed`}
                    >
                      {insight.text}
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </>
        )}

        <div className="pt-2">
          <Badge variant="outline" className="w-full justify-center py-2.5 text-xs bg-gradient-to-r from-muted/50 to-muted/30 hover:from-muted/70 hover:to-muted/50 transition-all">
            📊 Porównanie z poprzednim tygodniem
            {totalChange > 0 && (
              <span className="ml-2 text-green-600 dark:text-green-400 font-bold">
                +{totalChange} akcji
              </span>
            )}
            {totalChange < 0 && (
              <span className="ml-2 text-red-600 dark:text-red-400 font-bold">
                {totalChange} akcji
              </span>
            )}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
