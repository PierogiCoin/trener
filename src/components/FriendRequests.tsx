import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Check, X, UserPlus, Clock, Users, Sparkle, MapPin } from '@phosphor-icons/react'
import { FriendRequest } from '@/types'
import { SPHERES } from '@/lib/data'
import { motion, AnimatePresence } from 'framer-motion'

interface FriendRequestsProps {
  incomingRequests: FriendRequest[]
  outgoingRequests: FriendRequest[]
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
  onViewProfile: (userId: string) => void
}

export function FriendRequests({
  incomingRequests,
  outgoingRequests,
  onAccept,
  onReject,
  onCancel,
  onViewProfile
}: FriendRequestsProps) {
  const formatTimeAgo = (timestamp: string) => {
    const now = new Date()
    const sent = new Date(timestamp)
    const diffMs = now.getTime() - sent.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMins / 60)
    const diffDays = Math.floor(diffHours / 24)

    if (diffMins < 1) return 'Przed chwilą'
    if (diffMins < 60) return `${diffMins} min temu`
    if (diffHours < 24) return `${diffHours}h temu`
    if (diffDays === 1) return 'Wczoraj'
    if (diffDays < 7) return `${diffDays} dni temu`
    return sent.toLocaleDateString('pl-PL')
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card className="luxury-card">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <UserPlus size={24} weight="duotone" className="text-primary" />
              Zaproszenia do znajomych
            </CardTitle>
            <CardDescription>Zarządzaj zaproszeniami i poznawaj nowych ludzi</CardDescription>
          </div>
          {incomingRequests.length > 0 && (
            <Badge className="bg-primary text-primary-foreground animate-subtle-bounce">
              {incomingRequests.length} {incomingRequests.length === 1 ? 'nowe' : 'nowych'}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="incoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="incoming" className="relative">
              Otrzymane
              {incomingRequests.length > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 min-w-5 px-1.5 text-xs">
                  {incomingRequests.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="outgoing">
              Wysłane
              {outgoingRequests.length > 0 && (
                <Badge variant="secondary" className="ml-2 h-5 min-w-5 px-1.5 text-xs">
                  {outgoingRequests.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="incoming" className="mt-6 space-y-4">
            <AnimatePresence mode="popLayout">
              {incomingRequests.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    <UserPlus size={32} weight="duotone" className="text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Brak zaproszeń</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Nie masz żadnych oczekujących zaproszeń do grona znajomych
                  </p>
                </motion.div>
              ) : (
                incomingRequests.map((request, index) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="card-hover overflow-hidden">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <Avatar 
                              className="h-12 w-12 sm:h-14 sm:w-14 cursor-pointer ring-2 ring-primary/20 hover:ring-primary/40 transition-all"
                              onClick={() => onViewProfile(request.senderId)}
                            >
                              <AvatarImage src={request.senderAvatar} alt={request.senderName} />
                              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white font-semibold">
                                {getInitials(request.senderName)}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div className="flex-1">
                                  <h4 
                                    className="font-semibold text-base cursor-pointer hover:text-primary transition-colors truncate"
                                    onClick={() => onViewProfile(request.senderId)}
                                  >
                                    {request.senderName}
                                  </h4>
                                  {request.senderLocation && (
                                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                                      <MapPin size={14} weight="duotone" />
                                      {request.senderLocation}
                                    </p>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                                  <Clock size={14} />
                                  {formatTimeAgo(request.sentAt)}
                                </div>
                              </div>

                              <div className="flex flex-wrap gap-1.5 mb-3">
                                {request.senderSpheres.slice(0, 3).map(sphereId => {
                                  const sphere = SPHERES.find(s => s.id === sphereId)
                                  return sphere ? (
                                    <Badge
                                      key={sphereId}
                                      variant="secondary"
                                      style={{ 
                                        backgroundColor: `${sphere.color}20`,
                                        color: sphere.color,
                                        borderColor: `${sphere.color}40`
                                      }}
                                      className="text-xs border"
                                    >
                                      {sphere.name}
                                    </Badge>
                                  ) : null
                                })}
                                <Badge variant="outline" className="text-xs">
                                  <Sparkle size={12} weight="fill" className="mr-1" />
                                  {request.senderEnergy}
                                </Badge>
                              </div>

                              {request.message && (
                                <div className="bg-muted/50 rounded-lg p-3 mb-3">
                                  <p className="text-sm text-foreground leading-relaxed">
                                    "{request.message}"
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex sm:flex-col gap-2 sm:w-auto w-full">
                            <Button
                              onClick={() => onAccept(request.id)}
                              className="flex-1 sm:flex-none premium-button"
                              size="sm"
                            >
                              <Check size={18} weight="bold" className="mr-2" />
                              Akceptuj
                            </Button>
                            <Button
                              onClick={() => onReject(request.id)}
                              variant="outline"
                              className="flex-1 sm:flex-none"
                              size="sm"
                            >
                              <X size={18} weight="bold" className="mr-2" />
                              Odrzuć
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </TabsContent>

          <TabsContent value="outgoing" className="mt-6 space-y-4">
            <AnimatePresence mode="popLayout">
              {outgoingRequests.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                    <Clock size={32} weight="duotone" className="text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Brak wysłanych zaproszeń</h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Nie masz żadnych oczekujących zaproszeń do znajomych
                  </p>
                </motion.div>
              ) : (
                outgoingRequests.map((request, index) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 100 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="card-hover">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row items-start gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <Avatar 
                              className="h-12 w-12 sm:h-14 sm:w-14 cursor-pointer"
                              onClick={() => onViewProfile(request.receiverId)}
                            >
                              <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
                                {getInitials(request.senderName)}
                              </AvatarFallback>
                            </Avatar>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div>
                                  <h4 
                                    className="font-semibold text-base cursor-pointer hover:text-primary transition-colors"
                                    onClick={() => onViewProfile(request.receiverId)}
                                  >
                                    Zaproszenie wysłane
                                  </h4>
                                  <p className="text-sm text-muted-foreground mt-0.5">
                                    Oczekuje na odpowiedź
                                  </p>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                                  <Clock size={14} />
                                  {formatTimeAgo(request.sentAt)}
                                </div>
                              </div>

                              {request.message && (
                                <div className="bg-muted/50 rounded-lg p-3 mb-3">
                                  <p className="text-sm text-muted-foreground italic">
                                    Twoja wiadomość: "{request.message}"
                                  </p>
                                </div>
                              )}

                              <Badge variant="secondary" className="gap-1.5">
                                <Clock size={14} weight="duotone" />
                                Oczekujące
                              </Badge>
                            </div>
                          </div>

                          <Button
                            onClick={() => onCancel(request.id)}
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <X size={18} className="mr-2" />
                            Anuluj
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </TabsContent>
        </Tabs>

        {(incomingRequests.length > 0 || outgoingRequests.length > 0) && (
          <>
            <Separator className="my-6" />
            <div className="bg-primary/5 rounded-lg p-4 border border-primary/10">
              <div className="flex items-start gap-3">
                <Users size={20} weight="duotone" className="text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-foreground mb-1">Czym różnią się znajomi od obserwowanych?</p>
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Znajomi</strong> to osoby, które wzajemnie zaakceptowały zaproszenie. 
                    Możecie tworzyć prywatne wydarzenia i mieć dostęp do pełnych profili. 
                    <strong className="text-foreground ml-1">Obserwowani</strong> to jednostronne połączenie - 
                    widzisz ich aktywność, ale nie macie specjalnych uprawnień.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
