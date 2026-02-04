import { WorkoutSession } from '@/types'
import { toast } from 'sonner'

export class WorkoutNotifications {
  private static checkInterval: ReturnType<typeof setInterval> | null = null
  private static notifiedSessions = new Set<string>()

  static startMonitoring(sessions: WorkoutSession[], onSessionReminder?: (session: WorkoutSession) => void) {
    if (this.checkInterval) {
      clearInterval(this.checkInterval)
    }

    this.checkInterval = setInterval(() => {
      this.checkUpcomingSessions(sessions, onSessionReminder)
    }, 60000)

    this.checkUpcomingSessions(sessions, onSessionReminder)
  }

  static stopMonitoring() {
    if (this.checkInterval) {
      clearInterval(this.checkInterval)
      this.checkInterval = null
    }
  }

  private static checkUpcomingSessions(
    sessions: WorkoutSession[],
    onSessionReminder?: (session: WorkoutSession) => void
  ) {
    const now = new Date()

    sessions
      .filter(s => s.reminder && !s.completed && s.status === 'scheduled')
      .forEach(session => {
        const sessionDate = new Date(`${session.date}T${session.time}`)
        const minutesUntil = (sessionDate.getTime() - now.getTime()) / (1000 * 60)

        if (
          minutesUntil > 0 &&
          minutesUntil <= session.reminderMinutes &&
          !this.notifiedSessions.has(session.id)
        ) {
          this.notifiedSessions.add(session.id)
          this.sendReminder(session, Math.floor(minutesUntil))
          onSessionReminder?.(session)
        }
      })
  }

  private static sendReminder(session: WorkoutSession, minutesUntil: number) {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Przypomnienie o treningu', {
        body: `${session.title} za ${minutesUntil} minut`,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: session.id
      })
    }

    toast.info('Przypomnienie o treningu', {
      description: `${session.title} za ${minutesUntil} minut`,
      duration: 10000
    })
  }

  static async requestPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      return false
    }

    if (Notification.permission === 'granted') {
      return true
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission()
      return permission === 'granted'
    }

    return false
  }

  static exportToICal(sessions: WorkoutSession[]): string {
    const lines: string[] = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//StyleSphere//Workout Planner//EN',
      'CALSCALE:GREGORIAN'
    ]

    sessions.forEach(session => {
      const sessionDate = new Date(`${session.date}T${session.time}`)
      const endDate = new Date(sessionDate.getTime() + session.duration * 60000)
      
      const formatDate = (date: Date) => {
        return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
      }

      lines.push(
        'BEGIN:VEVENT',
        `UID:${session.id}@stylesphere.app`,
        `DTSTAMP:${formatDate(new Date())}`,
        `DTSTART:${formatDate(sessionDate)}`,
        `DTEND:${formatDate(endDate)}`,
        `SUMMARY:${session.title}`,
        `DESCRIPTION:${session.notes || `Trening: ${session.type}`}`,
        `LOCATION:${session.location || ''}`,
        `STATUS:${session.status.toUpperCase()}`
      )

      if (session.isRecurring && session.recurringPattern) {
        const rrule = this.createRRule(session.recurringPattern)
        if (rrule) {
          lines.push(`RRULE:${rrule}`)
        }
      }

      if (session.reminder) {
        lines.push(
          'BEGIN:VALARM',
          'TRIGGER:-PT' + session.reminderMinutes + 'M',
          'ACTION:DISPLAY',
          `DESCRIPTION:Przypomnienie: ${session.title}`,
          'END:VALARM'
        )
      }

      lines.push('END:VEVENT')
    })

    lines.push('END:VCALENDAR')
    return lines.join('\r\n')
  }

  private static createRRule(pattern: WorkoutSession['recurringPattern']): string | null {
    if (!pattern) return null

    const parts: string[] = []

    if (pattern.frequency === 'daily') {
      parts.push('FREQ=DAILY')
    } else if (pattern.frequency === 'weekly') {
      parts.push('FREQ=WEEKLY')
      if (pattern.daysOfWeek && pattern.daysOfWeek.length > 0) {
        const days = pattern.daysOfWeek
          .map(d => ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][d])
          .join(',')
        parts.push(`BYDAY=${days}`)
      }
    } else if (pattern.frequency === 'monthly') {
      parts.push('FREQ=MONTHLY')
      if (pattern.dayOfMonth) {
        parts.push(`BYMONTHDAY=${pattern.dayOfMonth}`)
      }
    }

    if (pattern.interval > 1) {
      parts.push(`INTERVAL=${pattern.interval}`)
    }

    if (pattern.endDate) {
      const endDate = new Date(pattern.endDate)
      const formatted = endDate.toISOString().replace(/[-:]/g, '').split('T')[0]
      parts.push(`UNTIL=${formatted}`)
    } else if (pattern.occurrences) {
      parts.push(`COUNT=${pattern.occurrences}`)
    }

    return parts.join(';')
  }

  static createGoogleCalendarUrl(session: WorkoutSession): string {
    const sessionDate = new Date(`${session.date}T${session.time}`)
    const endDate = new Date(sessionDate.getTime() + session.duration * 60000)
    
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    }

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: session.title,
      dates: `${formatDate(sessionDate)}/${formatDate(endDate)}`,
      details: session.notes || `Trening: ${session.type}`,
      location: session.location || ''
    })

    if (session.isRecurring && session.recurringPattern) {
      const rrule = this.createRRule(session.recurringPattern)
      if (rrule) {
        params.append('recur', `RRULE:${rrule}`)
      }
    }

    return `https://www.google.com/calendar/render?${params.toString()}`
  }

  static downloadICalFile(sessions: WorkoutSession[], filename = 'treningi.ics') {
    const icalContent = this.exportToICal(sessions)
    const blob = new Blob([icalContent], { type: 'text/calendar;charset=utf-8' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }
}
