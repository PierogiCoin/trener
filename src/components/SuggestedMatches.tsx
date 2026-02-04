import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { User } from '@/types'
import { Sparkle, UserPlus, Lightning, Eye, MapPin } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface SuggestedMatchesProps {
  matches: User[]
  onConnect: (userId: string) => void
  onViewProfile?: (userId: string) => void
  followingUsers?: string[]
  onNavigate?: (tab: string) => void
}

export function SuggestedMatches({ matches, onConnect, onViewProfile, followingUsers = [], onNavigate }: SuggestedMatchesProps) {
  if (matches.length === 0) return null

  const levelLabels = {
    beginner: 'Początkujący',
    intermediate: 'Średni',
    advanced: 'Zaawansowany'
  }

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkle size={20} weight="fill" className="text-primary" />
          <div>
            <CardTitle className="text-lg">Sugerowane dopasowania</CardTitle>
            <CardDescription>Osoby w Twoich sferach z podobnym poziomem</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {matches.slice(0, 5).map((match, index) => {
            const isFollowing = followingUsers.includes(match.id)
            
            return (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:shadow-md transition-all group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-sm font-semibold">
                      {match.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm truncate">{match.name}</p>
                      {match.energy > 80 && (
                        <Badge variant="secondary" className="text-xs px-1.5 py-0">
                          HOT
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin size={12} />
                        <span>{match.distance} km</span>
                      </div>
                      <span className="text-xs text-muted-foreground">•</span>
                      <Badge variant="outline" className="text-xs px-1.5 py-0">
                        {levelLabels[match.level]}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Lightning size={12} weight="fill" className="text-accent" />
                      <span className="text-xs font-semibold">{match.energy} energii</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1 ml-2">
                  {onViewProfile && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => onViewProfile(match.id)}
                    >
                      <Eye size={16} />
                    </Button>
                  )}
                  {!isFollowing && (
                    <Button 
                      size="sm" 
                      variant="ghost"
                      className="h-8 w-8 p-0"
                      onClick={() => onConnect(match.id)}
                    >
                      <UserPlus size={16} className="text-primary" />
                    </Button>
                  )}
                  {isFollowing && (
                    <Badge variant="secondary" className="text-xs">
                      Obserwujesz
                    </Badge>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
        {matches.length > 5 && onNavigate && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full mt-2 text-xs"
            onClick={() => onNavigate('people')}
          >
            Zobacz wszystkie ({matches.length}) →
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
