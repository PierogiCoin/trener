import { useState, useMemo } from 'react'
import { useKV } from '@github/spark/hooks'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { 
  ChatCircleDots, 
  CalendarPlus, 
  Target, 
  Trophy, 
  Sparkle, 
  Users,
  Trash,
  CheckCircle,
  Bell,
  BellSlash
} from '@phosphor-icons/react'
import { formatDistanceToNow } from 'date-fns'
import { pl } from 'date-fns/locale'

export interface NotificationItem {
  id: string
  type: 'message' | 'event' | 'challenge' | 'achievement' | 'mention' | 'follower'
  title: string
  body: string
  timestamp: string
  read: boolean
  data?: any
}

interface NotificationHistoryProps {
  onClose?: () => void
  onNotificationClick?: (notification: NotificationItem) => void
}

export function NotificationHistory({ onClose, onNotificationClick }: NotificationHistoryProps) {
  const [notifications, setNotifications] = useKV<NotificationItem[]>('notification-history', [])
  const [filter, setFilter] = useState<'all' | NotificationItem['type']>('all')

  const getIcon = (type: NotificationItem['type']) => {
    const iconProps = { size: 20, weight: 'duotone' as const }
    
    switch (type) {
      case 'message':
        return <ChatCircleDots {...iconProps} className="text-blue-500" />
      case 'event':
        return <CalendarPlus {...iconProps} className="text-green-500" />
      case 'challenge':
        return <Target {...iconProps} className="text-orange-500" />
      case 'achievement':
        return <Trophy {...iconProps} className="text-yellow-500" />
      case 'mention':
        return <Sparkle {...iconProps} className="text-purple-500" />
      case 'follower':
        return <Users {...iconProps} className="text-pink-500" />
    }
  }

  const getTypeLabel = (type: NotificationItem['type']) => {
    switch (type) {
      case 'message':
        return 'Wiadomość'
      case 'event':
        return 'Wydarzenie'
      case 'challenge':
        return 'Wyzwanie'
      case 'achievement':
        return 'Osiągnięcie'
      case 'mention':
        return 'Wzmianka'
      case 'follower':
        return 'Obserwujący'
    }
  }

  const filteredNotifications = useMemo(() => {
    if (!notifications) return []
    
    if (filter === 'all') {
      return notifications.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    }
    
    return notifications
      .filter(n => n.type === filter)
      .sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
  }, [notifications, filter])

  const unreadCount = useMemo(() => {
    return notifications?.filter(n => !n.read).length || 0
  }, [notifications])

  const markAsRead = (id: string) => {
    setNotifications((current) => 
      (current || []).map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications((current) => 
      (current || []).map(n => ({ ...n, read: true }))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications((current) => 
      (current || []).filter(n => n.id !== id)
    )
  }

  const clearAll = () => {
    setNotifications([])
  }

  const handleNotificationClick = (notification: NotificationItem) => {
    markAsRead(notification.id)
    onNotificationClick?.(notification)
  }

  const getCategoryCounts = () => {
    if (!notifications) return {}
    
    return notifications.reduce((acc, n) => {
      acc[n.type] = (acc[n.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  }

  const categoryCounts = getCategoryCounts()

  return (
    <Card className="w-full max-w-2xl mx-auto h-[600px] flex flex-col">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center relative">
              <Bell size={20} weight="fill" className="text-white" />
              {unreadCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 text-xs bg-destructive">
                  {unreadCount}
                </Badge>
              )}
            </div>
            <div>
              <CardTitle>Historia powiadomień</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {unreadCount > 0 
                  ? `${unreadCount} ${unreadCount === 1 ? 'nieprzeczytane' : 'nieprzeczytanych'}`
                  : 'Wszystkie przeczytane'
                }
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <CheckCircle size={16} className="mr-2" />
                Oznacz jako przeczytane
              </Button>
            )}
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                Zamknij
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <Separator />

      <div className="flex-1 overflow-hidden flex flex-col">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="flex-1 flex flex-col">
          <TabsList className="mx-6 mt-4 grid grid-cols-7 w-auto">
            <TabsTrigger value="all" className="text-xs">
              Wszystkie
              {notifications && notifications.length > 0 && (
                <Badge variant="secondary" className="ml-1.5 h-4 px-1 text-[10px]">
                  {notifications.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="message" className="text-xs">
              <ChatCircleDots size={14} className="mr-1" />
              {categoryCounts.message && (
                <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                  {categoryCounts.message}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="event" className="text-xs">
              <CalendarPlus size={14} className="mr-1" />
              {categoryCounts.event && (
                <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                  {categoryCounts.event}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="challenge" className="text-xs">
              <Target size={14} className="mr-1" />
              {categoryCounts.challenge && (
                <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                  {categoryCounts.challenge}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="achievement" className="text-xs">
              <Trophy size={14} className="mr-1" />
              {categoryCounts.achievement && (
                <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                  {categoryCounts.achievement}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="mention" className="text-xs">
              <Sparkle size={14} className="mr-1" />
              {categoryCounts.mention && (
                <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                  {categoryCounts.mention}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="follower" className="text-xs">
              <Users size={14} className="mr-1" />
              {categoryCounts.follower && (
                <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
                  {categoryCounts.follower}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="flex-1 mt-0 overflow-hidden">
            <ScrollArea className="h-full px-6 py-4">
              {filteredNotifications.length === 0 ? (
                <div className="py-12 text-center">
                  <BellSlash size={48} weight="duotone" className="mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Brak powiadomień</h3>
                  <p className="text-sm text-muted-foreground">
                    {filter === 'all' 
                      ? 'Nie masz jeszcze żadnych powiadomień'
                      : `Brak powiadomień typu "${getTypeLabel(filter as NotificationItem['type'])}"`
                    }
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 rounded-lg border transition-all cursor-pointer hover:bg-muted/50 ${
                        !notification.read 
                          ? 'bg-primary/5 border-primary/20' 
                          : 'bg-card border-border'
                      }`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-semibold text-sm">
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                            {notification.body}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {getTypeLabel(notification.type)}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(notification.timestamp), { 
                                  addSuffix: true,
                                  locale: pl 
                                })}
                              </span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteNotification(notification.id)
                              }}
                              className="h-7 w-7 p-0 hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash size={14} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      {notifications && notifications.length > 0 && (
        <>
          <Separator />
          <CardContent className="flex-shrink-0 py-3">
            <Button
              variant="outline"
              size="sm"
              onClick={clearAll}
              className="w-full text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash size={16} className="mr-2" />
              Wyczyść wszystkie powiadomienia
            </Button>
          </CardContent>
        </>
      )}
    </Card>
  )
}
