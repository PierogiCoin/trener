import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  VideoCamera, 
  Microphone, 
  MicrophoneSlash, 
  Monitor, 
  X, 
  ChatCircleDots,
  Users,
  Record,
  Gear,
  Eye,
  Hand,
  UserCircle,
  ArrowLeft,
  PaperPlaneTilt,
  Phone,
  PhoneSlash
} from '@phosphor-icons/react'
import { UserStream, StreamParticipant, StreamMessage } from '@/types'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

interface LiveStreamViewProps {
  stream: UserStream
  currentUserId: string
  currentUserName: string
  isHost: boolean
  onEndStream: () => void
  onLeaveStream: () => void
  onSendMessage: (message: string) => void
  onToggleMute: () => void
  onToggleCamera: () => void
  onShareScreen: () => void
  onRaiseHand: () => void
  onRemoveParticipant?: (participantId: string) => void
}

export function LiveStreamView({
  stream,
  currentUserId,
  currentUserName,
  isHost,
  onEndStream,
  onLeaveStream,
  onSendMessage,
  onToggleMute,
  onToggleCamera,
  onShareScreen,
  onRaiseHand,
  onRemoveParticipant
}: LiveStreamViewProps) {
  const [message, setMessage] = useState('')
  const [isMuted, setIsMuted] = useState(true)
  const [isCameraOff, setIsCameraOff] = useState(false)
  const [isHandRaised, setIsHandRaised] = useState(false)
  const [selectedTab, setSelectedTab] = useState<'chat' | 'participants'>('chat')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const currentParticipant = stream.participants.find(p => p.id === currentUserId)
  const otherParticipants = stream.participants.filter(p => p.id !== currentUserId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [stream.messages])

  const handleSendMessage = () => {
    if (!message.trim()) return
    onSendMessage(message.trim())
    setMessage('')
  }

  const handleToggleMute = () => {
    setIsMuted(!isMuted)
    onToggleMute()
  }

  const handleToggleCamera = () => {
    setIsCameraOff(!isCameraOff)
    onToggleCamera()
  }

  const handleRaiseHand = () => {
    setIsHandRaised(!isHandRaised)
    onRaiseHand()
    if (!isHandRaised) {
      toast.success('Podniesiono rękę', {
        description: 'Prowadzący został powiadomiony'
      })
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
  }

  const getStreamDuration = () => {
    if (!stream.startedAt) return '0:00'
    const start = new Date(stream.startedAt).getTime()
    const now = Date.now()
    const diff = Math.floor((now - start) / 1000)
    const minutes = Math.floor(diff / 60)
    const seconds = diff % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onLeaveStream}
                className="btn-scale"
              >
                <ArrowLeft size={20} />
              </Button>
              <div>
                <h2 className="font-semibold text-lg">{stream.title}</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {stream.isLive && (
                    <Badge variant="destructive" className="animate-pulse">
                      <Record size={12} weight="fill" className="mr-1" />
                      NA ŻYWO
                    </Badge>
                  )}
                  <span className="flex items-center gap-1">
                    <Eye size={16} weight="duotone" />
                    {stream.participants.length}
                  </span>
                  {stream.startedAt && <span>• {getStreamDuration()}</span>}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isHost ? (
                <Button
                  variant="destructive"
                  onClick={onEndStream}
                  className="btn-scale"
                >
                  <PhoneSlash size={18} className="mr-2" />
                  Zakończ transmisję
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={onLeaveStream}
                  className="btn-scale"
                >
                  <Phone size={18} className="mr-2" />
                  Opuść
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col bg-black/5">
          <div className="flex-1 relative flex items-center justify-center p-6">
            <div className="w-full max-w-5xl aspect-video bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl border-2 border-primary/20 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]"></div>
              
              <div className="relative z-10 text-center space-y-4">
                {isHost && (
                  <div className="w-24 h-24 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                    <VideoCamera size={48} weight="duotone" className="text-primary" />
                  </div>
                )}
                
                {!isHost && (
                  <div className="w-32 h-32 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                    <UserCircle size={64} weight="duotone" className="text-primary" />
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-semibold mb-2">
                    {isHost ? 'Twoja transmisja' : stream.hostName}
                  </h3>
                  <p className="text-muted-foreground">
                    {isCameraOff ? 'Kamera wyłączona' : 'Transmisja wideo'}
                  </p>
                </div>

                {stream.settings.recordingEnabled && (
                  <Badge variant="outline" className="bg-background/50 backdrop-blur-sm">
                    <Record size={14} weight="fill" className="mr-1 text-destructive" />
                    Nagrywanie
                  </Badge>
                )}
              </div>

              {otherParticipants.length > 0 && (
                <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto">
                  {otherParticipants.slice(0, 6).map(participant => (
                    <div
                      key={participant.id}
                      className="flex-shrink-0 w-32 h-24 bg-card/80 backdrop-blur-sm rounded-lg border flex items-center justify-center relative"
                    >
                      <UserCircle size={32} weight="duotone" className="text-muted-foreground" />
                      {participant.isMuted && (
                        <div className="absolute top-1 right-1 bg-destructive/90 p-1 rounded">
                          <MicrophoneSlash size={12} weight="fill" className="text-white" />
                        </div>
                      )}
                      {participant.handRaised && (
                        <div className="absolute top-1 left-1 bg-accent/90 p-1 rounded animate-bounce">
                          <Hand size={12} weight="fill" className="text-white" />
                        </div>
                      )}
                      <div className="absolute bottom-1 left-1 right-1 text-center">
                        <p className="text-xs font-medium text-white truncate px-1">
                          {participant.name}
                        </p>
                      </div>
                    </div>
                  ))}
                  {otherParticipants.length > 6 && (
                    <div className="flex-shrink-0 w-32 h-24 bg-muted/80 backdrop-blur-sm rounded-lg border flex items-center justify-center">
                      <p className="text-sm font-semibold">
                        +{otherParticipants.length - 6}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="border-t bg-card/50 backdrop-blur-sm p-4">
            <div className="max-w-5xl mx-auto flex items-center justify-center gap-3">
              <Button
                variant={isMuted ? "destructive" : "outline"}
                size="lg"
                onClick={handleToggleMute}
                className="btn-scale rounded-full w-14 h-14"
              >
                {isMuted ? (
                  <MicrophoneSlash size={24} weight="fill" />
                ) : (
                  <Microphone size={24} weight="fill" />
                )}
              </Button>

              <Button
                variant={isCameraOff ? "destructive" : "outline"}
                size="lg"
                onClick={handleToggleCamera}
                className="btn-scale rounded-full w-14 h-14"
              >
                <VideoCamera size={24} weight="fill" />
              </Button>

              {(isHost || stream.settings.participantsCanShareScreen) && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={onShareScreen}
                  className="btn-scale rounded-full w-14 h-14"
                >
                  <Monitor size={24} weight="duotone" />
                </Button>
              )}

              {!isHost && (
                <Button
                  variant={isHandRaised ? "default" : "outline"}
                  size="lg"
                  onClick={handleRaiseHand}
                  className="btn-scale rounded-full w-14 h-14"
                >
                  <Hand size={24} weight={isHandRaised ? "fill" : "duotone"} />
                </Button>
              )}
            </div>
          </div>
        </div>

        <aside className="w-96 border-l bg-card flex flex-col">
          <Tabs value={selectedTab} onValueChange={(v: any) => setSelectedTab(v)} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="chat" className="gap-2">
                <ChatCircleDots size={18} weight="duotone" />
                Czat
                {stream.messages.length > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {stream.messages.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="participants" className="gap-2">
                <Users size={18} weight="duotone" />
                Uczestnicy
                <Badge variant="secondary" className="ml-auto">
                  {stream.participants.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chat" className="flex-1 flex flex-col mt-0 data-[state=active]:flex">
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {stream.messages.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <ChatCircleDots size={48} className="mx-auto mb-2 opacity-50" weight="duotone" />
                      <p className="text-sm">Brak wiadomości</p>
                      <p className="text-xs">Rozpocznij rozmowę!</p>
                    </div>
                  ) : (
                    stream.messages.map(msg => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex gap-2 ${msg.isSystemMessage ? 'justify-center' : ''}`}
                      >
                        {msg.isSystemMessage ? (
                          <p className="text-xs text-muted-foreground text-center bg-muted px-3 py-1 rounded-full">
                            {msg.text}
                          </p>
                        ) : (
                          <>
                            <Avatar className="w-8 h-8 flex-shrink-0">
                              <AvatarFallback className="text-xs">
                                {msg.userName.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline gap-2">
                                <span className="font-semibold text-sm">{msg.userName}</span>
                                <span className="text-xs text-muted-foreground">
                                  {formatTime(msg.timestamp)}
                                </span>
                              </div>
                              <p className="text-sm break-words">{msg.text}</p>
                            </div>
                          </>
                        )}
                      </motion.div>
                    ))
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {stream.settings.chatEnabled && (
                <div className="p-4 border-t">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      handleSendMessage()
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Napisz wiadomość..."
                      className="flex-1"
                    />
                    <Button 
                      type="submit" 
                      disabled={!message.trim()}
                      className="btn-scale"
                    >
                      <PaperPlaneTilt size={18} weight="fill" />
                    </Button>
                  </form>
                </div>
              )}
            </TabsContent>

            <TabsContent value="participants" className="flex-1 mt-0 data-[state=active]:block">
              <ScrollArea className="h-full">
                <div className="p-4 space-y-2">
                  {stream.participants.map(participant => (
                    <Card key={participant.id} className="overflow-hidden">
                      <CardContent className="p-3">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback>
                              {participant.name.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-sm truncate">
                                {participant.name}
                              </p>
                              {participant.role === 'host' && (
                                <Badge variant="default" className="text-xs">
                                  Prowadzący
                                </Badge>
                              )}
                              {participant.id === currentUserId && (
                                <Badge variant="outline" className="text-xs">
                                  Ty
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                              {participant.isMuted && (
                                <Badge variant="secondary" className="text-xs">
                                  <MicrophoneSlash size={12} className="mr-1" />
                                  Wyciszony
                                </Badge>
                              )}
                              {participant.handRaised && (
                                <Badge variant="default" className="text-xs bg-accent">
                                  <Hand size={12} className="mr-1" />
                                  Ręka podniesiona
                                </Badge>
                              )}
                            </div>
                          </div>

                          {isHost && participant.id !== currentUserId && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onRemoveParticipant?.(participant.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <X size={18} />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </aside>
      </div>
    </div>
  )
}
