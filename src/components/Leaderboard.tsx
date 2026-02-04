import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { LeaderboardEntry } from '@/types'
import { Trophy, TrendUp, TrendDown, Minus, Crown, Medal } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface LeaderboardProps {
  entries: LeaderboardEntry[]
  currentUserId: string
  period: 'week' | 'month' | 'alltime'
  onPeriodChange: (period: 'week' | 'month' | 'alltime') => void
  sphereName?: string
}

export function Leaderboard({ 
  entries, 
  currentUserId, 
  period, 
  onPeriodChange,
  sphereName = 'Wszystkich sfer'
}: LeaderboardProps) {
  const periodLabels = {
    week: 'Ten tydzień',
    month: 'Ten miesiąc',
    alltime: 'Cały czas'
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown size={24} weight="fill" className="text-amber-500" />
    if (rank === 2) return <Medal size={24} weight="fill" className="text-gray-400" />
    if (rank === 3) return <Medal size={24} weight="fill" className="text-amber-700" />
    return null
  }

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendUp size={16} className="text-green-500" />
    if (change < 0) return <TrendDown size={16} className="text-red-500" />
    return <Minus size={16} className="text-muted-foreground" />
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-amber-500 to-amber-600'
    if (rank === 2) return 'bg-gradient-to-r from-gray-400 to-gray-500'
    if (rank === 3) return 'bg-gradient-to-r from-amber-700 to-amber-800'
    return 'bg-muted'
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
            <Trophy size={24} weight="duotone" className="text-primary" />
          </div>
          <div>
            <CardTitle>Tabela Liderów</CardTitle>
            <CardDescription>{sphereName}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs value={period} onValueChange={(v) => onPeriodChange(v as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="week">Tydzień</TabsTrigger>
            <TabsTrigger value="month">Miesiąc</TabsTrigger>
            <TabsTrigger value="alltime">Cały czas</TabsTrigger>
          </TabsList>

          <TabsContent value={period} className="space-y-2 mt-4">
            {entries.length > 0 ? (
              entries.map((entry, index) => {
                const isCurrentUser = entry.userId === currentUserId
                const initials = entry.userName
                  .split(' ')
                  .map(n => n[0])
                  .join('')
                  .toUpperCase()

                return (
                  <motion.div
                    key={entry.userId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div
                      className={`flex items-center gap-3 p-3 rounded-lg border ${
                        isCurrentUser 
                          ? 'bg-primary/10 border-primary/30' 
                          : 'bg-card hover:bg-muted/50'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="relative">
                          {entry.rank <= 3 ? (
                            <div className="w-12 h-12 flex items-center justify-center">
                              {getRankIcon(entry.rank)}
                            </div>
                          ) : (
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${getRankColor(entry.rank)}`}>
                              <span className="text-sm">{entry.rank}</span>
                            </div>
                          )}
                        </div>

                        <Avatar className="w-10 h-10 border-2 border-muted">
                          <AvatarFallback className="bg-gradient-to-br from-primary/20 to-secondary/20 font-semibold">
                            {initials}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 min-w-0">
                          <div className="font-semibold flex items-center gap-2">
                            {entry.userName}
                            {isCurrentUser && (
                              <Badge variant="secondary" className="text-xs">
                                Ty
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            {getChangeIcon(entry.change)}
                            <span>
                              {entry.change === 0 
                                ? 'Bez zmian' 
                                : entry.change > 0 
                                  ? `+${entry.change} pozycji`
                                  : `${entry.change} pozycji`}
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-xl font-bold text-primary">
                            {entry.score}
                          </div>
                          <div className="text-xs text-muted-foreground">punktów</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Trophy size={48} className="mx-auto mb-4 opacity-50" />
                <p>Brak danych dla wybranego okresu</p>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="pt-4 border-t">
          <div className="text-xs text-muted-foreground space-y-1">
            <p className="font-medium">Jak zdobywać punkty:</p>
            <ul className="list-disc list-inside space-y-0.5 ml-2">
              <li>Udział w wydarzeniach: +10 pkt</li>
              <li>Organizacja wydarzenia: +25 pkt</li>
              <li>Sesja treningowa: +15 pkt</li>
              <li>Nowy post: +5 pkt</li>
              <li>Ukończone wyzwanie: +50 pkt</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
