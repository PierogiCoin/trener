import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { UserProfile } from '@/types'
import { Lightning, Seal, Crown, Rocket, CalendarCheck, MapPin, Trophy, Cake, Phone, Globe, InstagramLogo, FacebookLogo, TwitterLogo, LinkedinLogo, Image as ImageIcon } from '@phosphor-icons/react'
import { BADGES } from '@/lib/data'
import { useState } from 'react'

interface ProfileCardProps {
  profile: UserProfile
  onNavigate?: (tab: string) => void
}

const BADGE_ICONS: Record<string, any> = {
  verified_expert: Seal,
  community_leader: Crown,
  early_adopter: Rocket,
  event_organizer: CalendarCheck,
  master_trainer: MapPin
}

export function ProfileCard({ profile, onNavigate }: ProfileCardProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatBirthDate = (dateString?: string) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  return (
    <>
      <Card className="bg-gradient-to-br from-card via-card to-muted/20 shadow-floating border-2 border-gradient overflow-hidden relative group">
        <div className="absolute inset-0 gradient-mesh opacity-20 pointer-events-none"></div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent animate-shimmer"></div>
        
        {profile.coverPhoto && (
          <div className="relative h-48 overflow-hidden">
            <img 
              src={profile.coverPhoto} 
              alt="Cover" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90"></div>
          </div>
        )}
        
        <CardHeader className={`${profile.coverPhoto ? 'pb-6 -mt-16' : 'pb-6'} relative z-10`}>
          <div className="flex items-center gap-5">
            <div className="relative">
              <Avatar className="w-24 h-24 border-4 border-background shadow-xl ring-2 ring-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:ring-4 group-hover:ring-primary/40">
                <AvatarImage src={profile.avatar} alt={profile.name} />
                <AvatarFallback className="bg-gradient-to-br from-primary via-secondary to-accent text-white text-3xl font-bold">
                  {getInitials(profile.name)}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center shadow-lg border-2 border-background animate-float">
                <Lightning size={16} weight="fill" className="text-white" />
              </div>
            </div>
            <div className="flex-1">
              <CardTitle className="text-2xl sm:text-3xl font-bold text-gradient">{profile.name}</CardTitle>
              <CardDescription className="text-base mt-2 flex items-center gap-2">
                <MapPin size={18} weight="duotone" className="text-primary" />
                <span className="font-medium">{profile.location}</span>
              </CardDescription>
            </div>
          </div>

          {profile.bio && (
            <div className="mt-4 p-4 rounded-xl bg-muted/30 border border-muted">
              <p className="text-sm text-foreground leading-relaxed">{profile.bio}</p>
            </div>
          )}
        </CardHeader>
      
      <CardContent className="space-y-6 relative z-10">
        {(profile.birthDate || profile.phone || profile.website) && (
          <div className="space-y-2 p-4 rounded-xl bg-muted/20 border border-muted/50">
            {profile.birthDate && profile.visibility?.showBirthDate !== false && (
              <div className="flex items-center gap-3 text-sm">
                <Cake size={18} weight="duotone" className="text-primary" />
                <span className="text-muted-foreground">{formatBirthDate(profile.birthDate)}</span>
              </div>
            )}
            {profile.phone && profile.visibility?.showPhone && (
              <div className="flex items-center gap-3 text-sm">
                <Phone size={18} weight="duotone" className="text-primary" />
                <a href={`tel:${profile.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                  {profile.phone}
                </a>
              </div>
            )}
            {profile.website && (
              <div className="flex items-center gap-3 text-sm">
                <Globe size={18} weight="duotone" className="text-primary" />
                <a 
                  href={profile.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-muted-foreground hover:text-primary transition-colors truncate"
                >
                  {profile.website.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
          </div>
        )}

        {profile.socialLinks && Object.values(profile.socialLinks).some(link => link) && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold">Social Media</h4>
            <div className="flex gap-2 flex-wrap">
              {profile.socialLinks.facebook && (
                <a
                  href={profile.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1877F2] hover:bg-[#1877F2]/90 flex items-center justify-center transition-all hover:scale-110 shadow-md"
                >
                  <FacebookLogo size={20} weight="fill" className="text-white" />
                </a>
              )}
              {profile.socialLinks.instagram && (
                <a
                  href={profile.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 flex items-center justify-center transition-all hover:scale-110 shadow-md"
                >
                  <InstagramLogo size={20} weight="fill" className="text-white" />
                </a>
              )}
              {profile.socialLinks.twitter && (
                <a
                  href={profile.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1DA1F2] hover:bg-[#1DA1F2]/90 flex items-center justify-center transition-all hover:scale-110 shadow-md"
                >
                  <TwitterLogo size={20} weight="fill" className="text-white" />
                </a>
              )}
              {profile.socialLinks.linkedin && (
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#0A66C2] hover:bg-[#0A66C2]/90 flex items-center justify-center transition-all hover:scale-110 shadow-md"
                >
                  <LinkedinLogo size={20} weight="fill" className="text-white" />
                </a>
              )}
            </div>
          </div>
        )}

        {(profile.interests || profile.favoriteActivities) && (
          <div className="space-y-4">
            {profile.interests && profile.interests.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-bold">Zainteresowania</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((interest, index) => (
                    <Badge key={index} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            {profile.favoriteActivities && profile.favoriteActivities.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-sm font-bold">Ulubione aktywności</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.favoriteActivities.map((activity, index) => (
                    <Badge key={index} variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                      {activity}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {profile.goals && profile.goals.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <Trophy size={18} weight="fill" className="text-accent" />
              Moje cele
            </h4>
            <ul className="space-y-2">
              {profile.goals.map((goal, index) => (
                <li key={index} className="text-sm flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-3 p-4 rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-primary/5 border border-accent/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-sm font-bold">
              <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center">
                <Lightning size={20} weight="fill" className="text-accent animate-glow" />
              </div>
              <span>Energia Profilu</span>
            </div>
            <span className="text-2xl font-black text-gradient">
              {profile.energy}
            </span>
          </div>
          <div className="relative">
            <Progress value={profile.energy} className="h-4 shadow-md overflow-hidden" />
            <div 
              className="absolute inset-0 rounded-full animate-shimmer pointer-events-none"
              style={{
                width: `${profile.energy}%`,
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)'
              }}
            />
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed text-balance">
            💡 Wyższa energia oznacza lepszą widoczność w społeczności
          </p>
        </div>

        {profile.badges.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold flex items-center gap-2">
                <Crown size={18} weight="fill" className="text-primary" />
                Zdobyte Odznaki
              </h4>
              {onNavigate && profile.badges.length > 2 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs h-auto py-1"
                  onClick={() => onNavigate('achievements')}
                >
                  Zobacz wszystkie
                </Button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              {profile.badges.slice(0, 4).map((badgeId) => {
                const badge = BADGES[badgeId as keyof typeof BADGES]
                const Icon = BADGE_ICONS[badgeId]
                if (!badge) return null
                
                return (
                  <div
                    key={badgeId}
                    className="group/badge flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 border-2 border-muted hover:border-primary/30 transition-all duration-500 card-hover cursor-pointer relative overflow-hidden"
                    onClick={() => onNavigate && onNavigate('achievements')}
                  >
                    <div 
                      className="absolute inset-0 opacity-0 group-hover/badge:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${badge.color}15, transparent)`
                      }}
                    />
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all duration-500 group-hover/badge:scale-125 group-hover/badge:rotate-12 relative z-10"
                      style={{ 
                        backgroundColor: `${badge.color}30`,
                        boxShadow: `0 4px 12px ${badge.color}25`
                      }}
                    >
                      {Icon && <Icon size={24} weight="fill" style={{ color: badge.color }} />}
                    </div>
                    <span className="text-xs font-bold leading-tight relative z-10">{badge.name}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h4 className="text-sm font-bold flex items-center gap-2">
            <Rocket size={18} weight="fill" className="text-secondary" />
            Poziom Zaawansowania
          </h4>
          <Badge className="bg-gradient-to-r from-secondary to-secondary/80 text-white px-6 py-2 text-sm font-bold shadow-lg">
            {profile.level === 'beginner' && '🌱 Początkujący'}
            {profile.level === 'intermediate' && '⚡ Średnio zaawansowany'}
            {profile.level === 'advanced' && '🏆 Zaawansowany'}
          </Badge>
        </div>

        {profile.photoGallery && profile.photoGallery.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-bold flex items-center gap-2">
              <ImageIcon size={18} weight="fill" className="text-accent" />
              Galeria zdjęć
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {profile.photoGallery.slice(0, 6).map((photo, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedPhoto(photo)}
                  className="relative aspect-square rounded-lg overflow-hidden group/photo cursor-pointer"
                >
                  <img
                    src={photo}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/photo:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover/photo:bg-black/20 transition-colors duration-300" />
                </button>
              ))}
            </div>
            {profile.photoGallery.length > 6 && (
              <p className="text-xs text-muted-foreground text-center">
                +{profile.photoGallery.length - 6} więcej zdjęć
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>

    <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
      <DialogContent className="max-w-4xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Podgląd zdjęcia</DialogTitle>
        </DialogHeader>
        {selectedPhoto && (
          <img
            src={selectedPhoto}
            alt="Full size"
            className="w-full max-h-[80vh] object-contain rounded-lg"
          />
        )}
      </DialogContent>
    </Dialog>
    </>
  )
}
