import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  CalendarPlus,
  Users,
  CurrencyDollar,
  Clock,
  MapPin,
  Barbell,
  User,
  Plus,
  X
} from '@phosphor-icons/react'
import { toast } from 'sonner'

interface CreateSessionDialogProps {
  isOpen: boolean
  onClose: () => void
  onCreateSession: (sessionData: SessionFormData) => void
  trainerId: string
  trainerName: string
}

export interface SessionFormData {
  title: string
  type: 'individual' | 'group'
  date: string
  time: string
  duration: number
  location: string
  price: number
  maxParticipants?: number
  description: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'all'
  requirements: string[]
}

export function CreateSessionDialog({
  isOpen,
  onClose,
  onCreateSession,
  trainerId,
  trainerName
}: CreateSessionDialogProps) {
  const [formData, setFormData] = useState<SessionFormData>({
    title: '',
    type: 'individual',
    date: '',
    time: '',
    duration: 60,
    location: '',
    price: 150,
    description: '',
    level: 'all',
    requirements: []
  })

  const [requirementInput, setRequirementInput] = useState('')

  const handleSubmit = () => {
    if (!formData.title || !formData.date || !formData.time || !formData.location) {
      toast.error('Wypełnij wszystkie wymagane pola')
      return
    }

    if (formData.type === 'group' && !formData.maxParticipants) {
      toast.error('Podaj maksymalną liczbę uczestników dla sesji grupowej')
      return
    }

    onCreateSession(formData)
    
    setFormData({
      title: '',
      type: 'individual',
      date: '',
      time: '',
      duration: 60,
      location: '',
      price: 150,
      description: '',
      level: 'all',
      requirements: []
    })
    setRequirementInput('')
  }

  const addRequirement = () => {
    if (requirementInput.trim()) {
      setFormData({
        ...formData,
        requirements: [...formData.requirements, requirementInput.trim()]
      })
      setRequirementInput('')
    }
  }

  const removeRequirement = (index: number) => {
    setFormData({
      ...formData,
      requirements: formData.requirements.filter((_, i) => i !== index)
    })
  }

  const sessionTemplates = [
    {
      name: 'Trening siłowy - Full Body',
      type: 'individual' as const,
      duration: 60,
      price: 150,
      description: 'Kompleksowy trening siłowy angażujący wszystkie partie mięśniowe.',
      level: 'all' as const,
      requirements: ['Hantle', 'Mata do ćwiczeń', 'Woda']
    },
    {
      name: 'Yoga dla początkujących',
      type: 'group' as const,
      duration: 90,
      price: 60,
      maxParticipants: 8,
      description: 'Relaksująca sesja jogi idealna dla osób zaczynających.',
      level: 'beginner' as const,
      requirements: ['Mata do jogi', 'Wygodny strój', 'Ręcznik']
    },
    {
      name: 'Trening interwałowy HIIT',
      type: 'group' as const,
      duration: 45,
      price: 70,
      maxParticipants: 12,
      description: 'Intensywny trening interwałowy dla spalania tłuszczu.',
      level: 'intermediate' as const,
      requirements: ['Mata', 'Woda', 'Ręcznik']
    }
  ]

  const applyTemplate = (template: typeof sessionTemplates[0]) => {
    setFormData({
      ...formData,
      title: template.name,
      type: template.type,
      duration: template.duration,
      price: template.price,
      maxParticipants: 'maxParticipants' in template ? template.maxParticipants : undefined,
      description: template.description,
      level: template.level,
      requirements: template.requirements
    })
    toast.success('Szablon zastosowany!')
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <CalendarPlus size={28} weight="duotone" className="text-primary" />
            Stwórz nową sesję treningową
          </DialogTitle>
          <DialogDescription>
            Wypełnij formularz, aby dodać nową sesję do swojej oferty
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 p-4 rounded-lg border border-primary/10">
            <p className="text-sm font-semibold mb-3">Szablony sesji (kliknij, aby użyć)</p>
            <div className="flex flex-wrap gap-2">
              {sessionTemplates.map((template, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => applyTemplate(template)}
                  className="btn-scale"
                >
                  {template.name}
                </Button>
              ))}
            </div>
          </div>

          <Separator />

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm font-semibold flex items-center gap-2">
                <Barbell size={16} />
                Tytuł sesji *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="np. Trening siłowy - Full Body"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type" className="text-sm font-semibold flex items-center gap-2">
                <Users size={16} />
                Typ sesji *
              </Label>
              <Select 
                value={formData.type} 
                onValueChange={(v) => setFormData({ 
                  ...formData, 
                  type: v as 'individual' | 'group',
                  maxParticipants: v === 'group' ? 8 : undefined
                })}
              >
                <SelectTrigger id="type" className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="individual">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      Indywidualna (1-na-1)
                    </div>
                  </SelectItem>
                  <SelectItem value="group">
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      Grupowa
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-semibold flex items-center gap-2">
                <CalendarPlus size={16} />
                Data *
              </Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm font-semibold flex items-center gap-2">
                <Clock size={16} />
                Godzina *
              </Label>
              <Input
                id="time"
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-sm font-semibold flex items-center gap-2">
                <Clock size={16} />
                Czas trwania (min)
              </Label>
              <Select 
                value={formData.duration.toString()} 
                onValueChange={(v) => setFormData({ ...formData, duration: parseInt(v) })}
              >
                <SelectTrigger id="duration" className="h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 minut</SelectItem>
                  <SelectItem value="45">45 minut</SelectItem>
                  <SelectItem value="60">60 minut</SelectItem>
                  <SelectItem value="75">75 minut</SelectItem>
                  <SelectItem value="90">90 minut</SelectItem>
                  <SelectItem value="120">120 minut</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location" className="text-sm font-semibold flex items-center gap-2">
              <MapPin size={16} />
              Lokalizacja *
            </Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="np. Fitness Club Energy, ul. Karmelicka 45, Kraków"
              className="h-11"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="price" className="text-sm font-semibold flex items-center gap-2">
                <CurrencyDollar size={16} />
                Cena (PLN) *
              </Label>
              <Input
                id="price"
                type="number"
                min="0"
                step="10"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                className="h-11"
              />
            </div>

            {formData.type === 'group' && (
              <div className="space-y-2">
                <Label htmlFor="maxParticipants" className="text-sm font-semibold flex items-center gap-2">
                  <Users size={16} />
                  Maksymalna liczba uczestników *
                </Label>
                <Input
                  id="maxParticipants"
                  type="number"
                  min="2"
                  max="50"
                  value={formData.maxParticipants || ''}
                  onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) || undefined })}
                  placeholder="np. 8"
                  className="h-11"
                />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="level" className="text-sm font-semibold">
              Poziom zaawansowania
            </Label>
            <Select 
              value={formData.level} 
              onValueChange={(v) => setFormData({ 
                ...formData, 
                level: v as 'beginner' | 'intermediate' | 'advanced' | 'all'
              })}
            >
              <SelectTrigger id="level" className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Wszystkie poziomy</SelectItem>
                <SelectItem value="beginner">Początkujący</SelectItem>
                <SelectItem value="intermediate">Średnio zaawansowany</SelectItem>
                <SelectItem value="advanced">Zaawansowany</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-semibold">
              Opis sesji
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Opisz czego uczestnicy mogą się spodziewać podczas sesji..."
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold">
              Wymagania / Co zabrać?
            </Label>
            <div className="flex gap-2">
              <Input
                value={requirementInput}
                onChange={(e) => setRequirementInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addRequirement()
                  }
                }}
                placeholder="np. Mata do ćwiczeń, Hantle, Woda..."
                className="h-10"
              />
              <Button
                type="button"
                onClick={addRequirement}
                size="sm"
                variant="outline"
                className="btn-scale"
              >
                <Plus size={16} />
              </Button>
            </div>
            {formData.requirements.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.requirements.map((req, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    className="pl-3 pr-2 py-1.5 text-sm cursor-pointer hover:bg-destructive/10 transition-colors"
                    onClick={() => removeRequirement(index)}
                  >
                    {req}
                    <X size={14} className="ml-2" />
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <Separator />

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <p className="text-sm font-semibold">Podsumowanie sesji:</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-muted-foreground" />
                <span>{formData.type === 'individual' ? 'Indywidualna' : `Grupowa (max ${formData.maxParticipants || 0})`}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-muted-foreground" />
                <span>{formData.duration} minut</span>
              </div>
              <div className="flex items-center gap-2">
                <CurrencyDollar size={16} className="text-muted-foreground" />
                <span className="font-semibold text-primary">{formData.price} PLN</span>
              </div>
              <div className="flex items-center gap-2">
                <Barbell size={16} className="text-muted-foreground" />
                <span>
                  {formData.level === 'all' ? 'Wszystkie poziomy' : 
                   formData.level === 'beginner' ? 'Początkujący' :
                   formData.level === 'intermediate' ? 'Średnio zaawansowany' : 'Zaawansowany'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose} className="btn-scale">
            Anuluj
          </Button>
          <Button onClick={handleSubmit} className="btn-scale">
            <CalendarPlus size={18} className="mr-2" />
            Utwórz sesję
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
