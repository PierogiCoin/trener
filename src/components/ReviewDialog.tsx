import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Star } from '@phosphor-icons/react'

interface ReviewDialogProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (rating: number, comment: string) => void
  trainerName: string
  sessionTitle: string
}

export function ReviewDialog({
  isOpen,
  onClose,
  onSubmit,
  trainerName,
  sessionTitle,
}: ReviewDialogProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')

  const handleSubmit = () => {
    if (rating === 0) return
    onSubmit(rating, comment)
    setRating(0)
    setComment('')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Oceń sesję treningową</DialogTitle>
          <DialogDescription>
            {sessionTitle} z {trainerName}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Twoja ocena</label>
            <div className="flex gap-2 justify-center py-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={40}
                    weight={star <= (hoveredRating || rating) ? 'fill' : 'regular'}
                    className={
                      star <= (hoveredRating || rating)
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="review-comment" className="text-sm font-medium">
              Komentarz (opcjonalnie)
            </label>
            <Textarea
              id="review-comment"
              placeholder="Podziel się swoimi wrażeniami z sesji..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Anuluj
          </Button>
          <Button onClick={handleSubmit} disabled={rating === 0}>
            Wyślij ocenę
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
