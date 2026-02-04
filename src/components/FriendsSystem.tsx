import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Sparkle, MapPin, TrendUp, Users, UserPlus, Check } from '@phosphor-icons/react'
import { EmptyState } from './EmptyState'
import type { User } from '@/types'

interface FriendsSystemProps {
  allUsers: User[]
  followingUsers: string[]
  currentUserSpheres: string[]
  currentUserLevel: string
  currentUserLocation: string
  onFollowUser: (userId: string) => void
  onUnfollowUser: (userId: string) => void
  onViewProfile: (userId: string) => void
}

export function FriendsSystem({
  allUsers,
  followingUsers,
  currentUserSpheres,
  currentUserLevel,
  currentUserLocation,
  onFollowUser,
  onUnfollowUser,
  onViewProfile
}: FriendsSystemProps) {
  const following = allUsers.filter(u => followingUsers.includes(u.id))
  
  const suggestedByCommonSpheres = allUsers
    .filter(u => 
      !followingUsers.includes(u.id) &&
      currentUserSpheres.includes(u.sphere)
    )
    .sort((a, b) => b.energy - a.energy)
    .slice(0, 6)

  const suggestedByProximity = allUsers
    .filter(u => 
      !followingUsers.includes(u.id) &&
      !suggestedByCommonSpheres.find(s => s.id === u.id) &&
      u.distance < 5
    )
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 6)

  const suggestedBySimilarLevel = allUsers
    .filter(u => 
      !followingUsers.includes(u.id) &&
      !suggestedByCommonSpheres.find(s => s.id === u.id) &&
      !suggestedByProximity.find(s => s.id === u.id) &&
      u.level === currentUserLevel &&
      currentUserSpheres.includes(u.sphere)
    )
    .sort((a, b) => b.energy - a.energy)
    .slice(0, 6)

  const UserCard = ({ user, showFollowButton = true }: { user: User; showFollowButton?: boolean }) => {
    const isFollowing = followingUsers.includes(user.id)
    
    return (
      <Card className="card-hover">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{user.name}</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                <MapPin size={12} />
                <span className="truncate">{user.location}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="secondary" className="text-xs">
                  {user.level === 'beginner' ? 'Początkujący' :
                   user.level === 'intermediate' ? 'Średniozaawansowany' :
                   'Zaawansowany'}
                </Badge>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <TrendUp size={12} />
                  <span>{user.energy}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewProfile(user.id)}
              className="flex-1"
            >
              Profil
            </Button>
            {showFollowButton && (
              isFollowing ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onUnfollowUser(user.id)}
                  className="flex-1"
                >
                  <Check size={16} className="mr-1" />
                  Obserwujesz
                </Button>
              ) : (
                <Button
                  size="sm"
                  onClick={() => onFollowUser(user.id)}
                  className="flex-1 btn-scale"
                >
                  <UserPlus size={16} className="mr-1" />
                  Obserwuj
                </Button>
              )
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users size={24} weight="duotone" />
            Znajomi
          </CardTitle>
          <CardDescription>
            Obserwuj użytkowników i buduj swoją sieć kontaktów
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="suggestions">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="suggestions" className="flex items-center gap-2">
                <Sparkle size={18} weight="fill" className="text-primary" />
                Sugestie
                {(suggestedByCommonSpheres.length + suggestedByProximity.length + suggestedBySimilarLevel.length) > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {suggestedByCommonSpheres.length + suggestedByProximity.length + suggestedBySimilarLevel.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="following" className="flex items-center gap-2">
                <Users size={18} />
                Obserwowani
                {following.length > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {following.length}
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="suggestions" className="mt-6 space-y-6">
              {suggestedByCommonSpheres.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <Sparkle size={16} weight="fill" className="text-primary" />
                    Wspólne zainteresowania
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Użytkownicy z Twoich sfer
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {suggestedByCommonSpheres.map(user => (
                      <UserCard key={user.id} user={user} />
                    ))}
                  </div>
                </div>
              )}

              {suggestedByProximity.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <MapPin size={16} weight="duotone" />
                    W Twojej okolicy
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Najbliżsi użytkownicy (w promieniu 5km)
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {suggestedByProximity.map(user => (
                      <UserCard key={user.id} user={user} />
                    ))}
                  </div>
                </div>
              )}

              {suggestedBySimilarLevel.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                    <TrendUp size={16} weight="duotone" />
                    Podobny poziom
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Użytkownicy na Twoim poziomie zaawansowania
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {suggestedBySimilarLevel.map(user => (
                      <UserCard key={user.id} user={user} />
                    ))}
                  </div>
                </div>
              )}

              {suggestedByCommonSpheres.length === 0 && 
               suggestedByProximity.length === 0 && 
               suggestedBySimilarLevel.length === 0 && (
                <EmptyState
                  icon={<Users size={48} weight="duotone" />}
                  title="Brak nowych sugestii"
                  description="Obserwujesz już wszystkich dopasowanych użytkowników. Sprawdź zakładkę Ludzie, aby znaleźć więcej osób."
                />
              )}
            </TabsContent>

            <TabsContent value="following" className="mt-6">
              {following.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {following.map(user => (
                    <UserCard key={user.id} user={user} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={<Users size={48} weight="duotone" />}
                  title="Nie obserwujesz nikogo"
                  description="Zacznij obserwować użytkowników, aby śledzić ich aktywność i łatwiej się z nimi łączyć"
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {following.length >= 5 && (
        <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkle size={24} weight="fill" className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Świetna sieć kontaktów!</h3>
                <p className="text-sm text-muted-foreground">
                  Obserwujesz {following.length} {following.length === 1 ? 'osobę' : following.length < 5 ? 'osoby' : 'osób'}. 
                  Im więcej znajomych, tym bogatsze doświadczenie społecznościowe.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
