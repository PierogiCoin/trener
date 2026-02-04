import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  Sparkle, 
  Users, 
  CalendarPlus, 
  Target, 
  ArrowsClockwise,
  UserPlus,
  BookmarkSimple,
  Play,
  SignIn,
  Info,
  TrendUp,
  Fire,
  MapPin,
  Clock,
  Star
} from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import { UserProfile, User, Event, Challenge, Sphere } from '@/types'
import { SPHERES } from '@/lib/data'
import { toast } from 'sonner'

interface Recommendation {
  id: string
  type: 'user' | 'event' | 'challenge' | 'sphere'
  title: string
  subtitle?: string
  description: string
  reason: string
  matchScore: number
  data: User | Event | Challenge | Sphere
  category?: string
  tags?: string[]
}

interface PersonalizedRecommendationsProps {
  userProfile: UserProfile
  users: User[]
  events: Event[]
  challenges: Challenge[]
  followingUsers: string[]
  joinedEvents: string[]
  activeChallenges: Challenge[]
  onFollowUser: (userId: string) => void
  onJoinEvent: (eventId: string) => void
  onStartChallenge: (challengeId: string) => void
  onJoinSphere: (sphereId: string) => void
  onViewUser?: (userId: string) => void
  onViewEvent?: (eventId: string) => void
  maxRecommendations?: number
}

