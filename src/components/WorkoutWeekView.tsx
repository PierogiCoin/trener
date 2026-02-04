import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CaretLeft, CaretRight, Clock, MapPin } from '@phosphor-icons/react'
import { WorkoutSession } from '@/types'

interface WorkoutWeekViewProps {
  sessions: WorkoutSession[]
  onSessionClick: (session: WorkoutSession) => void
  currentDate: Date
  onDateChange: (date: Date) => void
}

export function WorkoutWeekView({
  sessions,
  onSessionClick,
  currentDate,
  onDateChange
}: WorkoutWeekViewProps) {
  const getWeekDates = (date: Date) => {
    const start = new Date(date)
    const day = start.getDay()
    const diff = start.getDate() - day + (day === 0 ? -6 : 1)
    start.setDate(diff)
    start.setHours(0, 0, 0, 0)

    const dates: Date[] = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      dates.push(d)
    }
    return dates
  }

  const weekDates = getWeekDates(currentDate)

  const previousWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() - 7)
    onDateChange(newDate)
  }

  const nextWeek = () => {
    const newDate = new Date(currentDate)
    newDate.setDate(newDate.getDate() + 7)
    onDateChange(newDate)
  }

  const getSessionsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0]
    return sessions.filter(s => {
      if (s.date === dateStr) return true
      
      if (s.isRecurring && s.recurringPattern) {
        const sessionDate = new Date(s.date)
        if (date < sessionDate) return false
        if (s.recurringPattern.endDate && date > new Date(s.recurringPattern.endDate)) {
          return false
        }
        
        if (s.recurringPattern.frequency === 'daily') {
          const daysDiff = Math.floor((date.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24))
          return daysDiff % s.recurringPattern.interval === 0
        }
        
        if (s.recurringPattern.frequency === 'weekly') {
          const dayOfWeek = date.getDay()
          return s.recurringPattern.daysOfWeek?.includes(dayOfWeek) || false
        }
      }
      
      return false
    }).sort((a, b) => a.time.localeCompare(b.time))
  }

  const workoutTypeColors = {
    strength: 'bg-red-500',
    cardio: 'bg-blue-500',
    flexibility: 'bg-purple-500',
    sports: 'bg-green-500',
    other: 'bg-gray-500'
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const formatWeekRange = () => {
    const start = weekDates[0]
    const end = weekDates[6]
    const monthNames = [
      'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
      'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'
    ]
    
    if (start.getMonth() === end.getMonth()) {
      return `${start.getDate()} - ${end.getDate()} ${monthNames[start.getMonth()]} ${start.getFullYear()}`
    }
    return `${start.getDate()} ${monthNames[start.getMonth()]} - ${end.getDate()} ${monthNames[end.getMonth()]} ${start.getFullYear()}`
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Widok tygodniowy</CardTitle>
            <CardDescription>{formatWeekRange()}</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" onClick={previousWeek}>
              <CaretLeft size={20} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDateChange(new Date())}
            >
              Dziś
            </Button>
            <Button variant="ghost" size="icon" onClick={nextWeek}>
              <CaretRight size={20} />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2">
          {weekDates.map((date, idx) => {
            const daySessions = getSessionsForDate(date)
            const isToday = date.getTime() === today.getTime()
            const isPast = date < today

            return (
              <div
                key={idx}
                className={`min-h-32 rounded-lg border p-2 ${
                  isToday
                    ? 'border-primary bg-primary/5'
                    : isPast
                    ? 'bg-muted/30'
                    : 'hover:bg-muted/50'
                }`}
              >
                <div className="text-center mb-2">
                  <div className="text-xs font-semibold text-muted-foreground">
                    {['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So'][idx]}
                  </div>
                  <div className={`text-lg font-bold ${isToday ? 'text-primary' : ''}`}>
                    {date.getDate()}
                  </div>
                </div>

                <div className="space-y-1">
                  {daySessions.map((session, sidx) => (
                    <div
                      key={sidx}
                      className="text-xs p-1.5 rounded cursor-pointer hover:shadow-sm transition-shadow"
                      style={{
                        backgroundColor: session.completed
                          ? 'rgba(34, 197, 94, 0.1)'
                          : workoutTypeColors[session.type].replace('bg-', 'rgba(').replace('-500', ', 0.1)')
                      }}
                      onClick={() => onSessionClick(session)}
                    >
                      <div className="flex items-center gap-1 mb-0.5">
                        <div className={`w-2 h-2 rounded ${workoutTypeColors[session.type]}`} />
                        <span className="font-medium text-[10px]">{session.time}</span>
                      </div>
                      <div className="line-clamp-2 font-medium text-foreground">
                        {session.title}
                      </div>
                      {session.location && (
                        <div className="flex items-center gap-1 mt-0.5 text-muted-foreground">
                          <MapPin size={8} />
                          <span className="line-clamp-1 text-[9px]">{session.location}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {daySessions.length === 0 && !isPast && (
                  <div className="text-center text-muted-foreground text-[10px] mt-4">
                    Brak treningów
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-500" />
            <span className="text-muted-foreground">Siłowy</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-500" />
            <span className="text-muted-foreground">Kardio</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-purple-500" />
            <span className="text-muted-foreground">Rozciąganie</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500" />
            <span className="text-muted-foreground">Sport</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-green-500/20 border border-green-500" />
            <span className="text-muted-foreground">Ukończony</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
