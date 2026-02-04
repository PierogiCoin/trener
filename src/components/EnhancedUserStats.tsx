import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  TrendUp, 
  TrendDown, 
  Article, 
  ChatCircle, 
  Heart, 
  CalendarCheck,
  Trophy,
  Fire,
  Target,
  Barbell
} from '@phosphor-icons/react'

interface EnhancedUserStatsProps {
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
  monthlyStats?: {
    posts: number
    comments: number
    reactions: number
    eventsJoined: number
    trainingSessions: number
  }
  allTimeStats?: {
    totalPosts: number
    totalComments: number
    totalReactions: number
    totalEvents: number
    totalTrainingSessions: number
    memberSince: string
  }
  currentStreak: number
  longestStreak: number
  totalPoints: number
  onNavigate: (tab: string) => void
}

export function EnhancedUserStats({
  weeklyStats,
  monthlyStats,
  allTimeStats,
  currentStreak,
  longestStreak,
  totalPoints,
  onNavigate
}: EnhancedUserStatsProps) {
  const StatCard = ({ 
    icon, 
    label, 
    value, 
    change, 
    color 
  }: { 
    icon: React.ReactNode
    label: string
    value: number
    change?: number
    color: string
  }) => (
    <Card className="card-hover cursor-pointer" onClick={() => onNavigate('feed')}>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-3">
          <div className={`p-2 rounded-lg ${color}`}>
            {icon}
          </div>
          {change !== undefined && change !== 0 && (
            <div className={`flex items-center gap-1 text-xs font-semibold ${
              change > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {change > 0 ? <TrendUp size={14} /> : <TrendDown size={14} />}
              <span>{Math.abs(change)}</span>
            </div>
          )}
        </div>
        <div className="text-2xl font-bold mb-1">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </CardContent>
    </Card>
  )

  const ComparisonBar = ({ 
    current, 
    previous, 
    label 
  }: { 
    current: number
    previous: number
    label: string
  }) => {
    const max = Math.max(current, previous, 1)
    const currentPercent = (current / max) * 100
    const previousPercent = (previous / max) * 100
    const change = current - previous
    const changePercent = previous > 0 ? ((change / previous) * 100).toFixed(0) : '0'

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">{label}</span>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-xs">Poprzedni: {previous}</span>
            <span className="font-semibold">{current}</span>
            {change !== 0 && (
              <Badge variant={change > 0 ? 'default' : 'secondary'} className="text-xs">
                {change > 0 ? '+' : ''}{changePercent}%
              </Badge>
            )}
          </div>
        </div>
        <div className="relative h-8 bg-muted rounded-lg overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-muted-foreground/20 rounded-lg"
            style={{ width: `${previousPercent}%` }}
          />
          <div 
            className="absolute top-0 left-0 h-full bg-primary rounded-lg transition-all duration-500"
            style={{ width: `${currentPercent}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium">
            {current > 0 && (
              <span className={currentPercent > 50 ? 'text-primary-foreground' : 'text-foreground'}>
                {current}
              </span>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy size={24} weight="duotone" />
            Twoje statystyki
          </CardTitle>
          <CardDescription>
            Śledź swój postęp i aktywność w społeczności
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="week">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="week">Ten tydzień</TabsTrigger>
              <TabsTrigger value="month">Ten miesiąc</TabsTrigger>
              <TabsTrigger value="all">Ogółem</TabsTrigger>
            </TabsList>

            <TabsContent value="week" className="space-y-6 mt-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  icon={<Article size={20} weight="duotone" />}
                  label="Posty"
                  value={weeklyStats.posts}
                  change={weeklyStats.postsChange}
                  color="bg-primary/10 text-primary"
                />
                <StatCard
                  icon={<ChatCircle size={20} weight="duotone" />}
                  label="Komentarze"
                  value={weeklyStats.comments}
                  change={weeklyStats.commentsChange}
                  color="bg-secondary/10 text-secondary"
                />
                <StatCard
                  icon={<Heart size={20} weight="duotone" />}
                  label="Reakcje"
                  value={weeklyStats.reactions}
                  change={weeklyStats.reactionsChange}
                  color="bg-accent/10 text-accent"
                />
                <StatCard
                  icon={<CalendarCheck size={20} weight="duotone" />}
                  label="Wydarzenia"
                  value={weeklyStats.eventsJoined}
                  change={weeklyStats.eventsChange}
                  color="bg-primary/10 text-primary"
                />
              </div>

              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Fire size={20} weight="fill" className="text-orange-500" />
                    Seria aktywności
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold">{currentStreak}</div>
                      <div className="text-sm text-muted-foreground">Dni z rzędu</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-muted-foreground">{longestStreak}</div>
                      <div className="text-xs text-muted-foreground">Rekord</div>
                    </div>
                  </div>
                  <Progress value={(currentStreak / longestStreak) * 100} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    {currentStreak === longestStreak 
                      ? '🎉 To Twój rekord! Kontynuuj świetną passę!'
                      : `Jeszcze ${longestStreak - currentStreak} ${longestStreak - currentStreak === 1 ? 'dzień' : 'dni'} do pobicia rekordu!`
                    }
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="month" className="space-y-6 mt-6">
              {monthlyStats ? (
                <>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                      icon={<Article size={20} weight="duotone" />}
                      label="Posty"
                      value={monthlyStats.posts}
                      color="bg-primary/10 text-primary"
                    />
                    <StatCard
                      icon={<ChatCircle size={20} weight="duotone" />}
                      label="Komentarze"
                      value={monthlyStats.comments}
                      color="bg-secondary/10 text-secondary"
                    />
                    <StatCard
                      icon={<Heart size={20} weight="duotone" />}
                      label="Reakcje"
                      value={monthlyStats.reactions}
                      color="bg-accent/10 text-accent"
                    />
                    <StatCard
                      icon={<CalendarCheck size={20} weight="duotone" />}
                      label="Wydarzenia"
                      value={monthlyStats.eventsJoined}
                      color="bg-primary/10 text-primary"
                    />
                  </div>

                  {monthlyStats.trainingSessions > 0 && (
                    <Card>
                      <CardContent className="pt-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <Barbell size={24} weight="duotone" className="text-primary" />
                          </div>
                          <div>
                            <div className="text-2xl font-bold">{monthlyStats.trainingSessions}</div>
                            <div className="text-sm text-muted-foreground">Sesje treningowe w tym miesiącu</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Miesięczne statystyki będą dostępne wkrótce
                </p>
              )}
            </TabsContent>

            <TabsContent value="all" className="space-y-6 mt-6">
              {allTimeStats ? (
                <>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-3xl font-bold mb-1">{allTimeStats.totalPosts}</div>
                        <div className="text-sm text-muted-foreground">Wszystkie posty</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-3xl font-bold mb-1">{allTimeStats.totalComments}</div>
                        <div className="text-sm text-muted-foreground">Wszystkie komentarze</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-3xl font-bold mb-1">{allTimeStats.totalReactions}</div>
                        <div className="text-sm text-muted-foreground">Wszystkie reakcje</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-3xl font-bold mb-1">{allTimeStats.totalEvents}</div>
                        <div className="text-sm text-muted-foreground">Wydarzenia uczestniczono</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-3xl font-bold mb-1">{allTimeStats.totalTrainingSessions}</div>
                        <div className="text-sm text-muted-foreground">Sesje treningowe</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-3xl font-bold mb-1">{totalPoints}</div>
                        <div className="text-sm text-muted-foreground">Punkty ogółem</div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Trophy size={24} weight="fill" className="text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold">Członek od {allTimeStats.memberSince}</div>
                          <div className="text-sm text-muted-foreground">
                            Dziękujemy za bycie częścią społeczności StyleSphere!
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <p className="text-center text-muted-foreground py-8">
                  Ogólne statystyki będą dostępne wkrótce
                </p>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Target size={20} weight="duotone" />
            Porównanie z poprzednim tygodniem
          </CardTitle>
          <CardDescription>
            Zobacz, jak zmieniła się Twoja aktywność
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ComparisonBar
            current={weeklyStats.posts}
            previous={weeklyStats.posts - weeklyStats.postsChange}
            label="Posty"
          />
          <ComparisonBar
            current={weeklyStats.comments}
            previous={weeklyStats.comments - weeklyStats.commentsChange}
            label="Komentarze"
          />
          <ComparisonBar
            current={weeklyStats.reactions}
            previous={weeklyStats.reactions - weeklyStats.reactionsChange}
            label="Reakcje"
          />
          <ComparisonBar
            current={weeklyStats.eventsJoined}
            previous={weeklyStats.eventsJoined - weeklyStats.eventsChange}
            label="Wydarzenia"
          />
        </CardContent>
      </Card>
    </div>
  )
}
