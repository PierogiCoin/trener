import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { 
  UserCircle, 
  MapPin, 
  Star, 
  CalendarCheck, 
  Barbell,
  Trophy,
  Fire,
  Users,
  ChatCircleDots,
  Sparkle,
  Article,
  TrendUp,
  Medal,
  Calendar,
  CheckCircle,
  Clock,
  Target,
  ChartLine
} from '@phosphor-icons/react'
import { SPHERES, BADGES } from '@/lib/data'
import { Post, Event, TrainingProgress, Achievement } from '@/types'
import { motion } from 'framer-motion'

interface DetailedUserProfileProps {
  user: {
    id: string
    name: string
    location: string
    bio?: string
    spheres: string[]
    level: 'beginner' | 'intermediate' | 'advanced'
    energy: number
    badges: string[]
    joinedDate: string
    followers?: number
    following?: number
    currentStreak?: number
    totalEvents?: number
    totalTrainingSessions?: number
    achievements?: string[]
    isFriend?: boolean
    friendRequestSent?: boolean
    friendRequestReceived?: boolean
  }
  isFollowing: boolean
  onFollow: () => void
  onUnfollow: () => void
  onMessage: () => void
  onSendFriendRequest?: () => void
  userPosts?: Post[]
  userEvents?: Event[]
  userTrainings?: TrainingProgress[]
  userAchievements?: Achievement[]
}

