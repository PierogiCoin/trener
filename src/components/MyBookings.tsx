import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Booking } from '@/types'
import { Calendar, Clock, Check, X, Hourglass } from '@phosphor-icons/react'

interface MyBookingsProps {
  bookings: Booking[]
  sessions: any[]
  trainers: any[]
}

export function MyBookings({ bookings, sessions, trainers }: MyBookingsProps) {
  const getStatusIcon = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return <Check size={16} weight="bold" />
      case 'cancelled':
        return <X size={16} weight="bold" />
      case 'completed':
        return <Check size={16} weight="bold" />
      case 'pending':
        return <Hourglass size={16} weight="bold" />
    }
  }

  const getStatusLabel = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed': return 'Potwierdzone'
      case 'cancelled': return 'Anulowane'
      case 'completed': return 'Ukończone'
      case 'pending': return 'Oczekuje'
    }
  }

  const getStatusVariant = (status: Booking['status']): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (status) {
      case 'confirmed': return 'default'
      case 'cancelled': return 'destructive'
      case 'completed': return 'secondary'
      case 'pending': return 'outline'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar size={20} />
          Moje rezerwacje
        </CardTitle>
      </CardHeader>
      <CardContent>
        {bookings.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Calendar size={48} className="mx-auto mb-3 opacity-50" />
            <p>Nie masz jeszcze żadnych rezerwacji</p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => {
              const session = sessions.find(s => s.id === booking.sessionId)
              const trainer = trainers.find(t => t.id === session?.trainerId)
              
              if (!session || !trainer) return null

              return (
                <div key={booking.id} className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold">{session.title}</h4>
                      <p className="text-sm text-muted-foreground">{trainer.name}</p>
                    </div>
                    <Badge variant={getStatusVariant(booking.status)} className="flex items-center gap-1">
                      {getStatusIcon(booking.status)}
                      {getStatusLabel(booking.status)}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{session.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{session.time}</span>
                    </div>
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold text-primary">{session.price} zł</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
