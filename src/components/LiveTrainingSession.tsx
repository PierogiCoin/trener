import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Avatar } from '@/components/ui/avatar'
import { 
  Play, 
  Pause, 
  Stop, 
  Users, 
  ChatCircle, 
  Timer, 
  Heart,
  Fire,
  CheckCircle,
  XCircle,
  PaperPlaneTilt,
  VideoCamera,
  Microphone,
  MicrophoneSlash,
  Record
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

interface LiveSession {
  id: string
  title: string
  trainerId: string
  trainerName: string
  duration: number
  participants: LiveParticipant[]
  status: 'waiting' | 'active' | 'paused' | 'ended'
  startedAt?: string
  exercises?: Exercise[]
}

interface LiveParticipant {
  id: string
  name: string
  avatarUrl?: string
  heartRate?: number
  joinedAt: string
  status: 'active' | 'disconnected'
}

interface Exercise {
  id: string
  name: string
  sets?: number
  reps?: number
  duration?: number
  completed: boolean
}

interface ChatMessage {
  id: string
  userId: string
  userName: string
  message: string
  timestamp: string
}

interface LiveTrainingSessionProps {
  session: LiveSession
  isTrainer: boolean
  currentUserId: string
  currentUserName: string
  onEndSession?: () => void
  onLeaveSession?: () => void
}

export function LiveTrainingSession({
  session,
  isTrainer,
  currentUserId,
  currentUserName,
  onEndSession,
  onLeaveSession
}: LiveTrainingSessionProps) {
  const [sessionStatus, setSessionStatus] = useState<'waiting' | 'active' | 'paused' | 'ended'>(session.status)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [isChatOpen, setIsChatOpen] = useState(true)
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [exercises, setExercises] = useState<Exercise[]>(session.exercises || [])
  const [isMicOn, setIsMicOn] = useState(true)
  const [isVideoOn, setIsVideoOn] = useState(true)
  const [isRecording, setIsRecording] = useState(false)
  const [participants, setParticipants] = useState<LiveParticipant[]>(session.participants)

  useEffect(() => {
    let interval: number | undefined
    if (sessionStatus === 'active') {
      interval = window.setInterval(() => {
        setElapsedTime((prev) => prev + 1)
      }, 1000)
    }
    return () => {
      if (interval) window.clearInterval(interval)
    }
  }, [sessionStatus])

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleStartSession = () => {
    setSessionStatus('active')
    toast.success('Trening rozpoczęty!', {
      description: 'Powodzenia! 💪'
    })
  }

  const handlePauseSession = () => {
    setSessionStatus('paused')
    toast.info('Trening wstrzymany')
  }

  const handleResumeSession = () => {
    setSessionStatus('active')
    toast.success('Trening wznowiony')
  }

  const handleEndSession = () => {
    setSessionStatus('ended')
    toast.success('Świetna robota!', {
      description: `Trening ukończony po ${formatTime(elapsedTime)}`
    })
    if (onEndSession) {
      onEndSession()
    }
  }

  const handleLeaveSession = () => {
    toast.info('Opuszczasz sesję treningową')
    if (onLeaveSession) {
      onLeaveSession()
    }
  }

  const handleSendMessage = () => {
    if (!chatInput.trim()) return

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      userId: currentUserId,
      userName: currentUserName,
      message: chatInput,
      timestamp: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
    }

    setChatMessages((prev) => [...prev, newMessage])
    setChatInput('')
  }

  const handleCompleteExercise = (exerciseId: string) => {
    setExercises((prev) =>
      prev.map((ex) =>
        ex.id === exerciseId ? { ...ex, completed: true } : ex
      )
    )
    toast.success('Ćwiczenie ukończone! 🎯')
  }

  const handleNextExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex((prev) => prev + 1)
      toast.info('Następne ćwiczenie!')
    }
  }

  const handlePreviousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex((prev) => prev - 1)
    }
  }

  const toggleMic = () => {
    setIsMicOn((prev) => !prev)
    toast.info(isMicOn ? 'Mikrofon wyciszony' : 'Mikrofon włączony')
  }

  const toggleVideo = () => {
    setIsVideoOn((prev) => !prev)
    toast.info(isVideoOn ? 'Kamera wyłączona' : 'Kamera włączona')
  }

  const toggleRecording = () => {
    setIsRecording((prev) => {
      const newState = !prev
      toast.success(newState ? 'Nagrywanie rozpoczęte' : 'Nagrywanie zakończone')
      return newState
    })
  }

  const currentExercise = exercises[currentExerciseIndex]
  const completedExercises = exercises.filter((ex) => ex.completed).length
  const progressPercentage = exercises.length > 0 ? (completedExercises / exercises.length) * 100 : 0
  const activeParticipants = participants.filter((p) => p.status === 'active')

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">{session.title}</h1>
            <p className="text-muted-foreground">
              {isTrainer ? 'Prowadzisz trening' : `Trener: ${session.trainerName}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={sessionStatus === 'active' ? 'default' : sessionStatus === 'waiting' ? 'secondary' : 'outline'}
              className="text-sm px-3 py-1"
            >
              {sessionStatus === 'active' && <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2"
              />}
              {sessionStatus === 'waiting' && 'Oczekiwanie'}
              {sessionStatus === 'active' && 'NA ŻYWO'}
              {sessionStatus === 'paused' && 'Wstrzymany'}
              {sessionStatus === 'ended' && 'Zakończony'}
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <VideoCamera size={120} weight="duotone" className="text-primary/30" />
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge className="bg-black/70 text-white">
                    <Timer size={16} className="mr-1" />
                    {formatTime(elapsedTime)}
                  </Badge>
                  {isRecording && (
                    <Badge className="bg-red-500 text-white animate-pulse">
                      <Record size={16} weight="fill" className="mr-1" />
                      REC
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-4 right-4">
                  <Badge className="bg-black/70 text-white">
                    <Users size={16} className="mr-1" />
                    {activeParticipants.length}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={toggleMic}
                    className={!isMicOn ? 'bg-destructive text-destructive-foreground' : ''}
                  >
                    {isMicOn ? <Microphone size={20} /> : <MicrophoneSlash size={20} />}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={toggleVideo}
                    className={!isVideoOn ? 'bg-destructive text-destructive-foreground' : ''}
                  >
                    <VideoCamera size={20} className={!isVideoOn ? 'opacity-50' : ''} />
                  </Button>
                  
                  {isTrainer && sessionStatus === 'waiting' && (
                    <Button onClick={handleStartSession} size="lg" className="px-8">
                      <Play size={20} weight="fill" className="mr-2" />
                      Rozpocznij trening
                    </Button>
                  )}
                  
                  {isTrainer && sessionStatus === 'active' && (
                    <>
                      <Button onClick={handlePauseSession} variant="outline" size="lg">
                        <Pause size={20} weight="fill" className="mr-2" />
                        Pauza
                      </Button>
                      <Button onClick={handleEndSession} variant="destructive" size="lg">
                        <Stop size={20} weight="fill" className="mr-2" />
                        Zakończ
                      </Button>
                    </>
                  )}
                  
                  {isTrainer && sessionStatus === 'paused' && (
                    <Button onClick={handleResumeSession} size="lg" className="px-8">
                      <Play size={20} weight="fill" className="mr-2" />
                      Wznów
                    </Button>
                  )}

                  {isTrainer && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={toggleRecording}
                      className={isRecording ? 'bg-red-500 text-white' : ''}
                    >
                      <Record size={20} weight={isRecording ? 'fill' : 'regular'} />
                    </Button>
                  )}
                  
                  {!isTrainer && (
                    <Button onClick={handleLeaveSession} variant="outline" size="lg">
                      <XCircle size={20} className="mr-2" />
                      Opuść sesję
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {exercises.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Plan treningu</CardTitle>
                      <CardDescription>
                        Ukończono {completedExercises} z {exercises.length} ćwiczeń
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">{Math.round(progressPercentage)}%</div>
                      <div className="text-xs text-muted-foreground">postęp</div>
                    </div>
                  </div>
                  <Progress value={progressPercentage} className="mt-2" />
                </CardHeader>
                <CardContent className="space-y-4">
                  {currentExercise && (
                    <div className="p-6 rounded-xl border-2 border-primary bg-gradient-to-br from-primary/5 to-secondary/5">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Badge className="mb-2">Aktywne ćwiczenie</Badge>
                          <h3 className="text-2xl font-bold">{currentExercise.name}</h3>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-muted-foreground">
                            {currentExerciseIndex + 1} / {exercises.length}
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        {currentExercise.sets && (
                          <div className="text-center p-3 bg-background rounded-lg">
                            <div className="text-2xl font-bold text-primary">{currentExercise.sets}</div>
                            <div className="text-xs text-muted-foreground">Serie</div>
                          </div>
                        )}
                        {currentExercise.reps && (
                          <div className="text-center p-3 bg-background rounded-lg">
                            <div className="text-2xl font-bold text-secondary">{currentExercise.reps}</div>
                            <div className="text-xs text-muted-foreground">Powtórzeń</div>
                          </div>
                        )}
                        {currentExercise.duration && (
                          <div className="text-center p-3 bg-background rounded-lg">
                            <div className="text-2xl font-bold text-accent">{currentExercise.duration}s</div>
                            <div className="text-xs text-muted-foreground">Czas</div>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button
                          onClick={handlePreviousExercise}
                          disabled={currentExerciseIndex === 0}
                          variant="outline"
                          className="flex-1"
                        >
                          Poprzednie
                        </Button>
                        {!currentExercise.completed && (
                          <Button
                            onClick={() => handleCompleteExercise(currentExercise.id)}
                            className="flex-1"
                          >
                            <CheckCircle size={18} className="mr-2" />
                            Ukończ
                          </Button>
                        )}
                        <Button
                          onClick={handleNextExercise}
                          disabled={currentExerciseIndex === exercises.length - 1}
                          variant="outline"
                          className="flex-1"
                        >
                          Następne
                        </Button>
                      </div>
                    </div>
                  )}

                  <Separator />

                  <ScrollArea className="h-64">
                    <div className="space-y-2">
                      {exercises.map((exercise, index) => (
                        <div
                          key={exercise.id}
                          className={`p-3 rounded-lg border cursor-pointer transition-all ${
                            index === currentExerciseIndex
                              ? 'border-primary bg-primary/5'
                              : exercise.completed
                              ? 'border-green-500/50 bg-green-500/5'
                              : 'border-border hover:border-primary/50'
                          }`}
                          onClick={() => setCurrentExerciseIndex(index)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                exercise.completed ? 'bg-green-500 text-white' : 'bg-muted'
                              }`}>
                                {exercise.completed ? (
                                  <CheckCircle size={18} weight="fill" />
                                ) : (
                                  <span className="text-sm font-semibold">{index + 1}</span>
                                )}
                              </div>
                              <div>
                                <div className="font-medium">{exercise.name}</div>
                                <div className="text-xs text-muted-foreground">
                                  {exercise.sets && `${exercise.sets} serie`}
                                  {exercise.reps && ` × ${exercise.reps} powtórzeń`}
                                  {exercise.duration && ` • ${exercise.duration}s`}
                                </div>
                              </div>
                            </div>
                            {index === currentExerciseIndex && (
                              <Badge variant="default" className="animate-pulse">Aktywne</Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users size={20} weight="duotone" />
                  Uczestnicy ({activeParticipants.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-48">
                  <div className="space-y-3">
                    {participants.map((participant) => (
                      <div key={participant.id} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <Avatar className="w-8 h-8 bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-semibold">
                              {participant.name.charAt(0)}
                            </Avatar>
                            <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${
                              participant.status === 'active' ? 'bg-green-500' : 'bg-gray-400'
                            }`} />
                          </div>
                          <div>
                            <div className="text-sm font-medium">{participant.name}</div>
                            {participant.heartRate && (
                              <div className="text-xs text-muted-foreground flex items-center gap-1">
                                <Heart size={12} weight="fill" className="text-red-500" />
                                {participant.heartRate} bpm
                              </div>
                            )}
                          </div>
                        </div>
                        {isTrainer && participant.id === session.trainerId && (
                          <Badge variant="secondary" className="text-xs">Trener</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {isChatOpen && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <ChatCircle size={20} weight="duotone" />
                      Czat na żywo
                    </span>
                    <Button variant="ghost" size="sm" onClick={() => setIsChatOpen(false)}>
                      <XCircle size={18} />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ScrollArea className="h-64 pr-4">
                    <div className="space-y-3">
                      <AnimatePresence>
                        {chatMessages.map((msg) => (
                          <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-3 rounded-lg ${
                              msg.userId === currentUserId
                                ? 'bg-primary text-primary-foreground ml-8'
                                : 'bg-muted mr-8'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-semibold">{msg.userName}</span>
                              <span className="text-xs opacity-70">{msg.timestamp}</span>
                            </div>
                            <p className="text-sm">{msg.message}</p>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      {chatMessages.length === 0 && (
                        <div className="text-center text-sm text-muted-foreground py-8">
                          Brak wiadomości. Bądź pierwszą osobą, która napisze!
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                  <div className="flex gap-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                      placeholder="Napisz wiadomość..."
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="icon">
                      <PaperPlaneTilt size={18} weight="fill" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {!isChatOpen && (
              <Button
                onClick={() => setIsChatOpen(true)}
                variant="outline"
                className="w-full"
              >
                <ChatCircle size={18} className="mr-2" />
                Otwórz czat
              </Button>
            )}

            <Card className="bg-gradient-to-br from-primary/10 to-secondary/10">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Fire size={20} weight="fill" className="text-orange-500" />
                  Statystyki sesji
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Czas trwania</span>
                  <span className="font-semibold">{formatTime(elapsedTime)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Ukończone ćwiczenia</span>
                  <span className="font-semibold">{completedExercises}/{exercises.length}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Aktywni uczestnicy</span>
                  <span className="font-semibold">{activeParticipants.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
