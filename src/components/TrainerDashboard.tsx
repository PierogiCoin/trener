import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { TrainingSession, Booking } from '@/types'
import { CreateSessionDialog, SessionFormData } from '@/components/CreateSessionDialog'
import {
  CalendarCheck,
  Users,
  TrendUp,
  CurrencyDollar,
  CheckCircle,
  XCircle,
  Clock,
  Plus
} from '@phosphor-icons/react'

interface TrainerDashboardProps {
  trainerId: string
  trainerName: string
  sessions: TrainingSession[]
  bookings: Booking[]
  onApproveBooking: (bookingId: string) => void
  onRejectBooking: (bookingId: string) => void
  onCreateSession: (sessionData: SessionFormData) => void
}

export function TrainerDashboard({
  trainerId,
  trainerName,
  sessions,
  bookings,
  onApproveBooking,
  onRejectBooking,
  onCreateSession
}: TrainerDashboardProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  
  const trainerSessions = sessions.filter(s => s.trainerId === trainerId)
  const pendingBookings = bookings.filter(b => b.status === 'pending')
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed')
  const completedBookings = bookings.filter(b => b.status === 'completed')

  const totalRevenue = completedBookings.reduce((acc, booking) => {
    const session = sessions.find(s => s.id === booking.sessionId)
    return acc + (session?.price || 0)
  }, 0)

  const totalClients = new Set(bookings.map(b => b.userId)).size

  const handleCreateSession = (sessionData: SessionFormData) => {
    onCreateSession(sessionData)
    setShowCreateDialog(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Panel Trenera</h2>
          <p className="text-muted-foreground">
            Zarządzaj swoimi sesjami i klientami
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateDialog(true)} 
          size="lg"
          className="btn-scale shadow-lg"
        >
          <Plus size={20} className="mr-2" weight="bold" />
          Dodaj nową sesję
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sesje</p>
                <p className="text-2xl font-bold">{trainerSessions.length}</p>
              </div>
              <CalendarCheck size={32} className="text-primary" weight="duotone" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Klienci</p>
                <p className="text-2xl font-bold">{totalClients}</p>
              </div>
              <Users size={32} className="text-secondary" weight="duotone" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Do akceptacji</p>
                <p className="text-2xl font-bold">{pendingBookings.length}</p>
              </div>
              <Clock size={32} className="text-accent" weight="duotone" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Przychód</p>
                <p className="text-2xl font-bold">{totalRevenue} zł</p>
              </div>
              <CurrencyDollar size={32} className="text-primary" weight="duotone" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pending">
            Oczekujące ({pendingBookings.length})
          </TabsTrigger>
          <TabsTrigger value="confirmed">
            Potwierdzone ({confirmedBookings.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Zakończone ({completedBookings.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Rezerwacje do zatwierdzenia</CardTitle>
              <CardDescription>
                Sprawdź i potwierdź rezerwacje od klientów
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                {pendingBookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <CheckCircle size={48} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Brak oczekujących rezerwacji</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pendingBookings.map(booking => {
                      const session = sessions.find(s => s.id === booking.sessionId)
                      if (!session) return null

                      return (
                        <div
                          key={booking.id}
                          className="p-4 bg-muted/50 rounded-lg space-y-3"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold">{session.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {session.date} o {session.time}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Klient: {booking.userId}
                              </p>
                            </div>
                            <Badge variant="outline">{session.price} zł</Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="flex-1"
                              onClick={() => onApproveBooking(booking.id)}
                            >
                              <CheckCircle size={16} className="mr-2" />
                              Zatwierdź
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1"
                              onClick={() => onRejectBooking(booking.id)}
                            >
                              <XCircle size={16} className="mr-2" />
                              Odrzuć
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="confirmed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Potwierdzone sesje</CardTitle>
              <CardDescription>Twoje nadchodzące treningi</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                {confirmedBookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <CalendarCheck size={48} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Brak potwierdzonych sesji</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {confirmedBookings.map(booking => {
                      const session = sessions.find(s => s.id === booking.sessionId)
                      if (!session) return null

                      return (
                        <div
                          key={booking.id}
                          className="p-4 bg-primary/5 rounded-lg border border-primary/20"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <p className="font-semibold">{session.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {session.date} o {session.time} ({session.duration} min)
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Klient: {booking.userId}
                              </p>
                            </div>
                            <Badge className="bg-primary">{session.price} zł</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            📍 {session.location}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historia sesji</CardTitle>
              <CardDescription>Zakończone treningi</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                {completedBookings.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <TrendUp size={48} className="mx-auto mb-3 opacity-30" />
                    <p className="text-sm">Brak zakończonych sesji</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {completedBookings.map(booking => {
                      const session = sessions.find(s => s.id === booking.sessionId)
                      if (!session) return null

                      return (
                        <div
                          key={booking.id}
                          className="p-4 bg-muted/30 rounded-lg"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold">{session.title}</p>
                              <p className="text-sm text-muted-foreground">
                                {session.date}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                Klient: {booking.userId}
                              </p>
                            </div>
                            <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500/20">
                              +{session.price} zł
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <CreateSessionDialog
        isOpen={showCreateDialog}
        onClose={() => setShowCreateDialog(false)}
        onCreateSession={handleCreateSession}
        trainerId={trainerId}
        trainerName={trainerName}
      />
    </div>
  )
}

export default TrainerDashboard
