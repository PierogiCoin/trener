import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  X,
  VideoCamera,
  Microphone,
  MicrophoneSlash,
  Users,
  ChatCircle,
  Timer,
  Heart,
  Fire,
  HandWaving,
  ThumbsUp,
  SignOut,
  Record,
  PaperPlaneTilt,
  Eye,
  Star
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

interface TrainerLiveStream {
  id: string
  trainerId: string
  trainerName: string
  trainerAvatar?: string
  title: string
  description: string
  type: 'workout' | 'tutorial' | 'consultation' | 'group_class'
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  duration: number
  startedAt?: string
  participants: StreamParticipant[]
  chatMessages: ChatMessage[]
  chatEnabled: boolean
  recordingEnabled: boolean
  currentExercise?: string
  exerciseTimer?: number
  viewCount: number
}

interface StreamParticipant {
  id: string
  name: string
  avatar?: string
  joinedAt: string
  heartRate?: number
  isActive: boolean
}

interface ChatMessage {
  id: string
  userId: string
  userName: string
  text: string
  timestamp: string
  isSystemMessage?: boolean
}

interface TrainerLiveStreamViewProps {
  stream: TrainerLiveStream
  currentUserId: string
  currentUserName: string
  isTrainer: boolean
  onLeave: () => void
  onEndStream?: () => void
}

