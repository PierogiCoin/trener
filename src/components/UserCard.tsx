import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { User } from '@/types'
import { SPHERES } from '@/lib/data'
import { MapPin, Lightning, ChatCircle, Eye, Gauge } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface UserCardProps {
  user: User
  onMessage: () => void
  onViewProfile?: (userId: string) => void
}

export function UserCard({ user, onMessage, onViewProfile }: UserCardProps) {
  const levelColors = {
    beginner: 'bg-emerald-500',
    intermediate: 'bg-blue-500',
    advanced: 'bg-purple-600'
  }

  const levelLabels = {
    beginner: 'Początkujący',
    intermediate: 'Średnio zaawansowany',
    advanced: 'Zaawansowany'
  }

  const sphere = SPHERES.find(s => s.id === user.sphere)
  const energyPercentage = (user.energy / 100) * 100

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Card className="card-hover border-2 hover:border-primary/30 shadow-sm hover:shadow-lifted overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3.5">
            <Avatar className="w-16 h-16 border-4 border-background shadow-md ring-2 ring-primary/10">
              <AvatarFallback className="bg-gradient-to-br from-primary via-secondary to-accent text-white text-xl font-bold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg truncate font-semibold">{user.name}</CardTitle>
              <div className="flex items-center gap-1.5 mt-1.5">
                <MapPin size={15} className="text-muted-foreground flex-shrink-0" weight="duotone" />
                <span className="text-sm text-muted-foreground truncate">{user.location}</span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <div className="text-xs font-medium text-primary">
                  {user.distance} km stąd
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <Badge className={`${levelColors[user.level]} text-white text-xs px-3 py-1 font-medium shadow-sm`}>
              {levelLabels[user.level]}
            </Badge>
            {sphere && (
              <Badge 
                variant="outline" 
                className="text-xs px-3 py-1 font-medium border-2"
                style={{ borderColor: sphere.color, color: sphere.color }}
              >
                {sphere.name}
              </Badge>
            )}
          </div>
          
          <div className="space-y-2.5 pt-3 border-t">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-sm">
                <Lightning size={18} weight="fill" className="text-accent" />
                <span className="font-bold">{user.energy}</span>
                <span className="text-muted-foreground text-xs">/ 100</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <Gauge size={15} weight="duotone" />
                <span>{energyPercentage.toFixed(0)}%</span>
              </div>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${energyPercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-accent via-primary to-secondary rounded-full shadow-sm"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-3">
            {onViewProfile && (
              <Button 
                className="flex-1 btn-scale" 
                size="sm"
                variant="outline"
                onClick={() => onViewProfile(user.id)}
              >
                <Eye size={18} className="mr-2" weight="duotone" />
                Profil
              </Button>
            )}
            <Button 
              className="flex-1 btn-scale shadow-sm" 
              size="sm"
              onClick={onMessage}
            >
              <ChatCircle size={18} className="mr-2" weight="duotone" />
              Napisz
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
