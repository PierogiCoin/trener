import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { 
  CalendarCheck, 
  Clock, 
  MapPin, 
  Users, 
  Star, 
  ChatCircleDots, 
  ShareNetwork,
  Backpack,
  Lightbulb,
  UserCircle,
  Timer,
  TrendUp,
  Check,
  X,
  ChartBar,
  MapTrifold
} from '@phosphor-icons/react'
import { Event, User } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'

interface EventDetailsProps {
  event: Event
  hasJoined: boolean
  isFavorite: boolean
  onJoin: () => void
  onToggleFavorite: () => void
  onShare: () => void
  onMessage: (userId?: string) => void
  attendeesList?: User[]
  currentUserId?: string
}

export function EventDetails({
  event,
  hasJoined,
  isFavorite,
  onJoin,
  onToggleFavorite,
  onShare,
  onMessage,
  attendeesList = [],
  currentUserId
}: EventDetailsProps) {
  const [activeTab, setActiveTab] = useState('details')

  const mockAttendees: User[] = attendeesList.length > 0 ? attendeesList : [
    { id: '1', name: 'Anna Kowalska', location: 'Kraków, Krowodrza', sphere: 'cycling', level: 'advanced', distance: 2.3, energy: 85 },
    { id: '2', name: 'Piotr Nowak', location: 'Kraków, Podgórze', sphere: 'cycling', level: 'intermediate', distance: 4.1, energy: 62 },
    { id: '3', name: 'Maria Wiśniewska', location: 'Kraków, Kazimierz', sphere: 'cycling', level: 'beginner', distance: 3.8, energy: 45 },
    { id: '4', name: 'Jan Kowalczyk', location: 'Kraków, Nowa Huta', sphere: 'cycling', level: 'advanced', distance: 7.2, energy: 91 },
  ]

  const visibleAttendees = mockAttendees.slice(0, event.attendees)
  const isFull = event.attendees >= event.maxAttendees
  const spotsRemaining = event.maxAttendees - event.attendees
  const attendancePercentage = (event.attendees / event.maxAttendees) * 100

  const defaultDescription = event.description || `Dołącz do nas na ${event.title}! To świetna okazja do poznania nowych ludzi z podobnymi zainteresowaniami i wspólnego spędzenia czasu aktywnie. Wydarzenie jest otwarte dla wszystkich poziomów zaawansowania.`
  
  const whatToBring = event.whatToBring || [
    'Odpowiedni strój sportowy',
    'Wodę do picia (min. 0.5L)',
    'Dobre nastawienie i uśmiech! 😊',
    'Przekąski energetyczne (opcjonalnie)'
  ]

  const tips = event.tips || [
    'Przyjdź 10 minut przed rozpoczęciem, aby mieć czas na przedstawienie się i przygotowanie.',
    'W razie deszczu wydarzenie odbędzie się zgodnie z planem - przygotuj strój przeciwdeszczowy.',
    'Pamiętaj o rozgrzewce przed rozpoczęciem aktywności.',
    'Możesz zaprosić znajomego - nowi uczestnicy są mile widziani!'
  ]

  const organizer = {
    id: event.organizerId || '1',
    name: event.organizerName || 'Anna Kowalska',
    avatar: event.organizerAvatar
  }

  const difficulty = event.difficulty || 'all'
  const duration = event.duration || '1-2 godziny'

  const handleContactAttendee = (attendeeId: string, attendeeName: string) => {
    onMessage(attendeeId)
    toast.success(`Otwieranie czatu z ${attendeeName}`)
  }

  const handleCopyLocation = () => {
    navigator.clipboard.writeText(event.location)
    toast.success('Lokalizacja skopiowana do schowka')
  }

  const handleGetDirections = () => {
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location)}`
    window.open(mapsUrl, '_blank')
  }

  const getDifficultyColor = (level: string) => {
    switch(level) {
      case 'beginner': return 'bg-green-500'
      case 'intermediate': return 'bg-yellow-500'
      case 'advanced': return 'bg-red-500'
      default: return 'bg-blue-500'
    }
  }

  const getDifficultyLabel = (level: string) => {
    switch(level) {
      case 'beginner': return 'Początkujący'
      case 'intermediate': return 'Średniozaawansowany'
      case 'advanced': return 'Zaawansowany'
      default: return 'Wszystkie poziomy'
    }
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
    <div className="space-y-6 animate-fade-in">
      <Card className="shadow-floating border-2 border-transparent hover:border-primary/20 transition-all duration-300">
        <CardHeader className="space-y-6 pb-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-2xl sm:text-3xl text-balance">{event.title}</CardTitle>
                {hasJoined && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    <Badge className="bg-green-500 hover:bg-green-600 text-white">
                      <Check size={14} className="mr-1" weight="bold" />
                      Zapisany
                    </Badge>
                  </motion.div>
                )}
              </div>
              <CardDescription className="text-base flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5">
                  <UserCircle size={16} weight="duotone" />
                  <span>Organizator: {organizer.name}</span>
                </div>
                <span className="text-muted-foreground/50">•</span>
                <Badge variant="outline" className={`${getDifficultyColor(difficulty)} text-white border-0`}>
                  {getDifficultyLabel(difficulty)}
                </Badge>
              </CardDescription>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleFavorite}
                className={`btn-scale ${isFavorite ? 'text-red-500 hover:text-red-600' : 'hover:text-red-500'}`}
              >
                <Star size={22} weight={isFavorite ? 'fill' : 'regular'} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onShare}
                className="btn-scale"
              >
                <ShareNetwork size={22} weight="duotone" />
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div 
              className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <CalendarCheck size={24} weight="duotone" className="text-primary" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{event.date}</div>
                <div className="text-xs text-muted-foreground">Data</div>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <Clock size={24} weight="duotone" className="text-secondary" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{event.time}</div>
                <div className="text-xs text-muted-foreground">Godzina</div>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 cursor-pointer group"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
              onClick={handleCopyLocation}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={24} weight="duotone" className="text-accent" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-sm truncate group-hover:text-accent transition-colors">{event.location}</div>
                <div className="text-xs text-muted-foreground">Kliknij aby skopiować</div>
              </div>
            </motion.div>

            <motion.div 
              className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Users size={24} weight="duotone" className="text-primary" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm">
                  {event.attendees}/{event.maxAttendees} osób
                </div>
                <div className="text-xs text-muted-foreground">
                  {isFull ? 'Komplet!' : `${spotsRemaining} wolnych`}
                </div>
              </div>
            </motion.div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-muted-foreground">Zapełnienie wydarzenia</span>
              <span className="text-sm font-semibold">{Math.round(attendancePercentage)}%</span>
            </div>
            <Progress value={attendancePercentage} className="h-2" />
          </div>

          <Separator />

          <div className="flex gap-3 flex-wrap">
            {hasJoined ? (
              <Button variant="outline" disabled className="flex-1 sm:flex-initial">
                <Check size={18} className="mr-2" weight="bold" />
                Jesteś zapisany
              </Button>
            ) : isFull ? (
              <Button variant="outline" disabled className="flex-1 sm:flex-initial">
                <X size={18} className="mr-2" />
                Brak wolnych miejsc
              </Button>
            ) : (
              <Button onClick={onJoin} className="flex-1 sm:flex-initial btn-scale energy-gradient text-white">
                <CalendarCheck size={18} className="mr-2" weight="bold" />
                Dołącz do wydarzenia
              </Button>
            )}

            <Button variant="outline" onClick={() => onMessage(organizer.id)} className="btn-scale">
              <ChatCircleDots size={18} className="mr-2" weight="duotone" />
              Kontakt z organizatorem
            </Button>

            <Button variant="outline" onClick={handleGetDirections} className="btn-scale">
              <MapTrifold size={18} className="mr-2" weight="duotone" />
              Wyznacz trasę
            </Button>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid w-full grid-cols-2 h-auto p-1">
              <TabsTrigger value="details" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Lightbulb size={18} className="mr-2" weight="duotone" />
                Szczegóły
              </TabsTrigger>
              <TabsTrigger value="attendees" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Users size={18} className="mr-2" weight="duotone" />
                Uczestnicy ({event.attendees})
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="details" className="space-y-6 mt-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Lightbulb size={18} weight="duotone" className="text-primary" />
                      </div>
                      <h3 className="font-bold text-lg">O wydarzeniu</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed pl-10">
                      {defaultDescription}
                    </p>
                  </div>

                  <Separator />

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                          <Timer size={18} weight="duotone" className="text-accent" />
                        </div>
                        <h3 className="font-bold text-lg">Czas trwania</h3>
                      </div>
                      <p className="text-sm text-muted-foreground pl-10">
                        {duration}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <TrendUp size={18} weight="duotone" className="text-secondary" />
                        </div>
                        <h3 className="font-bold text-lg">Poziom trudności</h3>
                      </div>
                      <Badge variant="outline" className={`${getDifficultyColor(difficulty)} text-white border-0 ml-10`}>
                        {getDifficultyLabel(difficulty)}
                      </Badge>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Backpack size={18} weight="duotone" className="text-primary" />
                      </div>
                      <h3 className="font-bold text-lg">Co zabrać?</h3>
                    </div>
                    <ul className="space-y-2 pl-10">
                      {whatToBring.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" weight="bold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Lightbulb size={18} weight="duotone" className="text-accent" />
                      </div>
                      <h3 className="font-bold text-lg">Wskazówki dla uczestników</h3>
                    </div>
                    <div className="space-y-3 pl-10">
                      {tips.map((tip, index) => (
                        <div key={index} className="p-3 bg-muted/50 rounded-lg border border-border/50">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            <strong className="text-foreground">💡 Wskazówka {index + 1}:</strong> {tip}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <UserCircle size={20} weight="duotone" className="text-primary" />
                        Organizator
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-12 h-12 border-2 border-primary/20">
                          <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white font-semibold">
                            {getInitials(organizer.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="font-semibold">{organizer.name}</div>
                          <div className="text-xs text-muted-foreground">Twórca wydarzenia</div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => onMessage(organizer.id)}
                          className="btn-scale"
                        >
                          <ChatCircleDots size={16} className="mr-2" />
                          Wyślij wiadomość
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>

              <TabsContent value="attendees" className="space-y-4 mt-6">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                        <Users size={24} weight="duotone" className="text-primary" />
                      </div>
                      <div>
                        <div className="font-bold text-lg">{event.attendees} uczestników</div>
                        <div className="text-sm text-muted-foreground">
                          {isFull ? 'Wydarzenie kompletne' : `${spotsRemaining} ${spotsRemaining === 1 ? 'wolne miejsce' : 'wolnych miejsc'}`}
                        </div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-primary border-primary/30">
                      <ChartBar size={14} className="mr-1" />
                      {Math.round(attendancePercentage)}%
                    </Badge>
                  </div>

                  {visibleAttendees.length > 0 ? (
                    <div className="grid gap-3">
                      {visibleAttendees.map((attendee, index) => (
                        <motion.div
                          key={attendee.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-primary/10 card-hover group"
                        >
                          <Avatar className="w-12 h-12 border-2 border-primary/20">
                            <AvatarFallback className="bg-gradient-to-br from-primary via-secondary to-accent text-white font-semibold">
                              {getInitials(attendee.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="font-semibold text-sm truncate">{attendee.name}</div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <MapPin size={12} weight="duotone" />
                              <span className="truncate">{attendee.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {attendee.level === 'beginner' ? 'Początkujący' : attendee.level === 'intermediate' ? 'Średni' : 'Zaawansowany'}
                            </Badge>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleContactAttendee(attendee.id, attendee.name)}
                              className="btn-scale opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <ChatCircleDots size={18} weight="duotone" />
                            </Button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 px-4">
                      <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                        <Users size={32} className="text-muted-foreground" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Brak uczestników</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Bądź pierwszy który dołączy do tego wydarzenia!
                      </p>
                      {!hasJoined && !isFull && (
                        <Button onClick={onJoin} className="btn-scale">
                          <CalendarCheck size={18} className="mr-2" />
                          Dołącz teraz
                        </Button>
                      )}
                    </div>
                  )}

                  {!isFull && spotsRemaining > 0 && (
                    <div className="p-4 bg-gradient-to-r from-accent/5 to-secondary/5 rounded-xl border border-accent/10">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Users size={20} weight="duotone" className="text-accent" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm mb-1">Zaproś znajomych!</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            To wydarzenie ma jeszcze {spotsRemaining} {spotsRemaining === 1 ? 'wolne miejsce' : 'wolnych miejsc'}. 
                            Udostępnij je znajomym, którzy mogliby być zainteresowani!
                          </p>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={onShare}
                          className="btn-scale flex-shrink-0"
                        >
                          <ShareNetwork size={16} className="mr-2" />
                          Udostępnij
                        </Button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