export function DetailedUserProfile({
  user,
  isFollowing,
  onFollow,
  onUnfollow,
  onMessage,
  onSendFriendRequest,
  userPosts = [],
  userEvents = [],
  userTrainings = [],
  userAchievements = []
}: DetailedUserProfileProps) {
  const [activeTab, setActiveTab] = useState('overview')

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'beginner': return 'Początkujący'
      case 'intermediate': return 'Średnio zaawansowany'
      case 'advanced': return 'Zaawansowany'
      default: return level
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-emerald-500 text-white hover:bg-emerald-600'
      case 'intermediate': return 'bg-blue-500 text-white hover:bg-blue-600'
      case 'advanced': return 'bg-purple-500 text-white hover:bg-purple-600'
      default: return 'bg-gray-500 text-white'
    }
  }

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getEnergyColor = (energy: number) => {
    if (energy >= 75) return 'text-emerald-500'
    if (energy >= 50) return 'text-blue-500'
    if (energy >= 25) return 'text-amber-500'
    return 'text-red-500'
  }

  const getTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Przed chwilą'
    if (diffInHours < 24) return `${diffInHours}h temu`
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d temu`
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)}t temu`
    return date.toLocaleDateString('pl-PL')
  }

  const totalPosts = userPosts.length
  const totalEvents = user.totalEvents || userEvents.length
  const totalTrainingSessions = user.totalTrainingSessions || userTrainings.length
  const totalAchievements = user.achievements?.length || userAchievements.length

  return (
    <div className="space-y-6">
      <Card className="shadow-lifted card-hover overflow-hidden">
        <div className="absolute inset-0 gradient-mesh opacity-20 pointer-events-none"></div>
        
        <CardHeader className="relative z-10 space-y-6 pb-4">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
              <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-primary via-secondary to-accent text-white">
                {getUserInitials(user.name)}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 space-y-4 w-full">
              <div>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight">{user.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                      <MapPin size={16} weight="duotone" />
                      <span>{user.location}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {user.isFriend ? (
                      <Badge variant="outline" className="border-primary text-primary gap-1.5">
                        <Users size={14} weight="fill" />
                        Znajomy
                      </Badge>
                    ) : user.friendRequestSent ? (
                      <Badge variant="secondary" className="gap-1.5">
                        <Clock size={14} weight="duotone" />
                        Zaproszenie wysłane
                      </Badge>
                    ) : user.friendRequestReceived ? (
                      <Badge variant="default" className="gap-1.5 bg-primary animate-subtle-bounce">
                        <Users size={14} weight="fill" />
                        Zaproszenie otrzymane
                      </Badge>
                    ) : onSendFriendRequest ? (
                      <Button 
                        onClick={onSendFriendRequest} 
                        variant="default" 
                        size="sm"
                        className="btn-scale"
                      >
                        <Users size={18} className="mr-2" weight="duotone" />
                        Dodaj do znajomych
                      </Button>
                    ) : null}
                    {isFollowing ? (
                      <Button variant="outline" onClick={onUnfollow} className="btn-scale">
                        <CheckCircle size={18} className="mr-2" weight="duotone" />
                        Obserwujesz
                      </Button>
                    ) : (
                      <Button onClick={onFollow} className="btn-scale energy-gradient">
                        <Users size={18} className="mr-2" weight="duotone" />
                        Obserwuj
                      </Button>
                    )}
                    <Button variant="outline" onClick={onMessage} className="btn-scale">
                      <ChatCircleDots size={18} className="mr-2" weight="duotone" />
                      Wyślij wiadomość
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-2 flex-wrap mt-4">
                  <Badge className={getLevelColor(user.level)}>
                    <Star size={14} className="mr-1" weight="fill" />
                    {getLevelLabel(user.level)}
                  </Badge>
                  <Badge variant="outline" className="gap-1.5 border-2">
                    <Fire size={14} weight="fill" className={getEnergyColor(user.energy)} />
                    <span className="font-bold">{user.energy}</span> energii
                  </Badge>
                  {user.currentStreak && user.currentStreak > 0 && (
                    <Badge variant="outline" className="gap-1.5 border-orange-500/50 text-orange-600">
                      <Fire size={14} weight="fill" className="text-orange-500" />
                      {user.currentStreak} dni z rzędu
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 pt-2">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{user.followers || 0}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Obserwujących</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{user.following || 0}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Obserwuje</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{totalEvents}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Wydarzeń</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">{totalPosts}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">Postów</div>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="relative z-10 pt-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="overview" className="gap-2">
                <UserCircle size={16} weight="duotone" />
                <span className="hidden sm:inline">Przegląd</span>
              </TabsTrigger>
              <TabsTrigger value="activity" className="gap-2">
                <TrendUp size={16} weight="duotone" />
                <span className="hidden sm:inline">Aktywność</span>
              </TabsTrigger>
              <TabsTrigger value="stats" className="gap-2">
                <ChartLine size={16} weight="duotone" />
                <span className="hidden sm:inline">Statystyki</span>
              </TabsTrigger>
              <TabsTrigger value="achievements" className="gap-2">
                <Trophy size={16} weight="duotone" />
                <span className="hidden sm:inline">Osiągnięcia</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 animate-fade-in mt-0">
              {user.bio && (
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Article size={20} weight="duotone" className="text-primary" />
                    O mnie
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-4 rounded-lg">
                    {user.bio}
                  </p>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  <Sparkle size={20} weight="duotone" className="text-primary" />
                  Sfery zainteresowań
                </h3>
                <div className="flex gap-2 flex-wrap">
                  {user.spheres.map(sphereId => {
                    const sphere = SPHERES.find(s => s.id === sphereId)
                    return sphere ? (
                      <Badge 
                        key={sphereId} 
                        style={{ backgroundColor: sphere.color }}
                        className="text-white px-4 py-2 text-sm shadow-sm"
                      >
                        {sphere.name}
                      </Badge>
                    ) : (
                      <Badge key={sphereId} variant="secondary" className="px-4 py-2">
                        {sphereId}
                      </Badge>
                    )
                  })}
                </div>
              </div>

              {user.badges && user.badges.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Medal size={20} weight="duotone" className="text-primary" />
                    Odznaki
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {user.badges.map(badgeId => {
                      const badge = BADGES[badgeId as keyof typeof BADGES]
                      return badge ? (
                        <motion.div
                          key={badgeId}
                          whileHover={{ scale: 1.05 }}
                          className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 hover:border-primary/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{badge.icon}</div>
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-sm">{badge.name}</div>
                              <div className="text-xs text-muted-foreground line-clamp-1">
                                {badge.description}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : null
                    })}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-lg bg-muted/50 text-center border border-border/50">
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Calendar size={16} weight="duotone" />
                  <span>Członek od <span className="font-semibold text-foreground">{user.joinedDate}</span></span>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="activity" className="space-y-6 animate-fade-in mt-0">
              <div className="space-y-4">
                <h3 className="font-semibold text-lg flex items-center gap-2">
                  <Clock size={20} weight="duotone" className="text-primary" />
                  Ostatnie posty
                </h3>
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-3">
                    {userPosts.length > 0 ? (
                      userPosts.slice(0, 10).map(post => (
                        <motion.div
                          key={post.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            <Article size={20} weight="duotone" className="text-primary mt-1" />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm line-clamp-3 mb-2">{post.content}</p>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <span>{getTimeAgo(post.timestamp)}</span>
                                <span className="flex items-center gap-1">
                                  <Fire size={12} weight="fill" />
                                  {post.reactions.length}
                                </span>
                                <span className="flex items-center gap-1">
                                  <ChatCircleDots size={12} weight="fill" />
                                  {post.comments.length}
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-muted-foreground">
                        <Article size={48} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">Brak postów do wyświetlenia</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>

            <TabsContent value="stats" className="space-y-6 animate-fade-in mt-0">
              <div className="grid sm:grid-cols-2 gap-4">
                <Card className="shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <CalendarCheck size={18} weight="duotone" className="text-primary" />
                      Wydarzenia
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-primary mb-2">{totalEvents}</div>
                    <p className="text-xs text-muted-foreground">Łącznie uczestniczył</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Barbell size={18} weight="duotone" className="text-secondary" />
                      Treningi
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-secondary mb-2">{totalTrainingSessions}</div>
                    <p className="text-xs text-muted-foreground">Sesji treningowych</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Article size={18} weight="duotone" className="text-accent" />
                      Posty
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-accent mb-2">{totalPosts}</div>
                    <p className="text-xs text-muted-foreground">Opublikowanych postów</p>
                    {totalPosts > 0 && (
                      <div className="mt-3">
                        <div className="text-xs text-muted-foreground mb-1">
                          Łączne reakcje: {userPosts.reduce((acc, p) => acc + p.reactions.length, 0)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Łączne komentarze: {userPosts.reduce((acc, p) => acc + p.comments.length, 0)}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Trophy size={18} weight="duotone" className="text-primary" />
                      Osiągnięcia
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-primary mb-2">{totalAchievements}</div>
                    <p className="text-xs text-muted-foreground">Odblokowanych osiągnięć</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Target size={18} weight="duotone" />
                    Poziom aktywności
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium">Energia profilu</span>
                      <span className="font-bold">{user.energy}/100</span>
                    </div>
                    <Progress value={user.energy} className="h-3" />
                  </div>
                  {user.currentStreak && (
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">Aktualna seria</span>
                        <span className="font-bold">{user.currentStreak} dni</span>
                      </div>
                      <Progress value={Math.min((user.currentStreak / 30) * 100, 100)} className="h-3" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="achievements" className="space-y-6 animate-fade-in mt-0">
              {userAchievements.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {userAchievements.map(achievement => (
                    <motion.div
                      key={achievement.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.03 }}
                      className="relative overflow-hidden rounded-lg border-2 p-6"
                      style={{ 
                        borderColor: achievement.color,
                        background: `linear-gradient(135deg, ${achievement.color}15, transparent)`
                      }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="text-4xl">{achievement.icon}</div>
                        <div className="flex-1">
                          <h4 className="font-bold text-lg mb-1">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground mb-3">
                            {achievement.description}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge 
                              variant="outline"
                              className="text-xs"
                              style={{ borderColor: achievement.color, color: achievement.color }}
                            >
                              {achievement.rarity === 'common' && 'Pospolite'}
                              {achievement.rarity === 'rare' && 'Rzadkie'}
                              {achievement.rarity === 'epic' && 'Epickie'}
                              {achievement.rarity === 'legendary' && 'Legendarne'}
                            </Badge>
                            {achievement.unlockedAt && (
                              <span className="text-xs text-muted-foreground">
                                • {achievement.unlockedAt}
                              </span>
                            )}
                          </div>
                          {achievement.maxProgress && achievement.maxProgress > 1 && (
                            <div className="mt-3">
                              <Progress 
                                value={((achievement.progress || 0) / achievement.maxProgress) * 100} 
                                className="h-2"
                              />
                              <p className="text-xs text-muted-foreground mt-1">
                                {achievement.progress || 0}/{achievement.maxProgress}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <Trophy size={64} className="mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-semibold mb-2">Brak osiągnięć</p>
                  <p className="text-sm">Ten użytkownik jeszcze nie odblokował żadnych osiągnięć</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
