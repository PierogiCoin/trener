import { useEffect, useRef } from 'react'
import { useKV } from '@github/spark/hooks'
import { toast } from 'sonner'

interface NotificationSettings {
  enabled: boolean
  messages: boolean
  events: boolean
  challenges: boolean
  achievements: boolean
  mentions: boolean
  followers: boolean
  sound: boolean
  desktop: boolean
}

interface PushNotificationOptions {
  title: string
  body: string
  type: 'message' | 'event' | 'challenge' | 'achievement' | 'mention' | 'follower'
  icon?: string
  badge?: string
  tag?: string
  data?: any
  onClick?: () => void
}

const notificationSounds = {
  message: '/notification-sounds/message.mp3',
  event: '/notification-sounds/event.mp3',
  challenge: '/notification-sounds/challenge.mp3',
  achievement: '/notification-sounds/achievement.mp3',
  mention: '/notification-sounds/mention.mp3',
  follower: '/notification-sounds/follower.mp3'
}

export function useNotifications() {
  const [settings] = useKV<NotificationSettings>('notification-settings', {
    enabled: true,
    messages: true,
    events: true,
    challenges: true,
    achievements: true,
    mentions: true,
    followers: true,
    sound: true,
    desktop: false
  })

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (settings?.sound) {
      audioRef.current = new Audio()
    }
  }, [settings?.sound])

  const playSound = (type: PushNotificationOptions['type']) => {
    if (!settings?.sound || !audioRef.current) return

    try {
      audioRef.current.src = notificationSounds[type]
      audioRef.current.volume = 0.5
      audioRef.current.play().catch(() => {
      })
    } catch (error) {
    }
  }

  const sendDesktopNotification = (options: PushNotificationOptions) => {
    if (!settings?.desktop || Notification.permission !== 'granted') return

    const notification = new Notification(options.title, {
      body: options.body,
      icon: options.icon || '/favicon.ico',
      badge: options.badge || '/favicon.ico',
      tag: options.tag || `notification-${Date.now()}`,
      data: options.data,
      requireInteraction: false,
      silent: !settings?.sound
    })

    if (options.onClick) {
      notification.onclick = () => {
        window.focus()
        options.onClick?.()
        notification.close()
      }
    }

    setTimeout(() => {
      notification.close()
    }, 5000)
  }

  const sendNotification = (options: PushNotificationOptions) => {
    if (!settings?.enabled) return

    const typeEnabled = (() => {
      switch (options.type) {
        case 'message':
          return settings?.messages
        case 'event':
          return settings?.events
        case 'challenge':
          return settings?.challenges
        case 'achievement':
          return settings?.achievements
        case 'mention':
          return settings?.mentions
        case 'follower':
          return settings?.followers
        default:
          return false
      }
    })()

    if (!typeEnabled) return

    playSound(options.type)

    sendDesktopNotification(options)

    const toastOptions: any = {
      description: options.body,
      duration: 5000
    }

    switch (options.type) {
      case 'message':
        toast.info(options.title, toastOptions)
        break
      case 'event':
        toast(options.title, { ...toastOptions, icon: '📅' })
        break
      case 'challenge':
        toast(options.title, { ...toastOptions, icon: '🎯' })
        break
      case 'achievement':
        toast.success(options.title, { ...toastOptions, icon: '🏆' })
        break
      case 'mention':
        toast(options.title, { ...toastOptions, icon: '💬' })
        break
      case 'follower':
        toast(options.title, { ...toastOptions, icon: '👥' })
        break
    }
  }

  const notifyNewMessage = (senderName: string, preview: string, onClick?: () => void) => {
    sendNotification({
      title: `Nowa wiadomość od ${senderName}`,
      body: preview,
      type: 'message',
      tag: `message-${senderName}`,
      onClick
    })
  }

  const notifyEventReminder = (eventTitle: string, time: string, onClick?: () => void) => {
    sendNotification({
      title: `Przypomnienie o wydarzeniu`,
      body: `${eventTitle} - ${time}`,
      type: 'event',
      tag: `event-${eventTitle}`,
      onClick
    })
  }

  const notifyNewEvent = (eventTitle: string, sphereName: string, onClick?: () => void) => {
    sendNotification({
      title: `Nowe wydarzenie w sferze ${sphereName}`,
      body: eventTitle,
      type: 'event',
      tag: `new-event-${eventTitle}`,
      onClick
    })
  }

  const notifyChallengeProgress = (challengeTitle: string, progress: string, onClick?: () => void) => {
    sendNotification({
      title: challengeTitle,
      body: progress,
      type: 'challenge',
      tag: `challenge-${challengeTitle}`,
      onClick
    })
  }

  const notifyAchievementUnlocked = (achievementTitle: string, description: string, onClick?: () => void) => {
    sendNotification({
      title: `🎉 Nowe osiągnięcie: ${achievementTitle}`,
      body: description,
      type: 'achievement',
      tag: `achievement-${achievementTitle}`,
      onClick
    })
  }

  const notifyMention = (userName: string, context: string, onClick?: () => void) => {
    sendNotification({
      title: `${userName} wspomniał o Tobie`,
      body: context,
      type: 'mention',
      tag: `mention-${userName}`,
      onClick
    })
  }

  const notifyNewFollower = (userName: string, onClick?: () => void) => {
    sendNotification({
      title: 'Nowy obserwujący',
      body: `${userName} zaczął Cię obserwować`,
      type: 'follower',
      tag: `follower-${userName}`,
      onClick
    })
  }

  return {
    sendNotification,
    notifyNewMessage,
    notifyEventReminder,
    notifyNewEvent,
    notifyChallengeProgress,
    notifyAchievementUnlocked,
    notifyMention,
    notifyNewFollower,
    isEnabled: settings?.enabled || false
  }
}