export function TrainerLiveStreamView({
  stream,
  currentUserId,
  currentUserName,
  isTrainer,
  onLeave,
  onEndStream
}: TrainerLiveStreamViewProps) {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(stream.chatMessages || [])
  const [chatInput, setChatInput] = useState('')
  const [showChat, setShowChat] = useState(true)
  const [isMicOn, setIsMicOn] = useState(false)
  const [participants, setParticipants] = useState<StreamParticipant[]>(stream.participants)
  const [heartRate, setHeartRate] = useState<number>(120 + Math.floor(Math.random() * 40))
  const [hasReacted, setHasReacted] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!stream.startedAt) return
    
    const interval = setInterval(() => {
      const startTime = new Date(stream.startedAt!).getTime()
      const now = Date.now()
      setElapsedTime(Math.floor((now - startTime) / 1000))
    }, 1000)

    return () => clearInterval(interval)
  }, [stream.startedAt])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  useEffect(() => {
    const heartRateInterval = setInterval(() => {
      setHeartRate(prev => {
        const change = Math.floor(Math.random() * 10) - 5
        return Math.max(100, Math.min(180, prev + change))
      })
    }, 3000)

    return () => clearInterval(heartRateInterval)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId: currentUserId,
      userName: currentUserName,
      text: chatInput,
      timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    }

    setChatMessages(prev => [...prev, newMessage])
    setChatInput('')
  }

  const handleReaction = () => {
    if (hasReacted) return
    
    setHasReacted(true)
    
    const reactionMessage: ChatMessage = {
      id: `reaction-${Date.now()}`,
      userId: currentUserId,
      userName: currentUserName,
      text: '👍',
      timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    }
    
    setChatMessages(prev => [...prev, reactionMessage])
    
    setTimeout(() => setHasReacted(false), 5000)
    
    toast.success('Reakcja wysłana!')
  }

  const handleToggleMic = () => {
    setIsMicOn(!isMicOn)
    toast.info(isMicOn ? 'Mikrofon wyciszony' : 'Mikrofon włączony')
  }

  const handleLeave = () => {
    if (isTrainer && onEndStream) {
      if (confirm('Czy na pewno chcesz zakończyć transmisję? Wszyscy uczestnicy zostaną rozłączeni.')) {
        onEndStream()
      }
    } else {
      onLeave()
    }
  }

  const getHeartRateColor = (hr: number) => {
    if (hr < 120) return 'text-blue-500'
    if (hr < 150) return 'text-green-500'
    if (hr < 170) return 'text-yellow-500'
    return 'text-red-500'
  }

  const getLevelBadgeColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-500'
      case 'intermediate': return 'bg-yellow-500'
      case 'advanced': return 'bg-red-500'
      default: return 'bg-blue-500'
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="h-full flex flex-col">
        <div className="bg-black/90 backdrop-blur-sm border-b border-white/10 p-4">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="destructive" className="animate-pulse gap-1.5">
                <Record size={12} weight="fill" />
                NA ŻYWO
              </Badge>
              
              <div>
                <h1 className="text-xl font-bold text-white">{stream.title}</h1>
                <div className="flex items-center gap-3 text-sm text-white/70">
                  <span className="flex items-center gap-1">
                    <VideoCamera size={16} />
                    {stream.trainerName}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye size={16} />
                    {stream.viewCount} widzów
                  </span>
                  <span>•</span>
                  <Badge className={`${getLevelBadgeColor(stream.level)} text-white`}>
                    {stream.level === 'all' ? 'Dla wszystkich' :
                     stream.level === 'beginner' ? 'Początkujący' :
                     stream.level === 'intermediate' ? 'Średnio zaawansowany' : 'Zaawansowany'}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg">
                <Timer size={20} className="text-white" />
                <span className="text-white font-mono font-semibold">
                  {formatTime(elapsedTime)} / {formatTime(stream.duration * 60)}
                </span>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleLeave}
                className="text-white hover:bg-white/20"
              >
                {isTrainer ? (
                  <>
                    <SignOut size={20} className="mr-2" />
                    Zakończ transmisję
                  </>
                ) : (
                  <>
                    <X size={20} className="mr-2" />
                    Opuść
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black p-8">
            <div className="w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-6">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <VideoCamera size={96} weight="duotone" className="text-primary mx-auto" />
                  </motion.div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Transmisja treningowa na żywo
                    </h3>
                    <p className="text-white/70">
                      {stream.currentExercise || 'Oczekiwanie na rozpoczęcie...'}
                    </p>
                  </div>

                  {!isTrainer && (
                    <div className="flex items-center justify-center gap-4 mt-8">
                      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                        <CardContent className="pt-6 text-center">
                          <Heart 
                            size={32} 
                            weight="fill" 
                            className={`mx-auto mb-2 ${getHeartRateColor(heartRate)}`}
                          />
                          <div className="text-3xl font-bold text-white mb-1">
                            {heartRate}
                          </div>
                          <div className="text-xs text-white/70">BPM</div>
                        </CardContent>
                      </Card>

                      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                        <CardContent className="pt-6 text-center">
                          <Fire 
                            size={32} 
                            weight="fill" 
                            className="mx-auto mb-2 text-orange-500"
                          />
                          <div className="text-3xl font-bold text-white mb-1">
                            {Math.floor(elapsedTime / 60) * 8}
                          </div>
                          <div className="text-xs text-white/70">kcal</div>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>
              </div>

              {isTrainer && stream.recordingEnabled && (
                <div className="absolute top-4 right-4">
                  <Badge variant="destructive" className="gap-1.5">
                    <Record size={12} weight="fill" className="animate-pulse" />
                    Nagrywanie
                  </Badge>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 mt-6">
              <Button
                variant="outline"
                size="lg"
                onClick={handleToggleMic}
                className={`${isMicOn ? 'bg-white text-black' : 'bg-black/50 text-white'} border-white/20`}
              >
                {isMicOn ? <Microphone size={24} /> : <MicrophoneSlash size={24} />}
              </Button>

              {!isTrainer && (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleReaction}
                  disabled={hasReacted}
                  className="bg-black/50 text-white border-white/20 hover:bg-primary"
                >
                  <ThumbsUp size={24} weight={hasReacted ? 'fill' : 'regular'} />
                </Button>
              )}
            </div>
          </div>

          {showChat && stream.chatEnabled && (
            <div className="w-80 bg-black/90 backdrop-blur-sm border-l border-white/10 flex flex-col">
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ChatCircle size={20} weight="duotone" className="text-white" />
                  <h3 className="font-semibold text-white">Chat</h3>
                  <Badge variant="secondary">{participants.length}</Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowChat(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X size={18} />
                </Button>
              </div>

              <div className="p-4 bg-white/5">
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <Users size={16} />
                  <span>{participants.length} uczestników</span>
                </div>
                <ScrollArea className="h-20 mt-2">
                  <div className="flex flex-wrap gap-2">
                    {participants.map((participant) => (
                      <div
                        key={participant.id}
                        className="flex items-center gap-2 px-2 py-1 bg-white/10 rounded-full text-xs text-white"
                      >
                        <div className={`w-2 h-2 rounded-full ${participant.isActive ? 'bg-green-500' : 'bg-gray-500'}`} />
                        {participant.name}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              <Separator className="bg-white/10" />

              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {chatMessages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`${msg.isSystemMessage ? 'text-center' : ''}`}
                    >
                      {msg.isSystemMessage ? (
                        <p className="text-xs text-white/50 italic">{msg.text}</p>
                      ) : (
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-primary">
                              {msg.userName}
                            </span>
                            <span className="text-xs text-white/40">{msg.timestamp}</span>
                          </div>
                          <p className="text-sm text-white/90 break-words">{msg.text}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
              </ScrollArea>

              <div className="p-4 border-t border-white/10">
                <div className="flex gap-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Napisz wiadomość..."
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                  />
                  <Button 
                    onClick={handleSendMessage}
                    size="icon"
                    className="shrink-0"
                  >
                    <PaperPlaneTilt size={18} weight="fill" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {!showChat && stream.chatEnabled && (
            <Button
              variant="default"
              size="icon"
              onClick={() => setShowChat(true)}
              className="absolute bottom-4 right-4 h-12 w-12 rounded-full shadow-lg"
            >
              <ChatCircle size={24} weight="fill" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
