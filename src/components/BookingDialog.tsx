import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Trainer } from '@/types'
import { Calendar, Clock } from '@phosphor-icons/react'

interface BookingDialogProps {
  trainer: Trainer | null
  isOpen: boolean
  onClose: () => void
  onConfirm: (bookingData: {
    trainerId: string
    date: string
    time: string
    duration: number
    notes: string
  }) => void
}

export function BookingDialog({ trainer, isOpen, onClose, onConfirm }: BookingDialogProps) {
  const [selectedDay, setSelectedDay] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [duration, setDuration] = useState('60')
  const [notes, setNotes] = useState('')

  const handleConfirm = () => {
    if (!trainer || !selectedDay || !selectedTime) return

    onConfirm({
      trainerId: trainer.id,
      date: selectedDay,
      time: selectedTime,
      duration: parseInt(duration),
      notes
    })

    setSelectedDay('')
    setSelectedTime('')
    setDuration('60')
    setNotes('')
  }

  const availableSlots = trainer && selectedDay
    ? trainer.availability.find(a => a.day === selectedDay)?.slots || []
    : []

  const calculatePrice = () => {
    if (!trainer || !duration) return 0
    const hours = parseInt(duration) / 60
    return Math.round(trainer.hourlyRate * hours)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Zarezerwuj sesję treningową</DialogTitle>
          <DialogDescription>
            {trainer && `Sesja z trenerem: ${trainer.name}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="day">Wybierz dzień</Label>
            <Select value={selectedDay} onValueChange={(value) => {
              setSelectedDay(value)
              setSelectedTime('')
            }}>
              <SelectTrigger id="day">
                <SelectValue placeholder="Wybierz dzień" />
              </SelectTrigger>
              <SelectContent>
                {trainer?.availability.map((day) => (
                  <SelectItem key={day.day} value={day.day}>
                    {day.day}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {selectedDay && (
            <div>
              <Label htmlFor="time">Wybierz godzinę</Label>
              <Select value={selectedTime} onValueChange={setSelectedTime}>
                <SelectTrigger id="time">
                  <SelectValue placeholder="Wybierz godzinę" />
                </SelectTrigger>
                <SelectContent>
                  {availableSlots.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div>
            <Label htmlFor="duration">Czas trwania</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger id="duration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 minut</SelectItem>
                <SelectItem value="60">60 minut</SelectItem>
                <SelectItem value="90">90 minut</SelectItem>
                <SelectItem value="120">120 minut</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="notes">Dodatkowe informacje (opcjonalnie)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Opisz swoje cele, oczekiwania lub specjalne wymagania..."
              rows={3}
            />
          </div>

          {selectedTime && (
            <div className="p-4 bg-muted/50 rounded-lg space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Data i godzina:</span>
                <span className="font-medium">{selectedDay}, {selectedTime}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Czas trwania:</span>
                <span className="font-medium">{duration} min</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="font-semibold">Łączna cena:</span>
                <span className="text-2xl font-bold text-primary">{calculatePrice()} zł</span>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Anuluj
          </Button>
          <Button 
            onClick={handleConfirm}
            disabled={!selectedDay || !selectedTime}
          >
            <Calendar size={18} className="mr-2" />
            Potwierdź rezerwację
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
