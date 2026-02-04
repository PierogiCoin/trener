import { useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  ChartLine, 
  TrendUp, 
  TrendDown,
  Trophy,
  CalendarPlus,
  Users,
  Article,
  Target,
  Fire,
  Crown,
  Calendar as CalendarIcon
} from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface AnalyticsData {
  posts: number[]
  comments: number[]
  reactions: number[]
  events: number[]
  following: number[]
  trainings: number[]
  points: number[]
}

interface PersonalAnalyticsProps {
  weeklyStats: any
  monthlyData: AnalyticsData
  yearlyData: AnalyticsData
  totalStats: {
    posts: number
    comments: number
    eventsAttended: number
    eventsOrganized: number
    trainingSessions: number
    goalsCompleted: number
    totalPoints: number
    currentStreak: number
    longestStreak: number
  }
}

export function PersonalAnalytics({ 
  weeklyStats, 
  monthlyData, 
  yearlyData, 
  totalStats 
}: PersonalAnalyticsProps) {
  const monthlyInsights = useMemo(() => {
    const insights: string[] = []
    
    const avgPosts = monthlyData.posts.reduce((a, b) => a + b, 0) / monthlyData.posts.length
    const avgEvents = monthlyData.events.reduce((a, b) => a + b, 0) / monthlyData.events.length
    
    if (avgPosts > 5) {
      insights.push('Bardzo aktywny miesiąc na tablicy! 🎉')
    }
    
    if (avgEvents > 3) {
      insights.push('Świetnie uczestniczysz w wydarzeniach społeczności! 🌟')
    }
    
    const lastWeekPosts = monthlyData.posts[monthlyData.posts.length - 1]
    const prevWeekPosts = monthlyData.posts[monthlyData.posts.length - 2]
    if (lastWeekPosts > prevWeekPosts) {
      insights.push('Twoja aktywność rośnie! Tak trzymaj! 📈')
    }
    
    return insights
  }, [monthlyData])

  const yearlyInsights = useMemo(() => {
    const insights: string[] = []
    
    const totalPosts = yearlyData.posts.reduce((a, b) => a + b, 0)
    const totalEvents = yearlyData.events.reduce((a, b) => a + b, 0)
    
    if (totalPosts > 50) {
      insights.push('Jesteś jednym z najaktywniejszych użytkowników! 👑')
    }
    
    if (totalEvents > 20) {
      insights.push('Prawdziwy społecznik - mnóstwo wydarzeń! 🎊')
    }
    
    const bestMonth = yearlyData.points.indexOf(Math.max(...yearlyData.points))
    const monthNames = ['Sty', 'Lut', 'Mar', 'Kwi', 'Maj', 'Cze', 'Lip', 'Sie', 'Wrz', 'Paź', 'Lis', 'Gru']
    insights.push(`Twój najlepszy miesiąc: ${monthNames[bestMonth]} 🏆`)
    
    return insights
  }, [yearlyData])

  const calculateChange = (current: number, previous: number) => {
    if (previous === 0) return current > 0 ? 100 : 0
    return Math.round(((current - previous) / previous) * 100)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChartLine size={24} weight="duotone" className="text-primary" />
            Analityka osobista
          </CardTitle>
          <CardDescription>
            Szczegółowe statystyki Twojej aktywności
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="month" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="week">Tydzień</TabsTrigger>
              <TabsTrigger value="month">Miesiąc</TabsTrigger>
              <TabsTrigger value="year">Rok</TabsTrigger>
            </TabsList>

            <TabsContent value="week" className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <Article size={24} weight="duotone" className="mx-auto text-primary" />
                        <div className="text-3xl font-bold">{weeklyStats?.posts || 0}</div>
                        <p className="text-sm text-muted-foreground">Postów</p>
                        {weeklyStats?.postsChange !== 0 && (
                          <div className={`flex items-center justify-center gap-1 text-xs ${
                            weeklyStats?.postsChange > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {weeklyStats?.postsChange > 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
                            {Math.abs(weeklyStats?.postsChange)}%
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <CalendarPlus size={24} weight="duotone" className="mx-auto text-secondary" />
                        <div className="text-3xl font-bold">{weeklyStats?.eventsJoined || 0}</div>
                        <p className="text-sm text-muted-foreground">Wydarzeń</p>
                        {weeklyStats?.eventsChange !== 0 && (
                          <div className={`flex items-center justify-center gap-1 text-xs ${
                            weeklyStats?.eventsChange > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {weeklyStats?.eventsChange > 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
                            {Math.abs(weeklyStats?.eventsChange)}%
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <Users size={24} weight="duotone" className="mx-auto text-accent" />
                        <div className="text-3xl font-bold">{weeklyStats?.reactions || 0}</div>
                        <p className="text-sm text-muted-foreground">Reakcji</p>
                        {weeklyStats?.reactionsChange !== 0 && (
                          <div className={`flex items-center justify-center gap-1 text-xs ${
                            weeklyStats?.reactionsChange > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {weeklyStats?.reactionsChange > 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
                            {Math.abs(weeklyStats?.reactionsChange)}%
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center space-y-2">
                        <Trophy size={24} weight="duotone" className="mx-auto text-primary" />
                        <div className="text-3xl font-bold">{weeklyStats?.comments || 0}</div>
                        <p className="text-sm text-muted-foreground">Komentarzy</p>
                        {weeklyStats?.commentsChange !== 0 && (
                          <div className={`flex items-center justify-center gap-1 text-xs ${
                            weeklyStats?.commentsChange > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {weeklyStats?.commentsChange > 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
                            {Math.abs(weeklyStats?.commentsChange)}%
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="month" className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: 'Posty', value: monthlyData.posts.reduce((a, b) => a + b, 0), icon: Article, color: 'primary' },
                  { label: 'Wydarzenia', value: monthlyData.events.reduce((a, b) => a + b, 0), icon: CalendarPlus, color: 'secondary' },
                  { label: 'Komentarze', value: monthlyData.comments.reduce((a, b) => a + b, 0), icon: Trophy, color: 'accent' },
                  { label: 'Reakcje', value: monthlyData.reactions.reduce((a, b) => a + b, 0), icon: Users, color: 'primary' },
                  { label: 'Obserwowani', value: monthlyData.following[monthlyData.following.length - 1], icon: Users, color: 'secondary' },
                  { label: 'Punkty', value: monthlyData.points.reduce((a, b) => a + b, 0), icon: Trophy, color: 'accent' },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center space-y-2">
                          <stat.icon size={24} weight="duotone" className={`mx-auto text-${stat.color}`} />
                          <div className="text-3xl font-bold">{stat.value}</div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {monthlyInsights.length > 0 && (
                <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
                  <CardHeader>
                    <CardTitle className="text-base">Wnioski z miesiąca</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {monthlyInsights.map((insight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          <span className="text-sm">{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="year" className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Wszystkie posty', value: totalStats.posts, icon: Article },
                  { label: 'Wydarzenia', value: totalStats.eventsAttended, icon: CalendarPlus },
                  { label: 'Zorganizowane', value: totalStats.eventsOrganized, icon: Crown },
                  { label: 'Treningi', value: totalStats.trainingSessions, icon: Target },
                  { label: 'Ukończone cele', value: totalStats.goalsCompleted, icon: Trophy },
                  { label: 'Obecna seria', value: totalStats.currentStreak, icon: Fire },
                  { label: 'Najdłuższa seria', value: totalStats.longestStreak, icon: Fire },
                  { label: 'Punkty ogółem', value: totalStats.totalPoints, icon: Trophy },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center space-y-2">
                          <stat.icon size={24} weight="duotone" className="mx-auto text-primary" />
                          <div className="text-3xl font-bold">{stat.value}</div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {yearlyInsights.length > 0 && (
                <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
                  <CardHeader>
                    <CardTitle className="text-base">Podsumowanie roku</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {yearlyInsights.map((insight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          <span className="text-sm">{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-primary via-secondary to-accent text-white">
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <Trophy size={48} weight="fill" className="mx-auto animate-float" />
            <h3 className="text-2xl font-bold">Wspaniała praca!</h3>
            <p className="text-white/90">
              Jesteś aktywnym członkiem społeczności StyleSphere
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Badge variant="secondary" className="gap-2">
                <Fire size={16} weight="fill" />
                {totalStats.currentStreak} dni z rzędu
              </Badge>
              <Badge variant="secondary" className="gap-2">
                <Trophy size={16} weight="fill" />
                {totalStats.totalPoints} punktów
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