export function PersonalizedRecommendations({
  userProfile,
  users,
  events,
  challenges,
  followingUsers,
  joinedEvents,
  activeChallenges,
  onFollowUser,
  onJoinEvent,
  onStartChallenge,
  onJoinSphere,
  onViewUser,
  onViewEvent,
  maxRecommendations = 6
}: PersonalizedRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'user' | 'event' | 'challenge' | 'sphere'>('all')
  const [expandedReason, setExpandedReason] = useState<string | null>(null)

  const generateRecommendations = async () => {
    setIsGenerating(true)
    
    try {
      const availableUsers = users.filter(u => !followingUsers.includes(u.id)).slice(0, 10)
      const availableEvents = events.filter(e => !joinedEvents.includes(e.id)).slice(0, 10)
      const availableChallenges = challenges.filter(c => !activeChallenges.some(ac => ac.id === c.id)).slice(0, 8)
      const availableSpheres = SPHERES.filter(s => !userProfile.spheres.includes(s.id))
      
      const usersList = availableUsers.map(u => 
        `- ${u.name}, ${u.sphere}, ${u.level}, odległość: ${u.distance}km, energia: ${u.energy}`
      ).join('\n')
      
      const eventsList = availableEvents.map(e => 
        `- ${e.title}, sfera: ${e.sphereId}, lokalizacja: ${e.location}, data: ${e.date} ${e.time}`
      ).join('\n')
      
      const challengesList = availableChallenges.map(c => 
        `- ${c.title}, typ: ${c.type}, cel: ${c.target}, nagroda: ${c.reward}`
      ).join('\n')
      
      const spheresList = availableSpheres.map(s => 
        `- ${s.name}: ${s.description}`
      ).join('\n')
      
      const promptText = `Jesteś inteligentnym systemem rekomendacji dla aplikacji społecznościowej StyleSphere.

Profil użytkownika:
- Imię: ${userProfile.name}
- Lokalizacja: ${userProfile.location}
- Poziom: ${userProfile.level}
- Sfery zainteresowań: ${userProfile.spheres.join(', ')}
- Energia profilu: ${userProfile.energy}

Dostępne użytkownicy do rekomendacji (nie obserwowani):
${usersList}

Dostępne wydarzenia (nie dołączone):
${eventsList}

Dostępne wyzwania (nie aktywne):
${challengesList}

Sfery do polecenia (nie wybrane):
${spheresList}

Wygeneruj ${maxRecommendations} spersonalizowanych rekomendacji dla tego użytkownika. 
Wybieraj rekomendacje które są naprawdę dopasowane do profilu użytkownika (lokalizacja, poziom, zainteresowania).
Zróżnicuj typy rekomendacji (użytkownicy, wydarzenia, wyzwania, sfery).

Dla każdej rekomendacji podaj:
1. type: 'user' | 'event' | 'challenge' | 'sphere'
2. itemName: nazwa użytkownika/wydarzenia/wyzwania/sfery (dokładnie jak w danych powyżej)
3. reason: krótkie wyjaśnienie dlaczego to polecamy (1-2 zdania, po polsku)
4. matchScore: 0-100 jak dobrze to pasuje do użytkownika
5. category: kategoria dla lepszej organizacji (np. "W Twojej okolicy", "Podobny poziom", "Nowe możliwości", "Rozwój umiejętności")

Zwróć wynik jako JSON object z właściwością "recommendations" która jest tablicą obiektów.`

      const result = await window.spark.llm(promptText, 'gpt-4o', true)
      const parsed = JSON.parse(result)
      
      if (!parsed.recommendations || !Array.isArray(parsed.recommendations)) {
        throw new Error('Invalid recommendations format')
      }

      const mappedRecommendations: Recommendation[] = parsed.recommendations
        .map((rec: any) => {
          let data: User | Event | Challenge | Sphere | undefined
          let title = ''
          let subtitle = ''
          let description = ''
          
          if (rec.type === 'user') {
            data = users.find(u => u.name === rec.itemName)
            if (data) {
              const userData = data as User
              title = userData.name
              subtitle = userData.location
              description = `${userData.sphere} • ${userData.level === 'beginner' ? 'Początkujący' : userData.level === 'intermediate' ? 'Średnio zaawansowany' : 'Zaawansowany'} • ${userData.distance}km`
            }
          } else if (rec.type === 'event') {
            data = events.find(e => e.title === rec.itemName)
            if (data) {
              const eventData = data as Event
              title = eventData.title
              subtitle = eventData.location
              description = `${eventData.date} o ${eventData.time} • ${eventData.attendees}/${eventData.maxAttendees} uczestników`
            }
          } else if (rec.type === 'challenge') {
            data = challenges.find(c => c.title === rec.itemName)
            if (data) {
              const challengeData = data as Challenge
              title = challengeData.title
              subtitle = challengeData.reward
              description = challengeData.description
            }
          } else if (rec.type === 'sphere') {
            data = SPHERES.find(s => s.name === rec.itemName)
            if (data) {
              const sphereData = data as Sphere
              title = sphereData.name
              subtitle = 'Nowa sfera zainteresowań'
              description = sphereData.description
            }
          }
          
          if (!data) return null
          
          return {
            id: `${rec.type}-${data.id || (data as any).name}`,
            type: rec.type,
            title,
            subtitle,
            description,
            reason: rec.reason || 'Dopasowane do Twojego profilu',
            matchScore: Math.min(100, Math.max(0, rec.matchScore || 75)),
            data,
            category: rec.category || 'Polecane dla Ciebie'
          }
        })
        .filter((rec: Recommendation | null): rec is Recommendation => rec !== null)

      setRecommendations(mappedRecommendations)
      
      if (mappedRecommendations.length > 0) {
        toast.success('Rekomendacje wygenerowane!', {
          description: `Znaleziono ${mappedRecommendations.length} spersonalizowanych propozycji`
        })
      }
    } catch (error) {
      console.error('Error generating recommendations:', error)
      toast.error('Nie udało się wygenerować rekomendacji', {
        description: 'Spróbuj ponownie za chwilę'
      })
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    if (userProfile.name && userProfile.spheres.length > 0) {
      generateRecommendations()
    }
  }, [])

  const filteredRecommendations = selectedCategory === 'all' 
    ? recommendations 
    : recommendations.filter(r => r.type === selectedCategory)

  const handleAction = (rec: Recommendation) => {
    switch (rec.type) {
      case 'user':
        onFollowUser((rec.data as User).id)
        setRecommendations(prev => prev.filter(r => r.id !== rec.id))
        toast.success('Wysłano zaproszenie!', {
          description: `Zaproszenie do ${(rec.data as User).name} zostało wysłane`
        })
        break
      case 'event':
        onJoinEvent((rec.data as Event).id)
        setRecommendations(prev => prev.filter(r => r.id !== rec.id))
        break
      case 'challenge':
        onStartChallenge((rec.data as Challenge).id)
        setRecommendations(prev => prev.filter(r => r.id !== rec.id))
        break
      case 'sphere':
        onJoinSphere((rec.data as Sphere).id)
        setRecommendations(prev => prev.filter(r => r.id !== rec.id))
        toast.success('Dołączono do sfery!', {
          description: `Witaj w sferze: ${(rec.data as Sphere).name}`
        })
        break
    }
  }

  const handleViewDetails = (rec: Recommendation) => {
    if (rec.type === 'user' && onViewUser) {
      onViewUser((rec.data as User).id)
    } else if (rec.type === 'event' && onViewEvent) {
      onViewEvent((rec.data as Event).id)
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <Users size={20} weight="duotone" />
      case 'event':
        return <CalendarPlus size={20} weight="duotone" />
      case 'challenge':
        return <Target size={20} weight="duotone" />
      case 'sphere':
        return <Sparkle size={20} weight="duotone" />
      default:
        return <Sparkle size={20} weight="duotone" />
    }
  }

  const getActionButton = (rec: Recommendation) => {
    switch (rec.type) {
      case 'user':
        return {
          icon: <UserPlus size={18} />,
          text: 'Obserwuj',
          variant: 'default' as const
        }
      case 'event':
        return {
          icon: <SignIn size={18} />,
          text: 'Zapisz się',
          variant: 'default' as const
        }
      case 'challenge':
        return {
          icon: <Play size={18} />,
          text: 'Rozpocznij',
          variant: 'default' as const
        }
      case 'sphere':
        return {
          icon: <Sparkle size={18} />,
          text: 'Dołącz',
          variant: 'default' as const
        }
      default:
        return {
          icon: <Sparkle size={18} />,
          text: 'Akcja',
          variant: 'default' as const
        }
    }
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 dark:text-green-400'
    if (score >= 75) return 'text-blue-600 dark:text-blue-400'
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-muted-foreground'
  }

  const getMatchScoreLabel = (score: number) => {
    if (score >= 90) return 'Idealne dopasowanie'
    if (score >= 75) return 'Bardzo dobre'
    if (score >= 60) return 'Dobre dopasowanie'
    return 'Warte sprawdzenia'
  }

  const categoryCount = (type: string) => {
    return recommendations.filter(r => r.type === type).length
  }

  if (!userProfile.name || userProfile.spheres.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Sparkle size={48} weight="duotone" className="text-muted-foreground mb-4" />
          <h3 className="font-semibold text-lg mb-2">Brak rekomendacji</h3>
          <p className="text-sm text-muted-foreground max-w-md">
            Uzupełnij swój profil i wybierz sfery zainteresowań, aby otrzymać spersonalizowane rekomendacje
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <CardTitle className="flex items-center gap-2">
                <Sparkle size={24} weight="duotone" className="text-primary" />
                Polecane dla Ciebie
              </CardTitle>
              <CardDescription>
                Spersonalizowane propozycje dopasowane do Twojego profilu i aktywności
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={generateRecommendations}
              disabled={isGenerating}
              className="btn-scale shrink-0"
            >
              <ArrowsClockwise 
                size={18} 
                className={isGenerating ? 'animate-spin' : ''} 
              />
              <span className="hidden sm:inline ml-2">Odśwież</span>
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="btn-scale"
            >
              Wszystkie
              {recommendations.length > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {recommendations.length}
                </Badge>
              )}
            </Button>
            {categoryCount('user') > 0 && (
              <Button
                variant={selectedCategory === 'user' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('user')}
                className="btn-scale"
              >
                <Users size={16} className="mr-2" />
                Użytkownicy
                <Badge variant="secondary" className="ml-2">
                  {categoryCount('user')}
                </Badge>
              </Button>
            )}
            {categoryCount('event') > 0 && (
              <Button
                variant={selectedCategory === 'event' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('event')}
                className="btn-scale"
              >
                <CalendarPlus size={16} className="mr-2" />
                Wydarzenia
                <Badge variant="secondary" className="ml-2">
                  {categoryCount('event')}
                </Badge>
              </Button>
            )}
            {categoryCount('challenge') > 0 && (
              <Button
                variant={selectedCategory === 'challenge' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('challenge')}
                className="btn-scale"
              >
                <Target size={16} className="mr-2" />
                Wyzwania
                <Badge variant="secondary" className="ml-2">
                  {categoryCount('challenge')}
                </Badge>
              </Button>
            )}
            {categoryCount('sphere') > 0 && (
              <Button
                variant={selectedCategory === 'sphere' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('sphere')}
                className="btn-scale"
              >
                <Sparkle size={16} className="mr-2" />
                Sfery
                <Badge variant="secondary" className="ml-2">
                  {categoryCount('sphere')}
                </Badge>
              </Button>
            )}
          </div>

          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkle size={48} weight="duotone" className="text-primary" />
                </motion.div>
                <p className="text-sm text-muted-foreground mt-4">
                  Analizuję Twój profil i generuję rekomendacje...
                </p>
              </motion.div>
            ) : filteredRecommendations.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <Sparkle size={48} weight="duotone" className="text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg mb-2">Brak rekomendacji w tej kategorii</h3>
                <p className="text-sm text-muted-foreground max-w-md mb-4">
                  Spróbuj wybrać inną kategorię lub odśwież rekomendacje
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedCategory('all')}
                >
                  Zobacz wszystkie
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="recommendations"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-4"
              >
                {filteredRecommendations.map((rec, index) => {
                  const actionButton = getActionButton(rec)
                  const isExpanded = expandedReason === rec.id
                  
                  return (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="card-hover group overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <CardContent className="p-4 sm:p-6 relative">
                          <div className="flex gap-4">
                            <div className="shrink-0">
                              <div 
                                className="w-12 h-12 rounded-xl flex items-center justify-center"
                                style={{ 
                                  backgroundColor: rec.type === 'sphere' 
                                    ? (rec.data as Sphere).color 
                                    : 'oklch(0.95 0 0)'
                                }}
                              >
                                {rec.type === 'sphere' ? (
                                  <Sparkle size={24} weight="fill" className="text-white" />
                                ) : (
                                  <div className="text-primary">
                                    {getIcon(rec.type)}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            <div className="flex-1 min-w-0 space-y-3">
                              <div>
                                <div className="flex items-start justify-between gap-3 mb-1">
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-base truncate">
                                      {rec.title}
                                    </h4>
                                    {rec.subtitle && (
                                      <p className="text-sm text-muted-foreground truncate">
                                        {rec.subtitle}
                                      </p>
                                    )}
                                  </div>
                                  
                                  <Badge 
                                    variant="outline" 
                                    className={`shrink-0 ${getMatchScoreColor(rec.matchScore)} border-current`}
                                  >
                                    <Star size={12} weight="fill" className="mr-1" />
                                    {rec.matchScore}%
                                  </Badge>
                                </div>
                                
                                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                  {rec.description}
                                </p>
                                
                                {rec.category && (
                                  <Badge variant="secondary" className="text-xs">
                                    <TrendUp size={12} className="mr-1" />
                                    {rec.category}
                                  </Badge>
                                )}
                              </div>
                              
                              <div className="space-y-3">
                                <Separator />
                                
                                <div className="space-y-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setExpandedReason(isExpanded ? null : rec.id)}
                                    className="h-auto p-0 text-xs font-normal text-muted-foreground hover:text-foreground transition-colors"
                                  >
                                    <Info size={14} className="mr-1.5 shrink-0" />
                                    <span>Dlaczego to polecamy?</span>
                                  </Button>
                                  
                                  <AnimatePresence>
                                    {isExpanded && (
                                      <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="overflow-hidden"
                                      >
                                        <div className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                                          <p className="text-sm text-foreground leading-relaxed">
                                            {rec.reason}
                                          </p>
                                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                                            <Sparkle size={12} weight="fill" className="text-primary" />
                                            <span>Dopasowanie: {getMatchScoreLabel(rec.matchScore)}</span>
                                          </div>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                                
                                <div className="flex flex-wrap gap-2">
                                  <Button
                                    variant={actionButton.variant}
                                    size="sm"
                                    onClick={() => handleAction(rec)}
                                    className="btn-scale"
                                  >
                                    {actionButton.icon}
                                    <span className="ml-2">{actionButton.text}</span>
                                  </Button>
                                  
                                  {(rec.type === 'user' || rec.type === 'event') && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleViewDetails(rec)}
                                      className="btn-scale"
                                    >
                                      Zobacz szczegóły
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {!isGenerating && filteredRecommendations.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center pt-4"
            >
              <Card className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-primary/10">
                <CardContent className="p-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Fire size={16} weight="duotone" className="text-primary" />
                    <span>
                      Rekomendacje są generowane przez AI na podstawie Twojego profilu i aktywności
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
