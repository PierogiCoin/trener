import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Flag, Warning } from '@phosphor-icons/react'
import { toast } from 'sonner'

interface ReportDialogProps {
  isOpen: boolean
  onClose: () => void
  contentType: 'post' | 'user' | 'event' | 'comment'
  contentId: string
  contentAuthor?: string
}

const reportReasons = {
  post: [
    { value: 'spam', label: 'Spam lub treści reklamowe' },
    { value: 'harassment', label: 'Nękanie lub przemoc' },
    { value: 'hate', label: 'Mowa nienawiści' },
    { value: 'inappropriate', label: 'Treści nieprzyzwoite' },
    { value: 'misleading', label: 'Wprowadzające w błąd' },
    { value: 'other', label: 'Inne' }
  ],
  user: [
    { value: 'fake', label: 'Fałszywy profil' },
    { value: 'harassment', label: 'Nękanie innych użytkowników' },
    { value: 'inappropriate', label: 'Nieodpowiednie zachowanie' },
    { value: 'impersonation', label: 'Podszywanie się' },
    { value: 'other', label: 'Inne' }
  ],
  event: [
    { value: 'fake', label: 'Fałszywe wydarzenie' },
    { value: 'inappropriate', label: 'Nieodpowiednia treść' },
    { value: 'dangerous', label: 'Niebezpieczne działania' },
    { value: 'spam', label: 'Spam' },
    { value: 'other', label: 'Inne' }
  ],
  comment: [
    { value: 'spam', label: 'Spam' },
    { value: 'harassment', label: 'Nękanie' },
    { value: 'hate', label: 'Mowa nienawiści' },
    { value: 'inappropriate', label: 'Nieodpowiednia treść' },
    { value: 'other', label: 'Inne' }
  ]
}

export function ReportDialog({ isOpen, onClose, contentType, contentId, contentAuthor }: ReportDialogProps) {
  const [reason, setReason] = useState('')
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (!reason) {
      toast.error('Wybierz powód zgłoszenia')
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Zgłoszenie wysłane', {
        description: 'Dziękujemy za pomoc w utrzymaniu bezpieczeństwa społeczności. Sprawdzimy to zgłoszenie.'
      })
      
      setReason('')
      setDescription('')
      onClose()
    } catch (error) {
      toast.error('Nie udało się wysłać zgłoszenia', {
        description: 'Spróbuj ponownie później'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const reasons = reportReasons[contentType] || reportReasons.post

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flag size={24} weight="duotone" className="text-destructive" />
            Zgłoś {contentType === 'post' ? 'post' : contentType === 'user' ? 'użytkownika' : contentType === 'event' ? 'wydarzenie' : 'komentarz'}
          </DialogTitle>
          <DialogDescription>
            Pomóż nam utrzymać bezpieczeństwo społeczności. Twoje zgłoszenie zostanie sprawdzone przez nasz zespół.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <div className="flex gap-3">
              <Warning size={20} weight="duotone" className="text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800 dark:text-amber-200">
                <p className="font-semibold mb-1">Ważne informacje</p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Fałszywe zgłoszenia są surowo karane</li>
                  <li>Wszystkie zgłoszenia są anonimowe</li>
                  <li>Odpowiemy w ciągu 24-48 godzin</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-base font-semibold">Powód zgłoszenia *</Label>
            <RadioGroup value={reason} onValueChange={setReason}>
              {reasons.map((r) => (
                <div key={r.value} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <RadioGroupItem value={r.value} id={r.value} />
                  <Label htmlFor={r.value} className="flex-1 cursor-pointer font-normal">
                    {r.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-base font-semibold">
              Dodatkowe informacje <span className="text-muted-foreground font-normal">(opcjonalne)</span>
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Opisz szczegóły tego zgłoszenia..."
              className="min-h-24 resize-none"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground text-right">
              {description.length}/500
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Anuluj
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !reason}
            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
          >
            <Flag size={18} className="mr-2" />
            {isSubmitting ? 'Wysyłanie...' : 'Wyślij zgłoszenie'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
