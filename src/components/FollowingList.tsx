import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { User } from '@/types'
import { SPHERES } from '@/lib/data'
import { MapPin, Lightning, Eye, UserMinus, Users } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface FollowingListProps {
  followingUsers: string[]
  allUsers: User[]
  onViewProfile: (userId: string) => void
  onUnfollow: (userId: string) => void
}

export function FollowingList({ followingUsers, allUsers, onViewProfile, onUnfollow }: FollowingListProps) {
  const followedUsers = allUsers.filter(u => followingUsers.includes(u.id))

  const levelLabels = {
    beginner: 'Początkujący',
    intermediate: 'Średnio zaawansowany',
    advanced: 'Zaawansowany'
  }

  if (followedUsers.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center space-y-4">
          <Users size={48} className="mx-auto mb-4 text-muted-foreground" />
          <div>
            <h3 className="font-semibold mb-2">Nie obserwujesz jeszcze nikogo</h3>
            <p className="text-sm text-muted-foreground">
              Zacznij obserwować użytkowników, aby śledzić ich aktywność
            </p>
          </div>
          <Button 
            variant="outline"
            onClick={() => {
              const peopleTab = document.querySelector('[value="people"]') as HTMLElement
              if (peopleTab) peopleTab.click()
            }}
          >
            Znajdź ludzi w swoich sferach
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Obserwowani użytkownicy</CardTitle>
        <CardDescription>
          Śledzisz {followedUsers.length} {followedUsers.length === 1 ? 'osobę' : followedUsers.length < 5 ? 'osoby' : 'osób'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {followedUsers.map((user, index) => {
            const sphere = SPHERES.find(s => s.id === user.sphere)
            
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-lg transition-all">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold truncate">{user.name}</h4>
                        <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                          <MapPin size={12} />
                          <span className="truncate">{user.location}</span>
                        </div>
                        {sphere && (
                          <Badge 
                            className="mt-2 text-xs"
                            style={{ backgroundColor: sphere.color }}
                          >
                            {sphere.name}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3 pb-3 border-b">
                      <Badge variant="secondary" className="text-xs">
                        {levelLabels[user.level]}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm">
                        <Lightning size={14} weight="fill" className="text-accent" />
                        <span className="font-semibold">{user.energy}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => onViewProfile(user.id)}
                      >
                        <Eye size={14} className="mr-1" />
                        Profil
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onUnfollow(user.id)}
                      >
                        <UserMinus size={14} />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
