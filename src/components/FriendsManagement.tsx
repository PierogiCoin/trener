import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Users, 
  MagnifyingGlass, 
  ChatCircleDots, 
  UserMinus, 
  Sparkle, 
  MapPin,
  CalendarPlus,
  Heart
} from '@phosphor-icons/react'
import { Friend } from '@/types'
import { SPHERES } from '@/lib/data'
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

interface FriendsManagementProps {
  friends: Friend[]
  currentUserId: string
  onMessage: (friendId: string) => void
  onRemoveFriend: (friendId: string) => void
  onViewProfile: (friendId: string) => void
  onCreatePrivateEvent?: (friendIds: string[]) => void
}

export function FriendsManagement({
  friends,
  currentUserId,
  onMessage,
  onRemoveFriend,
  onViewProfile,
  onCreatePrivateEvent
}: FriendsManagementProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [friendToRemove, setFriendToRemove] = useState<Friend | null>(null)

  const filteredFriends = useMemo(() => {
    if (!searchQuery.trim()) return friends

    const query = searchQuery.toLowerCase()
    return friends.filter(friend => 
      friend.name.toLowerCase().includes(query) ||
      friend.location?.toLowerCase().includes(query) ||
      friend.spheres.some(sphereId => {
        const sphere = SPHERES.find(s => s.id === sphereId)
        return sphere?.name.toLowerCase().includes(query)
      })
    )
  }, [friends, searchQuery])

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatFriendSince = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const diffMonths = Math.floor(diffDays / 30)
    const diffYears = Math.floor(diffDays / 365)

    if (diffDays < 1) return 'Od dzisiaj'
    if (diffDays === 1) return 'Od wczoraj'
    if (diffDays < 30) return `Od ${diffDays} dni`
    if (diffMonths === 1) return 'Od miesiąca'
    if (diffMonths < 12) return `Od ${diffMonths} miesięcy`
    if (diffYears === 1) return 'Od roku'
    return `Od ${diffYears} lat`
  }

  return (
    <>
      <Card className="luxury-card">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Users size={24} weight="duotone" className="text-primary" />
                Moi znajomi
              </CardTitle>
              <CardDescription>
                {friends.length === 0 
                  ? 'Zaproś ludzi do grona znajomych'
                  : `${friends.length} ${friends.length === 1 ? 'osoba' : friends.length < 5 ? 'osoby' : 'osób'} w gronie znajomych`
                }
              </CardDescription>
            </div>
            {onCreatePrivateEvent && friends.length > 0 && (
              <Button 
                onClick={() => onCreatePrivateEvent(friends.map(f => f.userId))}
                className="premium-button"
              >
                <CalendarPlus size={18} className="mr-2" />
                Prywatne wydarzenie
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {friends.length > 0 && (
            <div className="mb-6">
              <div className="relative">
                <MagnifyingGlass 
                  size={20} 
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
                />
                <Input
                  placeholder="Szukaj znajomych..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          )}

          {friends.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <Heart size={32} weight="duotone" className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Brak znajomych</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-4">
                Znajomi to specjalne połączenia - zaproś ludzi, których znasz i ufasz im
              </p>
              <div className="bg-primary/5 rounded-lg p-4 border border-primary/10 max-w-md mx-auto">
                <div className="space-y-2 text-sm text-left">
                  <p className="font-medium text-foreground">Co dają znajomości?</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Tworzenie prywatnych wydarzeń tylko dla znajomych</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Pełny dostęp do profili i aktywności</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Priorytetowe powiadomienia o wydarzeniach</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary mt-0.5">✓</span>
                      <span>Wzajemne zaufanie i weryfikacja</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : filteredFriends.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <MagnifyingGlass size={32} weight="duotone" className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Brak wyników</h3>
              <p className="text-sm text-muted-foreground">
                Nie znaleziono znajomych pasujących do zapytania "{searchQuery}"
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredFriends.map((friend, index) => (
                <motion.div
                  key={friend.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="card-hover h-full">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center gap-3">
                        <Avatar 
                          className="h-16 w-16 cursor-pointer ring-2 ring-primary/20 hover:ring-primary/40 transition-all"
                          onClick={() => onViewProfile(friend.userId)}
                        >
                          <AvatarImage src={friend.avatar} alt={friend.name} />
                          <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white font-semibold text-lg">
                            {getInitials(friend.name)}
                          </AvatarFallback>
                        </Avatar>

                        <div className="w-full">
                          <h4 
                            className="font-semibold text-base cursor-pointer hover:text-primary transition-colors mb-1"
                            onClick={() => onViewProfile(friend.userId)}
                          >
                            {friend.name}
                          </h4>
                          {friend.location && (
                            <p className="text-xs text-muted-foreground flex items-center justify-center gap-1">
                              <MapPin size={12} weight="duotone" />
                              {friend.location}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1.5 justify-center w-full">
                          {friend.spheres.slice(0, 3).map(sphereId => {
                            const sphere = SPHERES.find(s => s.id === sphereId)
                            return sphere ? (
                              <Badge
                                key={sphereId}
                                variant="secondary"
                                style={{ 
                                  backgroundColor: `${sphere.color}15`,
                                  color: sphere.color,
                                  borderColor: `${sphere.color}30`
                                }}
                                className="text-xs border"
                              >
                                {sphere.name}
                              </Badge>
                            ) : null
                          })}
                          {friend.spheres.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{friend.spheres.length - 3}
                            </Badge>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 w-full text-xs">
                          <div className="bg-muted/50 rounded-lg p-2">
                            <div className="flex items-center justify-center gap-1 text-primary">
                              <Sparkle size={14} weight="fill" />
                              <span className="font-semibold">{friend.energy}</span>
                            </div>
                            <p className="text-muted-foreground mt-0.5">Energia</p>
                          </div>
                          {friend.mutualSpheres && friend.mutualSpheres.length > 0 && (
                            <div className="bg-muted/50 rounded-lg p-2">
                              <div className="flex items-center justify-center gap-1 text-secondary">
                                <Users size={14} weight="duotone" />
                                <span className="font-semibold">{friend.mutualSpheres.length}</span>
                              </div>
                              <p className="text-muted-foreground mt-0.5">Wspólne</p>
                            </div>
                          )}
                        </div>

                        <div className="text-xs text-muted-foreground pt-2 border-t w-full">
                          {formatFriendSince(friend.friendSince)}
                        </div>

                        <div className="flex gap-2 w-full">
                          <Button
                            onClick={() => onMessage(friend.userId)}
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            <ChatCircleDots size={16} className="mr-1.5" />
                            Wiadomość
                          </Button>
                          <Button
                            onClick={() => setFriendToRemove(friend)}
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <UserMinus size={16} />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {friends.length > 0 && (
            <div className="mt-6 pt-6 border-t">
              <div className="grid sm:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {friends.length}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Znajomych ogółem
                  </p>
                </div>
                <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/10">
                  <div className="text-2xl font-bold text-secondary mb-1">
                    {friends.reduce((acc, f) => acc + (f.mutualSpheres?.length || 0), 0)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Wspólnych sfer
                  </p>
                </div>
                <div className="p-4 bg-accent/5 rounded-lg border border-accent/10">
                  <div className="text-2xl font-bold text-accent mb-1">
                    {Math.round(friends.reduce((acc, f) => acc + f.energy, 0) / friends.length)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Średnia energia
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!friendToRemove} onOpenChange={(open) => !open && setFriendToRemove(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Usunąć ze znajomych?</AlertDialogTitle>
            <AlertDialogDescription>
              Czy na pewno chcesz usunąć <strong>{friendToRemove?.name}</strong> ze znajomych? 
              Przestaniecie mieć dostęp do prywatnych wydarzeń i pełnych profili.
              Możesz zawsze wysłać ponowne zaproszenie.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Anuluj</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (friendToRemove) {
                  onRemoveFriend(friendToRemove.userId)
                  setFriendToRemove(null)
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Usuń ze znajomych
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
