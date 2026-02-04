import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { VideoCamera, Users, Lock, ChatCircle, Record } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface StartTrainerStreamDialogProps {
  isOpen: boolean
  onClose: () => void
  onStartStream: (streamData: TrainerStreamData) => void
  trainerName: string
  sessionId?: string
  sessionTitle?: string
}

export interface TrainerStreamData {
  title: string
  description: string
  sessionId?: string
  type: 'workout' | 'tutorial' | 'consultation' | 'group_class'
  maxParticipants?: number
  price: number
  duration: number
  chatEnabled: boolean
  recordingEnabled: boolean
  requireApproval: boolean
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
}

export function StartTrainerStreamDialog({
  isOpen,
  onClose,
  onStartStream,
  trainerName,
  sessionId,
  sessionTitle
}: StartTrainerStreamDialogProps) {
  const [formData, setFormData] = useState<TrainerStreamData>({
    title: sessionTitle || '',
    description: '',
    sessionId,
    type: 'workout',
    maxParticipants: undefined,
    price: 0,
    duration: 60,
    chatEnabled: true,
    recordingEnabled: true,
    requireApproval: false,
    level: 'all'
  })

  const handleSubmit = () => {
    if (!formData.title.trim()) {
      toast.error('Wprowadź tytuł transmisji')
      return
    }

    if (!formData.description.trim()) {
      toast.error('Dodaj opis transmisji')
      return
    }

    onStartStream(formData)
    onClose()
  }

  const streamTypes = [
    { value: 'workout', label: 'Trening na żywo', icon: '💪' },
    { value: 'tutorial', label: 'Tutoriale i techniki', icon: '📚' },
    { value: 'consultation', label: 'Konsultacja 1-na-1', icon: '👤' },
    { value: 'group_class', label: 'Zajęcia grupowe', icon: '👥' }
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <VideoCamera size={28} weight="duotone" className="text-primary" />
            Rozpocznij transmisję treningową
          </DialogTitle>
          <DialogDescription>
            Skonfiguruj transmisję online dla swoich klientów
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="stream-title">Tytuł transmisji *</Label>
            <Input
              id="stream-title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="np. Trening Full Body - Live Session"
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stream-description">Opis transmisji *</Label>
            <Textarea
              id="stream-description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Opisz czego uczestnicy nauczą się podczas tej transmisji..."
              rows={4}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stream-type">Rodzaj transmisji</Label>
              <Select 
                value={formData.type} 
                onValueChange={(value: any) => setFormData({ ...formData, type: value })}
              >
                <SelectTrigger id="stream-type" className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {streamTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.icon} {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="stream-level">Poziom trudności</Label>
              <Select 
                value={formData.level} 
                onValueChange={(value: any) => setFormData({ ...formData, level: value })}
              >
                <SelectTrigger id="stream-level" className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Dla wszystkich</SelectItem>
                  <SelectItem value="beginner">Początkujący</SelectItem>
                  <SelectItem value="intermediate">Średnio zaawansowany</SelectItem>
                  <SelectItem value="advanced">Zaawansowany</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stream-duration">Czas trwania (minuty)</Label>
              <Input
                id="stream-duration"
                type="number"
                min="15"
                max="180"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) || 60 })}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stream-price">Cena (PLN)</Label>
              <Input
                id="stream-price"
                type="number"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                placeholder="0 = darmowa"
                className="h-11"
              />
              {formData.price === 0 && (
                <p className="text-xs text-muted-foreground">
                  Transmisja będzie dostępna za darmo dla wszystkich
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="stream-max-participants">Maksymalna liczba uczestników</Label>
            <Input
              id="stream-max-participants"
              type="number"
              min="1"
              max="100"
              value={formData.maxParticipants || ''}
              onChange={(e) => setFormData({ 
                ...formData, 
                maxParticipants: e.target.value ? parseInt(e.target.value) : undefined 
              })}
              placeholder="Bez limitu"
              className="h-11"
            />
            <p className="text-xs text-muted-foreground">
              Pozostaw puste dla nieograniczonej liczby uczestników
            </p>
          </div>

          <Separator />

          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Lock size={18} />
              Ustawienia transmisji
            </h3>

            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="chat-enabled" className="cursor-pointer">
                  Chat na żywo
                </Label>
                <p className="text-xs text-muted-foreground">
                  Pozwól uczestnikom wysyłać wiadomości podczas transmisji
                </p>
              </div>
              <Switch
                id="chat-enabled"
                checked={formData.chatEnabled}
                onCheckedChange={(checked) => setFormData({ ...formData, chatEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="recording-enabled" className="cursor-pointer">
                  Nagrywanie transmisji
                </Label>
                <p className="text-xs text-muted-foreground">
                  Transmisja będzie dostępna jako nagranie po zakończeniu
                </p>
              </div>
              <Switch
                id="recording-enabled"
                checked={formData.recordingEnabled}
                onCheckedChange={(checked) => setFormData({ ...formData, recordingEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="require-approval" className="cursor-pointer">
                  Wymagaj zatwierdzenia
                </Label>
                <p className="text-xs text-muted-foreground">
                  Musisz zatwierdzić każdego uczestnika przed dołączeniem
                </p>
              </div>
              <Switch
                id="require-approval"
                checked={formData.requireApproval}
                onCheckedChange={(checked) => setFormData({ ...formData, requireApproval: checked })}
              />
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <VideoCamera size={18} weight="fill" className="text-primary" />
              Podsumowanie
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rodzaj:</span>
                <Badge variant="secondary">
                  {streamTypes.find(t => t.value === formData.type)?.label}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Czas trwania:</span>
                <span className="font-medium">{formData.duration} min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cena:</span>
                <span className="font-medium">
                  {formData.price === 0 ? 'Darmowa' : `${formData.price} PLN`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Uczestnicy:</span>
                <span className="font-medium">
                  {formData.maxParticipants ? `Do ${formData.maxParticipants}` : 'Bez limitu'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={handleSubmit} size="lg" className="btn-scale">
            <VideoCamera size={20} className="mr-2" weight="fill" />
            Rozpocznij transmisję na żywo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
