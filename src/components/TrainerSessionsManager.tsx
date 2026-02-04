import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { TrainingSession } from '@/types'
import { CreateSessionDialog, SessionFormData } from '@/components/CreateSessionDialog'
import { 
  CalendarPlus,
  Users,
  Clock,
  MapPin,
  CurrencyDollar,
  Pencil,
  Trash,
  Plus,
  Barbell,
  User,
  Copy,
  FloppyDisk,
  Play,
  Video
} from '@phosphor-icons/react'
import { toast } from 'sonner'
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'

interface TrainerSessionsManagerProps {
  trainerId: string
  trainerName: string
  sessions: TrainingSession[]
  onCreateSession: (sessionData: SessionFormData) => void
  onEditSession?: (sessionId: string, sessionData: SessionFormData) => void
  onDeleteSession?: (sessionId: string) => void
  onDuplicateSession?: (sessionId: string, templateName: string) => void
  onStartLive?: (sessionId: string) => void
}

interface SessionTemplate {
  id: string
  name: string
  originalSession: TrainingSession
  createdAt: string
}

export function TrainerSessionsManager({
  trainerId,
  trainerName,
  sessions,
  onCreateSession,
  onEditSession,
  onDeleteSession,
  onDuplicateSession,
  onStartLive
}: TrainerSessionsManagerProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showDuplicateDialog, setShowDuplicateDialog] = useState(false)
  const [showTemplatesDialog, setShowTemplatesDialog] = useState(false)
  const [selectedSessionForDuplicate, setSelectedSessionForDuplicate] = useState<TrainingSession | null>(null)
  const [templateName, setTemplateName] = useState('')
  const [templates, setTemplates] = useState<SessionTemplate[]>([])
  const [selectedTemplateForUse, setSelectedTemplateForUse] = useState<SessionTemplate | null>(null)
  
  const trainerSessions = sessions.filter(s => s.trainerId === trainerId)
  
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const upcomingSessions = trainerSessions.filter(s => {
    try {
      const sessionDate = new Date(s.date)
      sessionDate.setHours(0, 0, 0, 0)
      return sessionDate >= today
    } catch (e) {
      return true
    }
  })
  
  const pastSessions = trainerSessions.filter(s => {
    try {
      const sessionDate = new Date(s.date)
      sessionDate.setHours(0, 0, 0, 0)
      return sessionDate < today
    } catch (e) {
      return false
    }
  })

  const handleCreateSession = (sessionData: SessionFormData) => {
    onCreateSession(sessionData)
    setShowCreateDialog(false)
  }

  const handleDeleteSession = (sessionId: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć tę sesję?')) {
      onDeleteSession?.(sessionId)
      toast.success('Sesja usunięta')
    }
  }

  const handleOpenDuplicateDialog = (session: TrainingSession) => {
    setSelectedSessionForDuplicate(session)
    setTemplateName(`Szablon: ${session.title}`)
    setShowDuplicateDialog(true)
  }

  const handleSaveAsTemplate = () => {
    if (!selectedSessionForDuplicate || !templateName.trim()) {
      toast.error('Podaj nazwę szablonu')
      return
    }

    const newTemplate: SessionTemplate = {
      id: `template-${Date.now()}`,
      name: templateName,
      originalSession: selectedSessionForDuplicate,
      createdAt: new Date().toISOString()
    }

    setTemplates(prev => [...prev, newTemplate])
    setShowDuplicateDialog(false)
    setSelectedSessionForDuplicate(null)
    setTemplateName('')
    
    toast.success('Szablon zapisany!', {
      description: 'Możesz teraz użyć go do tworzenia nowych sesji'
    })
  }

  const handleUseTemplate = (template: SessionTemplate) => {
    const session = template.originalSession
    
    const sessionData: SessionFormData = {
      title: session.title,
      type: session.type,
      date: new Date().toISOString().split('T')[0],
      time: session.time,
      duration: session.duration,
      location: session.location,
      price: session.price,
      maxParticipants: session.maxParticipants || 0,
      description: session.description || '',
      level: session.level,
      requirements: []
    }

    onCreateSession(sessionData)
    setShowTemplatesDialog(false)
    
    toast.success('Sesja utworzona z szablonu!', {
      description: 'Pamiętaj, aby dostosować datę i godzinę'
    })
  }

  const handleDeleteTemplate = (templateId: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć ten szablon?')) {
      setTemplates(prev => prev.filter(t => t.id !== templateId))
      toast.success('Szablon usunięty')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold">Zarządzaj sesjami</h3>
          <p className="text-muted-foreground mt-1">
            Twoje sesje treningowe ({trainerSessions.length})
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline"
            onClick={() => setShowTemplatesDialog(true)}
            className="btn-scale"
          >
            <FloppyDisk size={18} className="mr-2" weight="duotone" />
            Szablony ({templates.length})
          </Button>
          <Button 
            onClick={() => setShowCreateDialog(true)}
            className="btn-scale"
          >
            <Plus size={18} className="mr-2" weight="bold" />
            Dodaj sesję
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Nadchodzące sesje</CardTitle>
            <CardDescription>
              Zaplanowane treningi ({upcomingSessions.length})
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              {upcomingSessions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <CalendarPlus size={48} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Brak nadchodzących sesji</p>
                  <p className="text-xs mt-2">Dodaj nową sesję, aby zacząć przyjmować rezerwacje</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {upcomingSessions.map(session => (
                    <div
                      key={session.id}
                      className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold flex items-center gap-2">
                            <Barbell size={16} className="text-primary" />
                            {session.title}
                            {session.isLive && (
                              <Badge className="bg-red-500 text-white animate-pulse ml-2">
                                <Video size={12} weight="fill" className="mr-1" />
                                LIVE
                              </Badge>
                            )}
                          </h4>
                          <div className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <CalendarPlus size={14} />
                              {session.date} o {session.time}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock size={14} />
                              {session.duration} minut
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin size={14} />
                              {session.location}
                            </div>
                            <div className="flex items-center gap-2">
                              {session.type === 'individual' ? (
                                <User size={14} />
                              ) : (
                                <Users size={14} />
                              )}
                              {session.type === 'individual' ? 'Indywidualna' : `Grupowa (${session.currentParticipants}/${session.maxParticipants || 0})`}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <Badge className="bg-primary">
                            <CurrencyDollar size={14} className="mr-1" />
                            {session.price} zł
                          </Badge>
                          <Badge variant="outline">
                            {session.level === 'all' ? 'Wszystkie poziomy' :
                             session.level === 'beginner' ? 'Początkujący' :
                             session.level === 'intermediate' ? 'Średnio zaawansowany' :
                             'Zaawansowany'}
                          </Badge>
                        </div>
                      </div>
                      
                      {session.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {session.description}
                        </p>
                      )}

                      <div className="flex gap-2 pt-2">
                        {!session.isLive && onStartLive && (
                          <Button
                            size="sm"
                            className="flex-1 bg-red-500 hover:bg-red-600 btn-scale"
                            onClick={() => onStartLive(session.id)}
                          >
                            <Play size={14} weight="fill" className="mr-2" />
                            Rozpocznij LIVE
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          className={`${!session.isLive && onStartLive ? '' : 'flex-1'} btn-scale`}
                          onClick={() => handleOpenDuplicateDialog(session)}
                        >
                          <Copy size={14} className="mr-2" />
                          Zapisz jako szablon
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="btn-scale"
                          onClick={() => toast.info('Funkcja edycji będzie dostępna wkrótce')}
                        >
                          <Pencil size={14} />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="btn-scale"
                          onClick={() => handleDeleteSession(session.id)}
                        >
                          <Trash size={14} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Archiwum sesji</CardTitle>
            <CardDescription>
              Zakończone treningi ({pastSessions.length})
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[500px]">
              {pastSessions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Clock size={48} className="mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Brak archiwalnych sesji</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {pastSessions.map(session => (
                    <div
                      key={session.id}
                      className="p-4 bg-muted/30 rounded-lg space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-sm">{session.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1">
                            {session.date}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {session.type === 'individual' ? 'Indywidualna' : 'Grupowa'}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Users size={12} />
                          {session.currentParticipants} {session.currentParticipants === 1 ? 'uczestnik' : 'uczestników'}
                        </span>
                        <span className="flex items-center gap-1 text-primary font-semibold">
                          <CurrencyDollar size={12} />
                          {session.price} zł
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <CreateSessionDialog
        isOpen={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onCreateSession={handleCreateSession}
        trainerId={trainerId}
        trainerName={trainerName}
      />

      <Dialog open={showDuplicateDialog} onOpenChange={setShowDuplicateDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Copy size={24} className="text-primary" weight="duotone" />
              Zapisz jako szablon
            </DialogTitle>
            <DialogDescription>
              Utwórz szablon z tej sesji, aby szybko tworzyć podobne treningi w przyszłości
            </DialogDescription>
          </DialogHeader>
          
          {selectedSessionForDuplicate && (
            <div className="space-y-4 py-4">
              <div className="p-3 bg-muted/50 rounded-lg space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Barbell size={16} className="text-primary" />
                  {selectedSessionForDuplicate.title}
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div>Typ: {selectedSessionForDuplicate.type === 'individual' ? 'Indywidualna' : 'Grupowa'}</div>
                  <div>Czas: {selectedSessionForDuplicate.duration} min</div>
                  <div>Cena: {selectedSessionForDuplicate.price} zł</div>
                  <div>Poziom: {selectedSessionForDuplicate.level === 'all' ? 'Wszystkie' : selectedSessionForDuplicate.level}</div>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="template-name">Nazwa szablonu</Label>
                <Input
                  id="template-name"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  placeholder="np. Trening siłowy - Full Body"
                  className="h-11"
                />
                <p className="text-xs text-muted-foreground">
                  Podaj nazwę, która pomoże Ci łatwo zidentyfikować ten szablon
                </p>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowDuplicateDialog(false)
                setSelectedSessionForDuplicate(null)
                setTemplateName('')
              }}
            >
              Anuluj
            </Button>
            <Button onClick={handleSaveAsTemplate} className="btn-scale">
              <FloppyDisk size={18} className="mr-2" weight="duotone" />
              Zapisz szablon
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showTemplatesDialog} onOpenChange={setShowTemplatesDialog}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FloppyDisk size={24} className="text-primary" weight="duotone" />
              Twoje szablony sesji
            </DialogTitle>
            <DialogDescription>
              Wybierz szablon, aby szybko utworzyć nową sesję treningową
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[500px] pr-4">
            {templates.length === 0 ? (
              <div className="text-center py-12">
                <FloppyDisk size={48} className="mx-auto mb-3 opacity-20" weight="duotone" />
                <p className="text-sm text-muted-foreground mb-2">
                  Nie masz jeszcze żadnych szablonów
                </p>
                <p className="text-xs text-muted-foreground">
                  Zapisz dowolną sesję jako szablon, aby szybko tworzyć podobne treningi
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="p-4 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20 space-y-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="font-semibold flex items-center gap-2 mb-2">
                          <FloppyDisk size={16} className="text-primary" weight="fill" />
                          {template.name}
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1.5">
                            <Barbell size={14} />
                            {template.originalSession.title}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock size={14} />
                            {template.originalSession.duration} min
                          </div>
                          <div className="flex items-center gap-1.5">
                            <CurrencyDollar size={14} />
                            {template.originalSession.price} zł
                          </div>
                          <div className="flex items-center gap-1.5">
                            {template.originalSession.type === 'individual' ? (
                              <User size={14} />
                            ) : (
                              <Users size={14} />
                            )}
                            {template.originalSession.type === 'individual' ? 'Indywidualna' : 'Grupowa'}
                          </div>
                        </div>
                        {template.originalSession.description && (
                          <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                            {template.originalSession.description}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-2">
                          Utworzono: {new Date(template.createdAt).toLocaleDateString('pl-PL')}
                        </p>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 btn-scale"
                        onClick={() => handleUseTemplate(template)}
                      >
                        <Plus size={14} className="mr-2" weight="bold" />
                        Użyj szablonu
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteTemplate(template.id)}
                      >
                        <Trash size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowTemplatesDialog(false)}
            >
              Zamknij
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
