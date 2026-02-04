import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { VideoCamera, Users, ChatCircleDots, Record, Sparkle, X } from '@phosphor-icons/react'
import { StreamSettings } from '@/types'

interface StartStreamDialogProps {
  isOpen: boolean
  onClose: () => void
  onStartStream: (streamData: {
    title: string
    description: string
    category: 'casual' | 'workout' | 'tutorial' | 'qa' | 'event' | 'other'
    sphereIds: string[]
    settings: StreamSettings
    scheduledFor?: string
  }) => void
  userSpheres: string[]
  availableSpheres: { id: string; name: string; color: string }[]
}

export function StartStreamDialog({
  isOpen,
  onClose,
  onStartStream,
  userSpheres,
  availableSpheres
}: StartStreamDialogProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<'casual' | 'workout' | 'tutorial' | 'qa' | 'event' | 'other'>('casual')
  const [selectedSpheres, setSelectedSpheres] = useState<string[]>([])
  const [isScheduled, setIsScheduled] = useState(false)
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')
  
  const [settings, setSettings] = useState<StreamSettings>({
    chatEnabled: true,
    participantsCanUnmute: false,
    participantsCanShareScreen: false,
    recordingEnabled: true,
    maxParticipants: undefined,
    requireApproval: false
  })

  const handleSubmit = () => {
    if (!title.trim()) return

    const scheduledFor = isScheduled && scheduledDate && scheduledTime
      ? `${scheduledDate}T${scheduledTime}`
      : undefined

    onStartStream({
      title: title.trim(),
      description: description.trim(),
      category,
      sphereIds: selectedSpheres.length > 0 ? selectedSpheres : userSpheres,
      settings,
      scheduledFor
    })

    setTitle('')
    setDescription('')
    setCategory('casual')
    setSelectedSpheres([])
    setIsScheduled(false)
    setScheduledDate('')
    setScheduledTime('')
  }

  const toggleSphere = (sphereId: string) => {
    setSelectedSpheres(prev => 
      prev.includes(sphereId)
        ? prev.filter(id => id !== sphereId)
        : [...prev, sphereId]
    )
  }

  const categoryOptions = [
    { value: 'casual', label: 'Casual / Rozmowa', icon: '💬' },
    { value: 'workout', label: 'Trening na żywo', icon: '💪' },
    { value: 'tutorial', label: 'Tutorial / Nauka', icon: '📚' },
    { value: 'qa', label: 'Q&A / Sesja pytań', icon: '❓' },
    { value: 'event', label: 'Wydarzenie', icon: '🎉' },
    { value: 'other', label: 'Inne', icon: '✨' }
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <VideoCamera size={28} weight="duotone" className="text-primary" />
            Rozpocznij transmisję na żywo
          </DialogTitle>
          <DialogDescription>
            Stwórz transmisję dla swojej społeczności i dziel się swoją pasją w czasie rzeczywistym
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="stream-title">Tytuł transmisji *</Label>
            <Input
              id="stream-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Np. Poranny trening FBW, Poradnik dla początkujących..."
              className="text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stream-description">Opis</Label>
            <Textarea
              id="stream-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="O czym będzie ta transmisja? Co uczestnicy mogą się nauczyć?"
              rows={3}
              className="text-base resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="stream-category">Kategoria</Label>
            <Select value={category} onValueChange={(v: any) => setCategory(v)}>
              <SelectTrigger id="stream-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.map(option => (
                  <SelectItem key={option.value} value={option.value}>
                    <span className="flex items-center gap-2">
                      <span>{option.icon}</span>
                      <span>{option.label}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Sfery (wybierz przynajmniej jedną)</Label>
            <div className="flex flex-wrap gap-2">
              {userSpheres.map(sphereId => {
                const sphere = availableSpheres.find(s => s.id === sphereId)
                if (!sphere) return null
                const isSelected = selectedSpheres.length === 0 || selectedSpheres.includes(sphereId)
                
                return (
                  <Badge
                    key={sphereId}
                    style={{ 
                      backgroundColor: isSelected ? sphere.color : 'transparent',
                      color: isSelected ? 'white' : sphere.color,
                      borderColor: sphere.color,
                      borderWidth: '2px'
                    }}
                    className="cursor-pointer px-3 py-1.5 transition-all"
                    onClick={() => toggleSphere(sphereId)}
                  >
                    {sphere.name}
                  </Badge>
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground">
              {selectedSpheres.length === 0 
                ? 'Transmisja będzie widoczna we wszystkich Twoich sferach'
                : `Transmisja będzie widoczna w ${selectedSpheres.length} ${selectedSpheres.length === 1 ? 'sferze' : 'sferach'}`
              }
            </p>
          </div>

          <Card className="bg-muted/50">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Zaplanuj transmisję</Label>
                  <p className="text-sm text-muted-foreground">
                    Zaplanuj start transmisji na później
                  </p>
                </div>
                <Switch
                  checked={isScheduled}
                  onCheckedChange={setIsScheduled}
                />
              </div>

              {isScheduled && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-2">
                    <Label htmlFor="scheduled-date" className="text-sm">Data</Label>
                    <Input
                      id="scheduled-date"
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="scheduled-time" className="text-sm">Godzina</Label>
                    <Input
                      id="scheduled-time"
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Users size={20} weight="duotone" />
                Ustawienia transmisji
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Czat włączony</Label>
                    <p className="text-xs text-muted-foreground">
                      Uczestnicy mogą pisać wiadomości
                    </p>
                  </div>
                  <Switch
                    checked={settings.chatEnabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, chatEnabled: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Nagrywanie</Label>
                    <p className="text-xs text-muted-foreground">
                      Zapisz transmisję do późniejszego odtworzenia
                    </p>
                  </div>
                  <Switch
                    checked={settings.recordingEnabled}
                    onCheckedChange={(checked) => setSettings({ ...settings, recordingEnabled: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Uczestnicy mogą się odezwać</Label>
                    <p className="text-xs text-muted-foreground">
                      Pozwól uczestnikom włączać mikrofon
                    </p>
                  </div>
                  <Switch
                    checked={settings.participantsCanUnmute}
                    onCheckedChange={(checked) => setSettings({ ...settings, participantsCanUnmute: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Udostępnianie ekranu</Label>
                    <p className="text-xs text-muted-foreground">
                      Pozwól uczestnikom udostępniać ekran
                    </p>
                  </div>
                  <Switch
                    checked={settings.participantsCanShareScreen}
                    onCheckedChange={(checked) => setSettings({ ...settings, participantsCanShareScreen: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-sm font-medium">Wymagaj zatwierdzenia</Label>
                    <p className="text-xs text-muted-foreground">
                      Musisz zaakceptować uczestników przed dołączeniem
                    </p>
                  </div>
                  <Switch
                    checked={settings.requireApproval}
                    onCheckedChange={(checked) => setSettings({ ...settings, requireApproval: checked })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="max-participants" className="text-sm font-medium">
                    Limit uczestników (opcjonalnie)
                  </Label>
                  <Input
                    id="max-participants"
                    type="number"
                    min="1"
                    max="1000"
                    placeholder="Brak limitu"
                    value={settings.maxParticipants || ''}
                    onChange={(e) => setSettings({ 
                      ...settings, 
                      maxParticipants: e.target.value ? parseInt(e.target.value) : undefined 
                    })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose}>
            Anuluj
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={!title.trim() || (isScheduled && (!scheduledDate || !scheduledTime))}
            className="btn-scale"
          >
            <VideoCamera size={18} className="mr-2" weight="fill" />
            {isScheduled ? 'Zaplanuj transmisję' : 'Rozpocznij na żywo'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
