import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { 
  VideoCamera, 
  Eye, 
  Users, 
  Record, 
  Clock,
  MagnifyingGlass,
  Barbell,
  Star,
  Calendar
} from '@phosphor-icons/react'
import { TrainerStream } from '@/types'
import { useState } from 'react'
import { EmptyState } from '@/components/EmptyState'

interface StreamsBrowserProps {
  trainerStreams: TrainerStream[]
  userSpheres: string[]
  onJoinTrainerStream: (streamId: string) => void
}

export function StreamsBrowser({
  trainerStreams = [],
  userSpheres,
  onJoinTrainerStream
}: StreamsBrowserProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'live' | 'scheduled'>('live')

  const liveTrainerStreams = trainerStreams.filter(stream => stream.isLive)
  const scheduledTrainerStreams = trainerStreams.filter(stream => !stream.isLive)

  const filteredLiveStreams = liveTrainerStreams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const filteredScheduledStreams = scheduledTrainerStreams.filter(stream => {
    const matchesSearch = stream.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         stream.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const formatScheduledTime = (timestamp?: string) => {
    if (!timestamp) return ''
    const date = new Date(timestamp)
    return date.toLocaleDateString('pl-PL', { 
      day: 'numeric', 
      month: 'long',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'individual': return 'Indywidualna'
      case 'group': return 'Grupowa'
      default: return type
    }
  }

  const getTypeIcon = (type: string) => {
    return type === 'individual' ? '👤' : '👥'
  }

  const getLevelBadgeColor = (level?: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-500 text-white hover:bg-green-600'
      case 'intermediate': return 'bg-yellow-500 text-white hover:bg-yellow-600'
      case 'advanced': return 'bg-red-500 text-white hover:bg-red-600'
      default: return 'bg-blue-500 text-white hover:bg-blue-600'
    }
  }

  const TrainerStreamCard = ({ stream }: { stream: TrainerStream }) => {
    return (
      <Card className="card-hover overflow-hidden group border-primary/20">
        <div className="relative aspect-video bg-gradient-to-br from-orange-500/20 via-red-500/20 to-pink-500/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
          
          <div className="relative z-10 p-4 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="flex gap-2 flex-wrap">
                {stream.isLive && (
                  <Badge variant="destructive" className="animate-pulse">
                    <Record size={12} weight="fill" className="mr-1" />
                    NA ŻYWO
                  </Badge>
                )}
                <Badge className="bg-orange-500 hover:bg-orange-600">
                  <Barbell size={12} weight="fill" className="mr-1" />
                  Trening
                </Badge>
                <Badge className={getLevelBadgeColor(stream.level)}>
                  {stream.level === 'all' ? 'Dla wszystkich' :
                   stream.level === 'beginner' ? 'Początkujący' :
                   stream.level === 'intermediate' ? 'Średnio zaawansowany' : 'Zaawansowany'}
                </Badge>
              </div>
              {stream.price === 0 ? (
                <Badge variant="secondary" className="bg-green-500 text-white">
                  DARMOWA
                </Badge>
              ) : (
                <Badge variant="secondary">
                  {stream.price} PLN
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
                <Eye size={14} className="mr-1" />
                {stream.viewCount || 0}
              </Badge>
              <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
                <Users size={14} className="mr-1" />
                {stream.currentParticipants || 0}
                {stream.maxParticipants ? `/${stream.maxParticipants}` : ''}
              </Badge>
              {stream.recordingEnabled && (
                <Badge variant="secondary" className="bg-black/50 backdrop-blur-sm">
                  <Record size={14} className="mr-1" />
                  Nagrywane
                </Badge>
              )}
            </div>
          </div>
        </div>

        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <CardTitle className="line-clamp-1 text-lg">{stream.title}</CardTitle>
              <CardDescription className="line-clamp-2 mt-1">
                {stream.description}
              </CardDescription>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-3">
            <Avatar className="h-8 w-8 border-2 border-primary">
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-sm font-semibold">
                {stream.trainerName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-1">
                <p className="text-sm font-semibold">{stream.trainerName}</p>
                <Badge variant="outline" className="text-xs border-yellow-500 text-yellow-600">
                  <Star size={10} weight="fill" className="mr-0.5" />
                  Trener
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {getTypeIcon(stream.type)} {getTypeLabel(stream.type)}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Button 
            onClick={() => onJoinTrainerStream(stream.id)}
            disabled={stream.maxParticipants ? (stream.currentParticipants || 0) >= stream.maxParticipants : false}
            className="w-full btn-scale bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
            size="lg"
          >
            <VideoCamera size={18} className="mr-2" weight="fill" />
            {stream.isLive ? 'Dołącz do treningu' : 'Zarezerwuj miejsce'}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Transmisje treningowe</CardTitle>
              <CardDescription className="text-base mt-1">
                Dołącz do treningów na żywo prowadzonych przez profesjonalnych trenerów
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Szukaj transmisji..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'live' | 'scheduled')} className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="live" className="gap-2">
            <Record size={18} weight="fill" className="text-destructive" />
            Na żywo
            {filteredLiveStreams.length > 0 && (
              <Badge variant="destructive" className="ml-2">
                {filteredLiveStreams.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="scheduled" className="gap-2">
            <Calendar size={18} weight="duotone" />
            Zaplanowane
            {filteredScheduledStreams.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {filteredScheduledStreams.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="space-y-4">
          {filteredLiveStreams.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLiveStreams.map(stream => (
                <TrainerStreamCard key={stream.id} stream={stream} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<VideoCamera size={48} weight="duotone" />}
              title="Brak transmisji na żywo"
              description="Obecnie nie ma aktywnych transmisji treningowych. Wróć później lub sprawdź zaplanowane sesje."
            />
          )}
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          {filteredScheduledStreams.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScheduledStreams.map(stream => (
                <TrainerStreamCard key={stream.id} stream={stream} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Calendar size={48} weight="duotone" />}
              title="Brak zaplanowanych transmisji"
              description="Nie ma jeszcze zaplanowanych transmisji treningowych."
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
